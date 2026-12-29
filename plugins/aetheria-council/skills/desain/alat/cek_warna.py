#!/usr/bin/env python3
"""Kontras WCAG 2 dan tangga warna OKLCH. Hanya pustaka bawaan Python.

    python cek_warna.py kontras "#1b3a2f" "#f4efe3" [warna lain ...]
    python cek_warna.py tangga "#1b3a2f" [--langkah 11]
"""
from __future__ import annotations

import argparse
import itertools
import math
import re
import sys


def baca(teks: str) -> tuple[float, float, float]:
    m = re.fullmatch(r"#?([0-9a-fA-F]{3}|[0-9a-fA-F]{6})", teks.strip())
    if not m:
        raise ValueError(f"'{teks}' bukan warna hex, contoh yang benar: #1b3a2f")
    h = m[1] if len(m[1]) == 6 else "".join(c * 2 for c in m[1])
    return tuple(int(h[i:i + 2], 16) / 255 for i in (0, 2, 4))


def tulis(rgb) -> str:
    return "#" + "".join(f"{round(min(1, max(0, c)) * 255):02x}" for c in rgb)


def ke_linear(c):
    return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4


def ke_srgb(c):
    return 12.92 * c if c <= 0.0031308 else 1.055 * c ** (1 / 2.4) - 0.055


def terang(rgb):
    r, g, b = map(ke_linear, rgb)
    return 0.2126 * r + 0.7152 * g + 0.0722 * b


def kontras(a, b):
    x, y = sorted((terang(a), terang(b)), reverse=True)
    return (x + 0.05) / (y + 0.05)


def oklch(rgb):
    r, g, b = map(ke_linear, rgb)
    l = math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b)
    m = math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b)
    s = math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b)
    L = 0.2104542553 * l + 0.7936177850 * m - 0.0040720468 * s
    A = 1.9779984951 * l - 2.4285922050 * m + 0.4505937099 * s
    B = 0.0259040371 * l + 0.7827717662 * m - 0.8086757660 * s
    return L, math.hypot(A, B), math.atan2(B, A)


def dari_oklch(L, C, h):
    a, b = C * math.cos(h), C * math.sin(h)
    l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3
    m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3
    s = (L - 0.0894841775 * a - 1.2914855480 * b) ** 3
    return (4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
            -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
            -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s)


def warna_oklch(L, C, h):
    """Turunkan kroma sampai warnanya bisa ditampilkan layar sRGB."""
    rendah, tinggi = 0.0, C
    muat = lambda c: all(-1e-4 <= x <= 1.0001 for x in dari_oklch(L, c, h))
    if not muat(C):
        for _ in range(24):
            tengah = (rendah + tinggi) / 2
            rendah, tinggi = (tengah, tinggi) if muat(tengah) else (rendah, tengah)
        C = rendah
    return tuple(ke_srgb(min(1, max(0, x))) for x in dari_oklch(L, C, h))


def tangga(rgb, langkah=11):
    """Tangga dari terang ke gelap. Langkah terdekat diganti warna aslinya persis."""
    L0, C0, h = oklch(rgb)
    hasil = []
    for i in range(langkah):
        L = 0.975 - i * (0.975 - 0.18) / (langkah - 1)
        C = C0 * max(0.12, 1 - abs(L - L0) * 1.15)
        hasil.append([L, warna_oklch(L, C, h)])
    j = min(range(langkah), key=lambda i: abs(hasil[i][0] - L0))
    hasil[j] = [L0, rgb]
    return [(L, tulis(w), i == j) for i, (L, w) in enumerate(hasil)]


def main(argv=None):
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = ap.add_subparsers(dest="perintah", required=True)
    k = sub.add_parser("kontras")
    k.add_argument("warna", nargs="+")
    t = sub.add_parser("tangga")
    t.add_argument("warna")
    t.add_argument("--langkah", type=int, default=11, choices=range(5, 16), metavar="5-15")
    a = ap.parse_args(argv)
    try:
        if a.perintah == "kontras":
            if len(a.warna) < 2:
                raise ValueError("butuh paling sedikit dua warna")
            for x, y in itertools.combinations(a.warna, 2):
                n = kontras(baca(x), baca(y))
                putusan = ("semua teks" if n >= 4.5 else "teks besar, ikon, dan batas saja" if n >= 3 else "GAGAL untuk teks dan ikon")
                print(f"{x} di {y}: {math.floor(n * 100) / 100:.2f}:1, {putusan}")
        else:
            for L, w, asli in tangga(baca(a.warna), a.langkah):
                rgb = baca(w)
                print(f"{w}  terang {L:.2f}  putih {kontras(rgb, (1, 1, 1)):5.2f}  hitam {kontras(rgb, (0, 0, 0)):5.2f}"
                      + ("  <- warna asli" if asli else ""))
    except ValueError as e:
        print(f"Gagal: {e}", file=sys.stderr)
        return 2
    return 0


if __name__ == "__main__":
    sys.exit(main())
