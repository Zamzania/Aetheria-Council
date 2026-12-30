# Koefisien M-Score dari Beneish (1999) dan Z'' dari Altman. Susunan pemeriksaannya terinspirasi yennanliu/InvestSkill
# dan niexia/investment-skills (MIT). Kodenya ditulis sendiri.
"""Menilai perusahaan dari angka laporan keuangannya: DCF tiga skenario, DCF terbalik, dan mutu laba.

    python nilai_saham.py contoh                       menulis dua berkas contoh ke folder ini
    python nilai_saham.py dcf nilai.json
    python nilai_saham.py kualitas laporan.json

Semua angka uang dalam satuan yang sama (misalnya miliar rupiah), saham dalam satuan yang sepadan.
Angka yang tidak ada membuat hitungannya berhenti, bukan diisi nol. Pustaka standar saja.
"""
import argparse
import json
import sys
from pathlib import Path

CONTOH = {
    "nilai.json": {"arus_kas_bebas": 1000, "utang_bersih": 2000, "jumlah_saham": 100, "harga_saham": 150, "tahun": 5,
                   "skenario": {"buruk": {"tumbuh": 0.02, "diskonto": 0.13, "terminal": 0.03},
                                "dasar": {"tumbuh": 0.08, "diskonto": 0.12, "terminal": 0.04},
                                "baik": {"tumbuh": 0.14, "diskonto": 0.11, "terminal": 0.05}}},
    "laporan.json": {
        "lalu": {"penjualan": 1000, "beban_pokok": 600, "piutang": 100, "aset_lancar": 400, "aset_tetap": 500, "total_aset": 1000,
                 "penyusutan": 50, "beban_usaha": 200, "utang_lancar": 200, "utang_jangka_panjang": 300},
        "kini": {"penjualan": 1200, "beban_pokok": 730, "piutang": 160, "aset_lancar": 480, "aset_tetap": 560, "total_aset": 1200,
                 "penyusutan": 52, "beban_usaha": 230, "utang_lancar": 260, "utang_jangka_panjang": 330, "laba_bersih": 90,
                 "arus_kas_operasi": 60, "laba_usaha": 188, "laba_ditahan": 250, "total_liabilitas": 640, "ekuitas": 560,
                 "belanja_modal": 112}}}


def nilai(d, tumbuh, diskonto, terminal):
    """Nilai per saham dan porsi nilai sesudah tahun terakhir. `tumbuh` satu angka, atau satu per tahun."""
    if diskonto - terminal < 0.01:
        raise ValueError("Tingkat diskonto harus paling sedikit 1 poin di atas pertumbuhan terminal, kalau tidak nilainya meledak.")
    laju = tumbuh if isinstance(tumbuh, list) else [tumbuh] * d["tahun"]
    kas, total = d["arus_kas_bebas"], 0.0
    if kas <= 0:
        raise ValueError("Arus kas bebasnya nol atau negatif. DCF sederhana ini tidak cocok, lihat valuasi.md.")
    for t, g in enumerate(laju, 1):
        kas *= 1 + g
        total += kas / (1 + diskonto) ** t
    akhir = kas * (1 + terminal) / (diskonto - terminal) / (1 + diskonto) ** len(laju)
    return (total + akhir - d["utang_bersih"]) / d["jumlah_saham"], akhir / (total + akhir)


def terbalik(d, s):
    """Pertumbuhan tahunan yang harus terjadi supaya harga sekarang pas. None kalau di luar -50% sampai +100%."""
    a, b = -0.5, 1.0
    f = lambda g: nilai(d, g, s["diskonto"], s["terminal"])[0] - d["harga_saham"]
    if f(a) > 0 or f(b) < 0:
        return None
    for _ in range(80):
        m = (a + b) / 2
        a, b = (m, b) if f(m) < 0 else (a, m)
    return (a + b) / 2


