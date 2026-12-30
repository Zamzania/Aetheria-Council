"""Permintaan, penawaran, dan monopoli dengan garis lurus: angka dan grafiknya. Pustaka standar saja.

    python kurva.py pasar --permintaan 100 2 --penawaran 10 1
    python kurva.py pasar --permintaan 100 2 --penawaran 10 1 --pajak 6 --svg pajak.svg
    python kurva.py pasar --permintaan 100 2 --penawaran 10 1 --atap 20
    python kurva.py monopoli --permintaan 100 2 --biaya 10

--permintaan A B berarti jumlah diminta = A - B x harga.
--penawaran  C D berarti jumlah ditawarkan = C + D x harga. C boleh negatif.
Pilih satu dari --pajak, --subsidi, --atap (harga tertinggi), atau --dasar (harga terendah).

Garis lurus adalah penyederhanaan untuk belajar. Untuk pasar nyata, elastisitasnya diambil dari penelitian.
"""
import argparse
import sys
from pathlib import Path


def pasar(a, b, c, d, pajak=0.0, atap=None, dasar=None):
    """Keseimbangan sebelum dan sesudah campur tangan. Subsidi adalah pajak negatif."""
    if b <= 0 or d <= 0:
        raise ValueError("B dan D harus lebih dari nol: permintaan turun dan penawaran naik saat harga naik.")
    p0 = (a - c) / (b + d)
    q0 = a - b * p0
    if p0 <= 0 or q0 <= 0:
        raise ValueError("Kedua garis tidak bertemu di harga dan jumlah yang positif.")
    h = {"harga": p0, "jumlah": q0, "elastisitas permintaan": -b * p0 / q0, "elastisitas penawaran": d * p0 / q0,
         "surplus pembeli": surplus_pembeli(a, b, p0, q0), "surplus penjual": surplus_penjual(c, d, p0, q0)}
    baru = None
    if pajak:
        beli = p0 + pajak * d / (b + d)
        jual, q = beli - pajak, a - b * beli
        if q <= 0 or jual <= 0:
            raise ValueError("Pajaknya sebesar itu sampai pasarnya hilang.")
        baru = {"harga dibayar pembeli": beli, "harga diterima penjual": jual, "jumlah": q,
                "penerimaan pajak" if pajak > 0 else "biaya subsidi": abs(pajak) * q,
                "porsi pembeli (%)": 100 * d / (b + d), "surplus pembeli": surplus_pembeli(a, b, beli, q),
                "surplus penjual": surplus_penjual(c, d, jual, q), "kerugian bobot mati": 0.5 * pajak * (q0 - q)}
    elif atap is not None or dasar is not None:
        p = atap if atap is not None else dasar
        if (atap is not None and p >= p0) or (dasar is not None and p <= p0):
            return h, None
        diminta, ditawar = max(a - b * p, 0), max(c + d * p, 0)
        q = min(diminta, ditawar)
        nilai_beli, biaya_jual = (a - q) / b, max((q - c) / d, 0)      # harga di tiap garis pada jumlah yang terjual
        baru = {"harga": p, "jumlah terjual": q, "kekurangan barang" if atap is not None else "kelebihan barang": abs(diminta - ditawar),
                "surplus pembeli": surplus_pembeli(a, b, nilai_beli, q) + (nilai_beli - p) * q,
                "surplus penjual": surplus_penjual(c, d, biaya_jual, q) + (p - biaya_jual) * q,
                "kerugian bobot mati": 0.5 * (nilai_beli - biaya_jual) * (q0 - q)}
    return h, baru


def surplus_pembeli(a, b, p, q):
    return 0.5 * (a / b - p) * q


def surplus_penjual(c, d, p, q):
    """Luas di atas garis penawaran. Kalau C positif, garisnya menyentuh harga nol sebelum jumlah nol."""
    return 0.5 * (p + c / d) * q if c < 0 else c * p + 0.5 * d * p * p


def monopoli(a, b, biaya, tetap=0.0):
    if b <= 0 or biaya < 0 or biaya >= a / b:
        raise ValueError("B harus lebih dari nol, dan biaya marginal harus di bawah harga tertinggi yang mau dibayar pembeli.")
    q, qp = (a - b * biaya) / 2, a - b * biaya
    p = (a - q) / b
    return {"harga": p, "jumlah": q, "laba": (p - biaya) * q - tetap, "harga kalau bersaing": biaya, "jumlah kalau bersaing": qp,
            "indeks Lerner": (p - biaya) / p, "elastisitas permintaan di titik itu": -b * p / q,
            "kerugian bobot mati": 0.5 * (p - biaya) * (qp - q)}


