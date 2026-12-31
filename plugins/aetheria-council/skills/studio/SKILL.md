---
name: studio
description: "Tim studio game: ide, bangun, uji, dan rilis untuk Roblox, Godot, Unity, Unreal, atau web."
argument-hint: "[langsung|hemat|biasa|lengkap] [ide|bangun|uji|rilis] misi game"
disable-model-invocation: true
---

# Studio game

Kalau skill ini dipanggil langsung: `{akar}` berarti `${CLAUDE_PLUGIN_ROOT}`. Baca `{akar}/bersama/cara-kerja.md` dan profil dalam satu langkah, lalu lanjut ke bawah. File ini hanya menambah yang khusus game.

Kejar mutu mendekati AAA lewat kesatuan gaya, detail yang disengaja, dan rasa main yang rapi. Jujur soal batas mesin game dan perangkat pengguna.

## Peran

Berkas perannya di `{akar}/peran/studio/`.

| Peran | Kelas | Kerjaannya |
| --- | --- | --- |
| `designer` | pembuat | mekanik, loop, ekonomi, angka |
| `narrative` | pembuat | cerita, lore, dialog, ketukan cutscene |
| `level-designer` | editor | tata ruang, landmark, alur |
| `engineer` | editor, atau pembuat kalau kodenya berupa berkas | kode gameplay, server, data |
| `ui-designer` | editor, atau pembuat | HUD, menu, alur layar |
| `qa` | editor, `model: sonnet` | mencari bug lewat menjalankan game |
| `playtester` | editor | mata pemain baru: bingung di mana, bosan di mana |
| `performance` | editor, `model: sonnet` | kelancaran di perangkat kecil |
| `lead` | penilai | penilai akhir |

Pinjaman: `desain/3d`, `desain/karakter`, `efek/vfx`, `efek/sfx` (editor), `musik/komposer` (pembuat).

## Alur dan tim

| Misi | hemat | biasa |
| --- | --- | --- |
| **ide**: dinilai sebelum dibuat, pakai `nilai-ide.md` | kamu, tanpa agent | designer, lead |
| perbaikan bug | engineer, qa | engineer, qa, lead |
| aset baru | desain/3d atau desain/karakter, lead | tambah performance |
| skill serangan | efek/vfx, qa | efek/vfx, engineer, efek/sfx, lead |
| sistem baru | engineer, qa | designer, engineer, qa, lead |
| wilayah baru | level-designer, lead | narrative, level-designer, desain/3d, lead |
| **uji** game yang sudah ada | qa | qa, playtester, performance |
| **rilis**, pakai `rilis.md` | qa, lead | qa, performance, lead |
| game baru dari nol | alur ide dulu, lalu satu irisan kecil yang bisa dimainkan | sama |

Alur uji tidak mengubah apa pun sebelum temuannya disetujui.

## Sebelum mulai

1. Aturan proyek dari profil dibaca, atau ringkasannya. Aturan itu menang.
2. Tentukan mesinnya, lalu baca satu kartu target saja: `target-roblox.md` atau `target-lain.md`.
3. Cek alat yang tersambung (Studio, Blender, editor). Kalau tidak ada, bilang, dan kerjakan bagian yang tidak memerlukannya.
4. Cek yang sudah ada di proyek supaya tidak dibuat dua kali.
5. Pilih kriteria terima dari bagian yang cocok di `{akar}/skills/studio/mutu.md`.

## Panduan per pekerjaan

Langkah, contoh jadi, kesalahan umum, dan ukuran terima tiap pekerjaan ada di `{akar}/skills/<nama>/SKILL.md`. Buka satu yang cocok. Kalau memakai agent, sebut berkasnya di pesan tugas, karena kartunya sudah disebut di sana.

- `studio-ide` sebelum membangun apa pun. `studio-loop` aksi inti dan putaran main. `studio-ekonomi` harga, hadiah, kemajuan.
- `studio-pertarungan` serangan dan menghindar. `studio-musuh` jenis dan gelombang. `studio-bos` satu boss.
- `studio-level` satu tempat. `studio-cerita` tokoh, misi, dialog. `studio-tutorial` sepuluh menit pertama. `studio-ui` HUD dan menu.
- `studio-jaringan` server dan data. `studio-bug` mencari akar. `studio-performa` FPS. `studio-playtest` uji dengan orang. `studio-rilis` halaman toko dan hari rilis.

## Kartu di `{akar}/skills/studio/referensi/`

Buka hanya yang dipakai, dan sebut di pesan tugas agent.

- `nilai-ide.md` enam uji cepat untuk ide. `desain-game.md` loop, ekonomi, 10 detik pertama. `genre.md` ciri tiap genre dan cara mencampurnya.
- `dunia.md` skala, komposisi, landmark, cahaya. `rasa.md` umpan balik, bobot pukulan, kamera. `ui-game.md` HUD dan ukuran sentuh.
- `performa.md` jatah per frame. `uji.md` qa dan playtest. `rilis.md` gerbang rilis dan monetisasi jujur.
- `target-roblox.md` server, data, jebakan Studio. `target-lain.md` Godot, Unity, Unreal, web.

## Urutan bangun

1. **Konsep**: tulis kontrak bersama di `brief.md`: nama objek, ukuran, event jaringan, atribut, penanda animasi, dan pemegang tiap berkas. Di mode hemat kamu yang menulisnya.
2. **Produksi**: agent Blender boleh jalan bersamaan dengan satu agent di editor game.
3. **Uji**: qa memegang mode main sendirian. Kegagalan kembali ke pemilik berkasnya.
4. **Nilai**: lead. Di mode hemat tanpa lead, kamu mencocokkan hasil dengan kriteria satu per satu.
5. **Pasang dan simpan**: kamu sendiri, sesudah setiap giliran editor dicek.

Giliran editor: hanya satu agent yang boleh mengubah editor game dalam satu waktu. Tulis "kamu memegang giliran editor" di pesan tugasnya saja. Saat mode main jalan, tidak ada yang menulis.

## Yang hanya kamu lakukan

- Upload aset permanen di banyak platform. Sebut jumlah dan daftarnya, lalu tunggu "ya".
- Memperbarui catatan proyek yang ditunjuk profil.
- Rekam layar hanya kalau profil mengizinkan. Kalau tidak, beri tahu pengguna kameranya diarahkan ke mana dan apa yang dilihat.
