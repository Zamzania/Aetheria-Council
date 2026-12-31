"""Memeriksa susunan plugin: tiap rujukan ada, aturan bersama tidak melenceng, kunci alat lengkap,
dan tidak ada data pribadi yang ikut. Pustaka standar saja."""
import ast
import json
import re
import unittest
from pathlib import Path

from ukur_token import diam

AKAR = Path(__file__).resolve().parents[1]
P = AKAR / "plugins" / "aetheria-council"
AGEN = {f.stem: f.read_text(encoding="utf-8") for f in sorted((P / "agents").glob("*.md"))}
PERAN = {"/".join(f.relative_to(P / "peran").with_suffix("").parts): f.read_text(encoding="utf-8") for f in sorted((P / "peran").glob("*/*.md"))}
SKILL = {f.parent.name: f.read_text(encoding="utf-8") for f in sorted((P / "skills").glob("*/SKILL.md"))}
MD = {f: f.read_text(encoding="utf-8") for f in sorted(P.rglob("*.md"))}
TIM = [s for s in SKILL if "-" not in s and s not in ("council", "profil", "manusiawi", "belajar")]
SPESIALIS = {s: t for s, t in SKILL.items() if "-" in s}          # satu skill satu pekerjaan: <tim>-<nama>
TEKS = [f for f in AKAR.rglob("*") if f.is_file() and ".git" not in f.parts and "__pycache__" not in f.parts]


def kepala(teks):
    return dict(b.split(": ", 1) for b in teks.split("---")[1].strip().splitlines())


def bisa(k, alat):
    """Apakah kelas ini mendapat alat itu. Larangan `mcp__server` berlaku untuk semua alat server itu."""
    if "tools" in k:
        return alat in k["tools"].split(", ")
    return not any(alat == x or alat.startswith(x + "__") for x in k["disallowedTools"].split(", "))


def kelas(peran):
    """Kelas utama sebuah peran menurut tabel di SKILL.md timnya."""
    tim, nama = peran.split("/")
    return re.search(rf"^\| `{nama}` \| ([a-z]+)", SKILL[tim], re.M).group(1)


