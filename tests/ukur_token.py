"""Menaksir pemakaian token plugin: biaya diam tiap sesi, dan biaya misi contoh.

    python tests/ukur_token.py [folder repo versi lain untuk pembanding]

Biaya diam dihitung dari teks yang ada. Biaya misi adalah TAKSIRAN: teks petunjuknya dihitung dari berkas,
sedangkan jumlah langkah kerja diandaikan sama di semua versi (lihat ANDAIAN). Angkanya untuk membandingkan
dua versi, bukan untuk menebak tagihan. Pustaka standar saja.
"""
import re
import sys
from pathlib import Path

HURUF = 2.6            # huruf per token untuk teks Indonesia, diukur dengan tokenizer publik lama Anthropic
MULAI = 10_600         # token awal tiap agent di Claude Code: pengukuran terbuka Claude-Orchestrator-Skill
SESI = 30_000          # percakapan utama sebelum misi dimulai
TULIS, BACA, KELUAR = 1.25, 0.05, 5     # harga terhadap token masuk biasa (Opus, simpanan 5 menit)
MODEL = {"inherit": 1, "opus": 1, "sonnet": 0.5, "haiku": 0.025}
# ANDAIAN: langkah kerja per peran, dan isi baru serta tulisan per langkah
LANGKAH = {"buat": 25, "nilai": 12, "kumpul": 15, "rangkap": 6}
ISI, TULISAN = 1_500, 600


def tok(teks):
    return len(teks) / HURUF


def kepala(f):
    return dict(b.split(": ", 1) for b in f.read_text(encoding="utf-8").split("---")[1].strip().splitlines())


def diam(p):
    """Baris yang selalu ada di sesi utama: daftar skill dan daftar agent beserta alatnya."""
    skill = [f"- aetheria-council:{k['name']}: {k['description']}" for k in map(kepala, p.glob("skills/*/SKILL.md"))
             if k.get("disable-model-invocation") != "true"]
    agen = []
    for k in map(kepala, sorted(p.glob("agents/*.md"))):
        alat = k.get("tools") or ("All tools except " + k["disallowedTools"] if "disallowedTools" in k else "All tools")
        agen.append(f"- aetheria-council:{k['name']}: {k['description']} (Tools: {alat})")
    return tok("\n".join(skill)), tok("\n".join(agen)), len(skill), len(agen)


def jalan(awal, langkah):
    """Biaya satu percakapan: isi lama dibaca dari simpanan tiap langkah, isi baru ditulis ke simpanan."""
    baca = sum(awal + i * (ISI + TULISAN) for i in range(langkah))
    return TULIS * (awal + langkah * ISI + langkah * TULISAN) + BACA * baca + KELUAR * langkah * TULISAN


