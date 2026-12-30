"""Uji alat ekonomi dan analisis terhadap contoh yang jawabannya sudah diketahui. Pustaka standar saja."""
import contextlib
import copy
import io
import json
import random
import sys
import tempfile
import unittest
import xml.dom.minidom
from pathlib import Path

P = Path(__file__).resolve().parents[1] / "plugins/aetheria-council/skills"
sys.path[:0] = [str(P / "ekonomi/alat"), str(P / "analisis/alat")]
import kurva  # noqa: E402
import nilai_saham as ns  # noqa: E402
import uji_strategi as us  # noqa: E402


def jalan(alat, *arg):
    keluar, salah = io.StringIO(), io.StringIO()
    with contextlib.redirect_stdout(keluar), contextlib.redirect_stderr(salah):
        kode = alat.main([str(a) for a in arg])
    return kode, keluar.getvalue() + salah.getvalue()


class Kurva(unittest.TestCase):
    def test_surplus_tidak_pernah_hilang_tanpa_jejak(self):
        for c in (10, -10):
            for aturan in ({"pajak": 6}, {"pajak": -6}, {"atap": 20}, {"dasar": 45}):
                awal, baru = kurva.pasar(100, 2, c, 1, **aturan)
                kas = baru.get("penerimaan pajak", 0) - baru.get("biaya subsidi", 0)
                self.assertAlmostEqual(awal["surplus pembeli"] + awal["surplus penjual"],
                                       baru["surplus pembeli"] + baru["surplus penjual"] + kas + baru["kerugian bobot mati"], msg=(c, aturan))
                self.assertGreater(baru["kerugian bobot mati"], 0)

    def test_pajak_ditanggung_menurut_elastisitas(self):
        awal, baru = kurva.pasar(100, 2, 10, 1, pajak=6)
        self.assertEqual((awal["harga"], baru["harga dibayar pembeli"], baru["harga diterima penjual"]), (30, 32, 26))
        es, ed = awal["elastisitas penawaran"], -awal["elastisitas permintaan"]
        self.assertAlmostEqual(baru["porsi pembeli (%)"], 100 * es / (es + ed))
        dua = kurva.pasar(100, 2, 10, 1, pajak=12)[1]
        self.assertAlmostEqual(dua["kerugian bobot mati"], 4 * baru["kerugian bobot mati"])

    def test_monopoli(self):
        h = kurva.monopoli(100, 2, 10)
        self.assertEqual((h["harga"], h["jumlah"], h["laba"]), (30, 40, 800))
        self.assertAlmostEqual(h["indeks Lerner"], -1 / h["elastisitas permintaan di titik itu"])

    def test_perintah_dan_grafik(self):
        with tempfile.TemporaryDirectory() as d:
            f = Path(d) / "a.svg"
            self.assertEqual(jalan(kurva, "pasar", "--permintaan", 100, 2, "--penawaran", 10, 1, "--pajak", 6, "--svg", f)[0], 0)
            xml.dom.minidom.parse(str(f))
        self.assertIn("tidak mengikat", jalan(kurva, "pasar", "--permintaan", 100, 2, "--penawaran", 10, 1, "--atap", 40)[1])
        self.assertEqual(jalan(kurva, "pasar", "--permintaan", 100, 2, "--penawaran", 200, 1)[0], 1)


