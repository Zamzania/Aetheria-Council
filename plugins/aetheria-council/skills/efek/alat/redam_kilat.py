#!/usr/bin/env python3
"""Meredam kilat berlebih di video yang sudah jadi, supaya aman untuk mata yang peka cahaya.

python3 redam_kilat.py masuk.mp4 keluar.mp4 [--batas 3] [--crf 18]

Hanya bagian yang kilatnya lewat batas yang disentuh, dan hanya digelapkan setempat: puncak terangnya
didekatkan ke terang rata-rata di sekitarnya, petak demi petak. Butuh numpy dan ffmpeg.
"""
import argparse
import os
import subprocess
import sys

import numpy as np

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from bedah_klip import baca_gambar, info, kilatan, ukur_gambar  # noqa: E402


def cari_redam(petak, fps, batas=3.0, putaran=40):
    """Pengali terang tiap petak tiap frame (0,25 sampai 1). Berhenti begitu kilat terbanyak per detik tidak lewat batas."""
    g = np.ones_like(petak)
    n = len(petak)
    for _ in range(putaran):
        L = petak * g
        balik, terbanyak = kilatan(L, fps)
        if terbanyak <= batas:
            break
        lewat = np.zeros(n)
        for i in balik:
            jendela = [j for j in balik if i <= j < i + fps]
            if len(jendela) > 2 * batas:
                for j in jendela:
                    lewat[max(0, j - 4) : j + 5] = 1
        lewat = np.convolve(np.pad(lewat, 3, mode="edge"), np.ones(7) / 7, "valid")
        rata = np.stack([L[max(0, i - 4) : i + 5].mean(0) for i in range(n)])
        tuju = np.minimum(L, rata + (L - rata) * 0.85)
        g *= 1 - lewat[:, None, None] * (1 - tuju / np.maximum(L, 1e-5))
        g = np.clip(g, 0.25, 1)
    return g


def perlu(jalur, batas=3.0):
    fps = info(str(jalur))["fps"]
    return kilatan(ukur_gambar(baca_gambar(str(jalur), fps, None))["petak"], fps)[1] > batas


def besarkan(g, lebar, tinggi):
    """Petak kecil jadi seukuran layar, halus di antara petaknya."""
    y = np.clip((np.arange(tinggi) + 0.5) / tinggi * g.shape[0] - 0.5, 0, g.shape[0] - 1.001)
    x = np.clip((np.arange(lebar) + 0.5) / lebar * g.shape[1] - 0.5, 0, g.shape[1] - 1.001)
    i, j = y.astype(int), x.astype(int)
    baris = g[i] * (1 - (y - i))[:, None] + g[i + 1] * (y - i)[:, None]
    return baris[:, j] * (1 - (x - j)) + baris[:, j + 1] * (x - j)


def main(argv=None):
    ap = argparse.ArgumentParser(description="Redam kilat yang lewat batas di sebuah video.")
    ap.add_argument("masuk")
    ap.add_argument("keluar")
    ap.add_argument("--batas", type=float, default=3.0, help="kilat terbanyak per detik (bawaan 3)")
    ap.add_argument("--crf", type=int, default=18)
    a = ap.parse_args(argv)
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")
    if os.path.abspath(a.masuk) == os.path.abspath(a.keluar):
        raise SystemExit("berkas keluar harus beda dari berkas masuk")
    inf = info(a.masuk)
    fps, lebar, tinggi = inf["fps"], inf["lebar"], inf["tinggi"]
    petak = ukur_gambar(baca_gambar(a.masuk, fps, None))["petak"]
    awal = kilatan(petak, fps)[1]
    g = cari_redam(petak, fps, a.batas)
    akhir, kena = kilatan(petak * g, fps)[1], int((g.min((1, 2)) < 0.995).sum())
    baca = subprocess.Popen(["ffmpeg", "-v", "error", "-i", a.masuk, "-an", "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], stdout=subprocess.PIPE)
    tulis = subprocess.Popen(["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{lebar}x{tinggi}", "-r", str(fps), "-i", "-",
                              "-i", a.masuk, "-map", "0:v", "-map", "1:a?", "-c:v", "libx264", "-crf", str(a.crf), "-preset", "faster", "-pix_fmt", "yuv420p",
                              "-c:a", "copy", "-movflags", "+faststart", a.keluar], stdin=subprocess.PIPE)
    ukuran, i = lebar * tinggi * 3, 0
    while len(b := baca.stdout.read(ukuran)) == ukuran:
        k = min(i, len(g) - 1)
        if g[k].min() < 0.995:
            f = np.frombuffer(b, np.uint8).reshape(tinggi, lebar, 3).astype(np.float32)
            f *= besarkan(g[k] ** (1 / 2.2), lebar, tinggi).astype(np.float32)[..., None]
            b = np.clip(f + 0.5, 0, 255).astype(np.uint8).tobytes()
        tulis.stdin.write(b)
        i += 1
    tulis.stdin.close()
    if tulis.wait() or baca.wait():
        raise SystemExit("ffmpeg gagal menulis video")
    print(f"kilat terbanyak per detik: {awal:g} jadi {akhir:g}. Yang diredam {kena} dari {i} frame, paling gelap jadi {g.min() * 100:.0f}% terangnya.")
    return 0 if akhir <= a.batas else 1


if __name__ == "__main__":
    sys.exit(main())
