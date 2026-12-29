"""Mencocokkan catatan kaki dengan daftar pustaka. Untuk naskah gaya Chicago (notes-bibliography).

Pemeriksa sitasi lain di folder ini membaca pola penulis-tahun, misalnya (Strange, 1988). Skripsi
HI sering memakai catatan kaki, jadi modul ini yang menjembatani: tiap catatan kaki dipecah per
sumber (dipisah titik koma), lalu dicari entrinya di daftar pustaka lewat nama penulis, kata
judul, dan nomor peraturan. Bentuk pendek ("Strange, States and Markets, hlm. 30") dan Ibid. ikut
terbaca.

Pencocokan ini memakai kemiripan kata, bukan pemahaman. "Tidak ketemu" berarti perlu dilihat orang,
bukan berarti salah. Skrip ini juga tidak tahu apakah sumbernya benar-benar mengatakan itu.

Masukan: Markdown dengan catatan kaki [^1] dan definisi "[^1]: ...". Dari Word, jalankan
prepare_audit.py dulu lalu pakai manuscript.md hasilnya.

Pemakaian:
    python catatan_kaki.py manuscript.md
    python catatan_kaki.py manuscript.md --out peta_catatan_kaki.md

Keluar 0 kalau semua cocok, 1 kalau ada yang perlu dilihat, 2 kalau masukannya tidak bisa dipakai.
Tidak memakai jaringan.
"""

import argparse
import os
import re
import sys
from typing import NamedTuple

import verify_references as vr

DEFINISI = re.compile(r"^\s*\[\^(\d+)\]:\s*(.*)$")
PENANDA = re.compile(r"\[\^(\d+)\]")
IBID = re.compile(r"^\W*(?:ibid|ibidem|loc\.?\s*cit)\b", re.I)
KATA = re.compile(r"[a-z0-9]{3,}")
UMUM = frozenset("""
dan yang dari untuk dengan pada dalam oleh atas para hlm hal lihat juga bab pasal ayat nomor tahun
tentang the and for from with see also page pages pp vol edisi edition terj diterjemahkan jurnal journal
press university universitas https http www org com diakses accessed
""".split())
# "Nomor 27 Tahun 2024", "No. 27/2024", "13/POJK.02/2018"
PERATURAN = re.compile(r"(?:nomor|no\.?)\s*(\d+)(?:/[\w.]+)?\s*tahun\s*(\d{4})|"
                       r"\b(\d{1,3})/(?:[A-Z][\w.]*/)?((?:19|20)\d\d)\b", re.I)
# Nomor dan tahun yang sama bisa milik peraturan yang berbeda: UU 4/2023 bukan PP 4/2023.
JENIS_ATURAN = [(k, re.compile(rf"\b(?:{p})\b", re.I)) for k, p in (
    ("perppu", r"peraturan pemerintah pengganti undang[- ]undang|perp+u"),
    ("seojk", r"surat edaran otoritas jasa keuangan|seojk"),
    ("pojk", r"peraturan otoritas jasa keuangan|pojk"),
    ("pbi", r"peraturan bank indonesia|pbi"),
    ("perpres", r"peraturan presiden|perpres"),
    ("pp", r"peraturan pemerintah|pp"),
    ("permendag", r"peraturan menteri perdagangan|permendag"),
    ("pmk", r"peraturan menteri keuangan|pmk"),
    ("bappebti", r"peraturan (?:kepala )?(?:bappebti|badan pengawas perdagangan berjangka komoditi)|perba(?:ppebti)?"),
    ("permen", r"peraturan menteri|permen\w*"),
    ("keputusan", r"keputusan|kep(?:pres|men\w*)"),
    ("uu", r"undang[- ]undang|uu"),
    ("", r"peraturan|surat edaran"))]
SITASI = re.compile(r"\b(?:19|20)\d\d\b|\bhlm\.?\s*\d|,\s*\d+(?:[–-]\d+)?\.?\s*$|[“\"]")
# judul majalah/jurnal berakhir di sini; halaman dan tahun tidak ikut dihitung sebagai kata judul
AMBANG_KUAT, AMBANG_NAMA = 0.6, 0.3


class Catatan(NamedTuple):
    nomor: int
    baris: int              # baris tempat nomornya pertama muncul di badan, 0 kalau tidak ada
    teks: str
    entri: list             # indeks entri daftar pustaka
    hilang: list            # bagian yang tidak ketemu entrinya


