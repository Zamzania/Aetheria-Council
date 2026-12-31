#!/usr/bin/env python3
"""Membuat trek pandu suara dari lembar ketukan.

Pemakaian:
    python rakit_sfx.py ketukan.json --out folder [--benih 7]

Hasil: pandu.wav (48 kHz, stereo), pandu.json, dan pandu.png kalau Pillow ada.
Trek pandu dipakai untuk mencoba waktu dan jeda, bukan sebagai suara akhir.
Hanya butuh numpy. Tidak memakai internet dan tidak memuat rekaman siapa pun.
"""
from __future__ import annotations

import argparse
import json
import sys
import wave
from pathlib import Path

import numpy as np

SR = 48_000
JENIS = {"tenang", "pemicu", "detak", "naik", "hening", "hantam", "akibat", "sisa"}
SAMPAI = {"naik", "hening", "akibat"}
# dibaca pratinjau_vfx.py dan racik_sfx.py. Trek pandu cukup memakai jenisnya
KELAS = ("ringan", "berat", "skill", "ultimate")
RUPA = {"hantam": ("tebas", "tusuk", "pukul", "panah", "petir", "tanah", "tangkis"),
        "pemicu": ("kilau", "dash", "tameng", "sembuh"), "akibat": ("kelopak", "bara", "serpih")}


def _wajib_angka(b, kunci, i):
    v = b.get(kunci)
    if isinstance(v, bool) or not isinstance(v, (int, float)) or not np.isfinite(v):
        raise ValueError(f"ketukan {i}: '{kunci}' harus angka")
    return float(v)


def periksa(data: dict) -> tuple[list[dict], list[str]]:
    """Kembalikan ketukan yang sudah rapi dan daftar masalah."""
    masalah: list[str] = []
    durasi = data.get("durasi")
    if not isinstance(durasi, (int, float)) or not 0 < durasi <= 120:
        raise ValueError("'durasi' harus 0 sampai 120 detik")
    mentah = data.get("ketukan")
    if not isinstance(mentah, list) or not mentah:
        raise ValueError("'ketukan' harus daftar yang tidak kosong")
    hasil = []
    for i, b in enumerate(mentah, 1):
        if not isinstance(b, dict):
            raise ValueError(f"ketukan {i}: harus objek")
        t, kuat, jenis = _wajib_angka(b, "t", i), _wajib_angka(b, "kuat", i), b.get("jenis")
        if jenis not in JENIS:
            raise ValueError(f"ketukan {i}: jenis '{jenis}' tidak dikenal, pilih dari {sorted(JENIS)}")
        if not 0 <= t < durasi:
            raise ValueError(f"ketukan {i}: t={t} di luar durasi")
        if not 0 <= kuat <= 1:
            raise ValueError(f"ketukan {i}: kuat harus 0 sampai 1")
        akhir = _wajib_angka(b, "sampai", i) if "sampai" in b else None
        if jenis in SAMPAI and akhir is None:
            raise ValueError(f"ketukan {i}: jenis '{jenis}' butuh 'sampai'")
        if akhir is not None and not t < akhir <= durasi:
            raise ValueError(f"ketukan {i}: 'sampai' harus sesudah t dan di dalam durasi")
        hasil.append({"nama": str(b.get("nama", f"ketukan {i}")), "t": t, "sampai": akhir,
                      "kuat": kuat, "jenis": jenis, "kilat": bool(b.get("kilat"))})
    hasil.sort(key=lambda b: b["t"])
    puncak = [b for b in hasil if b["kuat"] == 1]
    if len(puncak) != 1:
        masalah.append(f"harus tepat satu ketukan dengan kuat 1, sekarang {len(puncak)}")
    else:
        p = puncak[0]["t"]
        lubang = [b for b in hasil if b["jenis"] == "hening" and abs(b["sampai"] - p) < 0.02]
        if not lubang:
            masalah.append("tidak ada 'hening' yang berakhir tepat di puncak")
        elif not 0.07 - 1e-9 <= lubang[0]["sampai"] - lubang[0]["t"] <= 0.7 + 1e-9:
            masalah.append("'hening' sebelum puncak sebaiknya 0,07 sampai 0,7 detik")
    kilat = [b["t"] for b in hasil if b["kilat"]]
    for t in kilat:
        n = sum(1 for u in kilat if t <= u < t + 1)
        if n > 3:
            masalah.append(f"{n} kilat dalam satu detik mulai {t:.2f}, batas amannya 3")
            break
    return hasil, masalah


