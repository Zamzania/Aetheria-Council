"""Uji ukur_audio.py dengan suara sintetis yang jawabannya sudah diketahui. Butuh numpy dan ffmpeg."""
import shutil
import sys
import tempfile
import unittest
import wave
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "plugins/aetheria-council/skills/musik/alat"))
import ukur_audio as u  # noqa: E402

SR = 48_000


def simpan(jalur, x):
    x = np.asarray(x, float)
    x = x if x.ndim == 2 else np.stack([x, x], 1)
    with wave.open(str(jalur), "wb") as w:
        w.setnchannels(2), w.setsampwidth(2), w.setframerate(SR)
        w.writeframes((np.clip(x, -1, 1) * 32767).astype("<i2").tobytes())
    return jalur


def suara(sen, vibrato=(0, 0), geser=0, detik=1.5, dasar=57):
    """Nada bernyanyi tiruan: harmonik menurun, melenceng `sen`, vibrato (kali per detik, lebar sen)."""
    t = np.arange(int(detik * SR)) / SR
    m = dasar + (sen + vibrato[1] * np.sin(2 * np.pi * vibrato[0] * t) + geser * t / detik) / 100
    fase = 2 * np.pi * np.cumsum(440 * 2 ** ((m - 69) / 12)) / SR
    x = sum(np.sin(k * fase) / k for k in range(1, 9))
    amp = np.minimum(1, np.minimum(t, detik - t) / 0.03)
    return 0.25 * x / np.abs(x).max() * amp


@unittest.skipUnless(shutil.which("ffmpeg"), "ffmpeg tidak ada")
class Uji(unittest.TestCase):
    def setUp(self):
        t = tempfile.TemporaryDirectory()
        self.addCleanup(t.cleanup)
        self.f = Path(t.name) / "a.wav"

    def vokal(self, *bagian):
        jeda = np.zeros(int(0.25 * SR))
        return u.ukur_vokal(simpan(self.f, np.concatenate([y for b in bagian for y in (b, jeda)])))

    def test_nada_dan_kisaran(self):
        h = self.vokal(*[suara(0, dasar=d) for d in (57, 60, 64, 69)])
        self.assertEqual([d["nada"] for d in h["nada"]], ["A3", "C4", "E4", "A4"])
        self.assertLessEqual(h["meleset_tengah_sen"], 2)
        self.assertEqual(h["kisaran"], ["A3", "A4"])

    def test_nada_meleset_terbaca(self):
        h = self.vokal(*[suara(0, dasar=d) for d in (57, 59, 60, 62, 65, 67)], suara(-35, dasar=64), suara(-35, dasar=64))
        meleset = [d["meleset_sen"] for d in h["nada"] if d["nada"] == "E4"]
        self.assertEqual(len(meleset), 2)
        self.assertTrue(all(-40 <= m <= -22 for m in meleset), meleset)
        self.assertEqual(h["nada_paling_meleset"][0]["nada"], "E4")

    def test_vibrato(self):
        h = self.vokal(suara(0, (5.5, 50), detik=2), suara(0, detik=2, dasar=60))
        v = h["nada"][0]["vibrato"]
        self.assertAlmostEqual(v["per_detik"], 5.5, delta=0.3)
        self.assertAlmostEqual(v["lebar_sen"], 50, delta=8)
        self.assertNotIn("vibrato", h["nada"][1])

    def test_nada_turun_di_akhir(self):
        h = self.vokal(suara(0, geser=-40, detik=2))
        self.assertAlmostEqual(h["nada"][0]["geser_sen"], -40, delta=8)

    def test_derau_menurunkan_kejernihan(self):
        bersih = self.vokal(suara(0))["jernih_db"]
        a = suara(0)
        berangin = self.vokal(a + 0.03 * np.random.default_rng(1).standard_normal(len(a)))["jernih_db"]
        self.assertLess(berangin, bersih - 6)

    def test_mix(self):
        t = np.arange(4 * SR) / SR
        r = np.random.default_rng(2).standard_normal(len(t)) * 0.05
        dasar = 0.2 * np.sin(2 * np.pi * 110 * t) + r
        keruh = dasar + 0.3 * np.sin(2 * np.pi * 310 * t)
        a = simpan(self.f.with_name("b.wav"), dasar)
        h = u.ukur_mix(simpan(self.f, keruh), a)
        self.assertGreater(h["beda_dari_acuan_db"]["keruh"], 6)
        self.assertAlmostEqual(h["korelasi_kiri_kanan"], 1, delta=0.01)
        self.assertEqual(h["klip"]["jumlah"], 0)
        self.assertTrue(-25 < h["lufs"] < -5)

    def test_fase_terbalik_hilang_di_mono(self):
        t = np.arange(2 * SR) / SR
        b, m = 0.3 * np.sin(2 * np.pi * 60 * t), 0.1 * np.sin(2 * np.pi * 900 * t)
        h = u.ukur_mix(simpan(self.f, np.stack([b + m, -b + m], 1)))
        self.assertLess(h["hilang_di_mono_db"]["sub"], -20)
        self.assertGreater(h["hilang_di_mono_db"]["badan"], -1)

    def test_klip(self):
        t = np.arange(SR) / SR
        self.assertGreater(u.ukur_mix(simpan(self.f, 3 * np.sin(2 * np.pi * 100 * t)))["klip"]["jumlah"], 100)

    def test_berkas_hening_dan_hilang(self):
        simpan(self.f, np.zeros(SR))
        self.assertEqual(u.main(["mix", str(self.f)]), 2)
        self.assertEqual(u.main(["vokal", str(self.f.with_name("x.wav"))]), 2)


if __name__ == "__main__":
    unittest.main()
