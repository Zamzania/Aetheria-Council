---
name: desain-aset-3d
description: "Membuat prop, senjata, atau kendaraan 3D siap game: ukuran nyata, bentuk, anggaran, tekstur, dan cek berkasnya."
argument-hint: "[bendanya, acuannya, mesin game, dan dilihat dari sedekat apa]"
disable-model-invocation: true
---

# Aset 3D

Baca `{akar}/bersama/spesialis.md`, `{akar}/skills/desain/referensi/3d-alur.md`, `3d-anggaran.md`, dan bagian yang cocok di `3d-lingkungan.md` serta `3d-target.md`. `{akar}` berarti `${CLAUDE_PLUGIN_ROOT}`.

Benda yang meyakinkan punya ukuran nyata, cara kerja, dan pemakai. Tekstur bagus tidak menolong gagang yang tidak muat di tangan.

## Yang perlu jelas dulu

- Fungsinya di game: hiasan, bisa dipakai, atau dipegang pemain.
- Jarak lihat dan jumlah di layar. Ini yang menentukan tingkatnya.
- Mesin tujuan dan gaya aset lain di proyek itu.

## Langkah

1. **Cari ukuran aslinya** dan tulis dalam meter. Bandingkan dengan orang setinggi 1,7 m.
2. **Cara kerja**: bagian mana yang bergerak, berputar di mana, apa yang menahannya. Benda yang tidak bisa bekerja terlihat salah walaupun orang tidak tahu kenapa.
3. **Tentukan tingkat**: pusat perhatian, biasa, atau latar. Ambil anggarannya dari kartu.
4. **Balok kasar** dan siluet di ukuran main.
5. **Bentuk kedua**: tebal, sambungan, bevel yang menangkap cahaya di tepi yang terlihat.
6. **Pivot, soket, dan pemisahan mesh** menurut bagian bergeraknya.
7. **UV dan bahan**: satu kerapatan, bahan sesedikit mungkin, aus di tempat yang disentuh tangan dan kena air.
8. **LOD dan tabrakan** sederhana.
9. **Ekspor, `cek_glb.py`, impor ulang**, isi `aset.json`.

## Contoh jadi

Pompa air tangan di halaman rumah desa. Bisa dipakai pemain, dilihat dari 2 sampai 15 meter, target HP.

> **Ukuran:** tinggi 1,10 m, badan garis tengah 0,16 m, tuas 0,70 m, mulut keluar 0,22 m di ketinggian 0,55 m supaya ember 0,30 m masuk di bawahnya.
>
> **Cara kerja:** tuas berputar di pin setinggi 0,95 m, naik 55 derajat dan turun 20 derajat. Batang isapnya ikut naik turun 0,12 m, jadi mesh tersendiri.
>
> | Mesh | Pivot | Segitiga |
> | --- | --- | --- |
> | `PR_Pompa_Badan` (alas, tabung, mulut, 6 baut) | tengah bawah | 180 + 620 + 480 + 260 + 264 = 1.804 |
> | `PR_Pompa_Tuas` | di pin | 340 |
> | `PR_Pompa_Batang` | di pangkalnya | 96 |
> | **Jumlah LOD0** | | **2.240** (batas HP 3.000) |
> | LOD1, baut hilang dan tabung 8 sisi | | 720 |
>
> **Bahan:** satu, tekstur 1024. Luas permukaannya kira-kira 1,3 meter persegi. Pada 512 piksel per meter dan UV terisi 70%, satu lembar 1024 memuat 2,8 meter persegi, jadi cukup dan ember bisa ikut di lembar yang sama.
>
> **Aus:** cat habis di ujung tuas selebar satu genggaman, karat mengalir dari baut ke bawah, dan lumut hanya di sisi yang tidak kena matahari. Tidak ada goresan di tempat yang tidak terjangkau tangan.
>
> **Soket:** `SOCKET_air` di bibir mulut menghadap ke bawah, `SOCKET_tangan` di ujung tuas.
>
> **Tabrakan:** satu kapsul untuk badan dan satu kotak untuk alas. Tuasnya tanpa tabrakan supaya pemain tidak tersangkut.

## Yang sering salah

- **Semua tepi tajam sempurna.** Tepi asli punya bevel 1 sampai 3 mm yang menangkap cahaya.
- **Baut dan panel ditabur** tanpa ada yang ditahannya.
- **Aus rata di semua permukaan.** Benda tua rusak di tempat yang dipakai.
- **Pivot di tengah benda.** Pintu berputar di engsel, tuas di pin, senjata di genggaman.
- **Dasar melayang 1 cm** atau tembus lantai. Cek di mesin, bukan di Blender saja.
- **Skala belum diterapkan** waktu ekspor, jadi di mesin 100 kali lebih besar.

## Diterima kalau

- Ukurannya cocok dengan orang dan benda lain di dunia itu.
- Bagian bergeraknya bisa digerakkan penuh tanpa tembus.
- `cek_glb.py` lolos untuk targetnya dan hasilnya disebut.
- Bahan luar dicatat pembuat, tautan, dan lisensinya.
- Yang belum dicoba di mesin disebut belum dicoba.
