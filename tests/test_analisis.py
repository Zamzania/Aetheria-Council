"""Uji buku prediksi: dinilai dari data, tanpa celah untuk menilai enak sendiri."""
import io
import sys
import tempfile
import unittest
from contextlib import redirect_stderr, redirect_stdout
from datetime import datetime, timedelta, timezone
from pathlib import Path
from unittest import mock

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "plugins/aetheria-council/skills/analisis/alat"))
import catatan_prediksi as c  # noqa: E402

T0 = datetime(2026, 1, 1, tzinfo=timezone.utc)


class Uji(unittest.TestCase):
    def setUp(self):
        t = tempfile.TemporaryDirectory()
        self.addCleanup(t.cleanup)
        self.d, self.kini = Path(t.name), T0
        m = mock.patch.object(c, "sekarang", lambda: self.kini)
        m.start()
        self.addCleanup(m.stop)

    def jalan(self, *a):
        o, e = io.StringIO(), io.StringIO()
        with redirect_stdout(o), redirect_stderr(e):
            kode = c.main(["--buku", str(self.d / "buku" / "p.json"), *map(str, a)])
        return kode, o.getvalue() + e.getvalue()

    def tambah(self, arah="naik", harga=100, tempo="5 hari", **k):
        k = k or {"target": 110, "batal": 95}
        a = [x for n, v in k.items() for x in (f"--{n}", v)]
        return self.jalan("tambah", "--aset", "btc", "--arah", arah, "--harga", harga, "--tempo", tempo,
                          "--pola", "Retest  Support", "--alasan", "uji", *a)

    def csv(self, *lilin, mulai=T0):
        f = self.d / "h.csv"
        f.write_text("time,open,high,low,close\n" + "".join(
            f"{(mulai + timedelta(days=i)).isoformat()},0,{h},{l},{t}\n" for i, (h, l, t) in enumerate(lilin)))
        return f

    def nilai(self, *lilin, id="P-0001", **k):
        self.kini = T0 + timedelta(days=6)
        return self.jalan("nilai", id, self.csv(*lilin, **k), "--catatan", "uji")

    def test_target_dulu_benar_pembatal_dulu_salah(self):
        self.tambah(), self.tambah()
        d = (104, 99, 102)
        self.assertIn("benar", self.nilai(d, d, (111, 100, 109), (109, 90, 91), d)[1])
        self.assertIn("salah", self.nilai(d, (101, 94, 96), (112, 96, 111), d, d, id="p-0002")[1])

    def test_turun_dan_samping(self):
        self.tambah("turun", target=90, batal=105), self.tambah("samping", bawah=95, atas=105)
        d = (104, 99, 102)
        self.assertIn("benar", self.nilai(d, d, d, d, (101, 89, 90))[1])
        self.assertIn("benar", self.nilai(d, d, d, d, d, id="P-0002")[1])

    def test_belum_sampai(self):
        self.tambah(), self.tambah()
        self.assertIn("sebagian", self.nilai(*[(107, 99, 106)] * 5)[1])
        self.assertIn("salah", self.nilai(*[(107, 99, 101)] * 5, id="P-0002")[1])

    def test_lilin_ganda_data_bolong_dan_belum_tempo_ditolak(self):
        self.tambah()
        self.assertIn("belum jatuh tempo", self.jalan("nilai", "P-0001", self.csv((1, 1, 1), (1, 1, 1)), "--catatan", "x")[1])
        d = (104, 99, 102)
        for lilin in ([(112, 94, 100)] * 5, [d] * 3):
            self.assertEqual(self.nilai(*lilin)[0], 2)
        self.assertEqual(self.nilai(*[d] * 5, mulai=T0 + timedelta(days=2))[0], 2)
        f = self.csv(*[d] * 5)
        b = f.read_text().splitlines()
        f.write_text("\n".join(b[:3] + b[4:]))
        self.assertIn("hilang", self.jalan("nilai", "P-0001", f, "--catatan", "x")[1])
        self.assertIn("P-0001", self.jalan("tempo")[1])           # tetap menunggu dinilai

    def test_harga_sebelum_dicatat_tidak_dihitung(self):
        self.kini = T0 + timedelta(hours=1)
        self.tambah(tempo="4 hari")
        d = (104, 99, 102)
        self.assertIn("salah", self.nilai((120, 99, 102), d, d, d, d)[1])

    def test_hasil_tidak_bisa_ditulis_ulang(self):
        self.tambah()
        d = (104, 99, 102)
        self.nilai(*[d] * 5)
        self.assertIn("sudah dinilai", self.nilai(*[(111, 99, 110)] * 5)[1])

    def test_level_terbalik_ditolak(self):
        self.assertEqual(self.tambah(target=90, batal=95)[0], 2)
        self.assertEqual(self.tambah("samping", bawah=101, atas=105)[0], 2)
        self.assertEqual(self.tambah(tempo="2025-01-01")[0], 2)
        self.assertEqual(self.tambah(tempo="24h")[0], 2)
        self.assertFalse((self.d / "buku").exists())

    def test_ringkas_menahan_persen_kalau_contoh_sedikit(self):
        for _ in range(10):
            self.tambah()
        d = (111, 99, 110)
        for i in range(9):
            self.nilai(*[d] * 5, id=f"P-{i + 1:04d}")
        self.assertIn("belum cukup contoh", self.jalan("ringkas")[1])
        self.assertNotIn("%", self.jalan("ringkas")[1])
        self.nilai(*[d] * 5, id="P-0010")
        self.assertIn("| retest support | 10 | 10 | 0 | 0 | 100% |", self.jalan("ringkas")[1])

    def test_buku_rusak_tidak_ditimpa(self):
        self.tambah()
        f = self.d / "buku" / "p.json"
        f.write_text("{rusak")
        self.assertEqual(self.tambah()[0], 2)
        self.assertEqual(f.read_text(), "{rusak")

    def test_epoch_dan_zona(self):
        self.assertEqual(c.waktu("1767225600000"), T0)
        self.assertEqual(c.waktu("2026-01-01T08:00:00+08:00"), T0)


if __name__ == "__main__":
    unittest.main()
