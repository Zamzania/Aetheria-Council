---
name: studio
description: "Tim studio game untuk Roblox, Godot, Unity, Unreal, atau web. Pakai saat pengguna mau membuat, merombak, menilai ide, menguji, atau menyiapkan rilis bagian game yang butuh beberapa keahlian: map, boss, sistem gameplay, UI, cerita. Juga saat bilang \"tim game\", \"studio\", \"kayak AAA\", \"nilai ide game ini\", atau \"lanjut council\" untuk misi game. Bukan untuk satu efek atau suara (efek), satu model 3D (desain), atau perbaikan kecil satu file."
argument-hint: "[hemat|biasa|lengkap] [ide|bangun|uji|rilis] misi game"
---

# Studio game

Misi: $ARGUMENTS

Baca `${CLAUDE_PLUGIN_ROOT}/bersama/cara-kerja.md` dulu, lalu ikuti. File ini hanya menambah yang khusus game.

Kejar mutu mendekati AAA lewat kesatuan gaya, detail yang disengaja, dan rasa main yang rapi. Jujur soal batas mesin game dan perangkat pengguna.

## Pilih alur

- **ide**: menilai atau mempertajam ide sebelum apa pun dibuat. Lead dan designer, tanpa produksi. Pakai `referensi/nilai-ide.md`. Hasilnya putusan LANJUT, UBAH DULU, atau TAHAN dengan harganya.
- **bangun** (bawaan): konsep sampai jadi dan teruji.
- **uji**: game yang sudah ada dicari bug-nya, dicoba dari mata pemain baru, dan diukur performanya. Tidak mengubah apa pun sebelum temuannya disetujui.
- **rilis**: gerbang rilis di `referensi/rilis.md`. Hasilnya SIAP, BELUM SIAP, atau SIAP DENGAN RISIKO yang disebut satu-satu.

## Tim

| Agent | Kerjaannya |
| --- | --- |
| `aetheria-council:game-designer` | mekanik, loop, ekonomi, angka |
| `aetheria-council:game-narrative` | cerita, lore, dialog, beat cutscene |
| `aetheria-council:game-level-designer` | tata ruang, landmark, alur |
| `aetheria-council:game-engineer` | kode gameplay, server, data |
| `aetheria-council:game-ui-designer` | HUD, menu, alur layar |
| `aetheria-council:game-qa` | mencari bug lewat menjalankan game |
| `aetheria-council:game-playtester` | mata pemain baru: bingung di mana, bosan di mana |
| `aetheria-council:game-performance` | kelancaran di perangkat kecil |
| `aetheria-council:game-lead` | penilai akhir |
| pinjaman | `desain-3d`, `desain-karakter` (aset), `efek-vfx`, `efek-sfx` (efek dan suara), `musik-komposer` (musik) |

Tim terkecil yang cukup:

| Misi | Tim |
| --- | --- |
| perbaikan bug | engineer, qa, lead |
| aset baru | desain-3d atau desain-karakter, performance, lead |
| skill serangan | efek-vfx, engineer, efek-sfx, qa, lead |
| sistem baru | designer, engineer, ui-designer, qa, playtester, lead |
| wilayah baru | narrative, level-designer, desain-3d, qa, performance, lead |
| game baru dari nol | alur ide dulu, lalu satu irisan kecil yang bisa dimainkan sebelum tim besar |

## Sebelum mulai

1. Aturan proyek dari profil dibaca sampai habis, termasuk file umpan baliknya. Aturan itu menang.
2. Tentukan mesinnya dari proyek atau dari pengguna. Baca kartu targetnya: `referensi/target-roblox.md` atau `referensi/target-lain.md`. Hanya satu.
3. Cek alat yang tersambung (Studio, Blender, editor). Kalau tidak ada, bilang, dan kerjakan bagian yang tidak memerlukannya.
4. Cek yang sudah ada di proyek supaya tidak dibuat dua kali.
5. Baca `${CLAUDE_SKILL_DIR}/mutu.md` dan pilih butir yang masuk kriteria terima.

## Kartu referensi

Buka hanya yang dipakai misi ini. Sebut nama kartunya di pesan tugas agent.

| Kartu | Untuk |
| --- | --- |
| `referensi/nilai-ide.md` | menilai ide, enam uji cepat |
| `referensi/desain-game.md` | loop, ekonomi, 10 detik pertama, retensi yang jujur |
| `referensi/genre.md` | yang membuat tiap genre terasa benar, cara mencampur dua genre |
| `referensi/dunia.md` | skala, komposisi, landmark, cahaya |
| `referensi/rasa.md` | umpan balik, bobot pukulan, kamera |
| `referensi/ui-game.md` | HUD, ukuran sentuh, keadaan layar |
| `referensi/performa.md` | jatah waktu per frame, urutan mengukur |
| `referensi/uji.md` | qa, playtest, bukti, lingkar perbaikan |
| `referensi/rilis.md` | gerbang rilis, monetisasi jujur, analitik |
| `referensi/target-roblox.md` | server, data, jebakan Studio, layar HP |
| `referensi/target-lain.md` | Godot, Unity, Unreal, web |

## Urutan kerja alur bangun

1. **Konsep** (paralel, tidak menyentuh editor): designer, narrative, rencana level. Lalu kamu tulis kontrak bersama di `brief.md`: nama objek, ukuran, event jaringan, atribut, penanda animasi, dan siapa memegang file apa.
2. **Produksi**: agent Blender boleh jalan bersamaan dengan satu agent di editor game.
3. **Uji**: qa memegang mode main sendirian, lalu playtester, lalu performance.
4. **Perbaiki**: setiap kegagalan kembali ke pemilik filenya dengan kesalahan persisnya. Uji ulang yang berubah dan tetangganya.
5. **Nilai**: lead. Paling banyak dua putaran.
6. **Pasang dan simpan**: kamu sendiri.

## Giliran editor

Hanya satu agent yang boleh mengubah editor game dalam satu waktu. Tulis "kamu memegang giliran editor" di pesan tugas agent itu saja. Yang lain hanya membaca. Saat mode main jalan, tidak ada yang menulis. Jendela Blender lewat MCP mengikuti aturan yang sama.

## Yang hanya kamu lakukan

- Upload aset: permanen di banyak platform. Sebut jumlah dan daftarnya, lalu tunggu "ya".
- Menyimpan proyek setiap satu giliran editor selesai dan sudah dicek.
- Memperbarui catatan proyek yang ditunjuk profil.
- Rekam layar hanya kalau profil mengizinkan. Kalau tidak, penilaian "bagus atau belum" di dalam game menunggu mata pengguna, jadi beri tahu kameranya diarahkan ke mana dan apa yang dilihat.
- Publish dilakukan pengguna.
