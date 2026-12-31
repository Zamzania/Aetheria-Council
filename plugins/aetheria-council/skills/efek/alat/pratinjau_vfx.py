#!/usr/bin/env python3
"""Merender lembar ketukan jadi video pratinjau, supaya waktunya bisa dilihat sebelum dibuat di mesin.

Pemakaian:
    python pratinjau_vfx.py ketukan.json --out folder [--suara pandu.wav]
        [--warna "#5fc8ff"] [--aksen "#ff5a92"] [--ukuran 640x360] [--fps 30]

Hasil: pratinjau.mp4 (atau pratinjau.gif kalau ffmpeg tidak ada), lembar.png berisi
bingkai di sekitar tiap ketukan, dan ukuran.json. Panggung dan tokohnya sengaja polos:
yang dinilai urutan, bentuk, dan terangnya. Butuh numpy dan Pillow.

Kolom "kelas" (ringan, berat, skill, ultimate), "panggung" (dunia, ruang), "rupa" tiap
ketukan, dan "lapisan" buatanmu sendiri dijelaskan di referensi/lembar-ketukan.md.
"""
from __future__ import annotations

import argparse
import json
import math
import shutil
import subprocess
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

sys.path.insert(0, str(Path(__file__).resolve().parent))
import lukis_vfx as L  # noqa: E402
from rakit_sfx import KELAS, RUPA, periksa  # noqa: E402

LUMA = np.array([0.2126, 0.7152, 0.0722], np.float32)


# ---------- waktu ----------

def kurva(nama, u):
    u = min(1.0, max(0.0, u))
    return {"cepat": 1 - (1 - u) ** 4, "meledak": 1 - 2 ** (-10 * u) if u < 1 else 1.0,
            "lambat": u**3, "rata": u, "lunak": u * u * (3 - 2 * u)}[nama]


def umur_terang(u, serang=0.06):
    """Puncak di awal, lalu turun. Bukan memudar rata."""
    return u / serang if u < serang else (1 - (u - serang) / (1 - serang)) ** 2.2


# ---------- bahan ----------

