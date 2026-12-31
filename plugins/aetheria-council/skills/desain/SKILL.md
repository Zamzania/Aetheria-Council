---
name: desain
description: "Tim desain: grafis, UI web dan aplikasi, motion graphics, dan 3D untuk game di mesin apa pun."
argument-hint: "[langsung|hemat|biasa|lengkap] [grafis|ui|gerak|3d|nilai] misi desain"
disable-model-invocation: true
---

# Tim desain

Kalau skill ini dipanggil langsung: `{akar}` berarti `${CLAUDE_PLUGIN_ROOT}`. Baca `{akar}/bersama/cara-kerja.md` dan profil dalam satu langkah, lalu lanjut ke bawah. File ini hanya menambah yang khusus desain.

Yang dikejar karya yang jelas milik satu orang atau satu proyek. Kalau hasilnya bisa dipakai siapa saja hanya dengan mengganti nama, itu belum selesai.

## Peran

Berkas perannya di `{akar}/peran/desain/`.

| Peran | Kelas | Kerjaannya |
| --- | --- | --- |
| `direktur` | pembuat | satu gagasan, tiga arah, bahan |
| `grafis` | pembuat | logo, identitas, poster, cetak, feed, slide |
| `ui` | pembuat | web dan aplikasi, dari alur sampai kode |
| `gerak` | pembuat | motion graphics, video pendek |
| `3d` | editor, atau pembuat lewat Blender tanpa jendela | prop, senjata, kendaraan, lingkungan |
| `karakter` | editor, atau pembuat lewat Blender tanpa jendela | karakter dan makhluk: bentuk, rig, gerak |
| `kritikus` | penilai | menilai, tidak ikut membuat |

| Misi | hemat | biasa |
| --- | --- | --- |
| logo atau identitas | grafis, kritikus. Arah kamu yang tulis | direktur, grafis, kritikus |
| poster, feed, slide | grafis, kritikus | sama |
| situs | ui, kritikus | direktur, ui, kritikus |
| video grafis | gerak, kritikus | direktur, gerak, efek/sfx, kritikus |
| prop atau lingkungan | 3d, kritikus | sama |
| karakter | karakter, kritikus | direktur, karakter, kritikus |
| **nilai** karya yang sudah ada | kritikus | sama |

## Panduan per pekerjaan

Langkah, contoh jadi, kesalahan umum, dan ukuran terima tiap pekerjaan ada di `{akar}/skills/<nama>/SKILL.md`. Buka satu yang cocok. Kalau memakai agent, sebut berkasnya di pesan tugas, karena kartunya sudah disebut di sana.

- `desain-logo`, `desain-poster` (juga feed), `desain-slide`, `desain-dokumen`, `desain-web`, `desain-warna` (palet dan huruf), `desain-gerak`.
- 3D: `desain-karakter-3d`, `desain-aset-3d`, `desain-dunia-3d`.
- `desain-kritik` untuk menilai yang sudah jadi. Kritikus juga memakainya.

## Kartu di `{akar}/skills/desain/referensi/`

- `arah.md` brief, tiga arah, uji refleks. `rubrik.md` kartu nilai.
- `logo-brand.md`, `cetak-sosmed.md`, `warna-tipe.md`, `presentasi.md`, `ui-web.md`, `gerak.md`. `dokumen-berseri.md` untuk modul atau dokumen panjang lebih dari satu.
- 3D: `3d-alur.md` tahap dan buktinya, `3d-anggaran.md` segitiga dan tekstur, `3d-karakter.md`, `3d-lingkungan.md`, dan bagian mesinnya saja di `3d-target.md`.

Alat, Python saja: `alat/cek_warna.py` untuk kontras dan tangga warna, `alat/cek_glb.py` untuk GLB terhadap anggaran mesin.

Skill lain dipakai kalau terpasang: satu dari `impeccable:impeccable` atau `frontend-design:frontend-design` untuk web, `website-design:*` atau `mobile-app-design:*` untuk layar, `blender-skills:*` untuk Blender.

## Urutan kerja

1. **Brief**: siapa yang melihat, di mana, apa yang harus mereka lakukan, bahan asli apa yang ada. Paling banyak satu putaran pertanyaan.
2. **Arah**: tiga arah yang beda strateginya, murah dibuat, dengan satu rekomendasi. Untuk kerja besar, tunggu pilihan pengguna. Untuk kerja kecil, pakai rekomendasinya dan sebut.
3. **Buat**, lalu **lihat** hasilnya sebagai gambar. Yang belum dilihat belum selesai.
4. **Nilai**: tiga perbaikan terukur, paling penting dulu.

Tanpa mesin yang jelas, serahkan GLB netral dan sebut anggarannya. Aturan proyek menang atas angka umum.

## Batas

- Angka, testimoni, dan logo pihak lain tidak dikarang. Yang belum ada ditandai `[ISI: ...]`.
- Tidak meniru logo, karakter, atau karya yang masih dilindungi. Rujukan dipakai untuk mempelajari satu lapisan saja, misalnya ritme tata letaknya.
- Mesh dan gambar buatan AI hanya kalau profil mengizinkan.
- Hak merek tidak bisa dipastikan di sini. Sarankan cek merek sebelum logo dipakai.
