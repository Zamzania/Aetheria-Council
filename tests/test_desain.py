"""Uji alat tim desain. Hanya pustaka bawaan Python."""
import json
import struct
import sys
import tempfile
import unittest
import zlib
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "plugins/aetheria-council/skills/desain/alat"))
import cek_glb  # noqa: E402
import cek_warna  # noqa: E402

KUBUS = [(x, y, z) for x in (0, 1) for y in (0, 1) for z in (0, 1)]
SISI = [0, 1, 3, 0, 3, 2, 4, 6, 7, 4, 7, 5, 0, 4, 5, 0, 5, 1, 2, 3, 7, 2, 7, 6, 0, 2, 6, 0, 6, 4, 1, 5, 7, 1, 7, 3]


def png(l, t):
    b = lambda n, d: struct.pack(">I", len(d)) + n + d + struct.pack(">I", zlib.crc32(n + d))
    return b"\x89PNG\r\n\x1a\n" + b(b"IHDR", struct.pack(">IIBBBBB", l, t, 8, 2, 0, 0, 0)) + b(b"IEND", b"")


def glb(jalur, titik=KUBUS, sisi=SISI, simpul=None, uv=None, gambar=None, bobot=None, nama="PR_Kotak"):
    isi, view, acc = b"", [], []

    def tambah(d, tipe, komp, n):
        nonlocal isi
        isi += b"\0" * (-len(isi) % 4)
        view.append({"buffer": 0, "byteOffset": len(isi), "byteLength": len(d)})
        isi += d
        if tipe:
            acc.append({"bufferView": len(view) - 1, "componentType": komp, "type": tipe, "count": n})
        return len(acc) - 1 if tipe else len(view) - 1

    at = {"POSITION": tambah(b"".join(struct.pack("<3f", *p) for p in titik), "VEC3", 5126, len(titik))}
    at["NORMAL"] = tambah(b"".join(struct.pack("<3f", 0, 1, 0) for _ in titik), "VEC3", 5126, len(titik))
    uv = uv if uv is not None else [(0.5, 0.5)] * len(titik)
    if uv:
        at["TEXCOORD_0"] = tambah(b"".join(struct.pack("<2f", *u) for u in uv), "VEC2", 5126, len(uv))
    if bobot:
        at["JOINTS_0"] = tambah(b"\0\0\0\0" * len(titik), "VEC4", 5121, len(titik))
        at["WEIGHTS_0"] = tambah(b"".join(struct.pack("<4f", *b) for b in bobot), "VEC4", 5126, len(bobot))
    idx = tambah(struct.pack(f"<{len(sisi)}H", *sisi), "SCALAR", 5123, len(sisi))
    g = {"asset": {"version": "2.0"}, "scene": 0, "scenes": [{"nodes": [0]}],
         "nodes": [dict({"mesh": 0, "name": nama}, **(simpul or {}))], "materials": [{}],
         "meshes": [{"primitives": [{"attributes": at, "indices": idx, "material": 0}]}]}
    if gambar:
        g["images"] = [{"bufferView": tambah(gambar, None, 0, 0), "mimeType": "image/png", "name": "warna"}]
    isi += b"\0" * (-len(isi) % 4)
    g.update(buffers=[{"byteLength": len(isi)}], bufferViews=view, accessors=acc)
    j = json.dumps(g).encode()
    j += b" " * (-len(j) % 4)
    jalur.write_bytes(struct.pack("<4sII", b"glTF", 2, 12 + 8 + len(j) + 8 + len(isi))
                      + struct.pack("<I4s", len(j), b"JSON") + j + struct.pack("<I4s", len(isi), b"BIN\0") + isi)
    return jalur


