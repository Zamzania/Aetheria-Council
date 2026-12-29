"""Uji alat tim efek. Butuh numpy. Bagian video dilewati kalau ffmpeg tidak ada."""
import json
import shutil
import subprocess
import sys
import tempfile
import unittest
import wave
from pathlib import Path

import numpy as np

ALAT = Path(__file__).resolve().parents[1] / "plugins/aetheria-council/skills/efek/alat"
sys.path.insert(0, str(ALAT))
import bedah_klip  # noqa: E402
import rakit_sfx  # noqa: E402


def lembar(**ubah):
    d = {"durasi": 5.0, "ketukan": [
        {"t": 0.0, "nama": "tenang", "jenis": "tenang", "kuat": 0.1},
        {"t": 1.0, "nama": "detak", "jenis": "detak", "kuat": 0.3},
        {"t": 1.2, "nama": "tarik", "jenis": "naik", "sampai": 2.0, "kuat": 0.5},
        {"t": 2.0, "nama": "hening", "jenis": "hening", "sampai": 2.1, "kuat": 0},
        {"t": 2.1, "nama": "hantam", "jenis": "hantam", "kuat": 1.0, "kilat": True},
        {"t": 4.0, "nama": "sisa", "jenis": "sisa", "kuat": 0.15}]}
    d.update(ubah)
    return d


class Lembar(unittest.TestCase):
    def test_sah(self):
        k, masalah = rakit_sfx.periksa(lembar())
        self.assertEqual((len(k), masalah), (6, []))

    def test_dua_puncak_ditolak(self):
        d = lembar()
        d["ketukan"][1]["kuat"] = 1
        self.assertIn("tepat satu", rakit_sfx.periksa(d)[1][0])

    def test_tanpa_hening_ditolak(self):
        d = lembar()
        d["ketukan"].pop(3)
        self.assertTrue(any("hening" in m for m in rakit_sfx.periksa(d)[1]))

    def test_kilat_berlebihan_ditolak(self):
        d = lembar()
        d["ketukan"] += [{"t": 2.2 + i / 10, "jenis": "sisa", "kuat": 0.1, "kilat": True} for i in range(3)]
        self.assertTrue(any("kilat" in m for m in rakit_sfx.periksa(d)[1]))

    def test_angka_aneh_ditolak(self):
        for buruk in ({"t": float("nan")}, {"t": -1}, {"kuat": 2}, {"kuat": True}, {"jenis": "bom"}, {"t": 99}):
            d = lembar()
            d["ketukan"][1].update(buruk)
            with self.assertRaises(ValueError, msg=str(buruk)):
                rakit_sfx.periksa(d)


class Pandu(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.dir = tempfile.TemporaryDirectory()
        cls.d = Path(cls.dir.name)
        (cls.d / "k.json").write_text(json.dumps(lembar()), encoding="utf-8")
        assert rakit_sfx.main([str(cls.d / "k.json"), "--out", str(cls.d / "o")]) == 0
        with wave.open(str(cls.d / "o/pandu.wav")) as w:
            cls.sr = w.getframerate()
            cls.x = np.frombuffer(w.readframes(w.getnframes()), "<i2").reshape(-1, 2) / 32768

    @classmethod
    def tearDownClass(cls):
        cls.dir.cleanup()

    def db(self, a, b):
        s = self.x[int(a * self.sr):int(b * self.sr)]
        return 20 * np.log10(np.sqrt((s**2).mean()) + 1e-9)

    def test_puncak_tepat_di_ketukan(self):
        self.assertAlmostEqual(np.abs(self.x).max(1).argmax() / self.sr, 2.1, delta=0.005)

    def test_ada_lubang(self):
        self.assertLess(self.db(2.01, 2.09), self.db(1.7, 1.99) - 40)

    def test_tidak_terpotong(self):
        self.assertLess(np.abs(self.x).max(), 0.95)

    def test_terdengar_di_speaker_kecil(self):
        s = self.x[int(2.1 * self.sr):int(2.3 * self.sr)].mean(1)
        daya, f = np.abs(np.fft.rfft(s)) ** 2, np.fft.rfftfreq(len(s), 1 / self.sr)
        self.assertGreater(daya[(f > 150) & (f < 4000)].sum() / daya.sum(), 0.2)

    def test_bisa_diulang(self):
        rakit_sfx.main([str(self.d / "k.json"), "--out", str(self.d / "p")])
        self.assertEqual((self.d / "o/pandu.wav").read_bytes(), (self.d / "p/pandu.wav").read_bytes())

    @unittest.skipUnless(shutil.which("ffmpeg"), "ffmpeg tidak ada")
    def test_bedah_menemukan_yang_dirancang(self):
        klip = self.d / "uji.mp4"
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "lavfi", "-i", "color=c=0x202428:s=320x180:r=30:d=5",
                        "-i", str(self.d / "o/pandu.wav"), "-vf",
                        "drawbox=c=white:t=fill:enable='between(t,2.1,2.16)'", "-shortest", str(klip)], check=True)
        self.assertEqual(bedah_klip.main([str(klip), "--out", str(self.d / "b")]), 0)
        lap = (self.d / "b/laporan.md").read_text(encoding="utf-8")
        self.assertRegex(lap, r"- 2\.(07|10) dtk \(naik \d+ dB\): volume")
        self.assertIn("putih penuh", lap)
        self.assertIn("Masih di batas", lap)


class Kilat(unittest.TestCase):
    def test_hitung_kilat(self):
        fps = 30
        t = np.full(fps * 2, 0.2)
        for i in range(5):
            t[i * 6 + 2:i * 6 + 4] = 0.9
        self.assertGreater(bedah_klip.kilatan(t, fps)[1], 3)
        self.assertEqual(bedah_klip.kilatan(np.full(60, 0.4), fps)[1], 0)


if __name__ == "__main__":
    unittest.main()
