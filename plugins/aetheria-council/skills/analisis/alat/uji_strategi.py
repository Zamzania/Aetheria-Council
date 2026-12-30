# Rumus deflated Sharpe dari Bailey dan Lopez de Prado (2014). Daftar periksanya dari aperiodic-io/quant-skills dan
# tradermonty/claude-trading-skills (MIT). Kodenya ditulis sendiri.
"""Memeriksa apakah hasil uji strategi lebih dari sekadar kebetulan dan biaya. Pustaka standar saja.

    python uji_strategi.py transaksi hasil.csv --biaya 0.2
    python uji_strategi.py sharpe harian.csv --per-tahun 252 --percobaan 40
    python uji_strategi.py acak harga.csv --tahan 5 [--turun]

transaksi  kolom `hasil`: untung atau rugi tiap transaksi dalam persen, sebelum biaya. --biaya persen pulang-pergi.
sharpe     kolom `hasil`: hasil tiap periode dalam persen, sesudah biaya. --percobaan: berapa varian yang SEMUA dicoba.
acak       kolom `close` dan `sinyal` (1 kalau aturan menyala di lilin itu). Masuk di penutupan lilin berikutnya, ditahan
           --tahan lilin, lalu dibandingkan dengan 5.000 kali masuk acak sebanyak itu.
"""
import argparse
import csv
import math
import random
import sys
from pathlib import Path
from statistics import NormalDist, mean, pstdev, stdev

N = NormalDist()


def kolom(berkas, *nama):
    with open(berkas, encoding="utf-8-sig", newline="") as f:
        baris = [{(k or "").strip().lower(): v for k, v in b.items()} for b in csv.DictReader(f)]
    for n in nama:
        if not baris or n not in baris[0]:
            raise ValueError(f"kolom `{n}` tidak ada, atau berkasnya kosong")
    return [[float(b[n]) for b in baris] for n in nama]


def turun_terdalam(hasil):
    """Penurunan terbesar dari puncak kalau semua modal ikut tiap transaksi, dalam persen."""
    modal = puncak = 1.0
    dalam = 0.0
    for h in hasil:
        modal *= max(1 + h / 100, 0)
        puncak = max(puncak, modal)
        dalam = max(dalam, 1 - modal / puncak)
    return 100 * dalam


def rentang_proporsi(k, n, z=1.96):
    """Rentang Wilson 95%, dalam persen."""
    p, d = k / n, 1 + z * z / n
    t, l = (p + z * z / (2 * n)) / d, z * math.sqrt(p * (1 - p) / n + z * z / (4 * n * n)) / d
    return 100 * (t - l), 100 * (t + l)


def transaksi(kotor, biaya):
    hasil = [h - biaya for h in kotor]
    n = len(hasil)
    if n < 2:
        raise ValueError("butuh paling sedikit dua transaksi")
    untung, rugi = [h for h in hasil if h > 0], [h for h in hasil if h <= 0]
    acak = random.Random(7)
    rata = sorted(mean(acak.choices(hasil, k=n)) for _ in range(4000))
    beruntun = terpanjang = 0
    for h in hasil:
        beruntun = beruntun + 1 if h <= 0 else 0
        terpanjang = max(terpanjang, beruntun)
    return {"transaksi": n, "winrate": 100 * len(untung) / n, "rentang winrate": rentang_proporsi(len(untung), n),
            "rata-rata untung": mean(untung) if untung else 0.0, "rata-rata rugi": mean(rugi) if rugi else 0.0,
            "harapan": mean(hasil), "rentang harapan": (rata[100], rata[-101]),
            "profit factor": sum(untung) / -sum(rugi) if sum(rugi) < 0 else math.inf,
            "biaya impas": mean(kotor), "turun terdalam": turun_terdalam(hasil), "rugi beruntun": terpanjang}


def sharpe_dikempiskan(sr, t, miring, runcing, percobaan, ragam=None):
    """Peluang Sharpe sebenarnya di atas yang diharapkan dari percobaan terbaik kalau semuanya cuma untung-untungan.
    sr dan ragam per periode, runcing = kurtosis biasa (normal = 3)."""
    ragam = 1 / (t - 1) if ragam is None else ragam
    g = 0.5772156649
    batas = 0.0 if percobaan < 2 else math.sqrt(ragam) * ((1 - g) * N.inv_cdf(1 - 1 / percobaan) + g * N.inv_cdf(1 - 1 / (percobaan * math.e)))
    return batas, N.cdf((sr - batas) * math.sqrt(t - 1) / math.sqrt(1 - miring * sr + (runcing - 1) / 4 * sr * sr))