def _n(detik):
    return max(1, int(round(detik * SR)))


def _saring(x, rendah, tinggi):
    """Saring pita lewat FFT, tepinya dilunakkan supaya tidak berdering."""
    m = max(len(x), 1024)
    f = np.fft.rfftfreq(m, 1 / SR)
    g = np.ones_like(f)
    if rendah:
        g *= 1 / (1 + (rendah / np.maximum(f, 1e-6)) ** 4)
    if tinggi:
        g *= 1 / (1 + (f / tinggi) ** 4)
    return np.fft.irfft(np.fft.rfft(x, m) * g, m)[: len(x)]


def _turun(n, detik):
    return np.exp(-np.arange(n) / SR / detik)


def _pudar(x, masuk=0.002, keluar=0.01):
    a, b = min(_n(masuk), len(x) // 2), min(_n(keluar), len(x) // 2)
    x = x.copy()
    if a:
        x[:a] *= np.linspace(0, 1, a)
    if b:
        x[-b:] *= np.linspace(1, 0, b)
    return x


def _puncak1(x):
    return x / max(1e-9, float(np.max(np.abs(x))))


def hantam(kuat, acak):
    """Hantaman tiga lapis: serangan, badan dengan harmonik, puing. Puncaknya di awal."""
    n = _n(0.35 + 1.9 * kuat)
    t = np.arange(n) / SR
    f0 = 96 - 24 * kuat  # tetap di atas 70 Hz supaya terdengar di speaker kecil
    fase = 2 * np.pi * np.cumsum(f0 + 90 * np.exp(-t / 0.018)) / SR
    badan = np.sin(fase) + 0.5 * np.sin(2.7 * fase + 0.4) + 0.4 * np.sin(5.3 * fase)
    badan = np.tanh(1.8 * badan) * _turun(n, 0.10 + 0.28 * kuat)
    serang = _saring(acak.standard_normal(n), 900, 4200) * _turun(n, 0.012 + 0.010 * kuat)
    massa = _saring(acak.standard_normal(n), 90, 700) * _turun(n, 0.06 + 0.12 * kuat)
    puing = _saring(acak.standard_normal(n), 1800, 7500) * np.clip(t / 0.06, 0, 1) * _turun(n, 0.25 + 0.35 * kuat)
    x = 0.8 * badan + 1.6 * _puncak1(serang) + 0.8 * _puncak1(massa) + 0.25 * kuat * _puncak1(puing)
    return _pudar(_puncak1(x), 0.0005, 0.05)


def detak(kuat, acak):
    n = _n(0.09)
    t = np.arange(n) / SR
    x = sum(a * np.sin(2 * np.pi * f * t) for f, a in ((1870, 1), (2930, 0.6), (4470, 0.35)))
    x = x * _turun(n, 0.012) + 0.5 * _saring(acak.standard_normal(n), 1500, 6000) * _turun(n, 0.004)
    return _pudar(_puncak1(x), 0.0003, 0.02)


def pemicu(kuat, acak):
    n = _n(0.5)
    x = _saring(acak.standard_normal(n), 250, 1600) * _turun(n, 0.07)
    t = np.arange(n) / SR
    x = _puncak1(x) + 0.5 * np.sin(2 * np.pi * 118 * t) * _turun(n, 0.12)
    return _pudar(_puncak1(x))


def naik(panjang, acak):
    """Riser: derau yang makin terang dan makin rapat, puncaknya di akhir."""
    n = _n(panjang)
    u = np.linspace(0, 1, n)
    dasar = acak.standard_normal(n)
    gelap, terang = _saring(dasar, 80, 500), _saring(dasar, 900, 5200)
    denyut = 0.65 + 0.35 * np.sin(2 * np.pi * (3 * u + 9 * u**3) * panjang)
    x = _puncak1(gelap) * (0.5 + 0.5 * u) + _puncak1(terang) * u**2.2
    return _pudar(_puncak1(x * u**1.6 * denyut), 0.02, 0.004)


def akibat(panjang, acak):
    n = _n(panjang)
    u = np.linspace(0, 1, n)
    x = _saring(acak.standard_normal(n), 45, 380) * (0.75 + 0.25 * np.sin(2 * np.pi * panjang / 0.65 * u))
    return _pudar(_puncak1(x * (1 - u) ** 1.4), 0.01, 0.1)


def sisa(kuat, acak):
    n = _n(0.9)
    t = np.arange(n) / SR
    x = np.sin(2 * np.pi * 2210 * t) * _turun(n, 0.10) + 0.5 * np.sin(2 * np.pi * 3470 * t) * _turun(n, 0.06)
    debu = _puncak1(_saring(acak.standard_normal(n), 3000, 9000)) * np.clip(t / 0.1, 0, 1) * _turun(n, 0.2)
    return _pudar(_puncak1(x + 0.35 * debu))


def rakit(ketukan, durasi, benih=7):
    acak = np.random.default_rng(benih)
    total = _n(durasi)
    ekor = _n(2.5)
    kiri, kanan = np.zeros(total + ekor), np.zeros(total + ekor)
    dasar = _puncak1(_saring(acak.standard_normal(total), 35, 260)) * 10 ** (-30 / 20)
    dasar = _pudar(dasar, 0.3, 0.3)
    kiri[:total] += dasar
    kanan[:total] += dasar
    catatan, sesudah = [], []
    for i, b in enumerate(ketukan):
        j, kuat, t = b["jenis"], b["kuat"], b["t"]
        if j in ("tenang", "hening") or kuat <= 0:
            continue
        panjang = (b["sampai"] - t) if b["sampai"] else None
        x = {"hantam": lambda: hantam(kuat, acak), "detak": lambda: detak(kuat, acak),
             "pemicu": lambda: pemicu(kuat, acak), "naik": lambda: naik(panjang, acak),
             "akibat": lambda: akibat(panjang, acak), "sisa": lambda: sisa(kuat, acak)}[j]()
        db = -26 + 25 * kuat
        x = x * 10 ** (db / 20)
        sinkron = float(np.argmax(np.abs(x))) / SR if j != "akibat" else 0.0
        mulai = t - (0.0 if j in SAMPAI else sinkron)
        geser = 0.0 if j == "hantam" else (-0.25 if i % 2 else 0.25)
        a = _n(max(0.0, mulai)) if mulai > 0 else 0
        x = x[_n(-mulai):] if mulai < 0 else x
        z = min(len(kiri), a + len(x))
        wadah = sesudah if j in ("hantam", "akibat", "sisa") else None
        blok = (a, z, x[: z - a] * (1 - max(0, geser)), x[: z - a] * (1 + min(0, geser)))
        if wadah is None:
            kiri[a:z] += blok[2]
            kanan[a:z] += blok[3]
        else:
            sesudah.append((t, blok))
        catatan.append({"nama": b["nama"], "jenis": j, "t": t, "mulai": round(max(0.0, mulai), 4),
                        "titik_sinkron": round(sinkron, 4), "puncak_db": round(db, 1)})

    hening = [(_n(b["t"]), _n(b["sampai"])) for b in ketukan if b["jenis"] == "hening"]

    def redam(sampai_t):
        """Kosongkan semua hening yang mulai sebelum waktu ini, sekali saja."""
        r = _n(0.006)
        while hening and hening[0][0] < sampai_t * SR:
            a, z = hening.pop(0)
            for k in (kiri, kanan):
                k[max(0, a - r): a] *= np.linspace(1, 0.001, min(a, r))
                k[a:z] *= 0.001

    for t, (a, z, kx, rx) in sorted(sesudah, key=lambda s: s[0]):
        redam(t + 1e-6)
        kiri[a:z] += kx
        kanan[a:z] += rx
    redam(float("inf"))
    akhir = np.stack([kiri, kanan], 1)
    ada = np.flatnonzero(np.abs(akhir).max(1) > 1e-4)
    akhir = akhir[: max(total, (ada[-1] + 1) if len(ada) else total)]
    akhir = np.tanh(akhir * 1.05) * 10 ** (-1.2 / 20) / max(1e-9, np.tanh(1.05 * np.abs(akhir).max()))
    return akhir, catatan


def tulis_wav(jalur, x):
    pcm = (np.clip(x, -1, 1) * 32767).astype("<i2")
    with wave.open(str(jalur), "wb") as w:
        w.setnchannels(2)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(pcm.tobytes())


def gambar(jalur, x, ketukan, durasi):
    try:
        from PIL import Image, ImageDraw
    except ImportError:
        return False
    W, H = 1400, 320
    im = Image.new("RGB", (W, H), "#14161a")
    d = ImageDraw.Draw(im)
    m = np.abs(x).max(1)
    langkah = max(1, len(m) // W)
    for px in range(W):
        v = m[px * langkah: (px + 1) * langkah]
        h = float(v.max()) * (H - 60) / 2 if len(v) else 0
        d.line([(px, H / 2 - h), (px, H / 2 + h)], fill="#9fb4c8")
    detik = len(x) / SR
    for b in ketukan:
        px = int(b["t"] / detik * W)
        warna = "#ffcf6b" if b["kuat"] == 1 else ("#5a6472" if b["jenis"] != "hening" else "#c96d6d")
        d.line([(px, 0), (px, H)], fill=warna, width=2 if b["kuat"] == 1 else 1)
        d.text((px + 4, 6 if b["kuat"] < 1 else 20), b["nama"][:18], fill=warna)
    im.save(jalur)
    return True


def main(argv=None):
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("ketukan", type=Path)
    ap.add_argument("--out", type=Path, required=True)
    ap.add_argument("--benih", type=int, default=7, help="angka acak supaya hasilnya bisa diulang")
    a = ap.parse_args(argv)
    try:
        data = json.loads(a.ketukan.read_text(encoding="utf-8"))
        ketukan, masalah = periksa(data)
    except (OSError, ValueError) as e:
        print(f"Gagal: {e}", file=sys.stderr)
        return 2
    if masalah:
        print("Lembar ketukan belum sah:", *[f"- {m}" for m in masalah], sep="\n", file=sys.stderr)
        return 1
    a.out.mkdir(parents=True, exist_ok=True)
    x, catatan = rakit(ketukan, float(data["durasi"]), a.benih)
    tulis_wav(a.out / "pandu.wav", x)
    (a.out / "pandu.json").write_text(json.dumps({"sr": SR, "durasi": round(len(x) / SR, 3), "kejadian": catatan},
                                                 ensure_ascii=False, indent=2), encoding="utf-8")
    g = gambar(a.out / "pandu.png", x, ketukan, float(data["durasi"]))
    print(f"Jadi: {a.out / 'pandu.wav'} ({len(x) / SR:.2f} detik, {len(catatan)} kejadian)"
          + ("" if g else ". Gambar dilewati karena Pillow tidak ada."))
    return 0


if __name__ == "__main__":
    sys.exit(main())
