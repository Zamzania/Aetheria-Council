#!/usr/bin/env python3
"""Melukis bahan gambar VFX asli: tinta, tebasan, kilau, segel, serpih, asap, dan lain-lain.

Pemakaian:
    python lukis_vfx.py semua --out folder [--warna "#5fc8ff"] [--aksen "#ff5a92"]
    python lukis_vfx.py tebasan,kilau,tinta --out folder [--benih 7] [--sisi 1024]

Hasil: PNG tembus pandang (putih, supaya diwarnai di mesin), daftar.json berisi
cara memakainya, dan lembar.png untuk dilihat. Butuh numpy dan Pillow. Semua
bentuk dihitung dari rumus, jadi tidak ada gambar orang lain di dalamnya.
"""
from __future__ import annotations

import argparse
import json
import math
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

TAU = 2 * math.pi


# ---------- dasar ----------

def acak(benih, *kunci):
    return np.random.default_rng([benih, *[sum(map(ord, str(k))) for k in kunci]])


def kisi(n, m=None):
    """Koordinat -1 sampai 1. y ke bawah."""
    m = m or n
    y, x = np.mgrid[0:m, 0:n].astype(np.float32)
    s = min(n, m) / 2
    return (x + 0.5 - n / 2) / s, (y + 0.5 - m / 2) / s


def halus(a, b, x):
    t = np.clip((x - a) / (b - a if b != a else 1e-9), 0, 1)
    return t * t * (3 - 2 * t)


def perlin(x, y, petak, r):
    """Derau gradien yang bersambung tiap `petak` sel. x dan y dalam satuan sel."""
    sudut = r.random((petak, petak)) * TAU
    gx, gy = np.cos(sudut), np.sin(sudut)
    x0, y0 = np.floor(x).astype(int), np.floor(y).astype(int)
    fx, fy = x - x0, y - y0
    u, v = fx**3 * (fx * (fx * 6 - 15) + 10), fy**3 * (fy * (fy * 6 - 15) + 10)

    def pojok(i, j):
        a, b = (y0 + j) % petak, (x0 + i) % petak
        return gx[a, b] * (fx - i) + gy[a, b] * (fy - j)

    atas = pojok(0, 0) * (1 - u) + pojok(1, 0) * u
    bawah = pojok(0, 1) * (1 - u) + pojok(1, 1) * u
    return (atas * (1 - v) + bawah * v) * 1.5


def fbm(x, y, petak, r, oktaf=4, susut=0.5):
    """Derau bertingkat, kira-kira -1 sampai 1. x dan y 0 sampai 1 bersambung."""
    h, a, jml = 0.0, 1.0, 0.0
    for i in range(oktaf):
        p = petak * 2**i
        h = h + a * perlin(x * p, y * p, p, r)
        jml += a
        a *= susut
    return h / jml


def sel(x, y, petak, r):
    """Jarak ke titik terdekat dan kedua (voronoi), bersambung. x dan y 0 sampai 1."""
    px, py = r.random((petak, petak)), r.random((petak, petak))
    X, Y = x * petak, y * petak
    x0, y0 = np.floor(X).astype(int), np.floor(Y).astype(int)
    d1 = np.full(X.shape, 9.0)
    d2 = d1.copy()
    for j in (-1, 0, 1):
        for i in (-1, 0, 1):
            a, b = (y0 + j) % petak, (x0 + i) % petak
            d = np.hypot(x0 + i + px[a, b] - X, y0 + j + py[a, b] - Y)
            baru = d < d1
            d2 = np.where(baru, d1, np.minimum(d2, d))
            d1 = np.where(baru, d, d1)
    return d1, d2


def ke_gambar(a):
    """Nilai 0 sampai 1 jadi gambar putih dengan alfa. Warnanya diberi di mesin."""
    a = (np.clip(a, 0, 1) * 255 + 0.5).astype(np.uint8)
    im = Image.new("RGBA", (a.shape[1], a.shape[0]), (255, 255, 255, 0))
    im.putalpha(Image.fromarray(a))
    return im


def kecilkan(a, sisi):
    """Turunkan dari ukuran kerja ke ukuran jadi supaya tepinya halus."""
    if isinstance(sisi, int):
        sisi = (sisi, sisi)
    im = Image.fromarray(np.clip(a, 0, 1).astype(np.float32), "F")
    return np.asarray(im.resize(sisi, Image.LANCZOS)).clip(0, 1)


def kabur(a, r):
    return np.asarray(Image.fromarray((np.clip(a, 0, 1) * 255).astype(np.uint8)).filter(
        ImageFilter.GaussianBlur(r)), dtype=np.float32) / 255


def lembar_animasi(bingkai, kolom=4):
    """Susun bingkai 0..1 jadi satu lembar, kiri ke kanan lalu ke bawah."""
    baris = math.ceil(len(bingkai) / kolom)
    h, w = bingkai[0].shape
    a = np.zeros((baris * h, kolom * w), np.float32)
    for i, b in enumerate(bingkai):
        y, x = divmod(i, kolom)
        a[y * h:(y + 1) * h, x * w:(x + 1) * w] = b
    return a


def jaga_tepi(a, piksel=3):
    """Kosongkan tepi supaya bingkai sebelah tidak merembes."""
    a = a.copy()
    for k in range(piksel):
        f = k / piksel
        for s in ((k, slice(None)), (-1 - k, slice(None)), (slice(None), k), (slice(None), -1 - k)):
            a[s] *= f
    return a


def goresan(d, titik, lebar, isi=255):
    """Coretan yang tebalnya berubah sepanjang jalan. `titik` Nx2, `lebar` N."""
    p = np.asarray(titik, float)
    arah = np.gradient(p, axis=0)
    arah /= np.maximum(np.hypot(*arah.T), 1e-6)[:, None]
    tegak = np.stack([-arah[:, 1], arah[:, 0]], 1) * np.asarray(lebar)[:, None] / 2
    d.polygon([tuple(q) for q in np.concatenate([p + tegak, (p - tegak)[::-1]])], fill=isi)


# ---------- tinta: impact frame ----------

def _garis_pancar(d, W, H, pusat, r, jumlah, dalam, luar, tebal, arah=None, rapat=0.0, isi=255):
    """Coretan runcing dari pusat ke luar. `rapat` mengumpulkan garis di sekitar `arah`."""
    cx, cy = pusat
    for _ in range(jumlah):
        a = r.random() * TAU
        if arah is not None and r.random() < rapat:
            a = arah + (math.pi if r.random() < 0.35 else 0) + r.normal(0, 0.22)
        searah = 1.0 if arah is None else 0.55 + 0.9 * abs(math.cos(a - arah)) ** 3
        r0 = dalam * (0.6 + 0.9 * r.random())
        r1 = r0 + (luar - dalam) * (0.35 + 0.75 * r.random()) * searah
        w = tebal * (0.25 + 1.1 * r.random() ** 2) * searah
        s = np.linspace(0, 1, 24)
        jari = r0 + (r1 - r0) * s
        geser = np.cumsum(r.normal(0, 0.0015, 24))
        titik = np.stack([cx + np.cos(a + geser) * jari, cy + np.sin(a + geser) * jari], 1)
        # menebal ke tepi seperti garis komik, dengan ujung dalam yang sangat tajam
        profil = s**0.8 if r1 > min(W, H) * 0.75 else np.sin(np.pi * s**0.6)
        goresan(d, titik, w * profil * (0.85 + 0.3 * r.random(24)), isi)