# peran: (tim, nama, jenis kerja, kartu). Nama lama = awalan tim lama + nama.
R = {
    "designer": ("studio", "designer", "buat", ["studio/referensi/desain-game.md"]),
    "engineer": ("studio", "engineer", "buat", ["studio/referensi/target-roblox.md"]),
    "ui": ("studio", "ui-designer", "buat", ["studio/referensi/ui-game.md"]),
    "qa": ("studio", "qa", "nilai", ["studio/referensi/uji.md"]),
    "playtester": ("studio", "playtester", "nilai", ["studio/referensi/uji.md", "studio/referensi/rasa.md"]),
    "lead": ("studio", "lead", "nilai", ["studio/mutu.md"]),
    "sutradara": ("efek", "sutradara", "buat", ["efek/referensi/bahasa-klip.md", "efek/referensi/lembar-ketukan.md", "efek/referensi/gaya-gim.md", "efek/referensi/ultimate.md",
                                                   "efek/referensi/adegan-3d.md", "efek/referensi/adegan-megah.md"]),
    "vfx": ("efek", "vfx", "buat", ["efek/referensi/vfx.md", "efek/referensi/target-roblox.md", "efek/referensi/tekstur.md", "efek/referensi/ultimate.md",
                                       "efek/referensi/tinta.md", "efek/referensi/adegan-megah.md", "efek/referensi/unsur.md"]),
    "sfx": ("efek", "sfx", "buat", ["efek/referensi/sfx.md", "efek/referensi/target-roblox.md", "efek/referensi/sfx-jurus.md"]),
    "penilai": ("efek", "penilai", "nilai", ["efek/referensi/rubrik.md", "efek/referensi/adegan-3d.md"]),
    "grafis": ("desain", "grafis", "buat", ["desain/referensi/cetak-sosmed.md", "desain/referensi/warna-tipe.md"]),
    "kritikus": ("desain", "kritikus", "nilai", ["desain/referensi/rubrik.md", "desain/referensi/arah.md"]),
    "metodologi": ("riset", "metodologi", "buat", ["riset/referensi/bab.md"]),
    "penulis": ("riset", "penulis", "buat", ["riset/referensi/bab.md", "riset/referensi/bahasa.md"]),
    "verifikator": ("riset", "verifikator", "buat", []),
    "editor": ("riset", "editor", "nilai", ["riset/referensi/bahasa.md"]),
    "rlead": ("riset", "lead", "nilai", []),
    "data": ("analisis", "data", "kumpul", ["analisis/referensi/sumber-data.md"]),
    "onchain": ("analisis", "onchain", "kumpul", []),
    "berita": ("analisis", "berita", "kumpul", []),
    "teknikal": ("analisis", "teknikal", "kumpul", ["analisis/referensi/teknikal.md"]),
    "risiko": ("analisis", "risiko", "nilai", ["analisis/referensi/investasi.md"]),
    "alead": ("analisis", "lead", "nilai", []),
}
KELAS = {"studio": {"designer": "pembuat", "lead": "penilai"}, "efek": {"sutradara": "pembuat", "penilai": "penilai"},
         "desain": {"grafis": "pembuat", "kritikus": "penilai"},
         "riset": {"verifikator": "pemeriksa", "lead": "pemeriksa"}, "analisis": {"risiko": "penilai", "lead": "penilai"}}
BAWAAN = {"studio": "editor", "efek": "editor", "riset": "peneliti", "analisis": "pengumpul"}
# kartu anti kesan mesin yang dibaca pembuat dan penilai, sejak 30 Desember 2026
MANUSIAWI = {"studio": ("game", {"designer", "engineer", "ui-designer", "lead"}), "efek": ("efek", {"sutradara", "vfx", "sfx", "penilai"}),
             "desain": ("visual", {"grafis", "kritikus"}), "riset": ("tulisan", {"penulis", "editor", "lead"}),
             "analisis": ("tulisan", {"lead"})}
SONNET = {"qa", "performance"}         # peran yang SKILL.md-nya menyuruh memanggil dengan model: sonnet
# misi: tim, lalu per mode daftar agent (kurung = satu agent memegang beberapa peran) dan jumlah peran yang dirangkap utama
MISI = {
    "Sistem baru di game": ("studio", {
        "lama hemat": (["engineer", "qa", "lead"], 2), "lama biasa": (["designer", "engineer", "ui", "qa", "playtester", "lead"], 0),
        "baru hemat": (["engineer", "qa"], 3), "baru biasa": (["designer", "engineer", "qa", "lead"], 1)}),
    "Skill ultimate, gambar dan suara": ("efek", {
        "lama hemat": (["vfx", "sfx", "penilai"], 1), "lama biasa": (["sutradara", "vfx", "sfx", "penilai"], 0),
        "baru hemat": (["vfx", "penilai"], 2), "baru biasa": (["sutradara", "vfx", "sfx", "penilai"], 0)}),
    "Poster": ("desain", {
        "lama hemat": (["grafis", "kritikus"], 0), "lama biasa": (["grafis", "kritikus"], 0),
        "baru hemat": (["grafis", "kritikus"], 0), "baru biasa": (["grafis", "kritikus"], 0)}),
    "Revisi bab skripsi": ("riset", {
        "lama hemat": (["penulis", "verifikator", "rlead"], 1), "lama biasa": (["metodologi", "penulis", "verifikator", "editor", "rlead"], 0),
        "baru hemat": (["penulis", "verifikator"], 2), "baru biasa": (["metodologi", "penulis", "verifikator", "rlead"], 1)}),
    "Laporan pasar lengkap": ("analisis", {
        "lama hemat": (["data", "teknikal", "alead"], 2), "lama biasa": (["data", "teknikal", "onchain", "berita", "risiko", "alead"], 0),
        "baru hemat": (["data", "risiko"], 3), "baru biasa": (["data", ("berita", "onchain"), "teknikal", "risiko"], 1)}),
}


