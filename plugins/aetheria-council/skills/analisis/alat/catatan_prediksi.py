#!/usr/bin/env python3
"""Buku catatan prediksi: ditulis sebelum kejadian, dinilai dari data harga, tidak bisa dihapus.

    python catatan_prediksi.py tambah --aset BTC --arah naik --harga 100 --target 110 --batal 95 \\
           --tempo "7 hari" --pola "retest support" --alasan "..."
    python catatan_prediksi.py tambah --aset ETH --arah samping --harga 100 --bawah 95 --atas 105 --tempo 2026-12-31 ...
    python catatan_prediksi.py tempo                     # yang sudah jatuh tempo dan butuh data harga
    python catatan_prediksi.py nilai P-0001 ohlc.csv --catatan "benar karena alasannya, atau kebetulan?"
    python catatan_prediksi.py ringkas

Buku disimpan di ~/Documents/Aetheria_Council/prediksi.json, atau di --buku. Isinya arah, level, dan
alasan. Jumlah aset dan harga beli tidak dicatat. CSV harga: kolom waktu, high, low, close (UTC kalau
tanpa zona). Waktu lilin adalah waktu bukanya. Pustaka standar saja.
"""
from __future__ import annotations

import argparse
import csv
import json
import os
import re
import sys
from datetime import datetime, timedelta, timezone
from pathlib import Path

BUKU = Path.home() / "Documents" / "Aetheria_Council" / "prediksi.json"
CONTOH_MINIMUM = 10          # di bawah ini persentase hanya kebetulan yang terlihat rapi
HASIL = ("benar", "sebagian", "salah")


class Gagal(Exception):
    pass


def sekarang():
    return datetime.now(timezone.utc).replace(microsecond=0)


def waktu(teks):
    teks = str(teks).strip()
    try:
        if re.fullmatch(r"\d{10}(?:\d{3})?", teks):
            return datetime.fromtimestamp(int(teks[:10]), timezone.utc)
        t = datetime.fromisoformat(teks.replace("Z", "+00:00"))
    except ValueError:
        raise Gagal(f"waktu tidak terbaca: {teks}") from None
    return (t if t.tzinfo else t.replace(tzinfo=timezone.utc)).astimezone(timezone.utc)


def baca_tempo(teks, mulai):
    m = re.fullmatch(r"(\d+)\s*(jam|hari|minggu)", teks.strip().lower())
    if m:
        return mulai + int(m[1]) * {"jam": timedelta(hours=1), "hari": timedelta(days=1), "minggu": timedelta(weeks=1)}[m[2]]
    t = waktu(teks)
    return t + timedelta(days=1) if re.fullmatch(r"\d{4}-\d\d-\d\d", teks.strip()) else t


def muat(buku):
    if not buku.exists():
        return []
    try:
        return json.loads(buku.read_text(encoding="utf-8"))
    except ValueError as e:
        raise Gagal(f"{buku} rusak: {e}. Tidak ada yang diubah") from None


def simpan(buku, isi):
    buku.parent.mkdir(parents=True, exist_ok=True)
    sementara = buku.with_suffix(".tmp")
    sementara.write_text(json.dumps(isi, ensure_ascii=False, indent=1), encoding="utf-8")
    os.replace(sementara, buku)


def tambah(buku, a):
    isi, dibuat = muat(buku), sekarang()
    p = {"id": f"P-{len(isi) + 1:04d}", "dibuat": dibuat.isoformat(), "aset": a.aset.upper(), "arah": a.arah,
         "harga": a.harga}
    if a.arah == "samping":
        if a.bawah is None or a.atas is None or not a.bawah < a.harga < a.atas:
            raise Gagal("samping butuh --bawah dan --atas, dengan harga di antaranya")
        p.update(bawah=a.bawah, atas=a.atas)
    else:
        tanda = 1 if a.arah == "naik" else -1
        if a.target is None or a.batal is None or not tanda * a.batal < tanda * a.harga < tanda * a.target:
            raise Gagal(f"{a.arah}: target harus di arah {a.arah} dari harga, pembatal di sisi lawannya")
        p.update(target=a.target, batal=a.batal)
    tempo = baca_tempo(a.tempo, dibuat)
    if tempo <= dibuat:
        raise Gagal("batas waktunya sudah lewat")
    p.update(tempo=tempo.isoformat(), pola=" ".join(a.pola.lower().split()), alasan=a.alasan)
    simpan(buku, isi + [p])
    return f"{p['id']} dicatat: {p['aset']} {p['arah']}, sampai {p['tempo']}"


