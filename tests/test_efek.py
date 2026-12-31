"""Uji alat tim efek. Butuh numpy. Bagian video dilewati kalau ffmpeg tidak ada."""
import contextlib
import io
import json
import re
import shutil
import subprocess
import sys
import tempfile
import unittest
import wave
from pathlib import Path
from unittest import mock

import numpy as np

ALAT = Path(__file__).resolve().parents[1] / "plugins/aetheria-council/skills/efek/alat"
sys.path.insert(0, str(ALAT))
import bedah_klip  # noqa: E402
import redam_kilat  # noqa: E402
import lukis_vfx  # noqa: E402
import pratinjau_vfx  # noqa: E402
import racik_adegan  # noqa: E402
import racik_sfx  # noqa: E402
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
    def test_redam_kilat_hanya_yang_lewat_batas(self):
        fps, p = 30, np.full((90, 18, 32), 0.2, np.float32)
        p[30:60:6] = p[31:60:6] = p[32:60:6] = 0.7  # lima kilat dalam satu detik
        p[80:] = 0.6  # terang biasa sesudahnya
        self.assertGreater(bedah_klip.kilatan(p, fps)[1], 3)
        g = redam_kilat.cari_redam(p, fps)
        self.assertLessEqual(bedah_klip.kilatan(p * g, fps)[1], 3)
        self.assertTrue((g[:20] == 1).all() and (g[75:] == 1).all())
        self.assertEqual(redam_kilat.besarkan(g[40], 64, 36).shape, (36, 64))
        self.assertTrue((redam_kilat.cari_redam(p[:30], fps) == 1).all())

    def test_bedah_menemukan_yang_dirancang(self):
        klip = self.d / "uji.mp4"
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "lavfi", "-i", "color=c=0x202428:s=320x180:r=30:d=5",
                        "-i", str(self.d / "o/pandu.wav"), "-vf",
                        "drawbox=c=white:t=fill:enable='between(t,2.1,2.16)'", "-shortest", str(klip)], check=True)
        self.assertEqual(bedah_klip.main([str(klip), "--out", str(self.d / "b"), "--semua"]), 0)
        daftar = (self.d / "b" / "semua" / "daftar.txt").read_text(encoding="utf-8")
        n = int(daftar.split("jumlah: ")[1].split()[0])
        self.assertTrue(daftar.startswith("semua-001.jpg: frame 0 sampai"))
        self.assertGreater((self.d / "b" / "semua" / "semua-001.jpg").stat().st_size, 1000)
        catatan = self.d / "catatan.txt"
        for isi, kode in ((f"0-4 | tenang\n5 | kilat\n6-{n - 1} | ekor", 0), (f"0-4 | a\n6-{n - 1} | b", 1), (f"0-5 | a\n5-{n - 1} | b", 1), (f"0-{n} | a", 1)):
            catatan.write_text(isi, encoding="utf-8")
            self.assertEqual(bedah_klip.main([str(klip), "--out", str(self.d), "--periksa", str(catatan)]), kode, isi)
        lap = (self.d / "b/laporan.md").read_text(encoding="utf-8")
        self.assertRegex(lap, r"- 2\.(07|10) dtk \(naik \d+ dB\): volume")
        self.assertIn("putih penuh", lap)
        self.assertIn("Masih di batas", lap)


class Kilat(unittest.TestCase):
    def test_hitung_kilat(self):
        fps = 30
        layar = np.full((fps * 2, 18, 32), 0.2, np.float32)
        for i in range(5):
            layar[i * 6 + 2:i * 6 + 4] = 0.9
        self.assertGreater(bedah_klip.kilatan(layar, fps)[1], 3)
        sudut = np.full_like(layar, 0.2)
        sudut[:, :6, :8] = layar[:, :6, :8]             # seperduabelas layar: bukan kilat umum
        self.assertEqual(bedah_klip.kilatan(sudut, fps)[1], 0)
        # separuh naik saat separuh turun: rata-rata layarnya diam, tapi tetap kilat
        silang = np.where(np.arange(32) < 16, layar, 1.1 - layar)
        self.assertGreater(bedah_klip.kilatan(silang, fps)[1], 3)
        self.assertEqual(bedah_klip.kilatan(np.full((60, 18, 32), 0.4), fps)[1], 0)


