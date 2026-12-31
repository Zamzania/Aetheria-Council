"""Uji panggung 3D: menyiapkan folder, jalur berkas yang aman, pelayan lokal, dan lembar sandingan.
Menggambar adegannya sendiri butuh browser, jadi hanya jalan kalau PANGGUNG_PERAMBAN dan PANGGUNG_PUSTAKA diisi."""
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile
import threading
import unittest
import urllib.error
import urllib.request
from pathlib import Path
from unittest import mock

EFEK = Path(__file__).resolve().parents[1] / "plugins/aetheria-council/skills/efek"
sys.path.insert(0, str(EFEK / "alat"))
import panggung_3d as P  # noqa: E402


class Panggung(unittest.TestCase):
    def setUp(self):
        self.t = tempfile.TemporaryDirectory()
        self.addCleanup(self.t.cleanup)
        self.d = Path(self.t.name) / "kerja"

    def layani(self, **k):
        srv = P.Pelayan(self.d, **k)
        threading.Thread(target=srv.serve_forever, daemon=True).start()
        self.addCleanup(srv.server_close)
        self.addCleanup(srv.shutdown)
        return srv, f"http://127.0.0.1:{srv.server_port}/"

    def kode(self, alamat, isi=None):
        try:
            with urllib.request.urlopen(alamat, data=isi, timeout=10) as r:
                return r.status
        except urllib.error.HTTPError as e:
            return e.code

    def test_siapkan_tidak_menimpa(self):
        self.assertEqual(P.siapkan(self.d, True), [])
        ubah = self.d / "adegan/mulai.js"
        ubah.write_text("// punyaku\n", encoding="utf-8")
        self.assertEqual(len(P.siapkan(self.d, True)), 1)
        self.assertEqual(ubah.read_text(encoding="utf-8"), "// punyaku\n")

    def test_model_palsu_dibuang(self):
        with mock.patch.object(P.urllib.request, "urlopen", lambda *a, **k: open(__file__, "rb")):
            with self.assertRaisesRegex(SystemExit, "sidik jarinya tidak cocok"):
                P.siapkan(self.d, False)
        self.assertEqual(list((self.d / "model").iterdir()), [])

    def test_unduhan_dikunci(self):
        self.assertRegex(P.ASAL_MODEL, r"/[0-9a-f]{40}/")
        self.assertTrue(all(re.fullmatch(r"[0-9a-f]{64}", c) for c in P.MODEL.values()))
        laman = (EFEK / "panggung/index.html").read_text(encoding="utf-8")
        for a in re.findall(r"https://[^\"]+", laman):
            self.assertTrue(a.startswith(tuple(P.CDN.values())), a)       # yang diganti --pustaka sama dengan yang dipakai laman

    def test_pelayan_hanya_membuka_folder_kerja(self):
        P.siapkan(self.d, True)
        (self.d.parent / "rahasia.txt").write_text("x", encoding="utf-8")
        srv, a = self.layani()
        self.assertEqual(srv.server_address[0], "127.0.0.1")
        self.assertEqual(self.kode(a), 200)
        self.assertEqual(self.kode(a + "mesin/efek.js"), 200)
        for jahat in ("../rahasia.txt", "%2e%2e/rahasia.txt", "mesin/../../rahasia.txt", "tidak-ada.js"):
            self.assertEqual(self.kode(a + jahat), 404, jahat)
        self.assertIsNone(P.jalur_aman(self.d, "/../rahasia.txt"))
        self.assertEqual(self.kode(a + "gambar/0", b"x"), 403)            # tidak sedang merekam

    def test_gambar_yang_diterima_hanya_yang_diminta(self):
        P.siapkan(self.d, True)
        simpan = Path(self.t.name) / "hasil"
        simpan.mkdir()
        srv, a = self.layani(waktu=[0.5, 1.0], simpan=simpan)
        with urllib.request.urlopen(a + "kerja.json") as r:
            self.assertEqual(json.load(r), {"waktu": [0.5, 1.0]})
        self.assertEqual([self.kode(a + f"gambar/{x}", b"jpg") for x in ("0", "1", "2", "../0")], [200, 200, 404, 404])
        self.assertEqual(sorted(p.name for p in simpan.iterdir()), ["00000.jpg", "00001.jpg"])
        self.assertEqual(self.kode(a + "selesai", b""), 200)
        self.assertTrue(srv.usai.is_set())

    def test_nama_adegan_dan_waktu_diperiksa(self):
        P.siapkan(self.d, True)
        for nama in ("../index", "tidak_ada"):
            with self.assertRaises(SystemExit):
                P.gambar(self.d, nama, [0], 320, self.d, None, None)
        self.assertEqual(P.akhir(self.d, "ultimate"), 11.2)
        self.assertEqual(P.angka("0.5, 1"), [0.5, 1.0])
        for salah in ("a", "", "-1"):
            with self.assertRaises(SystemExit):
                P.angka(salah)
        with self.assertRaisesRegex(SystemExit, "belum disiapkan"):
            P.main(["buka", str(self.d / "kosong")])

    def test_lembar_sandingan(self):
        from PIL import Image
        L = []
        for i, u in enumerate(((640, 360), (320, 480), (640, 360), (320, 480))):
            L.append(Path(self.t.name) / f"{i}.png")
            Image.new("RGB", u, (60 * i, 90, 120)).save(L[-1])
        out = Path(self.t.name) / "s/sanding.jpg"
        P.lembar(L[:2], [0.5, 1], out, L[2:], [3, 4], kolom=4, lebar=160)
        with Image.open(out) as im:
            self.assertEqual(im.size, (320, 192))                        # dua kolom, baris acuan di atas baris buatan

    def test_rekam_ke_folder_baru_dan_suara_pendek(self):
        from PIL import Image
        P.siapkan(self.d, True)
        out = Path(self.t.name) / "folder baru/a.mp4"

        def palsu(folder, adegan, waktu, lebar, simpan, *_):
            for i, _t in enumerate(waktu):
                Image.new("RGB", (lebar, lebar * 9 // 16), (i * 9, 40, 90)).save(simpan / f"{i:05d}.jpg")
        suara = Path(self.t.name) / "s.wav"
        arg = ["rekam", str(self.d), "--adegan", "studio", "--sampai", "1", "--fps", "20", "--lebar", "320", "--out", str(out), "--suara", str(suara)]
        with mock.patch.object(P, "gambar") as g, self.assertRaises(SystemExit):
            P.main(arg)                                                   # suaranya belum ada: berhenti sebelum merekam
        g.assert_not_called()
        if not shutil.which("ffmpeg"):
            self.skipTest("tanpa ffmpeg")
        P.ffmpeg("-f", "lavfi", "-i", "sine=d=0.3", suara)
        with mock.patch.object(P, "gambar", palsu):
            P.main(arg)
        r = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v", "-count_frames", "-show_entries", "stream=nb_read_frames",
                            "-of", "csv=p=0", str(out)], capture_output=True, text=True)
        self.assertEqual(int(r.stdout), 20)                              # suara pendek tidak memotong gambar

    def test_susunan_js(self):
        berkas = list((EFEK / "panggung").rglob("*.js"))
        self.assertGreater(len(berkas), 10)
        for f in berkas:
            teks = f.read_text(encoding="utf-8")
            for r in re.findall(r"from '(\.[^']+)'", teks):
                self.assertTrue((f.parent / r).is_file(), f"{f.name}: {r}")
            if "adegan" in f.parts and f.name != "dasar.js":
                self.assertTrue(re.search(r"\bAKHIR = [\d.]+", teks), f.name)
            if shutil.which("node"):
                r = subprocess.run(["node", "--input-type=module", "--check"], input=teks, text=True, capture_output=True)
                self.assertEqual(r.returncode, 0, f"{f.name}: {r.stderr[:400]}")
        laman = (EFEK / "panggung/index.html").read_text(encoding="utf-8")
        daftar = re.search(r"DAFTAR = \[([^\]]+)\]", laman)[1]
        self.assertEqual({x.strip(" '") for x in daftar.split(",")}, {f.stem for f in (EFEK / "panggung/adegan").glob("*.js")} - {"dasar"})

    @unittest.skipUnless(os.environ.get("PANGGUNG_PERAMBAN") and os.environ.get("PANGGUNG_PUSTAKA"), "tanpa browser")
    def test_menggambar_adegan_tanpa_model(self):
        from PIL import Image
        P.siapkan(self.d, True)
        out = Path(self.t.name) / "l.jpg"
        P.main(["lembar", str(self.d), "--adegan", "studio", "--waktu", "0.2,4.6", "--out", str(out),
                "--peramban", os.environ["PANGGUNG_PERAMBAN"], "--pustaka", os.environ["PANGGUNG_PUSTAKA"]])
        with Image.open(out) as im:
            self.assertEqual(im.size, (960, 276))
            self.assertGreater(len(im.resize((64, 18)).getcolors(4096)), 100)   # bukan layar kosong


if __name__ == "__main__":
    unittest.main()