def dcf(d):
    h = d["harga_saham"]
    baris = ["| Skenario | Tumbuh | Diskonto | Terminal | Nilai per saham | Terhadap harga | Nilai sesudah tahun terakhir |",
             "| --- | --- | --- | --- | --- | --- | --- |"]
    for nama, s in d["skenario"].items():
        n, porsi = nilai(d, s["tumbuh"], s["diskonto"], s["terminal"])
        laju = "per tahun" if isinstance(s["tumbuh"], list) else f"{s['tumbuh']:.1%}"
        baris.append(f"| {nama} | {laju} | {s['diskonto']:.1%} | {s['terminal']:.1%} | {n:,.1f} | {n / h - 1:+.0%} | {porsi:.0%} |")
    s = d["skenario"].get("dasar") or next(iter(d["skenario"].values()))
    g = terbalik(d, s)
    baris += ["", f"**DCF terbalik**: harga {h:,.6g} baru pas kalau arus kasnya tumbuh "
              + (f"{g:.1%} per tahun selama {d['tahun']} tahun" if g is not None else "di luar rentang -50% sampai 100% per tahun")
              + f", dengan diskonto {s['diskonto']:.1%} dan terminal {s['terminal']:.1%}. Bandingkan dengan yang pernah dicapainya.", "",
              "**Kalau dua asumsi terpentingnya digeser** (nilai per saham, pertumbuhan skenario dasar):", ""]
    tm = [s["terminal"] + x for x in (-0.01, 0, 0.01)]
    baris += ["| Diskonto | " + " | ".join(f"terminal {t:.1%}" for t in tm) + " |", "| --- " * 4 + "|"]
    for r in (s["diskonto"] + x for x in (-0.01, 0, 0.01)):
        sel = []
        for t in tm:
            try:
                sel.append(f"{nilai(d, s['tumbuh'], r, t)[0]:,.1f}")
            except ValueError:
                sel.append("tidak sah")
        baris.append(f"| {r:.1%} | " + " | ".join(sel) + " |")
    if nilai(d, s["tumbuh"], s["diskonto"], s["terminal"])[1] > 0.75:
        baris += ["", "Lebih dari tiga perempat nilainya datang dari masa sesudah tahun terakhir. Angka ini bergantung pada tebakan jauh ke depan."]
    return "\n".join(baris)


def beneish(i):
    return (-4.84 + 0.920 * i["DSRI"] + 0.528 * i["GMI"] + 0.404 * i["AQI"] + 0.892 * i["SGI"] + 0.115 * i["DEPI"]
            - 0.172 * i["SGAI"] + 4.679 * i["TATA"] - 0.327 * i["LVGI"])


def indeks(a, b):
    """Delapan indeks Beneish. a tahun lalu, b tahun ini."""
    margin = lambda x: (x["penjualan"] - x["beban_pokok"]) / x["penjualan"]
    lain = lambda x: 1 - (x["aset_lancar"] + x["aset_tetap"]) / x["total_aset"]
    susut = lambda x: x["penyusutan"] / (x["penyusutan"] + x["aset_tetap"])
    utang = lambda x: (x["utang_lancar"] + x["utang_jangka_panjang"]) / x["total_aset"]
    return {"DSRI": (b["piutang"] / b["penjualan"]) / (a["piutang"] / a["penjualan"]), "GMI": margin(a) / margin(b),
            "AQI": lain(b) / lain(a), "SGI": b["penjualan"] / a["penjualan"], "DEPI": susut(a) / susut(b),
            "SGAI": (b["beban_usaha"] / b["penjualan"]) / (a["beban_usaha"] / a["penjualan"]), "LVGI": utang(b) / utang(a),
            "TATA": (b["laba_bersih"] - b["arus_kas_operasi"]) / b["total_aset"]}


def altman(b):
    return (6.56 * (b["aset_lancar"] - b["utang_lancar"]) / b["total_aset"] + 3.26 * b["laba_ditahan"] / b["total_aset"]
            + 6.72 * b["laba_usaha"] / b["total_aset"] + 1.05 * b["ekuitas"] / b["total_liabilitas"])