def sharpe(hasil, per_tahun, percobaan):
    t, m, s = len(hasil), mean(hasil), stdev(hasil) if len(hasil) > 2 else 0
    if s == 0:
        raise ValueError("butuh paling sedikit tiga periode dengan hasil yang berubah-ubah")
    p = pstdev(hasil)
    miring, runcing = (mean([((h - m) / p) ** k for h in hasil]) for k in (3, 4))
    batas, peluang = sharpe_dikempiskan(m / s, t, miring, runcing, percobaan)
    akar = math.sqrt(per_tahun)
    return {"periode": t, "sharpe": m / s * akar, "batas": batas * akar, "peluang": peluang, "miring": miring, "runcing": runcing}


def banding_acak(harga, sinyal, tahan, arah=1, ulang=5000):
    """Rata-rata hasil sesudah sinyal, rata-rata semua lilin, dan porsi tebakan acak yang sama baiknya atau lebih baik."""
    maju = [arah * 100 * (harga[i + 1 + tahan] / harga[i + 1] - 1) for i in range(len(harga) - tahan - 1)]
    pilih = [h for h, s in zip(maju, sinyal) if s == 1]
    if not pilih or len(pilih) == len(maju):
        raise ValueError("sinyalnya tidak pernah, atau selalu, menyala di rentang yang bisa dinilai")
    acak, asli = random.Random(7), mean(pilih)
    menang = sum(mean(acak.sample(maju, len(pilih))) >= asli for _ in range(ulang))
    return len(pilih), asli, mean(maju), (menang + 1) / (ulang + 1)


def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("perintah", choices=("transaksi", "sharpe", "acak"))
    ap.add_argument("berkas", type=Path)
    ap.add_argument("--biaya", type=float, default=0.0)
    ap.add_argument("--per-tahun", type=int, default=365)
    ap.add_argument("--percobaan", type=int, default=1)
    ap.add_argument("--tahan", type=int, default=5)
    ap.add_argument("--turun", action="store_true", help="aturannya menebak harga turun")
    o = ap.parse_args(argv)
    try:
        if o.perintah == "transaksi":
            h = transaksi(*kolom(o.berkas, "hasil"), o.biaya)
            print(f"{h['transaksi']} transaksi, biaya {o.biaya}% pulang-pergi.\n\n| | |\n| --- | --- |")
            print("| winrate | {:.1f}%, rentang 95%: {:.1f} sampai {:.1f}% |".format(h["winrate"], *h["rentang winrate"]))
            print(f"| rata-rata untung dan rugi | {h['rata-rata untung']:.2f}% dan {h['rata-rata rugi']:.2f}% |")
            print("| harapan per transaksi | {:.3f}%, rentang 95%: {:.3f} sampai {:.3f}% |".format(h["harapan"], *h["rentang harapan"]))
            print(f"| profit factor | {h['profit factor']:.2f} |\n| biaya impas | {h['biaya impas']:.3f}% per transaksi |")
            print(f"| turun terdalam kalau semua modal ikut | {h['turun terdalam']:.1f}% |\n| rugi beruntun terpanjang | {h['rugi beruntun']} |")
            print("\n" + ("Rentang harapannya masih memuat nol, jadi belum terbukti untung." if h["rentang harapan"][0] <= 0 <= h["rentang harapan"][1]
                          else "Harapannya negatif sesudah biaya." if h["harapan"] < 0 else "Rentang harapannya di atas nol di data ini. Belum berarti akan berulang.")
                  + (" Contohnya di bawah 100, jadi angkanya masih mudah berubah." if h["transaksi"] < 100 else ""))
        elif o.perintah == "sharpe":
            h = sharpe(*kolom(o.berkas, "hasil"), o.per_tahun, o.percobaan)
            print(f"Sharpe tahunan {h['sharpe']:.2f} dari {h['periode']} periode (kemiringan {h['miring']:.2f}, keruncingan {h['runcing']:.2f}).")
            print(f"Dengan {o.percobaan} varian dicoba, yang terbaik dari tebakan kosong pun diharapkan mencapai {h['batas']:.2f}.")
            print(f"Peluang Sharpe sebenarnya di atas batas itu: {h['peluang']:.0%}. " + ("Cukup kuat di data ini." if h["peluang"] >= 0.95 else "Belum cukup untuk disebut nyata (patokannya 95%)."))
        else:
            n, asli, semua, p = banding_acak(*kolom(o.berkas, "close", "sinyal"), o.tahan, -1 if o.turun else 1)
            print(f"{n} sinyal, ditahan {o.tahan} lilin: rata-rata {asli:.3f}%. Masuk di sembarang lilin: {semua:.3f}%.")
            print(f"Tebakan acak menyamai atau mengalahkannya {p:.1%} dari waktu. " + ("Di data ini lebih baik dari kebetulan." if p < 0.05 else "Belum terbukti lebih baik dari kebetulan."))
            print("Kalau sinyalnya berdekatan, hasilnya saling tumpang tindih dan angka ini terlalu optimis.")
    except (OSError, ValueError) as e:
        print(f"Gagal: {e}", file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