def isi(p, nama):
    return (p / nama).read_text(encoding="utf-8")


def kartu_manusiawi(p, tim):
    dasar = "skills/manusiawi/referensi/"
    return {dasar + "inti.md", dasar + MANUSIAWI[tim][0] + ".md"} if (p / dasar).exists() else set()


def agen(p, peran, baru):
    peran = peran if isinstance(peran, tuple) else (peran,)
    teks, langkah = set(), 0
    for r in peran:
        tim, nama, jenis, kartu = R[r]
        langkah += LANGKAH[jenis]
        teks |= {f"skills/{k}" for k in kartu if (p / f"skills/{k}").exists()}      # versi lama belum punya semua kartu
        if baru:
            kelas = KELAS.get(tim, {}).get(nama, BAWAAN.get(tim, "pembuat"))
            teks |= {f"agents/{kelas}.md", f"peran/{tim}/{nama}.md", f"peran/{tim}/aturan.md"}
            if nama in MANUSIAWI[tim][1]:
                teks |= kartu_manusiawi(p, tim)
        else:
            kelas = ("game" if tim == "studio" else tim) + "-" + nama
            teks |= {f"agents/{kelas}.md"}
    model = MODEL["sonnet" if baru and set(peran) & SONNET else kepala(p / f"agents/{kelas}.md")["model"]]
    return model * jalan(MULAI + sum(tok(isi(p, t)) for t in teks), langkah)


def misi(p, nama, mode):
    tim, pilihan = MISI[nama]
    baru = mode.startswith("baru")
    daftar, rangkap = pilihan[mode]
    s, a, *_ = diam(p)
    petunjuk = tok(isi(p, "bersama/cara-kerja.md")) + tok(isi(p, f"skills/{tim}/SKILL.md"))
    if baru:
        petunjuk += tok(isi(p, "skills/council/SKILL.md"))
        petunjuk += sum(tok(isi(p, k)) for k in kartu_manusiawi(p, tim)) if rangkap else 0
    utama = jalan(SESI + s + a + petunjuk, 8 + 3 * len(daftar) + rangkap * LANGKAH["rangkap"])
    return utama + sum(agen(p, d, baru) for d in daftar)


def main():
    p = Path(__file__).resolve().parents[1] / "plugins/aetheria-council"
    lama = Path(sys.argv[1]) / "plugins/aetheria-council" if len(sys.argv) > 1 else None
    for judul, q in (("pembanding", lama), ("versi ini", p)):
        if q:
            s, a, ns, na = diam(q)
            print(f"{judul}: diam {s + a:,.0f} token ({ns} skill {s:,.0f}, {na} agent {a:,.0f})")
    for nama in MISI:
        print(f"\n{nama} (taksiran, ribu token setara)")
        for mode in MISI[nama][1]:
            for judul, q in (("pembanding", lama), ("versi ini", p)):
                if q and mode.startswith("baru") == (q / "peran").exists():      # 'lama' = susunan versi pertama, 42 agent
                    print(f"  {mode:11} {judul:10} {misi(q, nama, mode) / 1000:6.0f}")


if __name__ == "__main__":
    main()