def kualitas(d):
    a, b = d["lalu"], d["kini"]
    i = indeks(a, b)
    m, z = beneish(i), altman(b)
    rata = (a["total_aset"] + b["total_aset"]) / 2
    jual, piutang = b["penjualan"] / a["penjualan"] - 1, b["piutang"] / a["piutang"] - 1
    ubah = b["arus_kas_operasi"] / b["laba_bersih"]
    tanda = lambda buruk, teks: teks if buruk else "tidak ada tanda"
    baris = [("arus kas operasi ÷ laba bersih", f"{ubah:.2f}", tanda(b["laba_bersih"] > 0 and ubah < 0.8, "laba belum jadi uang")),
             ("arus kas bebas", f"{b['arus_kas_operasi'] - b['belanja_modal']:,.0f}", tanda(b["arus_kas_operasi"] < b["belanja_modal"], "belanja modal dibiayai utang atau kas lama")),
             ("piutang tumbuh, penjualan tumbuh", f"{piutang:.0%}, {jual:.0%}", tanda(piutang > jual + 0.05, "piutang lebih cepat dari penjualan")),
             ("akrual ÷ rata-rata aset (Sloan)", f"{(b['laba_bersih'] - b['arus_kas_operasi']) / rata:.1%}", tanda((b["laba_bersih"] - b["arus_kas_operasi"]) / rata > 0.05, "porsi laba yang bukan uang besar")),
             ("M-Score Beneish", f"{m:.2f}", "di atas -1,78: layak diperiksa" if m > -1.78 else "di antara -2,22 dan -1,78: waspada" if m > -2.22 else "tidak ada tanda"),
             ("Z'' Altman", f"{z:.2f}", "di bawah 1,1: daerah bahaya" if z < 1.1 else "di antara 1,1 dan 2,6: abu-abu" if z < 2.6 else "di atas 2,6: aman"),
             ("ROE = margin × perputaran × pengungkit",
              f"{b['laba_bersih'] / b['ekuitas']:.1%} = {b['laba_bersih'] / b['penjualan']:.1%} × {b['penjualan'] / b['total_aset']:.2f} × {b['total_aset'] / b['ekuitas']:.2f}",
              "lihat bagian mana yang menggerakkannya")]
    return "\n".join(["| Ukuran | Nilai | Tanda |", "| --- | --- | --- |"] + [f"| {x} | {y} | {t} |" for x, y, t in baris] + [
        "", "Indeks Beneish: " + ", ".join(f"{k} {v:.3f}" for k, v in i.items()) + ".",
        "Tanda berarti baca catatan laporan keuangannya, bukan tuduhan. M-Score dan Z'' tidak dipakai untuk bank, asuransi, dan perusahaan pembiayaan."])


def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("perintah", choices=("contoh", "dcf", "kualitas"))
    ap.add_argument("berkas", nargs="?", type=Path)
    o = ap.parse_args(argv)
    if o.perintah == "contoh":
        for nama, isi in CONTOH.items():
            if Path(nama).exists():
                print(f"{nama} sudah ada, tidak ditimpa")
                continue
            Path(nama).write_text(json.dumps(isi, indent=2), encoding="utf-8")
            print(f"Ditulis: {nama}")
        return 0
    try:
        if not o.berkas:
            raise ValueError("sebut berkas JSON-nya")
        print({"dcf": dcf, "kualitas": kualitas}[o.perintah](json.loads(o.berkas.read_text(encoding="utf-8"))))
    except KeyError as e:
        print(f"Gagal: angka {e} tidak ada di berkas. Lengkapi dari laporannya, jangan diisi nol.", file=sys.stderr)
        return 1
    except (OSError, ValueError, ZeroDivisionError, TypeError) as e:
        print(f"Gagal: {e}", file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