def _bintang_tajam(d, pusat, r, lengan, dalam, luar, arah=0.0, lonjong=1.0, isi=255):
    """Ledakan bertepi tajam: panjang lengannya sengaja tidak rata."""
    titik = []
    for i in range(lengan):
        a = arah + (i + r.uniform(-0.3, 0.3)) / lengan * TAU
        R = luar * (0.35 + 0.75 * r.random() ** 1.6) * (1 + (lonjong - 1) * abs(math.cos(a - arah)) ** 4)
        lebar = TAU / lengan * 0.28
        titik += [(pusat[0] + math.cos(a - lebar) * dalam, pusat[1] + math.sin(a - lebar) * dalam),
                  (pusat[0] + math.cos(a) * R, pusat[1] + math.sin(a) * R)]
    d.polygon(titik, fill=isi)


def _tepi_kuas(a, r, kuat=0.5, arah=None, pusat=None, lunak=0.006, keliling=False):
    """Kikis tepi bentuk supaya terlihat seperti tinta kuas, seratnya mengikuti arah."""
    H, W = a.shape
    y, x = np.mgrid[0:H, 0:W].astype(np.float32)
    if keliling:  # serat mengelilingi pusat, untuk kuas yang berputar
        dx, dy = (x - pusat[0]) / 1.12, (y - pusat[1]) / 0.86
        serat = perlin((np.arctan2(dy, dx) / TAU % 1) * 6, np.hypot(dx, dy) / H * 80 % 96, 96, r)
    elif pusat is not None:
        dx, dy = x - pusat[0], y - pusat[1]
        u = (np.arctan2(dy, dx) / TAU) % 1
        v = np.log(np.hypot(dx, dy) / H + 0.03)
        serat = perlin(u * 220, v * 5 % 220, 220, r)
    else:
        c, s = math.cos(arah or 0), math.sin(arah or 0)
        serat = perlin((x * c + y * s) / H * 5 % 128, (-x * s + y * c) / H * 90 % 128, 128, r)
    return halus(0.46, 0.54, kabur(a, H * lunak) + serat * kuat * 0.42)


def gambar_tinta(macam, W, H, r, pusat, arah):
    """Satu gambar tinta. Kembalian: 1 = putih, 0 = hitam."""
    im = Image.new("L", (W, H), 0)
    d = ImageDraw.Draw(im)
    s = min(W, H)
    c = (pusat[0] * W, pusat[1] * H)
    jauh = math.hypot(W, H)
    if macam == "pancar":      # bintang goresan searah pukulan
        _garis_pancar(d, W, H, c, r, 90, s * 0.05, jauh * 0.62, s * 0.045, arah, 0.45)
        _bintang_tajam(d, c, r, 15, s * 0.10, s * 0.50, arah, 1.9)
        a = _tepi_kuas(np.asarray(im, np.float32) / 255, r, 0.75, pusat=c)
    elif macam == "baji":      # garis cepat tebal dari tepi, tengahnya kosong
        _garis_pancar(d, W, H, c, r, 120, s * 0.30, jauh * 0.95, s * 0.075)
        a = _tepi_kuas(np.asarray(im, np.float32) / 255, r, 0.35, pusat=c)
    elif macam == "serpih":    # pecahan runcing terlempar searah
        for _ in range(110):
            a0 = arah + r.normal(0, 0.75) if r.random() < 0.7 else r.random() * TAU
            jar = s * (0.10 + 0.95 * r.random() ** 0.8)
            p = (c[0] + math.cos(a0) * jar, c[1] + math.sin(a0) * jar)
            pj, lb = s * r.uniform(0.03, 0.22) * (0.4 + jar / s), s * r.uniform(0.004, 0.028)
            t = np.linspace(0, 1, 9)
            ttk = np.stack([p[0] + math.cos(a0) * pj * t, p[1] + math.sin(a0) * pj * t], 1)
            goresan(d, ttk, lb * np.interp(t, [0, 0.72, 1], [0.05, 1, 0]))
        _bintang_tajam(d, c, r, 13, s * 0.06, s * 0.40, arah, 2.4)
        a = _tepi_kuas(np.asarray(im, np.float32) / 255, r, 0.25, arah=arah, lunak=0.0016)
    elif macam == "sabit":     # sabit raksasa menyapu layar, ekornya diarsir
        R, lebar = s * r.uniform(0.85, 1.1), s * 0.30
        pus = (c[0] - math.sin(arah) * R * 0.92, c[1] + math.cos(arah) * R * 0.92)
        t = np.linspace(-1.02, 1.02, 140)
        sud = arah - math.pi / 2 + t * 1.05
        ttk = np.stack([pus[0] + np.cos(sud) * R, pus[1] + np.sin(sud) * R], 1)
        u = (t + 1.02) / 2.04
        goresan(d, ttk, lebar * np.sin(np.pi * u**1.5) ** 1.15)
        isi = _tepi_kuas(np.asarray(im, np.float32) / 255, r, 0.35, pusat=pus)
        y, x = np.mgrid[0:H, 0:W].astype(np.float32)
        q = arah + 0.95
        garis = perlin((x * math.cos(q) + y * math.sin(q)) / H * 2.2 % 256,
                       (-x * math.sin(q) + y * math.cos(q)) / H * 95 % 256, 256, r)
        ekor = ((np.arctan2(y - pus[1], x - pus[0]) - arah + math.pi / 2 + math.pi) % TAU - math.pi) / 1.05
        a = isi * (garis > np.interp(ekor, [-1, -0.45, 0.35], [0.30, -0.12, -1.2]))
        lain = Image.new("L", (W, H), 0)
        d2 = ImageDraw.Draw(lain)
        for _ in range(16):
            a0 = arah + r.normal(0, 0.55)
            o = r.uniform(-0.8, 0.8) * s
            m = np.array([c[0] - math.sin(a0) * o, c[1] + math.cos(a0) * o])
            v = np.array([math.cos(a0), math.sin(a0)]) * jauh
            k = np.linspace(-0.6, 0.7, 20)
            goresan(d2, m + v * k[:, None], s * r.uniform(0.002, 0.012) * np.linspace(0.1, 1, 20))
        a = np.maximum(a, np.asarray(lain, np.float32) / 255)
    elif macam == "bercak":    # percikan tinta gelap di atas putih, pusatnya terbuka
        for q in range(14):
            a0, jar = (q + r.random()) / 14 * TAU, s * r.uniform(0.40, 0.80)
            p = np.array([c[0] + math.cos(a0) * jar * 1.45, c[1] + math.sin(a0) * jar])
            for _ in range(30):
                o, g = r.normal(0, s * 0.06, 2), s * 0.05 * r.random() ** 2.4 + 1
                ttk = p + o + np.outer(np.linspace(0, 1, 8), [math.cos(a0), math.sin(a0)]) * g * r.uniform(1, 6)
                goresan(d, ttk, g * np.sin(np.pi * np.linspace(0.12, 1, 8)))
        _garis_pancar(d, W, H, c, r, 14, s * 0.22, jauh * 0.8, s * 0.010)
        a = 1 - _tepi_kuas(np.asarray(im, np.float32) / 255, r, 0.6, pusat=c, lunak=0.003)
    elif macam == "busur":     # kuas berputar mengelilingi pusat
        for k in range(44):
            R = s * (0.05 + 0.024 * k * (0.85 + 0.3 * r.random()))
            a0, pj = arah + r.normal(0, 0.9), r.uniform(0.9, 3.2)
            t = np.linspace(0, 1, 70)
            ttk = np.stack([c[0] + np.cos(a0 + pj * t) * R * 1.12, c[1] + np.sin(a0 + pj * t) * R * 0.86], 1)
            goresan(d, ttk, s * r.uniform(0.012, 0.062) * np.clip(np.sin(np.pi * t**0.6), 0, 1))
        a = _tepi_kuas(np.asarray(im, np.float32) / 255, r, 1.05, pusat=c, lunak=0.004, keliling=True)
    else:
        raise ValueError(f"tinta '{macam}' tidak dikenal")
    return a.astype(np.float32)