def definisi(baris):
    """{nomor: teks} dari baris "[^1]: ..." termasuk sambungan yang menjorok."""
    hasil, kini = {}, None
    for b in baris:
        m = DEFINISI.match(b)
        if m:
            kini = int(m.group(1))
            hasil[kini] = m.group(2).strip()
        elif kini is not None and b[:1].isspace() and b.strip():
            hasil[kini] += " " + b.strip()
        elif b.strip():
            kini = None
    return hasil


def letak(baris):
    """{nomor: baris pertama} penanda di badan naskah."""
    hasil = {}
    for no, b in enumerate(baris, 1):
        if not DEFINISI.match(b):
            for n in PENANDA.findall(b):
                hasil.setdefault(int(n), no)
    return hasil


def _kata(teks):
    return {k for k in KATA.findall(vr.norm(teks)) if k not in UMUM and not re.fullmatch(r"(?:19|20)\d\d", k)}


def _aturan(teks):
    """{(jenis, nomor, tahun)}. Jenis diambil dari nomornya sendiri, atau sebutan terdekat di depannya."""
    hasil = set()
    for m in PERATURAN.finditer(teks):
        nomor, tahun = m.group(1) or m.group(3), m.group(2) or m.group(4)
        jenis = [j for j, pola in JENIS_ATURAN if pola.search(m.group(0).replace("/", " ").replace(".", " "))]
        if not jenis:
            depan = [(-x.end(), i, j) for i, (j, pola) in enumerate(JENIS_ATURAN)
                     for x in pola.finditer(teks[:m.start()])]
            jenis = [min(depan)[2]] if depan else []
        if jenis:
            hasil.add((jenis[0], nomor, tahun))
    return hasil


def _sama_aturan(kiri, kanan):
    return any(a[1:] == b[1:] and (a[0] == b[0] or "" in (a[0], b[0])) for a in kiri for b in kanan)


def _nilai(bagian, entri):
    """0..1 seberapa mirip satu bagian catatan kaki dengan satu entri, dan apakah namanya cocok."""
    aturan_b, aturan_e = _aturan(bagian), _aturan(entri["text"])
    if aturan_b and aturan_e:
        return (1.0, True) if _sama_aturan(aturan_b, aturan_e) else (0.0, False)
    kb, ke = _kata(bagian), _kata(vr.URL_RE.sub(" ", entri["text"]))
    nama = set(vr.norm(entri["author"]).split())
    ada_nama = bool(nama) and nama <= set(vr.norm(bagian).split())
    judul = ke - nama
    if not judul or not kb:
        return (0.0, ada_nama)
    sama = len((kb - nama) & judul)
    # bentuk pendek hanya memuat sebagian judul, bentuk lengkap memuat lebih banyak dari entrinya
    return sama / max(2, min(len(kb - nama), len(judul))), ada_nama


def cari_entri(bagian, entri):
    """Indeks entri terbaik untuk satu bagian, atau None."""
    calon = []
    for i, e in enumerate(entri):
        nilai, nama = _nilai(bagian, e)
        if nilai >= AMBANG_KUAT or (nama and nilai >= AMBANG_NAMA):
            calon.append((nilai + (0.5 if nama else 0), i))
    return max(calon, key=lambda c: (c[0], -c[1]))[1] if calon else None


def pecah(teks):
    """Bagian per sumber. Titik koma di dalam tanda kutip atau kurung tidak memecah."""
    bagian, dalam, kini = [], 0, []
    for c in teks:
        if c in "([“":
            dalam += 1
        elif c in ")]”":
            dalam = max(0, dalam - 1)
        if c == ";" and not dalam:
            bagian.append("".join(kini))
            kini = []
        else:
            kini.append(c)
    bagian.append("".join(kini))
    return [b.strip() for b in bagian if b.strip()]


def cocokkan(baris, entri):
    """Daftar Catatan, urut nomor."""
    isi, tempat = definisi(baris), letak(baris)
    hasil, sebelum = [], None
    for n in sorted(isi):
        ketemu, hilang = [], []
        for b in pecah(isi[n]):
            i = sebelum if IBID.match(b) else cari_entri(b, entri)
            if i is not None:
                if i not in ketemu:
                    ketemu.append(i)
                sebelum = i
            elif SITASI.search(b):       # catatan penjelas tanpa sumber tidak dihitung
                hilang.append(b)
        hasil.append(Catatan(n, tempat.get(n, 0), isi[n], ketemu, hilang))
    return hasil


