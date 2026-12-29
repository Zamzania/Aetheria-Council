# Dari academic-writing-skills (c) 2026 Agustino Halim, MIT. Lihat LISENSI-PIHAK-KETIGA.md.
# Diubah untuk Aetheria Council: keterangan modul saja.
"""Find a finding's quote in the frozen manuscript. Used by report_audit.py.

normal() is the one text normalisation every quote comparison uses: bold and code marks dropped,
whitespace collapsed.
"""

import re

PANJANG_KUTIPAN_MIN = 8
JENDELA_BARIS = 6


def normal(t):
    return re.sub(r"\s+", " ", t.replace("**", "").replace("`", "")).strip()


def verifikasi(temuan, baris):
    kutipan = normal(temuan.get("quote", ""))
    if len(kutipan) < PANJANG_KUTIPAN_MIN:
        return False, temuan.get("line")
    cocok = baris_memuat(kutipan, baris) or awal_kutipan_terbungkus(kutipan, baris)
    if not cocok:
        return False, temuan.get("line")
    target = temuan.get("line") or 0
    return True, min(cocok, key=lambda no: abs(no - target))


def baris_memuat(kutipan, baris):
    return [no for no, b in enumerate(baris, 1) if kutipan in normal(b)]


def awal_kutipan_terbungkus(kutipan, baris):
    """Only the line a wrapped quote starts on counts, so the line number points at its start."""
    cocok = []
    for no in range(1, len(baris) + 1):
        awal = normal(baris[no - 1])
        posisi = normal(" ".join(baris[no - 1:no - 1 + JENDELA_BARIS])).find(kutipan)
        if awal and 0 <= posisi < len(awal):
            cocok.append(no)
    return cocok