# macam, dibalik?, aksen?  Polaritas hanya berganti dua kali supaya kilatnya sedikit.
URUTAN_TINTA = [("pancar", 0, 0), ("baji", 0, 1), ("serpih", 0, 0), ("sabit", 0, 0), ("busur", 1, 0),
                ("bercak", 0, 1), ("baji", 1, 0), ("pancar", 1, 1)]


def tinta(W, H, jumlah, benih, warna, aksen, pusat=(0.5, 0.5), arah=-0.35, siluet=None):
    """Rangkaian gambar tinta yang semuanya berbeda. Kembalian daftar larik RGB 0..1.

    `siluet` daftar larik HxW, satu per tokoh.
    """
    hasil = []
    urut = [URUTAN_TINTA[i % len(URUTAN_TINTA)] for i in range(jumlah)]
    if jumlah < 5:  # rangkaian pendek: pancar, negatif, lalu baji
        urut = [("pancar", 0, 0), ("busur", 1, 0), ("baji", 1, 1), ("serpih", 1, 0)][:jumlah]
    for i, (macam, balik, pakai) in enumerate(urut):
        r = acak(benih, "tinta", i)
        g = gambar_tinta(macam, W, H, r, pusat, arah + r.normal(0, 0.12))
        g = 1 - g if balik else g
        for s in siluet if siluet is not None else []:
            # satu nada untuk seluruh tokoh, berlawanan dengan sekitarnya, dengan garis tepi supaya tetap terbaca
            dekat = kabur(s, H * 0.035) > 0.08
            nada = 1.0 - round(float(g[dekat & (s < 0.5)].mean())) if dekat.any() else 1.0
            g = np.where(kabur(s, H * 0.006) > 0.10, 1 - nada, g)
            g = np.where(s > 0.5, nada, g)
        rgb = np.repeat(g[..., None], 3, 2)
        if pakai:  # satu warna efek menggantikan nada terang di sebagian bidang
            t = Image.new("L", (W, H), 255)  # bidang warna bertepi tajam, bukan gradasi
            _bintang_tajam(ImageDraw.Draw(t), (pusat[0] * W, pusat[1] * H), r, 19, H * 0.26, H * 0.85, arah, 1.5, 0)
            topeng = _tepi_kuas(np.asarray(t, np.float32) / 255, r, 0.5, pusat=(pusat[0] * W, pusat[1] * H), lunak=0.002)[..., None]
            rgb = rgb * (1 - topeng) + rgb * np.asarray(aksen if balik else warna) * topeng
        hasil.append(rgb.clip(0.02, 0.98))
    return hasil


def kilat_wcag(bingkai, fps):
    """Pasangan perubahan terang berlawanan terbanyak dalam satu detik (WCAG 2.3.1).

    Rata-rata seluruh layar, jadi lebih longgar daripada mengukur tiap bidang 10 derajat.
    """
    lum = [float((np.asarray(b) ** 2.2).mean((0, 1)) @ [0.2126, 0.7152, 0.0722]) for b in bingkai]
    arah, waktu, dasar = 0, [], lum[0]
    for i, v in enumerate(lum[1:], 1):
        if abs(v - dasar) >= 0.10 and min(v, dasar) < 0.80:
            s = 1 if v > dasar else -1
            if s != arah:
                waktu.append(i / fps)
                arah = s
            dasar = v
        elif (v - dasar) * arah > 0:
            dasar = v
    return max((sum(1 for u in waktu if t <= u < t + 1) for t in waktu), default=0) / 2


def merah_jenuh(rgb):
    """Merah yang punya batas kilat sendiri di WCAG: R / (R + G + B) paling sedikit 0,8."""
    r, g, b = (c**2.2 for c in rgb)
    return r / max(1e-9, r + g + b) >= 0.8


# ---------- tebasan ----------

def tebasan(sisi, benih, bingkai=16, kerja=2):
    """Sabit yang digambar menurut waktu: kepala menyapu cepat, ekor habis dimakan.

    Kembalian tiga lapis: inti panas, badan, dan kembaran gelap di belakangnya.
    """
    n = sisi * kerja
    x, y = kisi(n)
    r = acak(benih, "tebasan")
    # bidang tebasan dilihat miring, jadi lingkarannya gepeng dan sedikit dimiringkan
    q = -0.32
    X, Y = (x * math.cos(q) + y * math.sin(q)) / 0.93 - 0.02, (-x * math.sin(q) + y * math.cos(q)) / 0.80
    Y = Y - 0.36
    R, th = np.hypot(X, Y), np.arctan2(Y, X)
    mulai, panjang = math.radians(-192), math.radians(214)
    u = ((th - mulai) % TAU) / panjang                    # 0 pangkal, 1 ujung
    serat = fbm(u * 0.9 % 1, (R * 2.6) % 1, 6, r, 3)
    halus_serat = perlin(u * 9 % 64, R * 46 % 64, 64, r)  # goresan memanjang searah ayunan
    lapis = {"inti": [], "badan": [], "gelap": []}
    for i in range(bingkai):
        f = i / (bingkai - 1)
        kepala = min(1.0, 0.46 + 0.54 * (1 - (1 - min(1, i / 3)) ** 3))
        ekor = 0.0 if i < 3 else 0.86 * ((i - 2) / (bingkai - 3)) ** 0.75
        s = np.clip((u - ekor) / max(1e-3, kepala - ekor), 0, 1)
        di = (u > ekor) & (u < kepala)
        # paling tebal di tiga perempat, ujung depan runcing, pangkal menipis
        lebar = (s ** 1.35) * np.clip((1 - s) / 0.24, 0, 1) ** 0.62
        lebar = lebar * 0.62 * (1 - 0.66 * f ** 0.8)
        luar = 0.93 + 0.02 * f
        dalam = luar - lebar * (1 + 0.34 * halus_serat + 0.30 * serat)
        tepi = 2.6 / n
        badan = halus(-tepi, tepi, luar - R) * halus(-tepi, tepi, R - dalam) * di
        # garis tipis di tepi luar bertahan lebih lama daripada badannya
        sisa_garis = halus(-tepi, tepi, luar - R) * halus(-tepi, tepi, R - luar + 0.020 * (1 - f)) * (u < kepala)
        sisa_garis = sisa_garis * (u > ekor * 0.72) * halus(-0.1, 0.1, serat + 0.75 - 1.1 * f)
        # sobekan membuka dari ekor dan dari sisi dalam seiring umur
        kikis = f * 1.12 - 0.34
        masuk = np.clip((luar - R) / np.maximum(lebar, 1e-3), 0, 1)
        lubang = halus_serat * 0.75 + serat * 0.55 + 0.42 - 0.62 * masuk * f - 0.35 * (1 - s) * f
        badan = np.maximum(badan * halus(kikis - 0.02, kikis + 0.03, lubang + 0.22), sisa_garis)
        inti = badan * halus(0.58, 0.36, masuk + 0.14 * halus_serat + 0.55 * f) * halus(0.02, 0.2, s)
        gelap_luar = halus(-tepi, tepi, luar + 0.012 - R) * halus(-tepi, tepi, R - (dalam - 0.10 * lebar - 0.012)) * di
        gelap = gelap_luar * halus(kikis - 0.22, kikis - 0.10, lubang + 0.22)
        for k, v in (("inti", inti), ("badan", badan), ("gelap", gelap)):
            lapis[k].append(jaga_tepi(kecilkan(v, sisi)))
    return lapis