class Denyut(unittest.TestCase):
    def test_tempo(self):
        r = np.random.default_rng(3)
        x = np.zeros((bedah_klip.SR * 10, 2), np.float32)
        for b in range(96):                             # 150 ketukan per menit, dengan isian 1/16 yang lebih pelan
            i, kuat = int(b * 0.1 * bedah_klip.SR), 0.12 if b % 4 else 0.5
            x[i:i + 2000] += (r.standard_normal(2000) * np.linspace(1, 0, 2000) ** 3 * kuat)[:, None].astype(np.float32)
        bpm, kuat, batas = bedah_klip.tempo(x)
        self.assertAlmostEqual(min(bpm % 75, 75 - bpm % 75), 0, delta=1)
        self.assertGreater(kuat, batas)
        self.assertIsNone(bedah_klip.tempo(np.zeros((bedah_klip.SR * 10, 2), np.float32)))

    def test_isi_sesudah_puncak(self):
        rgb = np.full((60, bedah_klip.H, bedah_klip.W, 3), 0.3, np.float32)
        rgb[20:22] = 1                                   # puncaknya, lalu separuh layar gelap dengan tiga susulan
        rgb[22:, :, :48] = 0.02
        for i in (28, 36, 44):
            rgb[i:i + 2, :, 48:] = 0.8
        p = bedah_klip.sesudah_puncak(bedah_klip.ukur_gambar(rgb), 30, 20 / 30)
        self.assertAlmostEqual(p["silau"], 2 / 40, delta=0.005)
        self.assertAlmostEqual(p["gelap"], 0.475, delta=0.01)
        self.assertGreaterEqual(p["susulan"], 3 / (40 / 30))


def jalan(modul, *arg):
    """(kode keluar, keluaran) dari main() sebuah alat, tanpa membuka proses baru."""
    k = io.StringIO()
    with contextlib.redirect_stdout(k), contextlib.redirect_stderr(k):
        k.reconfigure = lambda **_: None
        try:
            kode = modul.main([str(x) for x in arg])
        except SystemExit as e:
            kode = e.code
    return kode or 0, k.getvalue()


def pendek(**ubah):
    return {"kelas": "berat", "fps": 30, "durasi": 1.2, "ketukan": [
        {"t": 0.0, "nama": "angkat", "jenis": "tenang", "kuat": 0.1},
        {"t": 0.4, "nama": "lubang", "jenis": "hening", "sampai": 0.5, "kuat": 0},
        {"t": 0.5, "nama": "kena", "jenis": "hantam", "rupa": "pukul", "kuat": 1.0},
        {"t": 0.8, "nama": "serpih", "jenis": "akibat", "rupa": "serpih", "sampai": 1.1, "kuat": 0.3}], **ubah}


class ContohDiKartu(unittest.TestCase):
    """Tiap lembar ketukan di kartu dan skill harus bisa langsung dijalankan pembacanya."""

    def test_semua_lembar_sah(self):
        efek, n, bahan = ALAT.parents[1], 0, pratinjau_vfx.Bahan(7, 64)
        for md in [*efek.glob("efek*/SKILL.md"), *efek.glob("efek/referensi/*.md")]:
            for blok in re.findall(r"```json\n(.*?)```", md.read_text("utf-8"), re.S):
                d = json.loads(re.sub(r"(?m)^> ?", "", blok))
                if "ketukan" not in d:
                    continue
                n += 1
                k, masalah = pratinjau_vfx.siapkan(d)
                self.assertEqual(masalah, [], md)
                for lapis in (x for b in k for x in b["lapisan"]):
                    bahan(lapis["gambar"])  # ValueError kalau namanya tidak dikenal
        self.assertGreaterEqual(n, 9)


class Lukis(unittest.TestCase):
    def test_lembar_16_gambar_dan_bisa_diulang(self):
        from PIL import Image
        with tempfile.TemporaryDirectory() as t:
            for f in ("a", "b"):
                self.assertEqual(jalan(lukis_vfx, "tebasan,serpih", "--out", Path(t, f), "--sisi", 256)[0], 0)
            g = np.asarray(Image.open(Path(t, "a/tebasan_badan.png")))
            self.assertEqual(g.shape, (256, 256, 4))
            petak = g[..., 3].reshape(4, 64, 4, 64).swapaxes(1, 2).reshape(16, 64, 64)
            self.assertTrue(all(p[0].max() == p[-1].max() == p[:, 0].max() == p[:, -1].max() == 0 for p in petak))
            self.assertGreaterEqual(sum(p.max() > 0 for p in petak), 12)
            for f in ("tebasan_badan.png", "serpih.png"):
                self.assertEqual(Path(t, "a", f).read_bytes(), Path(t, "b", f).read_bytes())

    def test_tinta_aman_dan_berbeda(self):
        gbr = [np.asarray(b, float) for b in lukis_vfx.tinta(320, 180, 8, 7, (0.4, 0.8, 1.0), (1.0, 0.35, 0.57), (0.6, 0.5), 0.0)]
        gbr = [b / 255 if b.max() > 1.5 else b for b in gbr]
        self.assertLessEqual(lukis_vfx.kilat_wcag(gbr, 30), 3)
        self.assertTrue(all(np.abs(a - b).mean() > 0.03 for a, b in zip(gbr, gbr[1:])))

    def test_kilat_dihitung(self):
        h, p = np.zeros((9, 16, 3)), np.ones((9, 16, 3))
        self.assertGreater(lukis_vfx.kilat_wcag([h, p] * 15, 30), 3)
        self.assertTrue(lukis_vfx.merah_jenuh((1.0, 0.05, 0.05)))
        self.assertFalse(lukis_vfx.merah_jenuh((1.0, 0.35, 0.57)))

    def test_masukan_salah(self):
        with tempfile.TemporaryDirectory() as t:
            self.assertEqual(jalan(lukis_vfx, "naga", "--out", t)[0], 2)


