# Dari academic-writing-skills (c) 2026 Agustino Halim, MIT. Lihat LISENSI-PIHAK-KETIGA.md.
# Diubah untuk Aetheria Council: hanya bagian yang dipakai; "dan", "dkk.", dan kata Indonesia ikut dikenali.
"""Pola sitasi penulis-tahun dan bernomor. Dipakai claim_check/citations.py.

Asalnya check_manuscript_en.py.
"""

import re

KURUNG_NOMOR = re.compile(r"(?<![\w\]])\[([\d\s,;–\-−]+)\](?!\()")
BUTIR_NOMOR = re.compile(r"(\d+)(?:\s*[–\-−]\s*(\d+))?")
TAHUN = re.compile(r"(?:19|20)\d\d")
RENTANG_MAKS = 50

_N = r"[A-ZÀ-ÖØ-Þ][\w'’\-]+"
_LAIN = rf"(?:\s(?:and|&|dan)\s{_N}|,?\s(?:et al\.?|dkk\.?))"
SITASI_KURUNG = re.compile(r"[(\[]([^()\[\]]*?\b(?:19|20)\d\d[a-z]?[^()\[\]]*)[)\]]")
SITASI_NARASI = re.compile(rf"\b({_N}{_LAIN}?)\s[(\[]((?:19|20)\d\d[a-z]?)[)\],;]")
PENGGAL = re.compile(rf"({_N}(?:\s{_N})?){_LAIN}?,?\s((?:19|20)\d\d[a-z]?)")
BUKAN_NAMA = set("""January February March April May June July August September October
November December Accessed Table Tables Fig Figure Section Version Release Januari Februari Maret Mei
Juni Juli Agustus Oktober Desember Diakses Tabel Gambar Bab Tahun Nomor No Pasal UU""".split())


def nomor_sitasi(teks):
    return [n for kurung in KURUNG_NOMOR.finditer(teks) for n in _isi_kurung(kurung.group(1))]


def _isi_kurung(isi):
    if all(TAHUN.fullmatch(angka) for angka in re.findall(r"\d+", isi)):
        return []
    rentang = [_rentang(butir) for butir in re.split(r"[,;]", isi)]
    return [] if None in rentang else [n for r in rentang for n in r]


def _rentang(butir):
    m = BUTIR_NOMOR.fullmatch(butir.strip())
    if not m:
        return None
    awal, akhir = int(m.group(1)), int(m.group(2) or m.group(1))
    if awal < 1 or akhir < awal or akhir - awal > RENTANG_MAKS:
        return None
    return range(awal, akhir + 1)
