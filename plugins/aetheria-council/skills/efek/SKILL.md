---
name: efek
description: "Tim VFX dan SFX sinematik untuk game atau video. Pakai saat pengguna minta efek jurus, ultimate, tebasan, ledakan, retakan langit, impact frame, cutscene pertarungan, transisi waktu, desain suara, riser, hantaman, atau bilang \"bikin kayak video ini\" dan \"biar keren\". Bisa membedah klip contoh per frame, gambar dan suaranya. Bukan untuk lagu (musik) atau game utuh (studio)."
argument-hint: "[hemat|biasa|lengkap] efek yang diminta, atau path klip contoh"
---

# Tim efek

Misi: $ARGUMENTS

Baca `${CLAUDE_PLUGIN_ROOT}/bersama/cara-kerja.md` dulu, lalu ikuti. File ini hanya menambah yang khusus efek.

Efek yang kuat bukan yang paling ramai. Ia punya sebab, jeda, satu puncak, dan akibat. Gambar dan suara direncanakan sebagai satu kejadian, bukan ditempel belakangan.

## Tim

| Agent | Kerjaannya |
| --- | --- |
| `aetheria-council:efek-sutradara` | membedah contoh, lembar ketukan, kamera, urutan puncak |
| `aetheria-council:efek-vfx` | bentuk, lapisan, warna, partikel, shader, pasang ke mesin |
| `aetheria-council:efek-sfx` | rancangan suara, trek pandu, campuran, pasang ke mesin |
| `aetheria-council:efek-penilai` | menilai dengan rubrik, tidak pernah ikut membuat |
| pinjaman | `game-engineer` (hit dan jaringan), `desain-3d` (mesh efek), `musik-komposer` (musik adegan) |

Tim biasa: sutradara, vfx, sfx, penilai. Efek pukulan ringan cukup vfx dan penilai. Kalau hanya suara: sfx dan penilai.

## Kartu referensi

| Kartu | Untuk |
| --- | --- |
| `referensi/bahasa-klip.md` | pola waktu gambar dan suara dari klip sinematik yang diukur |
| `referensi/lembar-ketukan.md` | format kontrak waktu yang dipakai semua peran |
| `referensi/vfx.md` | lapisan, warna, impact frame, aturan kilat yang aman |
| `referensi/sfx.md` | tugas suara, resep, tingkat keras, trek pandu |
| `referensi/tanpa-rekam.md` | menilai efek tanpa merekam layar |
| `referensi/rubrik.md` | sembilan ukuran penilai |
| `referensi/target-roblox.md` | memasang di Roblox dan jebakannya |
| `referensi/target-lain.md` | Godot, Unity, Unreal, web, dan video |

## Alat

- `alat/bedah_klip.py`: mengukur klip per frame. Butuh `ffmpeg`.
  `uv run --no-project --python 3.12 --with numpy python "${CLAUDE_SKILL_DIR}/alat/bedah_klip.py" <klip.mp4> --out <folder>`
- `alat/rakit_sfx.py`: membuat trek pandu suara dari lembar ketukan, supaya waktunya bisa dicoba sebelum suara asli dipilih.
  `uv run --no-project --python 3.12 --with numpy python "${CLAUDE_SKILL_DIR}/alat/rakit_sfx.py" <ketukan.json> --out <folder>`

Tanpa `uv`, pakai `python` yang sudah punya numpy. Klip contoh dipakai untuk belajar waktu dan urutannya. Gambarnya, karakternya, dan suaranya tidak disalin ke hasil.

## Urutan kerja

1. **Bedah** (kalau ada klip): sutradara menjalankan `bedah_klip.py`, melihat lembar gambarnya, lalu menulis apa yang dipelajari. Kalimat pertamanya: apa sebabnya, apa puncaknya, apa yang hilang tepat sebelum puncak.
2. **Lembar ketukan**: sutradara menulis `ketukan.json`. Kamu cek bahwa puncaknya hanya satu, jeda sebelum puncak ada, dan kilatnya di bawah batas aman. Ini kontrak bersama.
3. **Buat** (paralel): vfx membangun gambar per ketukan, sfx membuat trek pandu lalu memilih atau merancang suara asli.
4. **Satukan**: pasang di mesin atau di video. Cocokkan waktunya ke lembar ketukan, bukan ke perasaan.
5. **Nilai**: penilai memberi skor rubrik dan satu perbaikan paling penting per putaran.

Kalau misinya di game yang jalan, giliran editor dari `skills/studio/SKILL.md` berlaku: satu penulis dalam satu waktu.

## Batas

- Kilat layar penuh: paling banyak tiga per detik, jeda satu detik antar kelompok, dan mengikuti pengaturan "kurangi gerak". Klip contoh kadang melewati batas ini. Versi kita tidak.
- Rekam layar hanya kalau profil mengizinkan. Tanpa itu, pakai `referensi/tanpa-rekam.md`.
- Suara tidak pernah dinilai "bagus" oleh agent. Yang dilaporkan angkanya, lalu titik mana yang perlu didengar pengguna.
- Upload audio, gambar, dan animasi menunggu "ya".