class Pratinjau(unittest.TestCase):
    def test_kolom_salah_ditolak(self):
        for ubah in ({"kelas": "dewa"}, {"ketukan": [dict(b, rupa="naga") if b["jenis"] == "hantam" else b for b in pendek()["ketukan"]]},
                     {"ketukan": [dict(b, tinta=2) if b["jenis"] == "hantam" else b for b in pendek()["ketukan"]]}):
            with self.assertRaises(ValueError):
                pratinjau_vfx.siapkan(pendek(**ubah))

    def test_video_gelap_dulu_lalu_puncak(self):
        with tempfile.TemporaryDirectory() as t:
            d = pendek()
            d["ketukan"][2]["lapisan"] = [{"gambar": "serpih", "umur": 0.4, "jumlah": 5, "sebar": 0.4, "campur": "alfa"}]
            Path(t, "k.json").write_text(json.dumps(d), "utf-8")
            kode, teks = jalan(pratinjau_vfx, Path(t, "k.json"), "--out", Path(t, "o"), "--ukuran", "240x136")
            self.assertEqual(kode, 0, teks)
            self.assertTrue(list(Path(t, "o").glob("pratinjau.*")) and Path(t, "o/lembar.png").exists())
            u = json.loads(Path(t, "o/ukuran.json").read_text("utf-8"))
            self.assertLessEqual(u["kilat_per_detik"], 3)
            self.assertLess(u["terang_lubang"], u["terang_sebelum_puncak"])

    def test_tanpa_ffmpeg_jadi_gif(self):
        with tempfile.TemporaryDirectory() as t, mock.patch.object(pratinjau_vfx.shutil, "which", return_value=None):
            Path(t, "k.json").write_text(json.dumps(pendek()), "utf-8")
            self.assertEqual(jalan(pratinjau_vfx, Path(t, "k.json"), "--out", Path(t, "o"), "--ukuran", "160x90")[0], 0)
            self.assertTrue(Path(t, "o/pratinjau.gif").exists())

    def test_gambar_tidak_ada(self):
        with tempfile.TemporaryDirectory() as t:
            d = pendek()
            d["ketukan"][2]["lapisan"] = [{"gambar": "tidak-ada.png"}]
            Path(t, "k.json").write_text(json.dumps(d), "utf-8")
            self.assertEqual(jalan(pratinjau_vfx, Path(t, "k.json"), "--out", Path(t, "o"), "--ukuran", "240x136")[0], 2)


class Racik(unittest.TestCase):
    def test_tepat_kosong_dan_bisa_diulang(self):
        with tempfile.TemporaryDirectory() as t:
            Path(t, "k.json").write_text(json.dumps(pendek()), "utf-8")
            for f in ("a", "b"):
                kode, teks = jalan(racik_sfx, Path(t, "k.json"), "--out", Path(t, f), "--unsur", "logam", "--ragam", 2)
                self.assertEqual(kode, 0, teks)
            self.assertEqual(Path(t, "a/campur.wav").read_bytes(), Path(t, "b/campur.wav").read_bytes())
            r = json.loads(Path(t, "a/racik.json").read_text("utf-8"))
            self.assertLessEqual(abs(r["ukuran"]["kena"][0]["selisih_ms"]), 20)
            self.assertLessEqual(r["ukuran"]["lubang_db"], -12)
            for s in r["satuan"]:
                self.assertTrue(Path(t, "a/satuan", s["berkas"]).exists())
                self.assertAlmostEqual(s["mulai_putar"] + s["titik_sinkron"], s["t"], places=3)
            self.assertTrue(any(s["berkas"].endswith("_b.wav") for s in r["satuan"]))

    def test_rekaman_jatuh_di_puncaknya(self):
        with tempfile.TemporaryDirectory() as t:
            x = np.zeros(24000)
            x[9000:9200] = 0.9 * np.sin(np.arange(200) * 0.7)  # puncaknya 0,19 detik sesudah awal berkas
            with wave.open(str(Path(t, "r.wav")), "wb") as w:
                w.setparams((1, 2, 48000, 0, "NONE", ""))
                w.writeframes((x * 32767).astype("<i2").tobytes())
            d = pendek()
            d["ketukan"][3]["bunyi"] = [{"berkas": "r.wav", "t": 0.1, "db": 12, "lapis": "nada"}]
            hasil = {}
            for f, isi in (("dengan", d), ("tanpa", pendek())):
                Path(t, "k.json").write_text(json.dumps(isi), "utf-8")
                self.assertEqual(jalan(racik_sfx, Path(t, "k.json"), "--out", Path(t, f), "--unsur", "api")[0], 0)
                with wave.open(str(Path(t, f, "batang/nada.wav"))) as w:
                    lebar, sr, kanal = w.getsampwidth(), w.getframerate(), w.getnchannels()
                    b = np.frombuffer(w.readframes(w.getnframes()), np.uint8).reshape(-1, kanal, lebar)
                hasil[f] = (b[:, 0, -2].astype(int) + 256 * b[:, 0, -1].astype(np.int8).astype(int)) / 32768
            n = min(map(len, hasil.values()))
            self.assertAlmostEqual(np.argmax(np.abs(hasil["dengan"][:n] - hasil["tanpa"][:n])) / sr, 0.9, delta=0.01)

    def test_masukan_salah(self):
        with tempfile.TemporaryDirectory() as t:
            Path(t, "k.json").write_text(json.dumps(pendek()), "utf-8")
            self.assertEqual(jalan(racik_sfx, Path(t, "k.json"), "--out", t, "--unsur", "api", "--nada", "H9 X1")[0], 2)