def entri_pustaka(teks):
    baris = vr.find_section(teks)
    return [] if baris is None else vr.parse_entries(baris)


def temuan(baris, catatan, entri, dipakai_lain=()):
    """(baris, bobot, pesan). Hanya penanda dan isi yang tidak berpasangan yang pasti salah ("heavy").
    dipakai_lain: indeks entri yang sudah disitasi dengan cara lain."""
    keluar, tempat, isi = [], letak(baris), definisi(baris)
    for c in catatan:
        if not c.baris:
            keluar.append((0, "heavy", f"catatan kaki {c.nomor} tidak punya penanda di badan naskah"))
        for b in c.hilang:
            keluar.append((c.baris, "light",
                           f"catatan kaki {c.nomor}: sumbernya tidak ketemu di daftar pustaka: {b[:90]}"))
    for n in sorted(set(tempat) - set(isi)):
        keluar.append((tempat[n], "heavy", f"penanda catatan kaki {n} tidak punya isi"))
    dipakai = {i for c in catatan for i in c.entri} | set(dipakai_lain)
    for i, e in enumerate(entri):
        if i not in dipakai:
            keluar.append((baris_entri(baris, e), "light",
                           f"entri pustaka tidak dirujuk catatan kaki mana pun: {e['text'][:80]}"))
    return keluar


def baris_entri(baris, e):
    kunci = vr.norm(e["text"])[:40]
    for no, b in enumerate(baris, 1):
        if kunci and vr.norm(vr.MARKER.sub("", b)).startswith(kunci[:len(kunci) // 2 or 1]):
            return no
    return 0


def laporan(jalur, catatan, entri, lihat):
    sel = vr.cell
    k = [f"# Peta catatan kaki: {os.path.basename(jalur)}", "",
         f"{len(catatan)} catatan kaki, {len(entri)} entri daftar pustaka, {len(lihat)} hal perlu dilihat.", "",
         "Pencocokan memakai kemiripan kata. Bukan bukti bahwa sumbernya mendukung kalimatnya.", ""]
    if lihat:
        k += ["## Perlu dilihat", ""] + [f"- L{no}: {p}" if no else f"- {p}" for no, _, p in lihat] + [""]
    k += ["## Per catatan kaki", "", "| No | Baris | Catatan kaki | Entri daftar pustaka |", "|---|---|---|---|"]
    for c in catatan:
        nama = "; ".join(entri[i]["text"][:60] for i in c.entri) or "-"
        k.append(f"| {c.nomor} | {c.baris or '-'} | {sel(c.teks[:140])} | {sel(nama)} |")
    return "\n".join(k) + "\n"


def main(argv=None):
    ap = argparse.ArgumentParser(description="Cocokkan catatan kaki dengan daftar pustaka.")
    ap.add_argument("naskah")
    ap.add_argument("--out", help="tulis laporan ke file ini, bukan ke layar")
    a = ap.parse_args(argv)
    if not os.path.isfile(a.naskah):
        print(f"tidak ada: {a.naskah}", file=sys.stderr)
        return 2
    with open(a.naskah, encoding="utf-8", errors="replace") as f:
        teks = f.read()
    baris, entri = teks.splitlines(), entri_pustaka(teks)
    if not definisi(baris):
        print("Tidak ada catatan kaki. Dari Word, jalankan prepare_audit.py dulu lalu pakai manuscript.md.",
              file=sys.stderr)
        return 2
    if not entri:
        print("Judul Daftar Pustaka tidak ketemu.", file=sys.stderr)
        return 2
    catatan = cocokkan(baris, entri)
    lihat = temuan(baris, catatan, entri)
    md = laporan(a.naskah, catatan, entri, lihat)
    if a.out:
        with open(a.out, "w", encoding="utf-8") as f:
            f.write(md)
    else:
        sys.stdout.reconfigure(encoding="utf-8", errors="replace")
        print(md)
    print(f"{len(catatan)} catatan kaki, {len(lihat)} perlu dilihat", file=sys.stderr)
    return 1 if lihat else 0


if __name__ == "__main__":
    sys.exit(main())