class Bahan:
    """Gambar dari lukis_vfx, dibuat sekali dan dipakai berkali-kali."""

    def __init__(self, benih, sisi=512):
        self.benih, self.sisi, self.isi = benih, sisi, {}

    def __call__(self, nama):
        if nama not in self.isi:
            self.isi[nama] = self._buat(nama)
        return self.isi[nama]

    def _buat(self, nama):
        b, s = self.benih, self.sisi
        if Path(nama).suffix.lower() == ".png":
            im = Image.open(nama).convert("RGBA")
            return np.asarray(im.getchannel("A"), np.float32) / 255
        if nama.startswith("tebasan_"):
            for k, v in L.tebasan(192, b).items():
                self.isi[f"tebasan_{k}"] = v
            return self.isi[nama]
        if nama.startswith("asap"):
            self.isi["asap"], self.isi["asap_terang"] = L.asap(160, b)
            return self.isi[nama]
        buat = {"kilau_empat": lambda: L.kilau_empat(s), "kilau_datar": lambda: L.kilau_datar(s * 2, s // 4),
                "pijar": lambda: L.pijar(s // 2), "percik": lambda: L.percik(s // 2, s // 16),
                "cincin_kejut": lambda: L.kecilkan(L.cincin_kejut(s * 2, b), s), "cincin_patah": lambda: L.kecilkan(L.cincin_patah(s * 2, b), s),
                "spiral": lambda: L.kecilkan(L.spiral(s * 2, b), s), "segel": lambda: L.segel(s, b), "retak": lambda: L.retak(s, b),
                "serpih": lambda: L.serpih(96, b), "kelopak": lambda: L.kelopak(96, b), "petir": lambda: L.petir(192, b),
                "tiang": lambda: L.tiang(s // 4, s, b)}
        if nama not in buat:
            raise ValueError(f"gambar '{nama}' tidak dikenal. Pakai nama dari lukis_vfx.py atau berkas PNG")
        return buat[nama]()


class Kanvas:
    """Bidang gambar terang linear. Nilai di atas 1 boleh, nanti diratakan seperti kamera."""

    def __init__(self, W, H):
        self.W, self.H = W, H
        self.a = np.zeros((H, W, 3), np.float32)

    def tempel(self, tekstur, x, y, besar, warna, terang=1.0, putar=0.0, pipih=1.0, campur="tambah", batas=0.0):
        """x, y 0..1 di layar. `besar` = lebar terhadap tinggi layar. `pipih` < 1 untuk rata di lantai,
        dan `batas` memotongnya di garis ufuk."""
        if terang <= 0.002 or besar <= 0.002:
            return
        h, w = tekstur.shape
        sk = besar * self.H / w
        c, s = math.cos(putar), math.sin(putar)
        X, Y = x * self.W, y * self.H
        # layar ke tekstur: geser, tegakkan kembali yang pipih, putar balik, kecilkan
        A = (c / sk, s / (sk * pipih), 0, -s / sk, c / (sk * pipih), 0)
        # hanya hitung kotak yang tersentuh gambar ini
        rx, ry = (abs(c) * w + abs(s) * h) * sk / 2 + 1, (abs(s) * w + abs(c) * h) * sk * pipih / 2 + 1
        x0, x1 = max(0, int(X - rx)), min(self.W, int(X + rx) + 1)
        y0, y1 = max(0, int(Y - ry), int(batas * self.H)), min(self.H, int(Y + ry) + 1)
        if x0 >= x1 or y0 >= y1:
            return
        A = (A[0], A[1], w / 2 + A[0] * (x0 - X) + A[1] * (y0 - Y), A[3], A[4], h / 2 + A[3] * (x0 - X) + A[4] * (y0 - Y))
        t = np.asarray(Image.fromarray(tekstur.astype(np.float32), "F").transform((x1 - x0, y1 - y0), Image.AFFINE, A, Image.BILINEAR))
        if batas:  # memudar mendekati ufuk
            t = t * np.clip((np.arange(y0, y1) / self.H - batas) / 0.05, 0, 1)[:, None]
        t, warna = t[..., None], np.asarray(warna, np.float32)
        bidang = self.a[y0:y1, x0:x1]
        if campur == "tambah":
            bidang += t * warna * terang
        else:
            t = np.clip(t * min(1.0, terang), 0, 1)
            bidang[:] = bidang * (1 - t) + warna * t


def besarkan(a, k, pusat):
    """Perbesar bidang di sekitar satu titik. a: HxWx3."""
    H, W, _ = a.shape
    X, Y = pusat[0] * W, pusat[1] * H
    A = (1 / k, 0, X - X / k, 0, 1 / k, Y - Y / k)
    return np.stack([np.asarray(Image.fromarray(a[..., i], "F").transform((W, H), Image.AFFINE, A, Image.BILINEAR)) for i in range(3)], 2)


def jadi_layar(a, pajanan, pusat, buram=0.0, pecah=0.0, geser=(0, 0), zoom=1.0):
    """Efek lensa lalu perataan terang. Urutannya: gerak kamera, buram pancar, pecah warna, pendar, kurva."""
    H, W, _ = a.shape
    if zoom != 1 or geser != (0, 0):
        a = besarkan(a, max(zoom, 1.0) + 2 * max(abs(geser[0]) / W, abs(geser[1]) / H), pusat)
        a = np.roll(a, (int(round(geser[1])), int(round(geser[0]))), (0, 1))
    if buram > 0.004:
        a = sum(besarkan(a, 1 + buram * i / 7, pusat) for i in range(8)) / 8
    if pecah > 0.0008:
        m, b = besarkan(a, 1 + pecah, pusat), besarkan(a, 1 + pecah * 0.5, pusat)
        a = np.stack([m[..., 0], b[..., 1], a[..., 2]], 2)
    a = a * pajanan
    lebih = np.clip(a - 0.9, 0, 6)
    if lebih.max() > 0:
        k = max(2, H // 90)
        kecil = lebih[: H // k * k, : W // k * k].reshape(H // k, k, W // k, k, 3).mean((1, 3))
        pendar = np.stack([np.asarray(Image.fromarray(np.clip(kecil[..., i] * 40, 0, 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(4))
                                      .resize((W, H), Image.BICUBIC), np.float32) / 40 for i in range(3)], 2)
        a = a + 0.55 * pendar
    a = 1 - np.exp(-a * 1.25)
    y, x = np.mgrid[0:H, 0:W].astype(np.float32)
    a = a * (1 - 0.35 * np.clip(np.hypot(x / W - 0.5, y / H - 0.5) * 1.5, 0, 1) ** 2.4)[..., None]
    return np.clip(a, 0, 1) ** (1 / 1.7)


# ---------- panggung polos ----------

def panggung(W, H, benih):
    """Latar netral dengan lantai, supaya ukuran, letak, dan cahaya ke lantai bisa dinilai."""
    y, x = np.mgrid[0:H, 0:W].astype(np.float32)
    v, u = y / H, x / W
    ufuk = 0.60
    langit = np.stack([0.050 + 0.055 * v, 0.060 + 0.070 * v, 0.095 + 0.090 * v], 2)
    r = L.acak(benih, "panggung")
    awan = L.fbm(u * 0.9, v * 0.9, 3, r, 4)[..., None]
    langit = langit * (1 + 0.55 * awan)
    dalam = 1 / np.maximum(v - ufuk + 0.02, 1e-3)
    lx, lz = (u - 0.5) * dalam * 1.3, dalam * 0.55
    garis = np.minimum(np.abs((lx * 1.6) % 1 - 0.5), np.abs((lz * 1.6) % 1 - 0.5))
    ubin = 0.72 + 0.28 * L.halus(0.47, 0.44, 0.5 - garis + 0.44 - 0.44)
    lantai = np.stack([0.105 * ubin, 0.112 * ubin, 0.135 * ubin], 2) * (0.45 + 0.75 * np.clip((v - ufuk) / 0.4, 0, 1))[..., None]
    a = np.where((v > ufuk)[..., None], lantai, langit)
    im = Image.new("L", (W, H), 0)
    d = ImageDraw.Draw(im)
    for cx, lb, atas in ((0.06, 0.05, 0.10), (0.20, 0.03, 0.28), (0.90, 0.055, 0.05), (0.76, 0.026, 0.30)):
        d.polygon([((cx - lb) * W, H * (ufuk + 0.03)), ((cx - lb * 0.85) * W, atas * H), ((cx + lb * 0.7) * W, (atas + 0.05) * H), ((cx + lb) * W, H * (ufuk + 0.03))], fill=255)
    t = np.asarray(im, np.float32)[..., None] / 255
    return (a * (1 - t) + np.array([0.030, 0.034, 0.050], np.float32) * t).astype(np.float32), ufuk


def tokoh(W, H, x, kaki, tinggi, hadap=1, condong=0.0):
    """Siluet orang polos: kepala, badan, jubah, dan satu tangan. Bukan tokoh siapa pun."""
    im = Image.new("L", (W * 2, H * 2), 0)
    d = ImageDraw.Draw(im)
    t = tinggi * H * 2

    def p(a, b):
        return x * W * 2 + (a + condong * (1 - b)) * t * hadap, kaki * H * 2 - (1 - b) * t

    d.ellipse([*map(min, zip(p(-0.075, 0.00), p(0.075, 0.00))), *map(max, zip(p(-0.075, 0.17), p(0.075, 0.17)))], fill=255)
    d.polygon([p(-0.03, 0.14), p(0.05, 0.15), p(0.14, 0.24), p(0.10, 0.52), p(0.13, 0.98), p(0.05, 0.99), p(0.015, 0.62), p(-0.05, 0.99), p(-0.13, 0.98), p(-0.09, 0.50), p(-0.13, 0.24)], fill=255)
    d.polygon([p(-0.10, 0.22), p(-0.20, 0.48), p(-0.36, 0.86), p(-0.22, 0.80), p(-0.17, 0.92), p(-0.06, 0.60)], fill=255)
    d.line([p(0.11, 0.26), p(0.24, 0.36), p(0.38, 0.30)], fill=255, width=max(2, int(t * 0.055)), joint="curve")
    return L.kecilkan(np.asarray(im, np.float32) / 255, (W, H))


# ---------- adegan ----------

class Adegan:
    def __init__(self, data, ketukan, W, H, fps, benih, warna, aksen):
        self.d, self.k, self.W, self.H, self.fps, self.benih = data, ketukan, W, H, fps, benih
        lin = lambda c: np.array([v**2.0 for v in c], np.float32)
        self.badan, self.aksen = lin(warna), lin(aksen)
        self.inti = 0.72 + 0.28 * self.badan / self.badan.max()
        self.dalam = self.badan * np.array([0.10, 0.12, 0.30], np.float32) * 0.6 + 0.004
        self.hex, self.hex2 = warna, aksen
        self.b = Bahan(benih)
        self.latar, self.ufuk = panggung(W, H, benih)
        self.asal, self.target = (0.27, 0.66), (0.63, 0.62)
        self.kaki = 0.86
        self.siluet = tokoh(W, H, 0.24, self.kaki, 0.40), tokoh(W, H, 0.66, 0.82, 0.34, -1, -0.03)
        self.puncak = next(k for k in ketukan if k["kuat"] == 1)
        self.r = L.acak(benih, "adegan")
        self.butir = {}
        P = self.puncak
        self.kelas = data.get("kelas", "ultimate")
        self.besar = {"ringan": 0.34, "berat": 0.55, "skill": 0.75, "ultimate": 1.0}[self.kelas]
        self.lama_tinta = P["tinta"] if P["tinta"] is not None else (5 / 30 if self.kelas == "ultimate" else 0)
        self.ruang = self._ruang_lain() if data.get("panggung") == "ruang" else None
        n = max(0, int(round(self.lama_tinta * fps)))
        sil = list(self.siluet)
        # paling cepat satu gambar per 1/30 detik. Di fps tinggi gambarnya ditahan lebih lama
        self.tahan = max(1, round(fps / 30))
        self.gbr_tinta = L.tinta(W, H, min(12, max(3, math.ceil(n / self.tahan))), benih, warna, aksen, self.target, -0.30, sil) if n else []
        self.n_tinta = n

    def warna(self, nama):
        if str(nama).startswith("#"):
            return np.array([v**2.0 for v in L.warna_hex(nama)], np.float32)
        return {"inti": self.inti, "badan": self.badan, "aksen": self.aksen, "dalam": self.dalam}[nama]

    def _ruang_lain(self):
        """Panggung ultimate di ruang lain: kabut dua warna, bintang, dan lantai air gelap."""
        W, H = self.W, self.H
        y, x = np.mgrid[0:H, 0:W].astype(np.float32)
        u, v = x / W, y / H
        r = L.acak(self.benih, "ruang")
        a, b = L.fbm(u * 0.9, v * 0.6, 3, r, 5), L.fbm(u * 0.9, v * 0.6, 4, r, 4)
        geser = np.roll(self.badan, 1) * 0.55 + self.badan * 0.45          # warna tetangga, supaya kabutnya tidak satu nada
        kabut = np.clip(a * 1.3 + 0.18, 0, 1)[..., None] ** 1.5 * self.badan * 0.20 + np.clip(b * 1.3 + 0.10, 0, 1)[..., None] ** 1.6 * geser * 0.18
        langit = kabut + np.array([0.006, 0.007, 0.018], np.float32)
        for _ in range(150):
            i, j, k = int(r.random() * H * self.ufuk), int(r.random() * W), r.random() ** 5
            langit[i, j] += self.inti * (0.10 + 1.6 * k)
        K = Kanvas(W, H)
        K.a[:] = langit
        for _ in range(9):
            K.tempel(self.b("kilau_empat"), r.random(), r.random() * 0.5, r.uniform(0.06, 0.20), self.inti, r.uniform(0.5, 1.3))
        a = K.a
        m = int(self.ufuk * H)
        cermin = a[:m][::-1][: H - m]
        riak = np.roll(cermin, 2, 1) * 0.34 * np.linspace(1, 0.25, len(cermin))[:, None, None]
        a[m: m + len(cermin)] = riak + np.array([0.004, 0.005, 0.012], np.float32)
        a[m - 1: m + 1] += self.badan * 0.35 * np.exp(-((np.arange(W) / W - 0.55) / 0.35) ** 2)[None, :, None]
        self.robek = L.fbm(u * 0.9, v * 0.9, 5, r, 4)
        return a

    def latar_kini(self, t):
        """Dunia robek terbuka dari tangan saat tarikan mulai, dan menutup lagi di akhir akibat."""
        if self.ruang is None:
            return self.latar
        buka = next((k["t"] for k in self.k if k["jenis"] == "naik"), None)
        if buka is None or t < buka:
            return self.latar
        tutup = max([k["sampai"] for k in self.k if k["jenis"] == "akibat"], default=self.puncak["t"] + 2)
        y, x = np.mgrid[0:self.H, 0:self.W].astype(np.float32)
        jar = np.hypot((x / self.W - self.asal[0] - 0.09) * self.W / self.H, y / self.H - self.asal[1] + 0.10) + 0.22 * self.robek
        if t < tutup:
            R = 2.3 * kurva("lunak", (t - buka) / 0.40)
            m = L.halus(0.02, -0.02, jar - R)
        else:
            R = 2.3 * (1 - kurva("lunak", (t - tutup) / 0.55))
            m = L.halus(0.02, -0.02, jar - R)
        tepi = np.exp(-((jar - R) / 0.022) ** 2)[..., None]
        return self.latar * (1 - m[..., None]) + self.ruang * m[..., None] + tepi * self.inti * 1.6

    def dinginkan(self, u):
        """Warna efek mendingin sepanjang umur: putih panas, badan, lalu nada dalam."""
        u = min(1.0, max(0.0, u))
        a, b, q = (self.inti, self.badan, u / 0.35) if u < 0.35 else (self.badan, self.dalam * 6, (u - 0.35) / 0.65)
        return a * (1 - q) + b * q

    # -- pajanan: dunia digelapkan dulu, baru terang --
    def pajanan(self, t):
        e = 1.0
        for k in self.k:
            if k["jenis"] == "naik" and k["t"] <= t:
                u = min(1, (t - k["t"]) / (k["sampai"] - k["t"]))
                e = 1 - 0.45 * u * self.besar
            if k["jenis"] == "hening" and k["t"] <= t:
                e = 1 - (0.45 + 0.40 * min(1, (t - k["t"]) * self.fps / 3)) * (0.35 + 0.65 * self.besar)
            if k["jenis"] == "hantam" and k["t"] <= t:
                dt = t - k["t"] - (self.lama_tinta if k["kuat"] == 1 else 0)
                if k["kuat"] == 1:
                    q = 1 - 0.40 * self.besar
                    e = q + (1 - q) * L.halus(0.3 * self.besar, 1.4 * self.besar, dt) if dt >= 0 else 0.4
                elif dt < 0.30:
                    e = min(e, 0.70 + 0.30 * dt / 0.30)
        return float(e)

    def _butir(self, kunci, n):
        if kunci not in self.butir:
            r = L.acak(self.benih, *kunci)
            self.butir[kunci] = {"a": r.random(n) * L.TAU, "v": r.uniform(0.3, 1.0, n) ** 0.8, "s": r.uniform(0.4, 1.0, n),
                                 "i": r.integers(0, 16, n), "p": r.uniform(-1, 1, n), "u": r.uniform(0.55, 1.0, n)}
        return self.butir[kunci]

    def lapisan_sendiri(self, K, k, t):
        for i, l in enumerate(k["lapisan"]):
            mulai, umur = k["t"] + float(l.get("t", 0)), float(l.get("umur", 0.4))
            u = (t - mulai) / umur
            if not 0 <= u < 1:
                continue
            g, n = self.b(l["gambar"]), min(60, max(1, int(l.get("jumlah", 1))))
            q = kurva(l.get("kurva", "cepat"), u)
            b0, b1 = l.get("besar", [0.2, 0.6])
            p0, p1 = l.get("putar", [0, 0])
            datar, campur = bool(l.get("datar")), l.get("campur", "tambah")
            terang = float(l.get("terang", 2.0)) * (umur_terang(u) if campur == "tambah" else min(1, (1 - u) * 5))
            x, y = float(l.get("x", self.target[0])), float(l.get("y", self.target[1]))
            B = self._butir((k["t"], "lapisan", i), n)
            for m in range(n):
                gm, dx, dy, besar, sudut = g, 0.0, 0.0, 1.0, 0.0
                if n > 1:  # tersebar ke luar, tiap butir punya arah, besar, dan putarannya sendiri
                    jauh = float(l.get("sebar", 0.5)) * B["v"][m] * q
                    dx, dy = math.cos(B["a"][m]) * jauh * self.H / self.W, math.sin(B["a"][m]) * jauh * (0.30 if datar else 1.0)
                    besar, sudut = B["s"][m], 180 * B["p"][m] * (1 + u)
                if isinstance(g, list):
                    gm = g[B["i"][m] % len(g)] if n > 1 else g[min(len(g) - 1, int(u * len(g)))]
                K.tempel(gm, x + dx, y + dy, (b0 + (b1 - b0) * q) * besar, self.warna(l.get("warna", "badan")), terang,
                         math.radians(p0 + (p1 - p0) * q + sudut), 0.30 if datar else 1.0, campur, self.ufuk if datar else 0.0)

    def gambar(self, t):
        """Satu bingkai. Kembalian: larik RGB 0..1 yang siap ditulis."""
        W, H, fps, P = self.W, self.H, self.fps, self.puncak
        nt = int(round(t * fps)) - int(round(P["t"] * fps))
        if 1 <= nt <= self.n_tinta:
            i = min(len(self.gbr_tinta) - 1, (nt - 1) // self.tahan)
            return self.gbr_tinta[i].astype(np.float32)
        K = Kanvas(W, H)
        K.a[:] = self.latar_kini(t)
        lewat = (nt - self.n_tinta) / fps
        if lewat >= 0 and self.besar > 0.6:  # sesudah puncak dunia sebentar memakai warna efeknya
            m = 0.75 * (1 - float(L.halus(0.4, 1.5, lewat)))
            K.a *= 1 - m + m * 1.1 * self.badan / self.badan.max()
        tx, ty = self.target
        ax, ay = self.asal
        lantai, lantai_t = 0.86, 0.82
        buram = pecah = trauma = 0.0
        zoom, kena = 1.0, 0.0
        depan = []  # digambar sesudah tokoh
        for n, k in enumerate(self.k):
            dt, s = t - round(k["t"] * fps) / fps, k["kuat"]
            j, rupa = k["jenis"], k["rupa"]
            if not k["bawaan"] or dt < (-0.30 if rupa == "panah" else -1e-6):
                continue
            if rupa == "panah" and dt < 0:
                self._panah(K, depan, 1 + dt / 0.30, s, lantai)
                continue
            if j == "pemicu" and rupa == "dash":
                if dt < 0.30:
                    self._dash(K, dt / 0.30)
            elif j == "pemicu" and rupa == "tameng":
                if dt < 1.4:
                    self._tameng(K, depan, dt, s, ax, ay, lantai)
            elif j == "pemicu" and rupa == "sembuh":
                if dt < 1.5:
                    self._sembuh(K, depan, dt, n, ax, lantai)
            elif j == "pemicu" and dt < 0.5:
                u = dt / 0.5
                depan.append(("kilau_empat", ax + 0.095, ay - 0.10, 0.30 + 0.5 * s, self.inti, 3 * umur_terang(u, 0.10), 0, 1, "tambah"))
                K.tempel(self.b("pijar"), ax, lantai, 0.9, self.badan, 0.55 * umur_terang(u, 0.1), 0, 0.28, batas=self.ufuk)
            elif j == "detak" and dt < 0.35:
                u = dt / 0.35
                depan.append(("kilau_empat", tx, ty, 0.18 + 0.5 * s, self.inti, 2.5 * umur_terang(u, 0.1), 0.0, 1, "tambah"))
                depan.append(("cincin_patah", tx, ty, 0.75 - 0.5 * kurva("cepat", u), self.badan, 1.4 * (1 - u), u + n, 1, "tambah"))
            elif j == "naik" and t < k["sampai"] + 0.04:
                u = min(1, dt / (k["sampai"] - k["t"]))
                K.tempel(self.b("segel"), tx, lantai_t, 0.25 + 0.95 * kurva("cepat", u * 1.6), self.badan, 0.9 * u**0.5, 0.9 * u, 0.30, batas=self.ufuk)
                K.tempel(self.b("pijar"), tx, lantai_t, 1.5, self.badan, 0.5 * u, 0, 0.28, batas=self.ufuk)
                B = self._butir(("naik", n), 34)
                for i in range(34):  # serpih cahaya ditarik masuk, makin cepat
                    f = (u * (1.4 + B["v"][i]) + B["u"][i] * 3) % 1
                    R = 0.62 * (1 - f**2.2) * B["s"][i] + 0.02
                    a = B["a"][i] + 1.3 * f
                    depan.append(("percik", tx + math.cos(a) * R * H / W, ty + math.sin(a) * R * 0.8, 0.05 + 0.10 * f, self.inti, 1.5 * f * u, a + math.pi, 1, "tambah"))
                depan.append(("pijar", tx, ty, 0.10 + 0.34 * u, self.inti, 1.6 * u**2 * (0.85 + 0.15 * math.sin(dt * 40)), 0, 1, "tambah"))
                zoom = 1 + 0.05 * kurva("lambat", u)
            elif j == "hening" and t < k["sampai"]:
                depan.append(("kilau_datar", tx, ty, 0.6, self.inti, 3.2, 0, 1, "tambah"))
                depan.append(("pijar", tx, ty, 0.05, self.inti, 9, 0, 1, "tambah"))
                zoom = 1.05
            elif j == "hantam" and s < 1:
                self._kena(K, depan, rupa, dt, s, n, tx, ty, lantai_t)
                self._pecah(depan, ("hantam", n), dt - 1 / 30, tx, ty, 0.25 + 0.5 * s, 14, 0.45)
                u = dt / 0.28
                if 0 <= u < 1:
                    depan.append(("kilau_empat", tx, ty, 0.35 + 0.8 * s, self.inti, 5 * s * (1 - u) ** 2, 0.5, 1, "tambah"))
                    K.tempel(self.b("pijar"), tx, lantai_t, 1.4, self.badan, 1.2 * s * (1 - u), 0, 0.28, batas=self.ufuk)
                kena = max(kena, 1 - dt * fps / 2)
                trauma = max(trauma, 0.75 * s * max(0, 1 - dt / 0.30))
                pecah = max(pecah, 0.010 * s * max(0, 1 - dt * fps / 3))
            elif j == "hantam":
                d2 = dt - self.n_tinta / fps
                if dt < 1.5 / fps:  # bingkai kena, masih berwarna: target memutih
                    kena = 1.0
                    depan.append(("kilau_empat", tx, ty, 1.7, self.inti, 5, 0, 1, "tambah"))
                    pecah = 0.012
                elif d2 >= 0:
                    q = self.besar
                    if q < 1:
                        self._kena(K, depan, rupa, dt, 0.8 + 0.2 * q, n, tx, ty, lantai_t)
                    if q > 0.4:
                        self._puncak(K, depan, d2, n, tx, ty, lantai_t)
                    else:
                        self._pecah(depan, ("hantam", n), d2, tx, ty, 0.7, 20, 0.45)
                        u = d2 / 0.24
                        if u < 1:
                            depan.append(("kilau_empat", tx, ty, 1.0, self.inti, 5 * (1 - u) ** 1.6, 0.4, 1, "tambah"))
                            K.tempel(self.b("pijar"), tx, lantai_t, 1.5, self.badan, 1.0 * (1 - u), 0, 0.28, batas=self.ufuk)
                    buram = 0.42 * q**1.5 * max(0, 1 - d2 / (0.20 * q)) ** 1.5
                    pecah = 0.022 * q * max(0, 1 - d2 / 0.30)
                    trauma = q**0.5 * max(0, 1 - d2 / (0.55 * q))
                    zoom = 1 + 0.10 * q * (1 - kurva("lunak", d2 / 0.6))
            elif j == "akibat" and t < k["sampai"]:
                B = self._butir(("akibat", n), 26)
                pj = k["sampai"] - k["t"]
                for i in range(26):  # kelopak atau debu turun, masing-masing dengan iramanya
                    f = dt / pj
                    if f > B["u"][i]:
                        continue
                    x = 0.5 + 0.62 * math.cos(B["a"][i]) * B["s"][i] + 0.05 * math.sin(dt * 2 + i) + 0.05 * dt * B["p"][i]
                    y = 0.15 + 0.75 * ((B["v"][i] + dt * 0.16 * B["s"][i]) % 1)
                    muncul = min(1, dt * 6) * min(1, (B["u"][i] - f) * 8)
                    if rupa == "bara":  # naik, berkedip, mendingin
                        depan.append(("pijar", x, 1.05 - y, 0.020 + 0.03 * B["s"][i] ** 2, self.dinginkan(f), 4 * muncul * (0.6 + 0.4 * math.sin(dt * 19 + i)), 0, 1, "tambah"))
                    elif rupa == "serpih":
                        depan.append((("serpih", int(B["i"][i])), x, 1.0 - 0.8 * y, 0.05 + 0.07 * B["s"][i] ** 3, self.badan * 1.2, muncul, dt * B["p"][i] * 1.5 + i, 1, "alfa"))
                    else:
                        depan.append((("kelopak", int(B["i"][i] + dt * 14 * B["s"][i]) % 16), x, y, 0.030 + 0.05 * B["s"][i] ** 3, self.badan * 0.8, muncul, 0, 1, "alfa"))
            elif j == "sisa" and dt < 0.9:
                u = dt / 0.9
                depan.append(("kilau_empat", tx + 0.02, lantai_t - 0.02, 0.10 + 0.12 * s, self.inti, 2.4 * umur_terang(u, 0.15), 0, 1, "tambah"))
        for k in self.k:
            if k["lapisan"]:
                self.lapisan_sendiri(K, k, t)
        # cahaya efek mengenai tepi tokoh
        for i, sil in enumerate(self.siluet):
            m = sil[..., None]
            isi = np.array([0.020, 0.023, 0.034], np.float32)
            tepi = np.clip(sil - np.roll(L.kabur(sil, 2.0), (1, 2 if i else -2), (0, 1)), 0, 1)[..., None]
            cahaya = np.clip(K.a.max() - 0.35, 0, 1.4)
            K.a = K.a * (1 - m) + isi * m + tepi * self.badan * cahaya * 1.6
            if i == 1 and kena > 0:
                K.a = K.a * (1 - m * kena) + m * kena * 1.6
        for nama, x, y, b, w, tr, a, pp, c in depan:
            g = self.b(nama) if isinstance(nama, str) else self.b(nama[0])[nama[1]]
            K.tempel(g, x, y, b, w, tr, a, pp, c)
        g = L.acak(self.benih, "guncang", int(t * fps))
        geser = tuple((g.uniform(-1, 1, 2) * trauma**2 * 0.022 * H).tolist()) if trauma > 0.05 else (0, 0)
        return jadi_layar(K.a, self.pajanan(t), self.target, buram, pecah, geser, zoom)

    def _pecah(self, depan, kunci, dt, x, y, jauh, n, umur):
        """Percikan yang melesat lalu melambat karena hambatan, jatuh sedikit, dan mati tidak serentak."""
        if dt < 0:
            return
        B = self._butir(kunci, n)
        for i in range(n):
            u = dt / (umur * B["u"][i])
            if u >= 1:
                continue
            v0, c = 5.0 * jauh * B["v"][i], 6.0
            R = math.log(1 + c * v0 * dt) / c
            v = v0 / (1 + c * v0 * dt)
            a = B["a"][i]
            depan.append(("percik", x + math.cos(a) * R * self.H / self.W, y + math.sin(a) * R + 0.35 * dt * dt,
                          0.03 + 0.05 * B["s"][i] + 0.055 * v, self.inti if i % 3 else self.aksen, 3.5 * (1 - u) ** 0.8, a, 1, "tambah"))

    def _puncak(self, K, depan, d, n, tx, ty, lantai):
        """Sesudah tinta: gelap dulu, inti kecil, cincin, tiang, serpih, asap, retak. Tidak ada yang habis bersamaan."""
        def t(g, x, y, b, *lain, **kw):
            K.tempel(g, x, y, b * skala, *lain, **kw)

        skala = self.besar
        awal_depan = len(depan)
        glow = 1 / (1 + 2.6 * d)
        t(self.b("retak"), tx, lantai, 1.35 * kurva("meledak", d / 0.12), self.dalam, 1.0, 0.4, 0.30, "alfa", self.ufuk)
        t(self.b("retak"), tx, lantai, 1.35 * kurva("meledak", d / 0.12), self.dinginkan(d / 1.6), 2.6 * glow**2 + 0.10, 0.4, 0.30, batas=self.ufuk)
        t(self.b("spiral"), tx, lantai, 0.6 + 1.5 * kurva("cepat", d / 0.5), self.dinginkan(d / 0.8), 1.6 * max(0, 1 - d / 0.7), -1.6 * kurva("cepat", d / 0.7), 0.30, batas=self.ufuk)
        t(self.b("pijar"), tx, lantai, 2.6, self.badan, 1.5 * glow**2, 0, 0.30, batas=self.ufuk)
        if d < 0.55:
            u = d / 0.55
            t(self.b("cincin_kejut"), tx, lantai, 0.3 + 2.3 * kurva("meledak", u), self.dinginkan(u), 1.6 * (1 - u) ** 2, 0.8, 0.30, batas=self.ufuk)
        A, T = self.b("asap"), self.b("asap_terang")
        B = self._butir(("asap", n), 9)
        for i in range(9):
            u = (d - 0.03 * (i % 4)) / (0.75 + 0.6 * B["u"][i])
            if 0 <= u < 1:
                f = int(u * 16)
                q = kurva("cepat", u)
                x = tx + math.cos(B["a"][i]) * 0.30 * q * B["s"][i] * self.H / self.W * 1.6
                y = lantai - 0.04 - 0.17 * q * B["v"][i]
                b = 0.24 + 0.34 * q * B["s"][i]
                pt = B["p"][i] * 0.5
                depan.append((("asap", f), x, y, b, self.dalam * 1.5 + 0.010, 1.0, pt, 1, "alfa"))
                depan.append((("asap_terang", f), x, y, b, self.badan * (0.35 + 1.1 * glow) + 0.05, 1.0, pt, 1, "alfa"))
        if d < 0.8:
            u = d / 0.8
            geser = int(d * 900) % self.b("tiang").shape[0]
            self.b.isi["_tiang"] = np.roll(self.b("tiang"), -geser, 0)
            depan.append(("_tiang", tx, lantai - 0.55, 0.36 * (1 - u) ** 0.7, self.dinginkan(0.2 + 0.8 * u), 2.4 * (1 - u) ** 1.3, 0, 0.62, "tambah"))
        S = self._butir(("serpih", n), 26)
        for i in range(26):  # serpih gelap di depan cahaya: bentuknya terbaca karena berlawanan
            u = d / (0.5 + 0.7 * S["u"][i])
            if u < 1:
                v0 = 7.5 * S["v"][i]
                R = math.log(1 + 4.5 * v0 * d) / 4.5
                a = S["a"][i]
                x, y = tx + math.cos(a) * R * self.H / self.W, ty + 0.05 + math.sin(a) * R * 0.75 - 0.10 * R + 0.55 * d * d
                besar = (0.05 + 0.13 * S["s"][i] ** 2) * (1 - u**4)
                pt = a + math.pi / 2 + S["p"][i] * 5 * min(d, 0.6)
                depan.append((("serpih", int(S["i"][i])), x, y, besar, self.dalam * 0.8 if i % 3 else self.badan * 1.5, 1.0, pt, 1, "alfa"))
        self._pecah(depan, ("puncak", n), d, tx, ty, 1.5, 40, 0.9)
        u = d / 0.34
        if u < 1:
            depan.append(("kilau_empat", tx, ty, 2.3 - 0.6 * u, self.inti, 6.5 * (1 - u) ** 1.6, 0, 1, "tambah"))
            depan.append(("kilau_datar", tx, ty, 3.4, self.badan, 3.5 * (1 - u), 0, 1, "tambah"))
        u = (d - 0.42) / 0.26
        if 0 <= u < 1:  # kilau kedua di luar pusat: hadiah kecil sesudah puncak
            depan.append(("kilau_empat", tx - 0.17, ty + 0.10, 0.75, self.inti, 4 * umur_terang(u, 0.12), 0, 1, "tambah"))
        if skala < 1:  # kelas di bawah ultimate: gambarnya sama, mengecil ke arah titik kena
            for i in range(awal_depan, len(depan)):
                g, x, y, b, *lain = depan[i]
                depan[i] = (g, tx + (x - tx) * skala, ty + (y - ty) * skala, b * skala, *lain)

    # ---------- rupa serangan dan skill ----------

    def _kena(self, K, depan, rupa, dt, s, n, tx, ty, lantai):
        """Satu pukulan. Bentuknya mengikuti cara tenaganya datang, bukan cuma warnanya yang beda."""
        f = int(dt * 30)
        b = 0.75 + 0.7 * s
        warna = self.dinginkan(dt / 0.5)
        if rupa == "tebas" and f < 16:
            a = (n % 3 - 1) * 0.55
            for lp, w, tr, c in (("tebasan_gelap", self.dalam, 0.9, "alfa"), ("tebasan_badan", self.badan, 2.2, "tambah"), ("tebasan_inti", self.inti, 2.8, "tambah")):
                depan.append(((lp, f), tx - 0.05, ty - 0.02, b, w, tr, a, 1 if n % 2 else 0.8, c))
        elif rupa == "tusuk" and dt < 0.34:
            u = dt / 0.34
            a = -0.10 + 0.16 * (n % 3 - 1)
            pj = b * (1.5 + 1.1 * kurva("meledak", u * 3))
            depan.append(("kilau_datar", tx, ty + 0.012, pj, self.dalam, min(1, 2 * (1 - u)), a, 1.6, "alfa"))
            depan.append(("kilau_datar", tx, ty, pj, warna, 5 * (1 - u) ** 1.4, a, max(0.12, 1.1 * (1 - u) ** 1.5), "tambah"))
            if u < 0.6:
                depan.append(("cincin_kejut", tx - 0.03, ty, 0.25 + 0.6 * b * kurva("meledak", u * 1.6), warna, 1.4 * (1 - u / 0.6), a + math.pi / 2, 0.30, "tambah"))
        elif rupa == "pukul" and dt < 0.40:
            u = dt / 0.40
            depan.append(("cincin_kejut", tx, ty, 0.15 + 0.62 * b * kurva("meledak", u), warna, 2.2 * (1 - u) ** 1.5, 0.3 * n, 0.92, "tambah"))
            i = min(15, int(u * 16))
            for q in (-1, 1):  # debu terdorong ke dua sisi lantai
                depan.append((("asap", i), tx + q * 0.16 * kurva("cepat", u) * b, lantai - 0.05, 0.22 * b, self.dalam * 1.6 + 0.02, 1, 0, 0.7, "alfa"))
                depan.append((("asap_terang", i), tx + q * 0.16 * kurva("cepat", u) * b, lantai - 0.05, 0.22 * b, self.badan * 0.5 + 0.05, 1, 0, 0.7, "alfa"))
        elif rupa == "panah" and dt < 0.42:
            u = dt / 0.42
            depan.append(("cincin_kejut", tx, ty, 0.2 + 0.9 * b * kurva("meledak", u), warna, 1.8 * (1 - u) ** 1.5, 0, 1, "tambah"))
            depan.append(("cincin_patah", tx, ty, 0.3 + 1.1 * b * kurva("cepat", u), warna, 1.8 * (1 - u), 0.8 * u, 1, "tambah"))
        elif rupa == "petir" and f < 16:
            depan.append((("petir", f), tx, ty - 0.30, 0.95 * b, self.dalam, 0.7, 0, 1, "alfa"))
            depan.append((("petir", f), tx, ty - 0.30, 0.90 * b, warna if f % 3 else self.inti, 4.5 * (1 - f / 18), 0, 1, "tambah"))
            K.tempel(self.b("retak"), tx, lantai, 0.9 * b, self.badan, 1.6 * (1 - f / 16), 0, 0.30, batas=self.ufuk)
        elif rupa == "tanah" and dt < 0.75:
            u = dt / 0.75
            K.tempel(self.b("retak"), tx, lantai, 1.1 * b * kurva("meledak", u * 3), warna, 2.0 * (1 - u), 0, 0.30, batas=self.ufuk)
            B = self._butir(("tanah", n), 9)
            for i in range(9):  # taji tumbuh dari lantai, yang tengah paling dulu dan paling tinggi
                x = (i - 4) / 4
                q = u * 1.5 - 0.14 * abs(x)
                if q > 0:
                    tinggi = b * (0.42 - 0.24 * abs(x)) * kurva("meledak", q * 2.4) * (1 - max(0, q - 0.75) * 2.2)
                    if tinggi > 0.02:
                        pos = (tx + x * 0.17 * b, lantai - tinggi * 0.36)
                        depan.append((("serpih", 9 + i % 6), *pos, tinggi, self.badan * (0.5 + 0.8 * (1 - u)), 1, x * 0.42 + 0.1 * B["p"][i], 1.0, "alfa"))
        elif rupa == "tangkis" and dt < 0.5:
            u = dt / 0.5
            emas = self.aksen * 0.35 + np.array([0.65, 0.48, 0.18], np.float32)
            depan.append(("kilau_datar", tx - 0.10, ty - 0.05, 2.6 * b, self.inti, 6 * (1 - u) ** 2, 0, 0.7, "tambah"))
            depan.append(("kilau_empat", tx - 0.10, ty - 0.05, 1.3 * b, self.inti, 5 * (1 - u) ** 2, 0.78, 1, "tambah"))
            depan.append(("cincin_patah", tx - 0.10, ty - 0.05, 0.3 + 0.8 * b * kurva("meledak", u), emas, 2.4 * (1 - u), 1.2 * u, 1, "tambah"))

    def _panah(self, K, depan, u, s, lantai):
        """Proyektil: kepala padat, ekor yang tertinggal, dan cahaya yang ikut lewat di lantai."""
        ax, ay = self.asal[0] + 0.09, self.asal[1] - 0.10
        tx, ty = self.target
        titik = lambda v: (ax + (tx - ax) * v, ay + (ty - ay) * v - 0.05 * math.sin(math.pi * v))
        x, y = titik(u)
        a = math.atan2((ty - ay) * self.H, (tx - ax) * self.W) + 0.25 * (u - 0.5)
        for i in range(7):  # ekor menipis dan mendingin
            v = u - 0.045 * (i + 1)
            if v > 0:
                depan.append(("percik", *titik(v), 0.30 * (1 - i / 9), self.dinginkan(i / 7), 1.8 * (1 - i / 7), a, 0.9, "tambah"))
        depan.append(("pijar", x, y, 0.20 + 0.16 * s, self.badan, 2.2, 0, 1, "tambah"))
        depan.append((("serpih", 11), x, y, 0.16 + 0.10 * s, self.inti, 1.0, a + math.pi / 2, 1, "alfa"))
        depan.append(("kilau_empat", x, y, 0.22 + 0.2 * s, self.inti, 2.4, 0, 1, "tambah"))
        K.tempel(self.b("pijar"), x, lantai, 0.6, self.badan, 0.8, 0, 0.28, batas=self.ufuk)

    def _dash(self, K, u):
        """Bayangan sosok yang tertinggal: siluet menyala, bukan salinan tokohnya."""
        sil = self.siluet[0]
        for i in range(4):
            g = int(self.W * (0.05 + 0.055 * i) * kurva("cepat", u))
            m = np.zeros_like(sil)
            m[:, : self.W - g or None] = sil[:, g:]
            K.a += m[..., None] * self.dinginkan(0.25 * i + 0.4 * u) * 1.5 * (1 - u) * (1 - i / 5)
        for i, y in enumerate((0.52, 0.60, 0.70, 0.79)):
            K.tempel(self.b("percik"), self.asal[0] - 0.13 - 0.05 * (i % 2), y, 0.55 - 0.08 * i, self.badan, 1.5 * (1 - u), 0, 0.8)

    def _tameng(self, K, depan, dt, s, ax, ay, lantai):
        """Tameng: muncul dari satu titik, tepinya paling terang, dan isinya hampir kosong."""
        muncul, u = kurva("meledak", dt / 0.22), dt / 1.4
        hilang = 1 - L.halus(1.05, 1.4, dt)
        if "_bola" not in self.b.isi:
            x, y = L.kisi(384)
            R = np.hypot(x, y)
            sarang = L.sel((x + 1) / 2 % 1, (y + 1) / 2 % 1, 7, L.acak(self.benih, "sarang"))
            jala = L.halus(0.10, 0.03, sarang[1] - sarang[0]) * 0.30
            self.b.isi["_bola"] = L.halus(1.0, 0.985, R) * (np.clip(R, 0, 1) ** 7 + 0.05 + jala * np.clip(R, 0, 1) ** 1.5)
        y = ay + 0.02
        depan.append(("_bola", ax - 0.03, y, 0.62 * muncul, self.badan, (1.5 + 2.5 * math.exp(-dt / 0.10)) * hilang, 0, 1, "tambah"))
        depan.append(("cincin_patah", ax - 0.03, y, 0.70 * muncul, self.inti, 0.9 * hilang, 0.7 * dt, 1, "tambah"))
        K.tempel(self.b("segel"), ax - 0.03, lantai, 0.85 * muncul, self.badan, 1.0 * hilang, -0.5 * dt, 0.30, batas=self.ufuk)
        if dt < 0.25:
            depan.append(("kilau_empat", ax + 0.05, y - 0.12, 0.7, self.inti, 4 * umur_terang(dt / 0.25, 0.1), 0, 1, "tambah"))

    def _sembuh(self, K, depan, dt, n, ax, lantai):
        """Sembuh: gerak naik pelan, lengkung lunak, tanpa kilat dan tanpa sudut tajam."""
        u = dt / 1.5
        K.tempel(self.b("cincin_patah"), ax - 0.03, lantai, 0.3 + 0.7 * kurva("cepat", u * 1.4), self.badan, 1.5 * (1 - u) * min(1, dt * 8), 0.6 * dt, 0.30, batas=self.ufuk)
        K.tempel(self.b("pijar"), ax - 0.03, lantai, 1.1, self.badan, 0.8 * math.sin(math.pi * u), 0, 0.28, batas=self.ufuk)
        depan.append(("tiang", ax - 0.03, lantai - 0.38, 0.22, self.badan, 0.45 * math.sin(math.pi * u), 0, 0.8, "tambah"))
        B = self._butir(("sembuh", n), 18)
        for i in range(18):
            q = (dt - 0.5 * B["u"][i] + 0.2) / 0.9
            if 0 < q < 1:
                x = ax - 0.03 + 0.10 * B["p"][i] + 0.012 * math.sin(6 * q + i)
                depan.append(("kilau_empat" if i % 3 == 0 else "pijar", x, lantai - 0.45 * kurva("lunak", q) * (0.5 + 0.5 * B["s"][i]),
                              0.05 + 0.05 * B["s"][i], self.inti, 2.2 * math.sin(math.pi * q), 0, 1, "tambah"))


# ---------- ukuran ----------

def ukur(terang, sorot, fps, puncak, lama_tinta, kelas="ultimate"):
    """Angka yang bisa dibantah: kilat, porsi sorot, lubang sebelum puncak, dan lama turunnya."""
    lum = np.array(terang)
    kilat = L.kilat_wcag([np.full((1, 1, 3), v ** (1 / 2.2)) for v in lum], fps)
    p = int(round(puncak * fps))
    sebelum = float(np.mean(lum[max(0, p - int(0.6 * fps)): max(1, p - int(0.25 * fps))])) if p > 3 else float(lum[0])
    lubang = float(lum[max(0, p - max(2, int(0.1 * fps))): p].min()) if p > 0 else float(lum[0])
    q = min(len(lum) - 1, p + int(round(lama_tinta * fps)) + 1)
    ekor = lum[q:]
    turun = next((i for i, v in enumerate(ekor) if v < lum[q:q + 4].max() * 0.5), len(ekor)) / fps if len(ekor) else 0
    s = np.array(sorot)
    luar = np.ones(len(s), bool)
    luar[p: q] = False
    hasil = {"kilat_per_detik": kilat, "terang_sebelum_puncak": round(sebelum, 3), "terang_lubang": round(lubang, 3),
             "detik_turun_setengah": round(turun, 3), "sorot_terbesar_persen": round(100 * float(s[luar].max()), 1),
             "bingkai_sorot_di_atas_10_persen": int((s[luar] > 0.10).sum())}
    masalah = []
    if kilat > 3:
        masalah.append(f"{kilat:g} kilat per detik, batas amannya 3. Tahan polaritas tintanya lebih lama")
    if kelas in ("skill", "ultimate") and lubang > 0.8 * sebelum:
        masalah.append("tidak ada lubang gelap sebelum puncak. Turunkan pajanan 2 sampai 4 bingkai sebelumnya")
    if hasil["bingkai_sorot_di_atas_10_persen"] > max(4, 0.15 * fps):
        masalah.append("bagian yang nyaris putih menutup lebih dari 10% layar terlalu lama. Kecilkan inti, bukan redupkan semuanya")
    return hasil, masalah


def lembar_kontak(simpan, ketukan, puncak, fps, W, H, jalur):
    """Baris atas: tiap ketukan. Bawahnya: 18 bingkai berurutan dari sebelum sampai sesudah puncak."""
    p = int(round(puncak * fps))
    ke = max(simpan)
    langkah = max(1, round(fps / 30))
    pilih = [(min(ke, int(round((k["t"] + min(0.1, ((k["sampai"] or k["t"] + 0.2) - k["t"]) / 2)) * fps))), k["nama"]) for k in ketukan][:12]
    urut = [(min(ke, max(0, p + i * langkah)), f"{(p + i * langkah) / fps:.2f}") for i in range(-4, 20)]
    w, h = 320, int(320 * H / W)
    kol = 6
    semua = pilih + [None] * (-len(pilih) % kol) + urut
    im = Image.new("RGB", (kol * (w + 6) + 6, math.ceil(len(semua) / kol) * (h + 22) + 6), "#0f1217")
    d = ImageDraw.Draw(im)
    for i, s in enumerate(semua):
        if s:
            y, x = divmod(i, kol)
            X, Y = 6 + x * (w + 6), 6 + y * (h + 22)
            im.paste(simpan[s[0]].resize((w, h), Image.LANCZOS), (X, Y))
            d.text((X + 2, Y + h + 3), f"{s[0] / fps:.2f}  {s[1]}" if i < len(pilih) else s[1], fill="#aab4c2")
    im.save(jalur)


def siapkan(data):
    """Lembar ketukan yang sah, ditambah kolom khusus pratinjau."""
    ketukan, masalah = periksa(data)
    if data.get("kelas", "ultimate") not in KELAS:
        raise ValueError(f"kelas '{data['kelas']}' tidak dikenal, pilih dari {', '.join(KELAS)}")
    mentah = sorted(data["ketukan"], key=lambda b: b["t"])
    for k, m in zip(ketukan, mentah):
        k["lapisan"], k["bawaan"], k["tinta"] = m.get("lapisan") or [], m.get("bawaan", True) is not False, m.get("tinta")
        pilihan = RUPA.get(k["jenis"], ("",))
        k["rupa"] = m.get("rupa", pilihan[0])
        if k["rupa"] not in pilihan:
            raise ValueError(f"'{k['nama']}': rupa '{k['rupa']}' tidak ada untuk {k['jenis']}, pilih dari {', '.join(pilihan)}")
        if k["tinta"] is not None and not (isinstance(k["tinta"], (int, float)) and 0 <= k["tinta"] <= 0.6):
            raise ValueError(f"'{k['nama']}': tinta harus 0 sampai 0,6 detik")
        for l in k["lapisan"]:
            if not isinstance(l, dict) or "gambar" not in l:
                raise ValueError(f"'{k['nama']}': tiap lapisan butuh 'gambar'")
    return ketukan, masalah


def main(argv=None):
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("ketukan", type=Path)
    ap.add_argument("--out", type=Path, required=True)
    ap.add_argument("--suara", type=Path, help="WAV yang dipasang di videonya, misalnya hasil rakit_sfx.py")
    ap.add_argument("--warna", default="#5fc8ff")
    ap.add_argument("--aksen", default="#ff5a92")
    ap.add_argument("--ukuran", default="640x360")
    ap.add_argument("--fps", type=int, default=30, choices=(24, 25, 30, 60))
    ap.add_argument("--benih", type=int, default=7)
    a = ap.parse_args(argv)
    try:
        data = json.loads(a.ketukan.read_text(encoding="utf-8"))
        ketukan, masalah = siapkan(data)
        for l in (l for k in ketukan for l in k["lapisan"] if str(l["gambar"]).lower().endswith(".png")):
            l["gambar"] = str(a.ketukan.parent / l["gambar"])
        if masalah:
            print("Lembar ketukan belum sah:", *[f"- {m}" for m in masalah], sep="\n", file=sys.stderr)
            return 1
        W, H = (int(v) // 2 * 2 for v in a.ukuran.lower().split("x"))
        if not (160 <= W <= 1920 and 90 <= H <= 1080) or data["durasi"] > 20:
            raise ValueError("ukuran harus 160x90 sampai 1920x1080, dan durasi paling lama 20 detik")
        if a.suara and not a.suara.is_file():
            raise ValueError(f"{a.suara} tidak ada")
        A = Adegan(data, ketukan, W, H, a.fps, a.benih, L.warna_hex(a.warna), L.warna_hex(a.aksen))
        for k in ketukan:
            for l in k["lapisan"]:
                A.b(l["gambar"])  # gambar yang tidak ada ketahuan di sini, sebelum videonya dimulai
        a.out.mkdir(parents=True, exist_ok=True)
        n = int(round(data["durasi"] * a.fps))
        simpan, terang, sorot = {}, [], []
        ff = shutil.which("ffmpeg")
        proses = None
        if ff:
            perintah = [ff, "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(a.fps), "-i", "-"]
            perintah += (["-i", str(a.suara), "-c:a", "aac", "-b:a", "192k"] if a.suara else []) + ["-t", str(n / a.fps), "-c:v", "libx264", "-crf", "16", "-pix_fmt", "yuv420p", str(a.out / "pratinjau.mp4")]
            proses = subprocess.Popen(perintah, stdin=subprocess.PIPE)
        for i in range(n):
            g = A.gambar(i / a.fps)
            lin = g**2.2 @ LUMA
            terang.append(float(lin.mean()))
            sorot.append(float((lin > 0.85).mean()))
            b = (g * 255 + 0.5).astype(np.uint8)
            simpan[i] = Image.fromarray(b)
            if proses:
                proses.stdin.write(b.tobytes())
        if proses:
            proses.stdin.close()
            if proses.wait():
                raise OSError("ffmpeg gagal menulis pratinjau.mp4")
        else:
            simpan[0].save(a.out / "pratinjau.gif", save_all=True, append_images=[simpan[i] for i in range(1, n)], duration=round(1000 / a.fps), loop=0)
    except (OSError, ValueError, KeyError) as e:
        print(f"Gagal: {e}", file=sys.stderr)
        return 2
    lembar_kontak(simpan, ketukan, A.puncak["t"], a.fps, W, H, a.out / "lembar.png")
    if A.n_tinta and (L.merah_jenuh(A.hex) or L.merah_jenuh(A.hex2)):
        print("Periksa: gambar tintanya memakai merah jenuh, yang punya batas kilat sendiri", file=sys.stderr)
    hasil, catatan = ukur(terang, sorot, a.fps, A.puncak["t"], A.lama_tinta, A.kelas)
    (a.out / "ukuran.json").write_text(json.dumps({**hasil, "catatan": catatan, "terang": [round(v, 4) for v in terang]}, ensure_ascii=False, indent=1), encoding="utf-8")
    print(f"Jadi: {a.out / ('pratinjau.mp4' if ff else 'pratinjau.gif')} ({n} bingkai). Lihat lembar.png.")
    for k, v in hasil.items():
        print(f"  {k}: {v}")
    for c in catatan:
        print("Periksa:", c, file=sys.stderr)
    return 1 if catatan else 0


if __name__ == "__main__":
    sys.exit(main())
