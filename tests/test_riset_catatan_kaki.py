"""Uji naskah bergaya catatan kaki: Word sampai laporan. Pustaka standar saja."""
import io
import json
import sys
import tempfile
import unittest
import zipfile
from contextlib import redirect_stderr, redirect_stdout
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "plugins/aetheria-council/skills/riset/alat"))
import catatan_kaki as ck  # noqa: E402
import check_claims  # noqa: E402
import periksa_gaya  # noqa: E402
import prepare_audit as pa  # noqa: E402

NS = ('xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" '
      'xmlns:mc="http://schemas.openxmlformats.org/markup-compatibility/2006"')
PUSTAKA = ("Strange, Susan. States and Markets. London: Pinter, 1988.",
           "Indonesia. Undang-Undang Nomor 4 Tahun 2023 tentang Pengembangan dan Penguatan Sektor Keuangan.",
           "Indonesia. Peraturan Pemerintah Nomor 4 Tahun 2023 tentang Bendungan Contoh.",
           "Rahman, Budi. “Pasar Digital dan Negara.” Jurnal Contoh 3, no. 2 (2021): 11–29.")


def p(isi, gaya=""):
    if not isi.startswith("<"):
        isi = f"<w:r><w:t>{isi}</w:t></w:r>"
    ppr = f'<w:pPr><w:pStyle w:val="{gaya}"/></w:pPr>' if gaya else ""
    return f"<w:p>{ppr}{isi}</w:p>"


def r(teks):
    return f'<w:r><w:t xml:space="preserve">{teks}</w:t></w:r>'


def kaki(i, jenis="footnote"):
    return f'<w:r><w:{jenis}Reference w:id="{i}"/></w:r>'


def docx(jalur, badan, catatan, akhir=()):
    def berkas(tag, isi):
        return (f"<w:{tag}s {NS}>" + f'<w:{tag} w:type="separator" w:id="-1"><w:p/></w:{tag}>'
                + "".join(f'<w:{tag} w:id="{i}">{p(t)}</w:{tag}>' for i, t in isi) + f"</w:{tag}s>")
    with zipfile.ZipFile(jalur, "w") as z:
        z.writestr("word/document.xml", f"<w:document {NS}><w:body>{''.join(badan)}</w:body></w:document>")
        z.writestr("word/footnotes.xml", berkas("footnote", catatan))
        if akhir:
            z.writestr("word/endnotes.xml", berkas("endnote", akhir))


