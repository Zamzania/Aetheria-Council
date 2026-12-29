"""Memeriksa susunan plugin: tiap rujukan ada, aturan bersama tidak melenceng, kunci alat lengkap,
dan tidak ada data pribadi yang ikut. Pustaka standar saja."""
import ast
import json
import re
import unittest
from pathlib import Path

AKAR = Path(__file__).resolve().parents[1]
P = AKAR / "plugins" / "aetheria-council"
AGEN = {f.stem: f.read_text(encoding="utf-8") for f in sorted((P / "agents").glob("*.md"))}
SKILL = {f.parent.name: f.read_text(encoding="utf-8") for f in sorted((P / "skills").glob("*/SKILL.md"))}
MD = {f: f.read_text(encoding="utf-8") for f in sorted(P.rglob("*.md"))}
TEKS = [f for f in AKAR.rglob("*") if f.is_file() and ".git" not in f.parts and "__pycache__" not in f.parts]


def kepala(teks):
    return dict(b.split(": ", 1) for b in teks.split("---")[1].strip().splitlines())


class Susunan(unittest.TestCase):
    def test_kepala_agent(self):
        for nama, teks in AGEN.items():
            k = kepala(teks)
            self.assertEqual(k["name"], nama)
            self.assertIn(k["model"], ("inherit", "sonnet", "opus", "haiku"), nama)
            self.assertTrue(k["description"].startswith('"') and "Dipanggil skill" in k["description"], nama)
            self.assertIn("Agent", k["disallowedTools"].split(", "), nama)

    def test_aturan_bersama_sama_di_semua_agent(self):
        blok = {n: t.split("## Cara kerja di council")[1].split("Tulis hasil lengkap ke")[0] for n, t in AGEN.items()}
        self.assertEqual(len(set(blok.values())), 1)
        for n, t in AGEN.items():
            self.assertIn(f"<folder kerja>/{n}.md", t)

    def test_penilai_tidak_bisa_mengubah(self):
        penilai = [n for n in AGEN if n.endswith(("-lead", "-penilai", "-kritikus", "-produser", "-penguji",
                                                  "-verifikator", "-qa", "-playtester", "-risiko"))
                   and n != "analisis-lead"]          # ia yang menulis laporan akhirnya
        self.assertGreater(len(penilai), 8)
        for n in penilai:
            self.assertIn("Edit", kepala(AGEN[n])["disallowedTools"].split(", "), n)

    def test_kunci_studio(self):
        for n in AGEN:
            if n.startswith(("game-", "efek-")) or n in ("desain-3d", "desain-karakter"):
                kunci = kepala(AGEN[n])["disallowedTools"]
                for alat in ("screen_capture", "video_capture", "generate_mesh", "save_place", "upload_image"):
                    for server in ("roblox-studio", "Roblox_Studio"):
                        self.assertIn(f"mcp__{server}__{alat}", kunci, n)

    def test_semua_agent_dipakai_dan_ada(self):
        disebut = set(re.findall(r"aetheria-council:([a-z0-9-]+)", "\n".join(MD.values())))
        self.assertEqual(disebut - set(AGEN) - set(SKILL), set())
        self.assertEqual(set(AGEN) - disebut, set())

    def test_rujukan_berkas_ada(self):
        for f, teks in MD.items():
            for r in re.findall(r"\$\{CLAUDE_PLUGIN_ROOT\}/([\w./-]+\.\w+)", teks):
                self.assertTrue((P / r).exists(), f"{f.name}: {r}")
            for r in re.findall(r"\$\{CLAUDE_SKILL_DIR\}/([\w./-]+\.\w+)", teks):
                self.assertTrue((f.parent / r).exists(), f"{f.name}: {r}")
            if "skills" in f.parts:
                dasar = P / "skills" / f.relative_to(P / "skills").parts[0]
                for r in re.findall(r"`((?:referensi|alat)/[\w./-]+\.(?:md|py))", teks):
                    self.assertTrue((dasar / r).exists(), f"{f}: {r}")

    def test_tidak_ada_kartu_dan_alat_yatim(self):
        semua = "\n".join(MD.values()) + "\n".join(f.read_text(encoding="utf-8") for f in P.rglob("*.py"))
        for f in list(P.glob("skills/*/referensi/*.md")) + list(P.glob("skills/*/alat/*.py")):
            self.assertRegex(semua, rf"{re.escape(f.name)}|import {f.stem}|from {f.stem}", f.name)

    def test_nama_kartu_yang_disebut_ada(self):
        punya = {f.name for f in P.rglob("*.md")} | {f.name for f in P.rglob("*.py")}
        kerja = {"brief.md", "status.md", "laporan.md", "report.md", "feedback.md", "profil.md", "peta.md", "berkas.py",
                 "arah-terpilih.md"}
        for f, teks in MD.items():
            if "asal-usul" in f.parts or f.name == "LISENSI-PIHAK-KETIGA.md":
                continue
            for r in re.findall(r"`([\w-]+\.(?:md|py))[` ]", teks):
                if not re.match(r"\d\d_", r):            # contoh penamaan berkas
                    self.assertIn(r, punya | kerja, f.name)

    def test_json_dan_python_sah(self):
        for f in TEKS:
            if f.suffix == ".json":
                json.loads(f.read_text(encoding="utf-8"))
            elif f.suffix == ".py":
                ast.parse(f.read_text(encoding="utf-8"), str(f))

    def test_hanya_satu_modul_yang_memakai_jaringan(self):
        jaringan = {f.name for f in P.rglob("*.py")
                    if re.search(r"^\s*(?:import|from) (?:urllib\.request|requests|socket|http)", f.read_text(encoding="utf-8"), re.M)}
        self.assertEqual(jaringan, {"verify_references.py"})
        manifes = json.loads((P / ".claude-plugin/plugin.json").read_text(encoding="utf-8"))
        host = set(re.findall(r'"https://(api\.[\w.]+)"', (P / "skills/riset/alat/verify_references.py").read_text(encoding="utf-8")))
        self.assertEqual(host, set(manifes["network"]["hosts"]))

    def test_tidak_ada_data_pribadi(self):
        pola = {"email": r"[\w.+-]+@(?!example\.)[\w-]+\.(?:com|net|org|id|company)\b",
                "path pengguna": r"C:\\Users\\(?!<)[\w.]+|/home/\w+/|/Users/\w+/",
                "kunci": r"\b(?:sk-[\w-]{16,}|ghp_\w{20,}|AKIA[0-9A-Z]{16}|xox[bp]-[\w-]{10,})"}
        for f in TEKS:
            if f.suffix in (".png",) or f == Path(__file__).resolve():
                continue
            for nama, p in pola.items():
                self.assertNotRegex(f.read_text(encoding="utf-8"), p, f"{nama} di {f}")

    def test_kode_yang_diadaptasi_menyebut_asalnya(self):
        for f in (P / "skills/riset/alat").rglob("*.py"):
            if f.name != "catatan_kaki.py":
                self.assertTrue(f.read_text(encoding="utf-8").startswith("# Dari academic-writing-skills"), f.name)
        self.assertIn("2026 Agustino Halim", (P / "LISENSI-PIHAK-KETIGA.md").read_text(encoding="utf-8"))


if __name__ == "__main__":
    unittest.main()