class Glb(unittest.TestCase):
    def setUp(self):
        t = tempfile.TemporaryDirectory()
        self.addCleanup(t.cleanup)
        self.f = Path(t.name) / "a.glb"

    def cek(self, buat=None, **k):
        return cek_glb.periksa(glb(self.f, **(buat or {})), **k)

    def test_kubus_bersih_lolos_di_semua_target(self):
        for t in cek_glb.TARGET:
            h = self.cek(target=t, pivot="dasar", ukuran=[1, 1, 1])
            self.assertEqual((h["lolos"], h["waspada"], h["segitiga"]["tampil"]), (True, [], 12), t)

    def test_lewat_anggaran(self):
        self.assertIn("anggaran", self.cek(batas=10)["gagal"][0])
        self.assertIn("per mesh", self.cek(batas=10, target="roblox")["gagal"][0])

    def test_mesh_bolong(self):
        b = {"sisi": SISI[3:]}
        self.assertIn("tertutup rapat", self.cek(b, target="roblox")["gagal"][0])
        h = self.cek(b, target="pc")
        self.assertTrue(h["lolos"] and "terbuka" in h["waspada"][0])

    def test_mesh_rata_seperti_hasil_generator(self):
        n = 36
        def kisi(lebar):
            titik = [(lebar(x), 0.0, lebar(z)) for x in range(n + 1) for z in range(n + 1)]
            sisi = [t for x in range(n) for z in range(n) for a in [x * (n + 1) + z]
                    for t in (a, a + 1, a + n + 1, a + 1, a + n + 2, a + n + 1)]
            return " ".join(self.cek({"titik": titik, "sisi": sisi})["waspada"])
        self.assertIn("hampir sama besar", kisi(lambda x: x / n))
        self.assertNotIn("hampir sama besar", kisi(lambda x: (x / n) ** 3))

    def test_skala(self):
        h = self.cek({"simpul": {"scale": [2, 1, 1]}}, ukuran=[1, 1, 1])
        self.assertEqual(h["ukuran_m"], [2, 1, 1])
        self.assertTrue(any("ukuran X" in x for x in h["gagal"]) and any("diterapkan" in x for x in h["waspada"]))

    def test_cermin(self):
        self.assertIn("negatif", self.cek({"simpul": {"scale": [-1, 1, 1]}})["gagal"][0])

    def test_pivot_dan_putaran(self):
        h = self.cek({"simpul": {"translation": [0, 0.5, 0]}}, pivot="dasar")
        self.assertIn("pivot", h["gagal"][0])
        s = 2**0.5 / 2
        h = self.cek({"simpul": {"rotation": [0, 0, s, s], "scale": [1, 1, 1]}, "titik": [(x, y * 3, z) for x, y, z in KUBUS]})
        self.assertEqual(h["ukuran_m"], [3, 1, 1])

    def test_uv_dan_tekstur(self):
        b = {"uv": [(2, 0)] + [(0, 0)] * 7, "gambar": png(2048, 2000)}
        h = self.cek(b, target="hp")
        self.assertTrue(any("2048x2000" in x for x in h["gagal"]))
        self.assertTrue(any("UV" in x for x in h["waspada"]) and any("pangkat dua" in x for x in h["waspada"]))
        self.assertTrue(any("UV" in x for x in self.cek(b, target="roblox")["gagal"]))

    def test_bobot(self):
        h = self.cek({"bobot": [(1, 0, 0, 0)] * 6 + [(0, 0, 0, 0), (0.5, 0, 0, 0)]})
        self.assertEqual(len(h["gagal"]), 2)

    def test_tabrakan_dan_lod_tidak_dihitung_tampil(self):
        self.assertEqual(self.cek({"nama": "UCX_Kotak_00"})["segitiga"]["tabrakan"], 12)
        self.assertEqual(self.cek({"nama": "Kotak_LOD1"})["segitiga"]["lod"], 12)

    def test_berkas_rusak(self):
        glb(self.f)
        utuh = self.f.read_bytes()
        for isi in (b"", b"glTF", utuh[:60], utuh[:-40], b"{}", b"bukan json"):
            self.f.write_bytes(isi)
            self.assertEqual(cek_glb.main([str(self.f)]), 2, isi[:12])

    def test_tidak_membuka_berkas_di_luar_folder(self):
        j = self.f.with_suffix(".gltf")
        for alamat in ("../../rahasia.bin", "file:///etc/passwd", "/etc/passwd", "https://contoh.id/a.bin"):
            j.write_text(json.dumps({"asset": {}, "scenes": [{"nodes": [0]}], "nodes": [{"mesh": 0}],
                                     "meshes": [{"primitives": [{"attributes": {"POSITION": 0}}]}],
                                     "accessors": [{"bufferView": 0, "componentType": 5126, "type": "VEC3", "count": 1}],
                                     "bufferViews": [{"buffer": 0, "byteLength": 12}], "buffers": [{"uri": alamat, "byteLength": 12}]}))
            with self.assertRaisesRegex(cek_glb.Rusak, "di luar folder"):
                cek_glb.periksa(j)


class Warna(unittest.TestCase):
    def test_kontras_baku(self):
        b = cek_warna.baca
        self.assertAlmostEqual(cek_warna.kontras(b("#000"), b("#fff")), 21, places=6)
        self.assertAlmostEqual(cek_warna.kontras(b("#777"), b("#fff")), 4.478, places=2)

    def test_tangga_menyimpan_warna_asli_dan_berurutan(self):
        for w in ("#1b3a2f", "#ffcc00", "#7a1f2b", "#0000ff"):
            t = cek_warna.tangga(cek_warna.baca(w))
            self.assertEqual([x[1] for x in t if x[2]], [w])
            y = [cek_warna.terang(cek_warna.baca(x[1])) for x in t]
            self.assertEqual(y, sorted(y, reverse=True), w)

    def test_masukan_salah(self):
        self.assertEqual(cek_warna.main(["kontras", "merah", "#fff"]), 2)


if __name__ == "__main__":
    unittest.main()
