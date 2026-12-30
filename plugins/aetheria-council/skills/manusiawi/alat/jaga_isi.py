#!/usr/bin/env python3
"""Bandingkan teks sebelum dan sesudah dirapikan: apakah isinya bergeser?

    python jaga_isi.py sebelum.md sesudah.md

Gagal (kode 1) kalau angka, kutipan langsung, sitasi, atau tautan hilang, berubah, atau bertambah.
Waspada (kode tetap 0) kalau nama baru muncul, atau jumlah kata kepastian dan kata "tidak" berubah.
Yang dibandingkan teks biasa (.md, .txt). Berkas Word disalin dulu isinya. Hanya pustaka bawaan Python.

Alat ini tidak menilai arti. Kalimat yang dibalik maksudnya dengan kata yang sama tetap lolos, jadi tetap dibaca.
"""
import re
import sys
from collections import Counter
from pathlib import Path

KUNCI = {
    "tautan": r"https?://[^\s)>\]]+|\b10\.\d{4,}/[^\s)>\]]+",
    "sitasi": r"\[\^?[\w-]+\]|\([^()]*\b(?:1[89]|20)\d\d[a-z]?(?:[:,][^()]*)?\)",
    "kutipan": r"“[^”]+”|\"[^\"\n]+\"",
    "angka": r"\d+(?:[.,:/]\d+)*",
}
LUNAK = {
    "kata kepastian": r"\b(?:mungkin|diduga|dugaan|cenderung|umumnya|sebagian|sekitar|kira-kira|indikasi|berpotensi|belum tentu|"
                      r"dapat|bisa|seharusnya|terbukti|pasti|selalu|semua|may|might|could|likely|suggests?|roughly|about|always|proven?)\b",
    "kata ingkar": r"\b(?:tidak|tak|bukan|belum|jangan|tanpa|kecuali|nggak|enggak|not|no|never|without|except)\b",
}
NAMA = r"(?<![.!?:\n] )(?<![\n“\"(*#-])\b[A-Z][\w'’-]+(?: [A-Z][\w'’-]+)*"


def ambil(teks):
    """Ambil per jenis, lalu kosongkan supaya angka di dalam sitasi tidak dihitung dua kali."""
    hasil = {}
    for jenis, pola in KUNCI.items():
        hasil[jenis] = Counter(re.sub(r"\s+", " ", x).strip("“”\" .,") for x in re.findall(pola, teks))
        teks = re.sub(pola, " ", teks)
    for jenis, pola in LUNAK.items():
        hasil[jenis] = Counter(x.lower() for x in re.findall(pola, teks, re.I))
    hasil["nama"] = Counter(set(re.findall(NAMA, teks)))
    return hasil


def banding(sebelum, sesudah):
    a, b = ambil(sebelum), ambil(sesudah)
    gagal, waspada = [], []
    for jenis in KUNCI:
        gagal += [f"{jenis} hilang: {x}" for x in a[jenis] - b[jenis]] + [f"{jenis} baru: {x}" for x in b[jenis] - a[jenis]]
    for jenis in LUNAK:
        waspada += [f"{jenis} {x!r}: {a[jenis][x]} jadi {b[jenis][x]}" for x in sorted(a[jenis] | b[jenis]) if a[jenis][x] != b[jenis][x]]
    waspada += [f"nama baru: {x}" for x in sorted(b["nama"]) if x not in sebelum]
    return gagal, waspada


def main(argv):
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8")
    if len(argv) != 2:
        print(__doc__)
        return 2
    gagal, waspada = banding(*(Path(x).read_text(encoding="utf-8-sig") for x in argv))
    for judul, isi in (("GAGAL", gagal), ("WASPADA", waspada)):
        for x in isi:
            print(f"{judul}  {x}")
    print(f"{len(gagal)} isi berubah, {len(waspada)} perlu dilihat")
    return 1 if gagal else 0


if __name__ == "__main__":
    raise SystemExit(main(sys.argv[1:]))