class Uji(unittest.TestCase):
    def setUp(self):
        t = tempfile.TemporaryDirectory()
        self.addCleanup(t.cleanup)
        self.d = Path(t.name)

    def siapkan(self, badan, catatan, akhir=()):
        src, out = self.d / "n.docx", self.d / "ws"
        docx(src, badan + [p("DAFTAR PUSTAKA")] + [p(e) for e in PUSTAKA], catatan, akhir)
        with redirect_stdout(io.TextIOWrapper(io.BytesIO())):
            self.assertEqual(pa.main([str(src), "--level", "skripsi", "--out", str(out)]), 0)
        mesin = json.loads((out / "machine.json").read_text(encoding="utf-8"))
        return (out / "manuscript.md").read_text(encoding="utf-8"), mesin

    BADAN = [p("BAB I PENDAHULUAN"), p(r("Kekuasaan struktural membentuk pasar.") + kaki(7)),
             p(r("Negara mengatur sektor keuangan.") + kaki(3) + r(" Pasar digital tumbuh.") + kaki(9))]
    CATATAN = [(3, "Undang-Undang Nomor 4 Tahun 2023 tentang Pengembangan dan Penguatan Sektor Keuangan, Pasal 312."),
               (7, "Susan Strange, States and Markets (London: Pinter, 1988), hlm. 24."),
               (9, "Budi Rahman, “Pasar Digital dan Negara”, Jurnal Contoh 3, no. 2 (2021), hlm. 15.")]

    def test_nomor_mengikuti_urutan_muncul(self):
        md, mesin = self.siapkan(self.BADAN, self.CATATAN)
        self.assertIn("membentuk pasar.[^1]", md)
        self.assertIn("[^1]: Susan Strange", md)
        self.assertIn("[^2]: Undang-Undang", md)
        pesan = [m["message"] for m in mesin if m["weight"] == "heavy"]
        self.assertFalse([t for t in pesan if "sitasi" in t or "catatan kaki" in t or "pustaka" in t], pesan)
        ringan = [m for m in mesin if "tidak dirujuk catatan kaki" in m["message"]]
        self.assertEqual(len(ringan), 1)                       # hanya PP 4/2023, bukan UU 4/2023
        self.assertIn("Peraturan Pemerintah", ringan[0]["message"])
        self.assertTrue(ringan[0]["line"])

    def test_sumber_di_luar_daftar_dan_catatan_akhir(self):
        md, mesin = self.siapkan(self.BADAN + [p(r("Klaim lain.") + kaki(11) + r(" Lagi.") + kaki(2, "endnote"))],
                                 self.CATATAN + [(11, "Jane Doe, A Missing Book (New York: Press, 2001), hlm. 5.")],
                                 [(2, "Strange, States and Markets, hlm. 30.")])
        self.assertIn("[^5]: Strange, States and Markets", md)
        hilang = [m for m in mesin if "tidak ketemu" in m["message"]]
        self.assertEqual([m["weight"] for m in hilang], ["light"])
        self.assertIn("Jane Doe", hilang[0]["message"])

    def test_teks_yang_dihapus_dan_daftar_isi_dilewati(self):
        badan = [
            '<w:sdt><w:sdtPr><w:docPartObj><w:docPartGallery w:val="Table of Contents"/></w:docPartObj></w:sdtPr>'
            f'<w:sdtContent>{p("1.1 Isi Otomatis")}</w:sdtContent></w:sdt>',
            p("1.1 Judul Ketikan........ 4"),
            f'<w:p>{r("1.2 Judul Tab")}<w:r><w:tab/></w:r>{r("7")}</w:p>',
            f'<w:sdt><w:sdtContent>{p("Isi kotak isian tetap dibaca.")}</w:sdtContent></w:sdt>',
            f'<w:p>{r("Kalimat baru")}<w:del>{r(" yang lama")}</w:del>{r(".")}</w:p>',
            f'<w:p><mc:AlternateContent><mc:Choice>{r("Sekali.")}</mc:Choice><mc:Fallback>{r("Sekali.")}</mc:Fallback>'
            "</mc:AlternateContent></w:p>"]
        md, _ = self.siapkan(badan, [])
        for tidak in ("Isi Otomatis", "Judul Ketikan", "Judul Tab", "yang lama"):
            self.assertNotIn(tidak, md)
        self.assertIn("Isi kotak isian tetap dibaca.", md)
        self.assertIn("Kalimat baru.", md)
        self.assertEqual(md.count("Sekali."), 1)

    def test_folder_berisi_tidak_pernah_diganti(self):
        (self.d / "ws").mkdir()
        (self.d / "ws" / "audit.json").write_text("penting")
        src = self.d / "n.md"
        src.write_text("# BAB I\n\nIsi.\n")
        with redirect_stdout(io.TextIOWrapper(io.BytesIO())):
            self.assertEqual(pa.main([str(src), "--level", "skripsi", "--out", str(self.d / "ws")]), 2)
        self.assertEqual((self.d / "ws" / "audit.json").read_text(), "penting")

    def cocok(self, *catatan):
        entri = ck.entri_pustaka("# Daftar Pustaka\n\n" + "\n\n".join(PUSTAKA))
        return ck.cocokkan([f"Isi.[^{i}]" for i in range(1, len(catatan) + 1)]
                           + [f"[^{i}]: {t}" for i, t in enumerate(catatan, 1)], entri)

    def test_jenis_peraturan_dibedakan(self):
        uu, pp, singkat, lain = self.cocok(
            "Undang-Undang Nomor 4 Tahun 2023, Pasal 1.", "Peraturan Pemerintah No. 4 Tahun 2023, Pasal 2.",
            "UU No. 4/2023, Pasal 3.", "POJK Nomor 27 Tahun 2024.")
        self.assertEqual((uu.entri, pp.entri, singkat.entri), ([1], [2], [1]))
        self.assertTrue(lain.hilang)

    def test_bentuk_pendek_ibid_dan_dua_sumber(self):
        a, b, c, d = self.cocok("Strange, States and Markets, hlm. 30.", "Ibid., hlm. 31.",
                                "Strange, States and Markets, 40; Rahman, “Pasar Digital dan Negara”, 12.",
                                "Istilah ini dipakai dalam arti luas.")
        self.assertEqual((a.entri, b.entri, c.entri, d.entri, d.hilang), ([0], [0], [0, 3], [], []))

    def test_klaim_bercatatan_kaki_ketemu_sumbernya(self):
        md, _ = self.siapkan(self.BADAN, self.CATATAN)
        (self.d / "naskah.md").write_text(md, encoding="utf-8")
        (self.d / "pustaka").mkdir()
        (self.d / "pustaka" / "Strange 1988.txt").write_text(
            "Structural power decides how things shall be done, and shapes markets.", encoding="utf-8")
        with redirect_stdout(io.TextIOWrapper(io.BytesIO())), redirect_stderr(io.StringIO()):
            self.assertEqual(check_claims.main(["build", str(self.d / "naskah.md"), "--sources",
                                                str(self.d / "pustaka"), "--out", str(self.d / "klaim")]), 0)
        klaim = json.loads((self.d / "klaim" / "claims.json").read_text(encoding="utf-8"))
        klaim = klaim["claims"] if isinstance(klaim, dict) else klaim
        self.assertEqual(len(klaim), 3)
        self.assertIn("Kekuasaan struktural", json.dumps(klaim[0], ensure_ascii=False))
        self.assertIn("Strange 1988.txt", json.dumps(klaim[0], ensure_ascii=False))

    def test_gaya_tidak_menilai_catatan_kaki_dan_pustaka(self):
        f = self.d / "g.md"
        f.write_text("# Bab\n\nIsi biasa.\n\n[^1]: Catatan.\n\n# Daftar Pustaka\n\nEntri.\n\n# Lampiran\n\nIsi lagi.\n",
                     encoding="utf-8")
        teks = " ".join(t for _, t, _ in periksa_gaya.baca(f))
        self.assertIn("Isi lagi.", teks)
        self.assertNotIn("Catatan", teks)
        self.assertNotIn("Entri", teks)


if __name__ == "__main__":
    unittest.main()