class NilaiSaham(unittest.TestCase):
    D = ns.CONTOH["nilai.json"]

    def test_dcf_cocok_dengan_hitungan_tangan(self):
        n, porsi = ns.nilai(self.D, 0.08, 0.12, 0.04)
        self.assertAlmostEqual(n, 133.3, places=1)
        self.assertAlmostEqual(porsi, 0.707, places=3)
        self.assertAlmostEqual(ns.nilai(self.D, [0.08] * 5, 0.12, 0.04)[0], n)

    def test_dcf_terbalik_mengembalikan_harga(self):
        s = self.D["skenario"]["dasar"]
        g = ns.terbalik(self.D, s)
        self.assertAlmostEqual(ns.nilai(self.D, g, s["diskonto"], s["terminal"])[0], self.D["harga_saham"], places=6)

    def test_asumsi_yang_meledak_ditolak(self):
        with self.assertRaises(ValueError):
            ns.nilai(self.D, 0.05, 0.05, 0.045)

    def test_beneish_dan_altman(self):
        contoh = {"DSRI": 4 / 3, "GMI": 1.02, "AQI": 1.10, "SGI": 1.25, "DEPI": 1.05, "SGAI": 0.95, "LVGI": 1.0, "TATA": 0.031}
        self.assertAlmostEqual(ns.beneish(contoh), -1.74, places=2)
        diam = {k: 1.0 for k in contoh} | {"TATA": 0.0}         # tidak ada yang berubah
        self.assertAlmostEqual(ns.beneish(diam), -2.48, places=2)
        self.assertAlmostEqual(ns.altman(ns.CONTOH["laporan.json"]["kini"]), 3.853, places=3)

    def test_angka_yang_hilang_tidak_diisi(self):
        d = copy.deepcopy(ns.CONTOH["laporan.json"])
        del d["kini"]["piutang"]
        with tempfile.TemporaryDirectory() as t:
            f = Path(t) / "l.json"
            f.write_text(json.dumps(d), encoding="utf-8")
            kode, teks = jalan(ns, "kualitas", f)
            self.assertEqual(kode, 1)
            self.assertIn("piutang", teks)
            f.write_text(json.dumps(ns.CONTOH["laporan.json"]), encoding="utf-8")
            self.assertIn("laba belum jadi uang", jalan(ns, "kualitas", f)[1])


class UjiStrategi(unittest.TestCase):
    def test_deflated_sharpe_contoh_makalah(self):
        ragam = 0.5 / 250                                       # Sharpe tahunan 2,5; 100 percobaan; lima tahun harian
        batas, peluang = us.sharpe_dikempiskan(2.5 / 250 ** 0.5, 1250, -3, 10, 100, ragam)
        self.assertAlmostEqual(batas, 0.1132, places=4)
        self.assertAlmostEqual(peluang, 0.900, places=3)

    def test_biaya_mengubah_kesimpulan(self):
        kotor = [1.0, -0.8] * 60
        self.assertAlmostEqual(us.transaksi(kotor, 0)["harapan"], 0.1)
        h = us.transaksi(kotor, 0.2)
        self.assertAlmostEqual(h["harapan"], -0.1)
        self.assertAlmostEqual(h["biaya impas"], 0.1)
        self.assertAlmostEqual(us.turun_terdalam([10, -50, 20]), 50)

    def test_winrate_kecil_contohnya_lebar(self):
        lo, hi = us.rentang_proporsi(7, 10)
        self.assertTrue(lo < 50 < hi)
        self.assertGreater(us.rentang_proporsi(700, 1000)[0], 65)

    def test_sinyal_bagus_dan_sinyal_kosong(self):
        r = random.Random(3)
        harga = [100.0]
        sinyal = []
        for i in range(1500):
            nyala = i % 12 == 0
            sinyal.append(1 if nyala else 0)
            dorong = 0.02 if i % 12 == 1 else 0                 # naik sesudah masuk di lilin berikutnya
            harga.append(harga[-1] * (1 + r.gauss(0, 0.01) + dorong))
        sinyal.append(0)
        self.assertLess(us.banding_acak(harga, sinyal, 3, ulang=500)[3], 0.01)
        kosong = [1 if r.random() < 0.08 else 0 for _ in harga]
        self.assertGreater(us.banding_acak(harga, kosong, 3, ulang=500)[3], 0.01)

    def test_perintah(self):
        with tempfile.TemporaryDirectory() as t:
            f = Path(t) / "h.csv"
            f.write_text("hasil\n" + "\n".join(str(random.Random(i).gauss(0.05, 1)) for i in range(300)), encoding="utf-8")
            self.assertIn("belum terbukti", jalan(us, "transaksi", f, "--biaya", 0.1)[1])
            self.assertIn("Belum cukup", jalan(us, "sharpe", f, "--percobaan", 50)[1])
            self.assertEqual(jalan(us, "acak", f)[0], 1)


if __name__ == "__main__":
    unittest.main()