def jatuh_tempo(buku):
    kini = sekarang()
    habis = [p for p in muat(buku) if "hasil" not in p and waktu(p["tempo"]) <= kini]
    if not habis:
        return "Tidak ada prediksi yang jatuh tempo."
    return "\n".join(["Ambil data harga untuk rentang ini, lalu jalankan `nilai`:", "",
                      "| ID | Aset | Arah | Dari (UTC) | Sampai (UTC) | Pola |", "| --- | --- | --- | --- | --- | --- |"]
                     + [f"| {p['id']} | {p['aset']} | {p['arah']} | {p['dibuat']} | {p['tempo']} | {p['pola']} |" for p in habis])


KOLOM = {"waktu": ("waktu", "time", "date", "datetime", "timestamp", "open_time", "tanggal"),
         "tinggi": ("high", "tinggi", "h"), "rendah": ("low", "rendah", "l"), "tutup": ("close", "tutup", "c")}


def baca_harga(jalur):
    with open(jalur, encoding="utf-8-sig", newline="") as f:
        baris = csv.DictReader(f)
        nama = {(k or "").strip().lower(): k for k in baris.fieldnames or []}
        pakai = {k: next((nama[n] for n in calon if n in nama), None) for k, calon in KOLOM.items()}
        if None in pakai.values():
            raise Gagal("CSV butuh kolom waktu, high, low, close")
        try:
            lilin = sorted((waktu(b[pakai["waktu"]]), *(float(b[pakai[k]]) for k in ("tinggi", "rendah", "tutup")))
                           for b in baris)
        except ValueError as e:
            raise Gagal(f"angka tidak terbaca di {jalur}: {e}") from None
    if len(lilin) < 2:
        raise Gagal("data harga kurang dari dua lilin")
    return lilin


def putuskan(p, lilin):
    """(hasil, kenapa). Hanya lilin yang dibuka sesudah prediksi dicatat dan sebelum jatuh tempo."""
    mulai, tempo = waktu(p["dibuat"]), waktu(p["tempo"])
    langkah = min(b[0] - a[0] for a, b in zip(lilin, lilin[1:]))
    pakai = [x for x in lilin if mulai <= x[0] < tempo]
    if not pakai or pakai[0][0] - mulai > langkah or tempo - pakai[-1][0] > langkah:
        raise Gagal(f"data harga tidak menutup {p['dibuat']} sampai {p['tempo']}")
    lompat = [a[0] for a, b in zip(pakai, pakai[1:]) if b[0] - a[0] > langkah]
    if lompat:
        raise Gagal(f"ada lilin yang hilang sesudah {lompat[0].isoformat()}")
    if p["arah"] == "samping":
        for t, tinggi, rendah, _ in pakai:
            if tinggi > p["atas"] or rendah < p["bawah"]:
                return "salah", f"keluar rentang pada {t.isoformat()}"
        return "benar", "tetap di dalam rentang"
    naik = p["arah"] == "naik"
    for t, tinggi, rendah, _ in pakai:
        kena = tinggi >= p["target"] if naik else rendah <= p["target"]
        batal = rendah <= p["batal"] if naik else tinggi >= p["batal"]
        if kena and batal:
            raise Gagal(f"target dan pembatal tersentuh di lilin yang sama ({t.isoformat()}). Pakai lilin yang lebih kecil")
        if kena or batal:
            return ("benar", f"target tersentuh {t.isoformat()}") if kena else ("salah", f"pembatal tersentuh {t.isoformat()}")
    jalan = (pakai[-1][3] - p["harga"]) / (p["target"] - p["harga"])
    return ("sebagian" if jalan >= 0.5 else "salah"), f"sampai batas waktu baru {jalan:.0%} jalan ke target"