class Susunan(unittest.TestCase):
    def test_kepala_agent(self):
        for nama, teks in AGEN.items():
            k = kepala(teks)
            self.assertEqual(k["name"], nama)
            self.assertIn(k["model"], ("inherit", "sonnet", "opus", "haiku"), nama)
            self.assertIn(k["effort"], ("low", "medium", "high", "xhigh", "max"), nama)
            self.assertNotEqual("tools" in k, "disallowedTools" in k, nama)     # daftar boleh, atau daftar larangan
            self.assertFalse(bisa(k, "Agent"), nama)

    def test_aturan_bersama_sama_di_semua_kelas(self):
        badan = {n: t.split("---", 2)[2] for n, t in AGEN.items() if n != "pembaca"}
        self.assertEqual(len(set(badan.values())), 1)

    def test_yang_menilai_tidak_bisa_menyunting(self):
        for n in ("penilai", "pemeriksa", "pembaca", "pengumpul"):
            self.assertFalse(bisa(kepala(AGEN[n]), "Edit"), n)
        for peran in ("studio/lead", "efek/penilai", "desain/kritikus", "musik/produser", "komunitas/lead",
                      "riset/lead", "riset/verifikator", "riset/penguji", "analisis/risiko", "analisis/lead", "ekonomi/penguji"):
            self.assertIn(kelas(peran), ("penilai", "pemeriksa"), peran)

    def test_riset_tidak_pernah_diturunkan(self):
        for n in ("peneliti", "pemeriksa"):
            self.assertEqual((kepala(AGEN[n])["model"], kepala(AGEN[n])["effort"]), ("inherit", "max"))
        self.assertNotRegex(SKILL["riset"], "model: (sonnet|haiku)")

    def test_kunci_alat(self):
        for alat in ("screen_capture", "video_capture", "generate_mesh", "save_place", "upload_image"):
            for server in ("roblox-studio", "Roblox_Studio"):
                self.assertFalse(bisa(kepala(AGEN["editor"]), f"mcp__{server}__{alat}"))
        for n in AGEN:                                  # MCP hanya untuk dua kelas ini
            if n not in ("editor", "pengumpul"):
                self.assertFalse(bisa(kepala(AGEN[n]), "mcp__apa__saja"), n)
        self.assertFalse(bisa(kepala(AGEN["pengumpul"]), "mcp__CoinMarketCap__execute_skill"))
        self.assertFalse(bisa(kepala(AGEN["pengumpul"]), "mcp__CoinDesk__apa_saja"))

    def test_peran_dan_kelas_saling_cocok(self):
        self.assertEqual((len(TIM), len(PERAN)), (8, 49 + len(TIM)))
        for peran in PERAN:
            if not peran.endswith("/aturan"):
                self.assertIn(kelas(peran), AGEN, peran)
        for tim in TIM:
            self.assertIn(f"{tim}/aturan", PERAN)
            for r in re.findall(r"\b((?:%s)/[\w-]+)`" % "|".join(TIM), SKILL[tim]):
                self.assertIn(r, PERAN, tim)
        disebut = set(re.findall(r"`([a-z-]+)`", MD[P / "bersama/cara-kerja.md"].split("| Kelas")[1].split("Peran dan")[0]))
        self.assertEqual(disebut & set(AGEN), set(AGEN))

    def test_tiap_tim_dan_penilai_menolak_kesan_mesin(self):
        for tim in TIM:
            self.assertRegex(PERAN[f"{tim}/aturan"], r"manusiawi/referensi/inti\.md.*manusiawi/referensi/\w+\.md")
        for peran in ("studio/lead", "efek/penilai", "desain/kritikus", "musik/produser", "komunitas/lead", "riset/lead", "ekonomi/penguji"):
            self.assertRegex(PERAN[peran], r"`inti\.md`", peran)

    def test_yang_bisa_diajarkan_menunjuk_mode_belajar(self):
        for tim in ("ekonomi", "analisis"):
            self.assertIn("skills/belajar/SKILL.md", SKILL[tim], tim)
        for f in re.findall(r"\{akar\}/skills/(\w+)/referensi/`", SKILL["belajar"]):
            self.assertTrue((P / "skills" / f / "referensi").is_dir(), f)

    def test_spesialis_lengkap(self):
        bagian = ["## Yang perlu jelas dulu", "## Langkah", "## Contoh jadi", "## Yang sering salah", "## Diterima kalau"]
        for nama, teks in SPESIALIS.items():
            k = kepala(teks)
            self.assertEqual(k["name"], nama)
            self.assertLessEqual({"description", "argument-hint", "disable-model-invocation"}, set(k), nama)
            self.assertEqual([b for b in teks.splitlines() if b in bagian], bagian, nama)      # bagian tambahan boleh
            self.assertIn("{akar}/bersama/spesialis.md", teks, nama)
            self.assertIn("`{akar}` berarti `${CLAUDE_PLUGIN_ROOT}`", teks, nama)
            self.assertGreater(len(teks.split()), 400, nama)      # lebih tipis dari ini belum memuat contoh jadi
            self.assertIn(nama.split("-")[0], TIM + ["belajar"], nama)

    def test_daftar_skill_cocok_di_semua_tempat(self):
        def disebut(teks):
            return set(re.findall(r"`((?:%s)-[a-z0-9-]+)`" % "|".join(TIM + ["belajar"]), teks))
        self.assertEqual(disebut(SKILL["council"].split("## Panduan satu pekerjaan")[1]), set(SPESIALIS))
        for tim in TIM + ["belajar"]:
            punya = {s for s in SPESIALIS if s.startswith(tim + "-")}
            for s in punya:
                self.assertRegex(SKILL[tim], rf"\b{s}\b", tim)
            self.assertLessEqual({s for s in disebut(SKILL[tim]) if s.startswith(tim + "-")}, punya, tim)
        halaman = (P / "README.md").read_text(encoding="utf-8")
        baris = re.findall(r"^\| `([a-z0-9-]+)` \| ", halaman, re.M)
        self.assertEqual(sorted(baris), sorted(SKILL))
        for f in (halaman, (P / ".claude-plugin/plugin.json").read_text(encoding="utf-8"),
                  (AKAR / ".claude-plugin/marketplace.json").read_text(encoding="utf-8"), (AKAR / "README.md").read_text(encoding="utf-8")):
            self.assertEqual({int(n) for n in re.findall(r"\b(\d+) skill\b(?! dan plugin publik)", f)} - {len(SKILL), len(SPESIALIS), len(SKILL) - 1}, set())
            self.assertIn(f"{len(SKILL)} skill", f)

    def test_halaman_plugin(self):
        manifes = json.loads((P / ".claude-plugin/plugin.json").read_text(encoding="utf-8"))
        self.assertEqual(manifes["displayName"], "Aetheria Council")
        self.assertEqual((P / manifes["icon"]).read_bytes()[:8], b"\x89PNG\r\n\x1a\n")
        for teks, dasar in (((P / "README.md").read_text(encoding="utf-8"), P), ((AKAR / "README.md").read_text(encoding="utf-8"), AKAR)):
            for r in re.findall(r"\]\((?!https?:|#)([^)#]+)", teks):
                self.assertTrue((dasar / r).exists(), r)
        kartu, alat = len(list(P.glob("skills/*/referensi/*.md"))), [f for f in P.glob("skills/*/alat/*.py") if "__main__" in f.read_text(encoding="utf-8")]
        self.assertIn(f"| {kartu} kartu pengetahuan |", (P / "README.md").read_text(encoding="utf-8"))
        self.assertIn(f"| {len(alat)} alat Python |", (P / "README.md").read_text(encoding="utf-8"))
        self.assertLess(sum(f.is_file() and "__pycache__" not in f.parts for f in P.rglob("*")), 512)      # batas direktori Anthropic

    def test_biaya_diam(self):
        self.assertEqual([n for n, t in SKILL.items() if kepala(t).get("disable-model-invocation") != "true"], ["council"])
        skill, agen, *_ = diam(P)
        self.assertLess(skill + agen, 1_500)            # versi pertama sekitar 12.000

    def test_rujukan_berkas_ada(self):
        for f, teks in MD.items():
            for r in re.findall(r"\$\{CLAUDE_PLUGIN_ROOT\}/([\w./-]+\.\w+)", teks):
                self.assertTrue((P / r).exists(), f"{f.name}: {r}")
            for r in re.findall(r"\$\{CLAUDE_SKILL_DIR\}/([\w./-]+\.\w+)", teks):
                self.assertTrue((f.parent / r).exists(), f"{f.name}: {r}")
            for r in re.findall(r"\{akar\}/([\w./-]+\.\w+)", teks):
                self.assertTrue((P / r).exists(), f"{f.name}: {r}")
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
                 "arah-terpilih.md", "sumber.md", "pelajaran.md", "standar.md"}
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
        self.assertEqual(jaringan, {"verify_references.py", "panggung_3d.py"})
        manifes = json.loads((P / ".claude-plugin/plugin.json").read_text(encoding="utf-8"))
        host = set(re.findall(r'"https://(api\.[\w.]+)"', (P / "skills/riset/alat/verify_references.py").read_text(encoding="utf-8")))
        panggung = (P / "skills/efek/alat/panggung_3d.py").read_text(encoding="utf-8")
        host |= set(re.findall(r"https://([\w.]+)/", panggung)) - {"docs.python.org"}
        self.assertEqual(host, set(manifes["network"]["hosts"]))

    def test_tidak_ada_data_pribadi(self):
        pola = {"email": r"[\w.+-]+@(?!example\.)[\w-]+\.(?:com|net|org|id|company)\b",
                "path pengguna": r"C:\\Users\\(?!<)[\w.]+|/home/\w+/|/Users/\w+/",
                "kunci": r"\b(?:sk-[\w-]{16,}|ghp_\w{20,}|AKIA[0-9A-Z]{16}|xox[bp]-[\w-]{10,})"}
        for f in TEKS:
            if f.suffix in (".png", ".jpg") or f == Path(__file__).resolve():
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