def gambar(judul, garis, daerah, titik, xmax, ymax):
    """SVG sederhana. garis: (nama, (x1,y1), (x2,y2)); daerah: titik-titik poligon; titik: (nama, x, y)."""
    L, T, KI, BA = 620, 440, 64, 52
    x = lambda v: KI + v / xmax * (L - KI - 90)
    y = lambda v: T - BA - v / ymax * (T - BA - 44)
    s = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {L} {T}" font-family="sans-serif" font-size="13">',
         f'<rect width="{L}" height="{T}" fill="#fff"/><text x="{KI}" y="24" font-size="15" font-weight="600">{judul}</text>']
    if daerah:
        s.append('<polygon points="' + " ".join(f"{x(a):.1f},{y(b):.1f}" for a, b in daerah) + '" fill="#d1495b" fill-opacity=".28"/>')
    s.append(f'<path d="M{KI} 36V{T - BA}H{L - 20}" fill="none" stroke="#222"/>'
             f'<text x="{KI - 8}" y="46" text-anchor="end">Harga</text><text x="{L - 20}" y="{T - 8}" text-anchor="end">Jumlah</text>')
    for (nama, m, n), warna in zip(garis, ("#1d5fa8", "#b3541e", "#4b7f52", "#6b6b6b")):
        s.append(f'<line x1="{x(m[0]):.1f}" y1="{y(m[1]):.1f}" x2="{x(n[0]):.1f}" y2="{y(n[1]):.1f}" stroke="{warna}" stroke-width="2"/>'
                 f'<text x="{x(n[0]) + 6:.1f}" y="{min(y(n[1]) + 4, T - BA - 8):.1f}" fill="{warna}">{nama}</text>')
    for i, (nama, a, b) in enumerate(titik):         # titik kedua ditulis di kiri bawah, dan angkanya satu baris lebih rendah
        kiri = f'x="{x(a) - 8:.1f}" y="{y(b) + 17:.1f}" text-anchor="end"' if i else f'x="{x(a) + 8:.1f}" y="{y(b) - 8:.1f}"'
        s.append(f'<path d="M{KI} {y(b):.1f}H{x(a):.1f}V{T - BA}" fill="none" stroke="#888" stroke-dasharray="4 4"/>'
                 f'<circle cx="{x(a):.1f}" cy="{y(b):.1f}" r="4"/><text {kiri} paint-order="stroke" stroke="#fff" stroke-width="4">{nama}</text>'
                 f'<text x="{KI - 6}" y="{y(b) + 4:.1f}" text-anchor="end">{b:.4g}</text>'
                 f'<text x="{x(a):.1f}" y="{T - BA + 16 + 14 * i}" text-anchor="middle">{a:.4g}</text>')
    return "\n".join(s) + "\n</svg>\n"


def tabel(judul, h):
    print(f"\n{judul}\n| | |\n| --- | --- |")
    for k, v in h.items():
        print(f"| {k} | {v:,.2f} |")


def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = ap.add_subparsers(dest="cmd", required=True)
    m = sub.add_parser("pasar")
    m.add_argument("--penawaran", nargs=2, type=float, required=True, metavar=("C", "D"))
    satu = m.add_mutually_exclusive_group()
    for n in ("pajak", "subsidi", "atap", "dasar"):
        satu.add_argument(f"--{n}", type=float)
    k = sub.add_parser("monopoli")
    k.add_argument("--biaya", type=float, required=True, help="biaya marginal tetap per unit")
    k.add_argument("--tetap", type=float, default=0.0, help="biaya tetap")
    for p in (m, k):
        p.add_argument("--permintaan", nargs=2, type=float, required=True, metavar=("A", "B"))
        p.add_argument("--svg", type=Path)
    o = ap.parse_args(argv)
    a, b = o.permintaan
    try:
        if o.cmd == "monopoli":
            h = monopoli(a, b, o.biaya, o.tetap)
            tabel("Monopoli", h)
            pm, qm, qp = h["harga"], h["jumlah"], h["jumlah kalau bersaing"]
            isi = ("Monopoli dan kerugiannya", [("Permintaan", (0, a / b), (a, 0)), ("Pendapatan marginal", (0, a / b), (a / 2, 0)),
                                                 ("Biaya marginal", (0, o.biaya), (a, o.biaya))],
                   [(qm, pm), (qp, o.biaya), (qm, o.biaya)], [("monopoli", qm, pm), ("bersaing", qp, o.biaya)], a * 1.05, a / b * 1.05)
        else:
            c, d = o.penawaran
            for n in ("pajak", "subsidi", "atap", "dasar"):
                if (getattr(o, n) or 0) < 0:
                    raise ValueError(f"--{n} tidak boleh negatif.")
            h, baru = pasar(a, b, c, d, o.pajak or -(o.subsidi or 0), o.atap, o.dasar)
            tabel("Keseimbangan awal", h)
            p0, q0 = h["harga"], h["jumlah"]
            titik, daerah = [("awal", q0, p0)], []
            if baru:
                tabel("Sesudahnya", baru)
                q = baru.get("jumlah", baru.get("jumlah terjual"))
                daerah = [(q, (a - q) / b), (q0, p0), (q, max((q - c) / d, 0))]
                titik.append(("sesudah", q, baru.get("harga dibayar pembeli", baru.get("harga"))))
            elif o.atap is not None or o.dasar is not None:
                print("\nBatas harga itu tidak mengikat: pasar tetap di keseimbangan awal.")
            atas = a / b
            isi = ("Permintaan dan penawaran", [("Permintaan", (0, atas), (a, 0)),
                                                ("Penawaran", (max(c, 0), max(-c / d, 0)), (min(c + d * atas, a), (min(c + d * atas, a) - c) / d))],
                   daerah, titik, a * 1.05, atas * 1.05)
    except ValueError as e:
        print(f"Gagal: {e}", file=sys.stderr)
        return 1
    if o.svg:
        o.svg.write_text(gambar(*isi), encoding="utf-8")
        print(f"\nGrafik: {o.svg}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