def pita_tebasan(lebar, tinggi, benih):
    """Tekstur untuk pita atau mesh sabit: kiri ekor, kanan kepala, atas tepi luar."""
    n, m = lebar * 2, tinggi * 2
    v, u = np.mgrid[0:m, 0:n].astype(np.float32)
    u, v = u / n, v / m
    r = acak(benih, "pita")
    s1 = perlin(u * 7 % 64, v * 40 % 64, 64, r)
    s2 = fbm(u, v, 5, r, 3)
    tebal = np.clip(u, 0, 1) ** 0.7
    tepi_bawah = 0.96 * tebal * (1 + 0.20 * s1 + 0.22 * s2)
    a = halus(0.0, 0.03, v - 0.02) * halus(0.0, 0.05, tepi_bawah - v) * halus(0, 0.12, 1 - u)
    a *= halus(-0.55, 0.15, s1 + s2 * 0.6 + (u - 0.45) * 1.8)
    terang = np.clip(1.15 - v / np.maximum(tepi_bawah, 1e-3), 0, 1) ** 1.3
    return kecilkan(a * (0.35 + 0.65 * terang), (lebar, tinggi))


# ---------- cahaya ----------

def kilau_empat(n, tajam=1.0):
    """Bintang empat lengan: lengan mendatar paling panjang, inti kecil."""
    x, y = kisi(n)
    ax, ay, R = np.abs(x), np.abs(y), np.hypot(x, y)
    batas = np.clip(1 - np.maximum(ax, ay) / 0.97, 0, 1) ** 1.2

    def lengan(sepanjang, lintang, panjang, lebar):
        w = lebar * np.clip(1 - sepanjang / panjang, 0, 1) ** 1.6 + 1e-4
        return np.exp(-(lintang / w) ** 2) * np.clip(1 - sepanjang / panjang, 0, 1) ** 0.8

    h = 1.25 * lengan(ax, ay, 0.97, 0.034 / tajam) + 1.15 * lengan(ay, ax, 0.88, 0.030 / tajam)
    d1, d2 = np.abs(x + y) / 1.414, np.abs(x - y) / 1.414
    h += 0.45 * (lengan(d1, d2, 0.34, 0.016) + lengan(d2, d1, 0.34, 0.016))
    h += 1.3 * np.exp(-(R / 0.075) ** 2) + 0.30 * np.exp(-R / 0.13)
    return np.clip(h * batas, 0, 1)


def kilau_datar(n, m):
    """Garis kilau lensa mendatar, untuk hantaman besar."""
    x, y = kisi(n, m)
    a = np.abs(x) / (n / m)
    w = 0.10 * np.clip(1 - a, 0, 1) ** 1.4 + 0.012
    return np.clip(np.exp(-(y / w) ** 2) * np.clip(1 - a, 0, 1) ** 1.6 * 1.1
                   + 0.35 * np.exp(-((y / 0.42) ** 2 + (a / 0.30) ** 2)), 0, 1) * halus(1, 0.9, np.abs(y))


def pijar(n):
    R = np.hypot(*kisi(n))
    return np.clip(1 - R, 0, 1) ** 2.4


def percik(n, m):
    """Percikan memanjang: kepala terang di kanan, ekor menipis."""
    x, y = kisi(n, m)
    u = (x / (n / m) + 1) / 2
    w = 0.55 * np.clip(u, 0, 1) ** 1.5 * halus(1.0, 0.93, u) + 1e-3
    return np.clip(np.exp(-(y / w) ** 2 * 2.2) * np.clip(u * 1.15, 0, 1) ** 1.4 * halus(1.0, 0.94, u), 0, 1)


# ---------- lingkaran, spiral, segel ----------

def cincin_kejut(n, benih):
    """Cincin bertepi sobek: tajam di luar, serabut ke dalam, ada bagian yang putus."""
    x, y = kisi(n)
    r = acak(benih, "cincin")
    R, u = np.hypot(x, y), (np.arctan2(y, x) / TAU) % 1
    s1 = perlin(u * 90, R * 5 % 90, 90, r)
    s2 = fbm(u, R % 1, 5, r, 3)
    luar = 0.90 + 0.018 * s1 + 0.02 * s2
    tebal = 0.20 * (0.55 + 0.9 * halus(-0.35, 0.5, perlin(u * 5, R * 0 + 0.5, 5, r)))
    a = halus(-0.006, 0.006, luar - R) * np.clip((R - (luar - tebal)) / tebal, 0, 1) ** 1.5
    return a * halus(-0.42, -0.10, s1 * 0.6 + s2)


def cincin_patah(n, benih):
    """Cincin tipis yang hanya tergambar sebagian, ujungnya meruncing."""
    x, y = kisi(n)
    r = acak(benih, "patah")
    R, u = np.hypot(x, y), (np.arctan2(y, x) / TAU) % 1
    a = np.zeros_like(R)
    for jari, tebal, bagian in ((0.92, 0.013, 2), (0.81, 0.030, 1), (0.74, 0.006, 3), (0.62, 0.010, 2)):
        batas = np.sort(r.random(bagian)) if bagian > 1 else r.random(1)
        for q, b0 in enumerate(batas):
            pj = (np.roll(batas, -1)[q] - b0) % 1 if bagian > 1 else 1.0
            t = np.clip(((u - b0) % 1) / (pj * r.uniform(0.62, 0.86)), 0, 1)
            w = tebal * np.clip(np.sin(np.pi * t**0.75), 0, 1) ** 0.7
            a = np.maximum(a, halus(0.0025, -0.0025, np.abs(R - jari) - w) * (w > 1e-3))
    return a


def spiral(n, benih, lilitan=3):
    """Pusaran untuk lantai: lengan spiral bergurat kuas, menipis ke tengah."""
    x, y = kisi(n)
    r = acak(benih, "spiral")
    R, th = np.hypot(x, y) + 1e-5, np.arctan2(y, x)
    fase = (th / TAU + 0.62 * np.log(R)) % 1
    serat = perlin((fase * 3) % 48 * 1.0, (np.log(R) * 8 + fase * 22) % 48, 48, r)
    kasar = fbm((th / TAU) % 1, (np.log(R) * 0.8) % 1, 4, r, 4)
    f = (fase * lilitan) % 1
    lebar = 0.30 + 0.16 * kasar
    badan = halus(0.0, 0.03, f) * halus(0.0, 0.10, lebar - f + 0.10 * serat)
    tipis = halus(0.02, 0.0, np.abs(f - 0.62 - 0.05 * kasar) - 0.006)
    a = np.maximum(badan * halus(-0.55, -0.05, serat + kasar * 0.7), 0.8 * tipis)
    return a * halus(0.985, 0.90, R + 0.05 * kasar) * halus(0.05, 0.16, R)


