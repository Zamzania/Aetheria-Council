---
name: desain
description: "Tim desain: grafis (logo, identitas, poster, cetak, feed, slide), UI web dan aplikasi, motion graphics, dan 3D untuk game (prop, senjata, lingkungan, karakter, makhluk) di mesin apa pun. Pakai saat pengguna minta desain, brand, poster, tampilan web, video grafis, model atau aset 3D, atau minta desain dinilai. Juga \"tim desain\" atau \"biar nggak kayak template\". Bukan untuk UI di dalam game atau game utuh (studio)."
argument-hint: "[hemat|biasa|lengkap] [grafis|ui|gerak|3d|nilai] misi desain"
---

# Tim desain

Misi: $ARGUMENTS

Baca `${CLAUDE_PLUGIN_ROOT}/bersama/cara-kerja.md` dulu, lalu ikuti. File ini hanya menambah yang khusus desain.

Yang dikejar: karya yang jelas milik satu orang atau satu proyek. Kalau hasilnya bisa dipakai siapa saja hanya dengan mengganti nama, itu belum selesai.

## Tim

| Agent | Kerjaannya |
| --- | --- |
| `aetheria-council:desain-direktur` | arah, satu gagasan, tiga pilihan, bahan yang dikumpulkan |
| `aetheria-council:desain-grafis` | logo, identitas, poster, cetak, feed, slide |
| `aetheria-council:desain-ui` | web dan aplikasi, dari alur sampai kode tampilan |
| `aetheria-council:desain-gerak` | motion graphics, animasi logo, video pendek |
| `aetheria-council:desain-3d` | prop, senjata, kendaraan, lingkungan, kit modular |
| `aetheria-council:desain-karakter` | karakter dan makhluk: bentuk, topologi, rig, gerak |
| `aetheria-council:desain-kritikus` | penilai, tidak pernah ikut membuat |

| Misi | Tim biasa |
| --- | --- |
| logo atau identitas | direktur, grafis, kritikus |
| poster, feed, slide | grafis, kritikus |
| situs | direktur, ui, kritikus |
| video grafis | direktur, gerak, `efek-sfx`, kritikus |
| prop atau lingkungan | desain-3d, kritikus |
| karakter | direktur, desain-karakter, kritikus |

## Kartu referensi

| Kartu | Untuk |
| --- | --- |
| `referensi/arah.md` | brief, tiga arah, uji refleks, ciri desain buatan AI |
| `referensi/logo-brand.md` | logo, sistem identitas, berkas serah |
| `referensi/cetak-sosmed.md` | poster, brosur, ukuran cetak, feed |
| `referensi/warna-tipe.md` | palet, kontras, pasangan huruf |
| `referensi/ui-web.md` | alur, keadaan layar, uji di peramban |
| `referensi/presentasi.md` | slide yang membawa argumen |
| `referensi/gerak.md` | tata gerak, tempo, suara |
| `referensi/3d-alur.md` | sepuluh tahap 3D dan buktinya |
| `referensi/3d-anggaran.md` | segitiga, tekstur, LOD, nama file |
| `referensi/3d-karakter.md` | proporsi, topologi, rig, uji pose |
| `referensi/3d-lingkungan.md` | skala, kit modular, prop, senjata, kendaraan |
| `referensi/3d-target.md` | ekspor ke Roblox, Godot, Unity, Unreal, web |
| `referensi/rubrik.md` | kartu nilai kritikus |

## Alat

- `alat/cek_warna.py`: kontras WCAG untuk pasangan warna dan tangga warna OKLCH. Python saja, tanpa pustaka tambahan.
- `alat/cek_glb.py`: memeriksa berkas GLB atau glTF terhadap anggaran mesin tujuan: segitiga, material, tekstur, tulang, skala, UV. Python saja.

Pakai plugin yang sudah terpasang kalau ada, sebut nama lengkapnya: `impeccable:impeccable` dan `frontend-design:frontend-design` untuk web, `website-design:*` dan `mobile-app-design:*` untuk layar, `blender-skills:*` untuk alat Blender. Tanpa itu pun tim ini jalan.

## Urutan kerja

1. **Brief**: siapa yang melihat, di mana, apa yang harus mereka lakukan, bahan asli apa yang ada. Paling banyak satu putaran pertanyaan, dan hanya yang mengubah hasil.
2. **Arah**: direktur memberi tiga arah yang benar-benar beda, murah dibuat (sketsa kata, papan kecil, blok abu-abu), dengan satu rekomendasi. Untuk kerja besar, tunggu pilihan pengguna. Untuk kerja kecil, pakai rekomendasinya dan sebut.
3. **Buat**: satu pembuat per berkas.
4. **Lihat**: hasil dirender dan dilihat gambarnya. Berkas yang belum dilihat belum boleh disebut selesai.
5. **Nilai**: kritikus memberi tiga perbaikan terukur, paling penting dulu.

3D untuk game mengikuti tahap di `referensi/3d-alur.md`. Baca `3d-target.md` hanya bagian mesin yang dituju, dan aturan proyek dari profil menang atas angka umum. Tanpa mesin yang jelas, serahkan GLB netral dan sebut anggarannya.

## Batas

- Angka, testimoni, dan logo pihak lain tidak dikarang. Yang belum ada ditandai `[ISI: ...]`.
- Tidak meniru logo, karakter, atau karya orang yang masih dilindungi. Rujukan dipakai untuk mempelajari satu lapisan, misalnya ritme tata letaknya, bukan seluruh tampilannya.
- Mesh dan gambar buatan AI hanya kalau profil mengizinkan.
- Hak merek tidak bisa dipastikan di sini. Sarankan cek merek sebelum logo dipakai.