def nilai(buku, a):
    isi = muat(buku)
    p = next((x for x in isi if x["id"].lower() == a.id.lower()), None)
    if not p:
        raise Gagal(f"{a.id} tidak ada")
    if "hasil" in p:
        raise Gagal(f"{p['id']} sudah dinilai {p['hasil']} dan tidak ditulis ulang")
    if waktu(p["tempo"]) > sekarang():
        raise Gagal(f"{p['id']} belum jatuh tempo ({p['tempo']})")
    hasil, kenapa = putuskan(p, baca_harga(a.harga))
    p.update(hasil=hasil, kenapa=kenapa, catatan=a.catatan, dinilai=sekarang().isoformat())
    simpan(buku, isi)
    return f"{p['id']}: {hasil} ({kenapa})"


def hitungan(isi):
    n = len(isi)
    jumlah = [sum(p["hasil"] == h for p in isi) for h in HASIL]
    persen = f"{jumlah[0] / n:.0%}" if n >= CONTOH_MINIMUM else "belum cukup contoh"
    return " | ".join(map(str, [n, *jumlah, persen]))


def ringkas(buku):
    semua = muat(buku)
    isi = [p for p in semua if "hasil" in p]
    if not isi:
        return f"{len(semua)} prediksi dicatat, belum ada yang dinilai."
    kepala = ["Dinilai", "Benar", "Sebagian", "Salah", "Tepat"]
    baris = lambda nama, data: f"| {nama} | {hitungan(data)} |"
    b = [f"{len(semua)} dicatat, {len(isi)} dinilai.", "", f"| Rentang | {' | '.join(kepala)} |", "| --- " * 6 + "|"]
    for hari in (7, 30, 90, None):
        data = [p for p in isi if hari is None or sekarang() - waktu(p["dinilai"]) <= timedelta(days=hari)]
        if data:
            b.append(baris(f"{hari} hari" if hari else "semua", data))
    b += ["", f"| Pola | {' | '.join(kepala)} |", "| --- " * 6 + "|"]
    b += [baris(pola, [p for p in isi if p["pola"] == pola]) for pola in sorted({p["pola"] for p in isi})]
    return "\n".join(b)


def main(argv=None):
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8", errors="replace")
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--buku", type=Path, default=BUKU)
    sub = ap.add_subparsers(dest="perintah", required=True)
    s = sub.add_parser("tambah")
    for k in ("aset", "pola", "alasan"):
        s.add_argument(f"--{k}", required=True)
    s.add_argument("--tempo", required=True, help='"12 jam", "7 hari", "4 minggu", atau tanggal YYYY-MM-DD (sampai akhir hari itu, UTC)')
    s.add_argument("--arah", required=True, choices=("naik", "turun", "samping"))
    s.add_argument("--harga", type=float, required=True, help="harga pasar saat prediksi ditulis")
    for k in ("target", "batal", "bawah", "atas"):
        s.add_argument(f"--{k}", type=float)
    sub.add_parser("tempo")
    s = sub.add_parser("nilai")
    s.add_argument("id")
    s.add_argument("harga", type=Path, help="CSV harga")
    s.add_argument("--catatan", required=True)
    sub.add_parser("ringkas")
    a = ap.parse_args(argv)
    try:
        print({"tambah": lambda: tambah(a.buku, a), "tempo": lambda: jatuh_tempo(a.buku),
               "nilai": lambda: nilai(a.buku, a), "ringkas": lambda: ringkas(a.buku)}[a.perintah]())
    except (Gagal, OSError) as e:
        print(f"Gagal: {e}", file=sys.stderr)
        return 2
    return 0


if __name__ == "__main__":
    sys.exit(main())