def _huruf(d, pusat, ukuran, putar, r, tebal):
    """Satu huruf karangan dari kisi 3x4. Selalu punya satu tiang supaya sekeluarga."""
    c, s = math.cos(putar), math.sin(putar)

    def titik(i, j):
        a, b = (i - 1) * ukuran * 0.33, (j - 1.5) * ukuran * 0.33
        return pusat[0] + a * c - b * s, pusat[1] + a * s + b * c

    tiang = int(r.integers(0, 3))
    garis = [((tiang, 0), (tiang, 3))]
    for _ in range(int(r.integers(2, 4))):
        i, j = int(r.integers(0, 3)), int(r.integers(0, 4))
        garis.append(((i, j), (tiang if r.random() < 0.6 else int(r.integers(0, 3)), int(np.clip(j + r.integers(-1, 2), 0, 3)))))
    for a, b in garis:
        if a != b:
            d.line([titik(*a), titik(*b)], fill=255, width=tebal)
    if r.random() < 0.4:
        q = titik(int((tiang + 1) % 3), int(r.integers(0, 4)))
        d.ellipse([q[0] - tebal, q[1] - tebal, q[0] + tebal, q[1] + tebal], fill=255)


def segel(n, benih, sisi=4):
    """Lingkaran sihir: garis presisi, pita huruf karangan, dan bangun bersarang yang berputar."""
    r = acak(benih, "segel")
    k = n * 2
    im = Image.new("L", (k, k), 0)
    d = ImageDraw.Draw(im)
    c, S = k / 2, k / 2

    def lingkar(R, w):
        d.ellipse([c - R * S, c - R * S, c + R * S, c + R * S], outline=255, width=max(1, int(w * S)))

    for R, w in ((0.965, 0.012), (0.935, 0.004), (0.785, 0.005), (0.755, 0.010), (0.30, 0.006), (0.27, 0.003)):
        lingkar(R, w)
    huruf = 36
    for i in range(huruf):
        a = i / huruf * TAU
        if i % 9 == 0:  # permata penanda di empat penjuru
            p = [(c + math.cos(a + o) * R * S, c + math.sin(a + o) * R * S)
                 for o, R in ((0, 0.93), (0.045, 0.86), (0, 0.79), (-0.045, 0.86))]
            d.polygon(p, fill=255)
        else:
            _huruf(d, (c + math.cos(a) * 0.86 * S, c + math.sin(a) * 0.86 * S), 0.095 * S, a + math.pi / 2, r, max(1, int(0.0075 * S)))
    for i in range(120):
        a = i / 120 * TAU
        R1 = 0.72 if i % 10 else 0.69
        d.line([(c + math.cos(a) * 0.745 * S, c + math.sin(a) * 0.745 * S),
                (c + math.cos(a) * R1 * S, c + math.sin(a) * R1 * S)], fill=255, width=max(1, int((0.003 if i % 10 else 0.008) * S)))
    for j in range(5):  # bangun bersarang, tiap lapis berputar dan mengecil
        R, putar = 0.70 * 0.80**j, j * math.radians(15)
        p = [(c + math.cos(putar + q / sisi * TAU) * R * S, c + math.sin(putar + q / sisi * TAU) * R * S) for q in range(sisi)]
        d.line(p + [p[0], p[1]], fill=255, width=max(1, int((0.011 - 0.0017 * j) * S)), joint="curve")
    for q in range(sisi):
        a = q / sisi * TAU
        ujung = [(c + math.cos(a + o) * R * S, c + math.sin(a + o) * R * S) for o, R in ((0, 0.26), (0.55, 0.07), (-0.55, 0.07))]
        d.polygon(ujung, fill=255)
    return kecilkan(np.asarray(im, np.float32) / 255, n)


# ---------- benda ----------

def serpih(sisi, benih, jumlah=16):
    """Pecahan dari jarum sampai baji. Tiap bingkai satu bentuk, dengan sisi terang dan gelap."""
    hasil = []
    for i in range(jumlah):
        r = acak(benih, "serpih", i)
        n = sisi * 4
        im = Image.new("L", (n, n), 0)
        d = ImageDraw.Draw(im)
        pj, lb = 0.44, 0.03 + 0.17 * (i / (jumlah - 1)) ** 1.3
        titik = [(0, -pj), (lb * r.uniform(0.5, 1), -pj * r.uniform(0.1, 0.45)), (lb * r.uniform(0.7, 1.1), pj * r.uniform(0.05, 0.4)),
                 (lb * r.uniform(-0.2, 0.4), pj), (-lb * r.uniform(0.5, 1), pj * r.uniform(0.1, 0.5)), (-lb * r.uniform(0.6, 1), -pj * r.uniform(0.0, 0.3))]
        ke = lambda p: (n / 2 + p[0] * n, n / 2 + p[1] * n)
        d.polygon([ke(p) for p in titik], fill=235)
        punggung = [(lb * r.uniform(-0.2, 0.2), -pj * 0.55), (lb * r.uniform(-0.25, 0.25), pj * 0.35)]
        d.polygon([ke(p) for p in (titik[0], titik[1], titik[2], titik[3], punggung[1], punggung[0])], fill=130)
        d.polygon([ke(p) for p in (titik[4], titik[5], punggung[0], punggung[1])], fill=255)
        hasil.append(jaga_tepi(kecilkan(np.asarray(im, np.float32) / 255, sisi)))
    return hasil


def kelopak(sisi, benih, jumlah=16):
    """Kelopak atau daun berputar di udara: satu bentuk dilihat dari sudut yang terus berubah."""
    hasil = []
    n = sisi * 3
    x, y = kisi(n)
    r = acak(benih, "kelopak")
    urat = perlin((x * 3 + 8) % 16, (y * 1.2 + 8) % 16, 16, r)
    for i in range(jumlah):
        a = i / jumlah * TAU
        putar, pipih = a * 0.5 + 0.4, 0.26 + 0.74 * abs(math.cos(a))
        X = (x * math.cos(putar) + y * math.sin(putar)) / pipih
        Y = -x * math.sin(putar) + y * math.cos(putar)
        X = X + 0.20 * Y * Y * math.sin(a)  # melengkung
        t = np.clip((Y + 0.80) / 1.60, 0, 1)
        w = 0.43 * np.clip(np.sin(np.pi * t**0.72), 0, 1) ** 0.85 * (1 - 0.16 * np.exp(-((t - 0.97) / 0.05) ** 2))
        bentuk = halus(0.012, -0.012, np.abs(X) - w) * (np.abs(Y) < 0.80)
        tulang = halus(0.022, 0.0, np.abs(X)) * halus(0.9, 0.5, t)
        nada = 0.62 + 0.38 * halus(-0.2, 0.25, X * (1 if math.cos(a) > 0 else -1) + 0.15 * urat)
        hasil.append(jaga_tepi(kecilkan(np.clip(bentuk * (nada - 0.32 * tulang), 0, 1), sisi)))
    return hasil


