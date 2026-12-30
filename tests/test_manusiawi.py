"""Uji penjaga isi, pola gaya bahasa, dan tanda mesh mesin. Pustaka standar saja."""
import sys
import tempfile
import unittest
from pathlib import Path

P = Path(__file__).resolve().parents[1] / "plugins/aetheria-council/skills"
sys.path[:0] = [str(P / "manusiawi/alat"), str(P / "riset/alat")]
import jaga_isi  # noqa: E402
import periksa_gaya  # noqa: E402

ASLI = ('Pendaftar naik dari 40 menjadi 65 orang (Sari, 2024). "Airnya surut jam empat," kata Suryani. '
        "Kenaikan ini diduga terkait formulir baru, dan belum diuji di kelas lain [3].")


def kode(teks, ajar=False):
    with tempfile.TemporaryDirectory() as d:
        f = Path(d) / "a.md"
        f.write_text(teks, encoding="utf-8")
        return {t.kode for t in periksa_gaya.periksa(f, periksa_gaya.muat_pola(periksa_gaya.POLA_BAKU, ajar))}


class JagaIsi(unittest.TestCase):
    def test_susunan_boleh_berubah_isi_tidak(self):
        rapi = ('"Airnya surut jam empat," kata Suryani. Dari 40 orang, pendaftar naik menjadi 65 (Sari, 2024). '
                "Diduga karena formulir baru. Di kelas lain belum diuji [3].")
        self.assertEqual(jaga_isi.banding(ASLI, rapi), ([], []))

    def test_isi_yang_bergeser_ketahuan(self):
        gagal, waspada = jaga_isi.banding(ASLI, ASLI.replace("65", "66").replace("[3]", "").replace("diduga", "terbukti")
                                          .replace("kelas lain", "kelas milik Budi Hartono"))
        self.assertEqual(sorted(gagal), ["angka baru: 66", "angka hilang: 65", "sitasi hilang: [3]"])
        self.assertIn("nama baru: Budi Hartono", waspada)
        self.assertTrue(any("terbukti" in w for w in waspada) and any("diduga" in w for w in waspada))


class PolaGaya(unittest.TestCase):
    def test_pola_mesin_ditandai(self):
        for teks, k in (("Kopi bukan sekadar minuman, melainkan gaya hidup.", "kontras-biner"),
                        ("Sejumlah pengamat menilai langkah itu tepat.", "weasel"),
                        ('"Kami terbantu," ujar salah seorang warga.', "weasel"),
                        ("Guru memegang peran yang sangat penting dalam hal itu.", "puffery"),
                        ("Tentu! Berikut draf caption yang lebih ramah:", "sisa-chat"),
                        ("Jujur aja, awalnya aku cuma niat hemat.", "santai-buatan"),
                        ("- **Cepat**: satu.\n- **Murah**: dua.\n- **Aman**: tiga.", "butir-tebal"),
                        ("Tim kami pergi ke pasar lama pagi itu. " * 12, "irama-rata")):
            self.assertIn(k, kode(teks), teks)

    def test_kata_biasa_tidak_dituduh(self):
        self.assertEqual(kode("Kebijakan ini merupakan langkah krusial dan komprehensif. Selain itu, aturannya diterbitkan tahun 2023. "
                              "Kamu bisa membacanya di situs resmi. Orangnya jujur, makanya dipercaya."), set())

    def test_frasa_yang_keseringan(self):
        isi = " ".join(f"Data ke-{i} dari penelitian ini menunjukkan bahwa nilai tukar rupiah berubah pada bab ini." for i in range(70))
        with tempfile.TemporaryDirectory() as d:
            f = Path(d) / "a.md"
            f.write_text(isi, encoding="utf-8")
            kena = [t for t in periksa_gaya.periksa(f, periksa_gaya.muat_pola(periksa_gaya.POLA_BAKU)) if t.kode == "frasa-berulang"]
        self.assertTrue(any("penelitian ini" in t.pesan and "70 kali" in t.pesan for t in kena))
        self.assertFalse(any('"nilai tukar rupiah"' in t.pesan or "bab ini" in t.pesan for t in kena))    # istilah, dan frasa wajib

    def test_aturan_ajar_hanya_kalau_diminta(self):
        self.assertIn("register-anda", kode("Coba kamu hitung.", ajar=True))


if __name__ == "__main__":
    unittest.main()