class Adegan(unittest.TestCase):
    """Musik dan efek di satu kisi ketukan. Contohnya diambil dari kartunya, jadi kartunya ikut teruji."""

    def setUp(self):
        self.t = tempfile.TemporaryDirectory()
        self.addCleanup(self.t.cleanup)
        kartu = (ALAT.parent / "referensi/suara-adegan.md").read_text("utf-8")
        self.naskah = json.loads(re.search(r"```json\n(.*?)```", kartu, re.S)[1])

    def racik(self, d, nama="o"):
        berkas = Path(self.t.name, nama + ".json")
        berkas.write_text(json.dumps(d), "utf-8")
        kode, teks = jalan(racik_adegan, berkas, "--out", Path(self.t.name, nama))
        return kode, teks, Path(self.t.name, nama)

    def test_contoh_kartu(self):
        kode, teks, o = self.racik(self.naskah)
        self.assertEqual(kode, 0, teks)
        self.assertNotIn("PERIKSA", teks)
        u = json.loads(teks[teks.index("{"):teks.rindex("}") + 1])
        self.assertTrue(all(abs(k["selisih_ms"]) <= 20 for k in u["kena"]))
        self.assertLessEqual(max(u["hening_db"]), -10)
        self.assertTrue(3.2 <= u["paling_keras_detik"] <= 4.0, u)     # ledakannya di ketukan 8
        self.assertLessEqual(u["puncak_dbfs"], -1)
        for f in ("campur.wav", "batang/musik.wav", "batang/efek.wav"):
            self.assertTrue((o / f).exists())
        self.assertEqual(self.racik(self.naskah, "p")[0], 0)
        self.assertEqual((o / "campur.wav").read_bytes(), (Path(self.t.name) / "p/campur.wav").read_bytes())

    def test_semua_jenis_berbunyi(self):
        g = [x for x in racik_adegan.GAYA if x != "hening"]
        d = {"bpm": 150, "panjang": len(g) * 2, "musik": [{"b": i * 2, "akor": "Am7/C", "gaya": x, "tenaga": 0.5} for i, x in enumerate(g)],
             "efek": [{"b": i * 0.8, "jenis": x, "lama": 1} for i, x in enumerate(racik_adegan.JENIS)],
             "lagu": [{"b": i, "nada": "Bb4", "lama": 1, "alat": a} for i, a in enumerate(("tembaga", "paduan", "gesek", "petik"))]}
        kode, teks, _ = self.racik(d)
        self.assertEqual(kode, 0, teks)

    def test_naskah_salah(self):
        for ubah in ({"bpm": 5}, {"musik": []}, {"musik": [{"b": 0, "akor": "H", "gaya": "lari", "tenaga": 0.5}]},
                     {"musik": [{"b": 0, "akor": "C", "gaya": "dugem", "tenaga": 0.5}]}, {"efek": [{"b": 99, "jenis": "tebas"}]},
                     {"efek": [{"b": 1, "jenis": "bom"}]}, {"lagu": [{"b": 0, "nada": "C", "lama": 1}]}):
            kode, teks, _ = self.racik({**self.naskah, **ubah})
            self.assertEqual(kode, 2, ubah)
            self.assertIn("belum bisa dipakai", teks)


if __name__ == "__main__":
    unittest.main()