def asap(sisi, benih, bingkai=16):
    """Asap bergaya gambar tangan: gumpalan bulat dua nada yang pecah, bukan memudar.

    Kembalian (alfa, terang). Terang hanya berisi sisi yang kena cahaya dari kiri atas.
    """
    r = acak(benih, "asap")
    n = sisi * 2
    x, y = kisi(n)
    K = 34
    sud, awal = r.random(K) * TAU, r.random(K)
    jauh, depan = r.uniform(0.14, 0.62, K), r.random(K)
    besar = (0.40 - 0.36 * jauh) * r.uniform(0.75, 1.25, K)  # gumpal pinggir lebih kecil
    d1, _ = sel((x + 1) / 2 % 1, (y + 1) / 2 % 1, 5, r)
    kasar = fbm((x + 1) / 2 % 1, (y + 1) / 2 % 1, 3, r, 2)
    alfa, terang = [], []
    for i in range(bingkai):
        f = i / (bingkai - 1)
        mekar = 1 - (1 - f) ** 3.2
        h = np.zeros_like(x)
        cahaya = np.zeros_like(x)
        for k in range(K):
            cx = math.cos(sud[k]) * jauh[k] * (0.25 + 0.95 * mekar)
            cy = math.sin(sud[k]) * jauh[k] * 0.72 * (0.25 + 0.95 * mekar) - 0.16 * f
            R = besar[k] * (0.45 + 0.85 * mekar) * (1 - 0.55 * max(0, f - 0.35 - 0.3 * awal[k]))
            # bola yang paling dekat ke mata menang, jadi gumpalnya terlihat bertumpuk
            b = np.sqrt(np.clip(R * R - (x - cx) ** 2 - (y - cy) ** 2, 0, None))
            z = b + 0.10 * depan[k]
            menang = (z > h) & (z > 0.10 * depan[k])
            h = np.where(menang, z, h)
            cahaya = np.where(menang, (-(x - cx) * 0.42 - (y - cy) * 0.74 + b * 0.52) / R, cahaya)
        makan = -0.12 + 1.05 * max(0, f - 0.22) / 0.78      # gigitan membuka seiring umur
        tahan = (h * 2.6).clip(0, 1) ** 0.6 + 0.30 * kasar - 0.16 * (d1 < 0.34)
        a = halus(makan - 0.02, makan + 0.03, tahan - 0.05) * (h > 0)
        alfa.append(jaga_tepi(kecilkan(a, sisi)))
        terang.append(kecilkan(a * halus(0.60, 0.63, cahaya + 0.10 * kasar), sisi))
    return alfa, terang


def retak(n, benih, cabang=9):
    """Retakan lantai: garis patah yang menipis, bercabang, dengan beberapa busur penghubung."""
    r = acak(benih, "retak")
    k = n * 2
    im = Image.new("L", (k, k), 0)
    d = ImageDraw.Draw(im)
    c = k / 2

    def jalan(p, a, panjang, tebal, dalam):
        langkah = max(3, int(panjang / (0.062 * k)))
        ttk = [p]
        for i in range(langkah):
            a_ = a + r.normal(0, 0.46)  # patah tajam di sekitar arah induknya, tidak meliuk
            L = panjang / langkah * r.uniform(0.6, 1.4)
            p = (p[0] + math.cos(a_) * L, p[1] + math.sin(a_) * L)
            ttk.append(p)
            if dalam and r.random() < 0.42:
                jalan(p, a_ + r.choice([-1, 1]) * r.uniform(0.45, 1.05), panjang * (1 - i / langkah) * r.uniform(0.35, 0.65), tebal * 0.55, dalam - 1)
        goresan(d, ttk, np.linspace(tebal, 0.5, len(ttk)) * r.uniform(0.55, 1.4, len(ttk)))

    for i in range(cabang):
        a = (i + r.uniform(-0.28, 0.28)) / cabang * TAU
        jalan((c, c), a, k * 0.46 * r.uniform(0.62, 1.0), k * 0.019, 2)
    for _ in range(7):
        R, a0 = k * r.uniform(0.10, 0.30), r.random() * TAU
        t = np.linspace(0, r.uniform(0.35, 0.8), 7)
        ttk = np.stack([c + np.cos(a0 + t) * R + r.normal(0, k * 0.004, 7), c + np.sin(a0 + t) * R + r.normal(0, k * 0.004, 7)], 1)
        goresan(d, ttk, k * 0.005 * np.sin(np.pi * np.linspace(0.05, 0.95, 7)))
    R = np.hypot(*kisi(n))
    return kecilkan(np.asarray(im, np.float32) / 255, n) * halus(0.99, 0.90, R)


def petir(sisi, benih, bingkai=16):
    """Petir tegak: tiap bingkai jalurnya baru, tiga tebal, dua bingkai terakhir putus-putus."""
    hasil = []
    n = sisi * 3
    for i in range(bingkai):
        r = acak(benih, "petir", i // 2 if i < 12 else i)
        im = Image.new("L", (n, n), 0)
        d = ImageDraw.Draw(im)

        def jalur(a, b, goyang, tingkat):
            t = [np.array(a, float), np.array(b, float)]
            for _ in range(tingkat):
                baru = [t[0]]
                for p, q in zip(t[:-1], t[1:]):
                    tegak = np.array([-(q - p)[1], (q - p)[0]])
                    baru += [(p + q) / 2 + tegak * r.normal(0, goyang), q]
                t = baru
            return np.array(t)

        utama = jalur((n * r.uniform(0.42, 0.58), n * 0.03), (n * r.uniform(0.44, 0.56), n * 0.97), 0.16, 6)
        tebal = n * 0.022 * (1 if i < 3 else 0.62 if i < 9 else 0.34)
        ujung2 = np.clip(np.minimum(np.linspace(0, 9, len(utama)), np.linspace(9, 0, len(utama))), 0.08, 1)
        goresan(d, utama, tebal * r.uniform(0.55, 1.35, len(utama)) * ujung2)
        for _ in range(int(r.integers(3, 6))):
            j = int(r.integers(6, len(utama) - 16))
            ar = utama[j + 6] - utama[j]
            sb = math.atan2(ar[1], ar[0]) + r.choice([-1, 1]) * r.uniform(0.35, 0.9)
            pj = n * r.uniform(0.12, 0.30)
            ujung = (np.clip(utama[j][0] + math.cos(sb) * pj, n * 0.05, n * 0.95), min(n * 0.96, utama[j][1] + math.sin(sb) * pj))
            cb = jalur(utama[j], ujung, 0.17, 4)
            goresan(d, cb, np.linspace(tebal * 0.55, 0.5, len(cb)))
        a = np.asarray(im, np.float32) / 255
        if i >= bingkai - 4:
            yy = np.arange(n) / n
            a = a * (perlin(yy * 14, yy * 0 + 0.3 + i, 14, r) > -0.12 + 0.18 * (i - bingkai + 4))[:, None]
        hasil.append(jaga_tepi(kecilkan(np.maximum(a, 0.42 * kabur(a, n * 0.012)), sisi)))
    return hasil


def tiang(lebar, tinggi, benih):
    """Isi sinar atau tiang cahaya. Bersambung atas ke bawah supaya bisa digeser terus."""
    n, m = lebar * 2, tinggi * 2
    v, u = np.mgrid[0:m, 0:n].astype(np.float32)
    v, x = v / m, (u + 0.5) / n * 2 - 1
    r = acak(benih, "tiang")
    goyang = 0.10 * perlin(v * 4, v * 0 + 0.4, 4, r)
    a = 0.85 * np.exp(-((x + goyang * 0.3) / 0.16) ** 2)
    serat = fbm((x + 1) / 2 * 0.98, v, 6, r, 3)
    a += 0.55 * halus(0.12, 0.42, serat + 0.35 - np.abs(x) * 0.65) * np.exp(-(x / 0.52) ** 2)
    for _ in range(5):
        fasa, jar, tebal = r.random() * TAU, r.uniform(0.18, 0.55), r.uniform(0.008, 0.022)
        a += 0.8 * np.exp(-((x - jar * np.sin(v * TAU + fasa)) / tebal) ** 2) * (0.35 + 0.65 * (np.cos(v * TAU + fasa) > 0))
    return kecilkan(np.clip(a * halus(1.0, 0.72, np.abs(x)), 0, 1), (lebar, tinggi))


def garis_cepat(W, H, benih, macam="pancar", arah=0.0):
    """Garis cepat tembus pandang untuk lapisan layar. Tengahnya sengaja kosong."""
    r = acak(benih, "garis", macam)
    im = Image.new("L", (W * 2, H * 2), 0)
    d = ImageDraw.Draw(im)
    if macam == "pancar":
        _garis_pancar(d, W * 2, H * 2, (W, H), r, 130, min(W, H) * 0.95, math.hypot(W, H) * 1.35, min(W, H) * 0.035)
    else:
        for _ in range(60):
            y0, x0 = r.random() * H * 2, r.random() * W * 2
            pj = W * r.uniform(0.3, 1.6)
            t = np.linspace(0, 1, 12)
            ttk = np.stack([x0 + math.cos(arah) * pj * t, y0 + math.sin(arah) * pj * t], 1)
            goresan(d, ttk, H * r.uniform(0.002, 0.016) * np.sin(np.pi * t**1.7))
    return kecilkan(np.asarray(im, np.float32) / 255, (W, H))


def derau(n, benih, macam):
    y, x = np.mgrid[0:n, 0:n].astype(np.float32) / n
    r = acak(benih, "derau", macam)
    if macam == "awan":
        h = fbm(x, y, 4, r, 5) * 0.8 + 0.5
    elif macam == "sel":
        d1, d2 = sel(x, y, 8, r)
        h = np.clip((d2 - d1) * 1.4, 0, 1)
    elif macam == "serat":
        h = fbm(x, y, 3, r, 2) * 0.35 + perlin(x * 48, y * 3, 48, r) * 0.55 + 0.5
    elif macam == "aliran":  # gumpal yang ditekuk oleh derau lain
        a, b = fbm(x, y, 3, r, 3), fbm(x, y, 3, r, 3)
        h = fbm((x + 0.22 * a) % 1, (y + 0.22 * b) % 1, 4, r, 5) * 0.95 + 0.5
    else:
        raise ValueError(macam)
    lo, hi = np.percentile(h, (0.5, 99.5))
    return np.clip((h - lo) / (hi - lo), 0, 1)


# ---------- keluaran ----------

def warna_hex(s):
    s = s.lstrip("#")
    if len(s) != 6:
        raise ValueError(f"warna '{s}' harus enam angka hex")
    return tuple(int(s[i:i + 2], 16) / 255 for i in (0, 2, 4))


JENIS = ("tinta", "tebasan", "kilau", "cincin", "spiral", "segel", "serpih", "kelopak", "asap",
         "retak", "petir", "tiang", "garis", "derau")


def lukis(jenis, sisi, benih, warna, aksen, jumlah_tinta=8, ukuran_tinta=(1280, 720), siluet=None, fps=30):
    """Kembalikan daftar (nama berkas, gambar PIL, keterangan)."""
    L4 = {"kolom": 4, "baris": 4, "bingkai": 16}
    s4 = sisi // 4
    if jenis == "tinta":
        W, H = ukuran_tinta
        b = tinta(W, H, jumlah_tinta, benih, warna, aksen, siluet=siluet)
        k = kilat_wcag(b, fps)
        return [(f"tinta_{i:02d}.png", Image.fromarray((g * 255).astype(np.uint8)),
                 {"keluarga": "tinta", "urutan": i, "tahan_bingkai": 2 if i in (1, len(b)) else 1, "campur": "tutup layar"})
                for i, g in enumerate(b, 1)], {"kilat_per_detik": k}
    if jenis == "tebasan":
        lp = tebasan(s4, benih)
        ket = {"keluarga": "benda", **L4, "fps": 30, "pusat": "tengah bingkai, busur dilihat miring"}
        return [(f"tebasan_{k}.png", ke_gambar(lembar_animasi(v)),
                 {**ket, "campur": {"inti": "tambah", "badan": "alfa", "gelap": "alfa, di belakang, warna paling dalam"}[k]})
                for k, v in lp.items()] + [("tebasan_pita.png", ke_gambar(pita_tebasan(sisi, sisi // 4, benih)),
                                            {"keluarga": "benda", "campur": "alfa atau tambah", "arah": "u dari ekor ke kepala, v dari tepi luar ke dalam"})], {}
    if jenis == "kilau":
        return [("kilau_empat.png", ke_gambar(kilau_empat(sisi // 2)), {"keluarga": "cahaya", "campur": "tambah", "umur": "0,1 sampai 0,3 detik"}),
                ("kilau_datar.png", ke_gambar(kilau_datar(sisi, sisi // 8)), {"keluarga": "cahaya", "campur": "tambah"}),
                ("pijar.png", ke_gambar(pijar(sisi // 4)), {"keluarga": "cahaya", "campur": "tambah"}),
                ("percik.png", ke_gambar(percik(sisi // 2, sisi // 16)), {"keluarga": "cahaya", "campur": "tambah", "arah": "kepala di kanan"})], {}
    if jenis == "cincin":
        return [("cincin_kejut.png", ke_gambar(kecilkan(cincin_kejut(sisi * 2, benih), sisi)), {"keluarga": "benda", "campur": "tambah atau alfa", "gerak": "membesar cepat lalu melambat"}),
                ("cincin_patah.png", ke_gambar(kecilkan(cincin_patah(sisi * 2, benih), sisi)), {"keluarga": "benda", "campur": "tambah", "gerak": "berputar pelan, tiap cincin beda arah kalau dipisah"})], {}
    if jenis == "spiral":
        return [("spiral.png", ke_gambar(kecilkan(spiral(sisi * 2, benih), sisi)), {"keluarga": "benda", "campur": "tambah", "letak": "rata di lantai"})], {}
    if jenis == "segel":
        return [("segel.png", ke_gambar(segel(sisi, benih)), {"keluarga": "benda", "campur": "tambah", "letak": "rata di lantai atau menghadap kamera"})], {}
    if jenis in ("serpih", "kelopak"):
        f = {"serpih": serpih, "kelopak": kelopak}[jenis]
        return [(f"{jenis}.png", ke_gambar(lembar_animasi(f(s4, benih))),
                 {"keluarga": "benda", **L4, "campur": "alfa", "pakai": "satu bingkai acak per serpih" if jenis == "serpih" else "diputar 12 sampai 18 fps, mulai dari bingkai acak"})], {}
    if jenis == "asap":
        a, t = asap(s4, benih)
        return [("asap.png", ke_gambar(lembar_animasi(a)), {"keluarga": "benda", **L4, "fps": 12, "campur": "alfa"}),
                ("asap_terang.png", ke_gambar(lembar_animasi(t)), {"keluarga": "benda", **L4, "fps": 12, "campur": "alfa di atas asap.png dengan warna lebih terang"})], {}
    if jenis == "retak":
        return [("retak.png", ke_gambar(retak(sisi, benih)), {"keluarga": "benda", "campur": "alfa untuk celah, tambah untuk nyala di dalamnya", "letak": "rata di lantai"})], {}
    if jenis == "petir":
        return [("petir.png", ke_gambar(lembar_animasi(petir(s4, benih))), {"keluarga": "benda", **L4, "fps": 30, "campur": "tambah"})], {}
    if jenis == "tiang":
        return [("tiang.png", ke_gambar(tiang(sisi // 4, sisi, benih)), {"keluarga": "cahaya", "campur": "tambah", "gerak": "geser v terus, bersambung atas bawah"})], {}
    if jenis == "garis":
        W, H = ukuran_tinta
        return [("garis_pancar.png", ke_gambar(garis_cepat(W, H, benih)), {"keluarga": "tinta", "campur": "alfa di atas layar", "umur": "2 sampai 4 bingkai"}),
                ("garis_arah.png", ke_gambar(garis_cepat(W, H, benih, "arah", -0.35)), {"keluarga": "tinta", "campur": "alfa di atas layar"})], {}
    if jenis == "derau":
        return [(f"derau_{m}.png", Image.fromarray((derau(sisi // 2, benih, m) * 255).astype(np.uint8)),
                 {"keluarga": "bahan", "pakai": "ambang kikis, pembelok, atau topeng", "bersambung": True}) for m in ("awan", "sel", "serat", "aliran")], {}
    raise ValueError(f"jenis '{jenis}' tidak dikenal, pilih dari {', '.join(JENIS)}")


def periksa_gambar(nama, im, ket):
    """Kesalahan yang sering lolos: bingkai kosong, tepi terpotong, tidak ada bagian penuh."""
    masalah = []
    if im.mode != "RGBA":
        return masalah
    a = np.asarray(im.getchannel("A"), np.float32) / 255
    if a.max() < 0.5:
        masalah.append(f"{nama}: tidak ada bagian yang benar-benar terlihat")
    k, b = ket.get("kolom", 1), ket.get("baris", 1)
    h, w = a.shape[0] // b, a.shape[1] // k
    n = ket.get("bingkai", 1)
    kosong = [i + 1 for i in range(n) if a[i // k * h:(i // k + 1) * h, i % k * w:(i % k + 1) * w].max() < 0.08]
    ekor = len([i for i in kosong if all(j in kosong for j in range(i, n + 1))])
    if len(kosong) > ekor or ekor > n // 4:  # beberapa bingkai terakhir boleh sudah habis
        masalah.append(f"{nama}: bingkai {kosong} kosong")
    if "kolom" in ket:
        for i in range(ket["bingkai"]):
            q = a[i // k * h:(i // k + 1) * h, i % k * w:(i % k + 1) * w]
            if max(q[0].max(), q[-1].max(), q[:, 0].max(), q[:, -1].max()) > 0.02:
                masalah.append(f"{nama}: bingkai {i + 1} menyentuh tepi")
                break
    return masalah


def lembar_lihat(hasil, warna, jalur, lebar=1600):
    """Semua hasil di atas latar gelap, supaya bisa dilihat sekali buka."""
    petak, jarak = 380, 14
    kol = (lebar - jarak) // (petak + jarak)
    baris = math.ceil(len(hasil) / kol)
    im = Image.new("RGB", (lebar, jarak + baris * (petak + jarak + 20)), "#12151b")
    d = ImageDraw.Draw(im)
    for i, (nama, g, _) in enumerate(hasil):
        y, x = divmod(i, kol)
        X, Y = jarak + x * (petak + jarak), jarak + y * (petak + jarak + 20)
        kecil = g.copy()
        kecil.thumbnail((petak, petak), Image.LANCZOS)
        d.rectangle([X, Y, X + petak, Y + petak], fill="#1c212a")
        ox, oy = X + (petak - kecil.width) // 2, Y + (petak - kecil.height) // 2
        if kecil.mode == "RGBA":
            isi = Image.new("RGB", kecil.size, tuple(int(c * 255) for c in warna))
            im.paste(isi, (ox, oy), kecil.getchannel("A"))
        else:
            im.paste(kecil.convert("RGB"), (ox, oy))
        d.text((X + 4, Y + petak + 4), nama, fill="#aab4c2")
    im.save(jalur)


def main(argv=None):
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("jenis", help="semua, atau beberapa dipisah koma: " + ", ".join(JENIS))
    ap.add_argument("--out", type=Path, required=True)
    ap.add_argument("--benih", type=int, default=7, help="angka acak, ganti untuk bentuk lain yang sekeluarga")
    ap.add_argument("--sisi", type=int, default=1024, choices=(256, 512, 1024, 2048))
    ap.add_argument("--warna", default="#5fc8ff", help="warna efek, untuk tinta dan lembar.png")
    ap.add_argument("--aksen", default="#ff5a92")
    ap.add_argument("--jumlah", type=int, default=8, help="banyaknya gambar tinta, 3 sampai 12")
    ap.add_argument("--layar", default="1280x720", help="ukuran gambar tinta dan garis")
    ap.add_argument("--fps", type=int, default=30, help="untuk menghitung kilat gambar tinta")
    ap.add_argument("--siluet", type=Path, help="PNG tembus pandang tokohmu, supaya tetap terbaca di gambar tinta")
    a = ap.parse_args(argv)
    try:
        jenis = JENIS if a.jenis == "semua" else tuple(j.strip() for j in a.jenis.split(",") if j.strip())
        asing = [j for j in jenis if j not in JENIS]
        if asing or not jenis:
            raise ValueError(f"jenis {asing or 'kosong'} tidak dikenal, pilih dari {', '.join(JENIS)}")
        if not 3 <= a.jumlah <= 12:
            raise ValueError("--jumlah harus 3 sampai 12")
        W, H = (int(v) for v in a.layar.lower().split("x"))
        if not (160 <= W <= 3840 and 90 <= H <= 2160):
            raise ValueError("--layar di luar 160x90 sampai 3840x2160")
        warna, aksen = warna_hex(a.warna), warna_hex(a.aksen)
        siluet = None
        if a.siluet:
            s = Image.open(a.siluet).convert("RGBA").getchannel("A")
            s.thumbnail((W, int(H * 0.8)))
            dasar = Image.new("L", (W, H), 0)
            dasar.paste(s, ((W - s.width) // 2, H - s.height))
            siluet = [np.asarray(dasar, np.float32) / 255]
    except (ValueError, OSError) as e:
        print(f"Gagal: {e}", file=sys.stderr)
        return 2
    a.out.mkdir(parents=True, exist_ok=True)
    semua, daftar, masalah = [], {}, []
    for j in jenis:
        hasil, lain = lukis(j, a.sisi, a.benih, warna, aksen, a.jumlah, (W, H), siluet, a.fps)
        for nama, im, ket in hasil:
            im.save(a.out / nama)
            daftar[nama] = {"ukuran": list(im.size), **ket}
            masalah += periksa_gambar(nama, im, ket)
        if "kilat_per_detik" in lain:
            print(f"Tinta: {a.jumlah} gambar, {lain['kilat_per_detik']:g} kilat per detik (batas aman 3)")
            if lain["kilat_per_detik"] > 3:
                masalah.append("tinta: kilatnya lebih dari 3 per detik")
            if merah_jenuh(warna) or merah_jenuh(aksen):
                masalah.append("tinta: merahnya jenuh. Layar penuh merah jenuh punya batas kilat sendiri, geser ke jingga atau merah jambu")
        semua += hasil
    (a.out / "daftar.json").write_text(json.dumps({"benih": a.benih, "berkas": daftar}, ensure_ascii=False, indent=2), encoding="utf-8")
    lembar_lihat(semua, warna, a.out / "lembar.png")
    print(f"Jadi: {len(daftar)} berkas di {a.out}. Lihat lembar.png dulu sebelum dipasang.")
    for m in masalah:
        print("Periksa:", m, file=sys.stderr)
    return 1 if masalah else 0


if __name__ == "__main__":
    sys.exit(main())
