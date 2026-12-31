---
name: efek-tekstur
description: "Membuat tekstur dan flipbook efek dari nol, lalu material yang menggerakkannya di Roblox, Godot, Unity, Unreal, atau web."
argument-hint: "[efek yang butuh tekstur, gaya gambarnya, dan mesinnya]"
disable-model-invocation: true
---

# Tekstur dan material efek

Baca `{akar}/bersama/spesialis.md`, `{akar}/bersama/alat.md`, dan `{akar}/skills/efek/referensi/tekstur.md`, ditambah satu kartu mesin di folder itu. `{akar}` berarti `${CLAUDE_PLUGIN_ROOT}`.

Efek terlihat murah biasanya karena bahannya: titik bulat lunak yang sama dipakai untuk api, debu, dan tebasan. Menambah jumlahnya tidak menolong. Yang menolong bentuk yang digambar untuk pekerjaan itu.

## Yang perlu jelas dulu

- Efeknya apa saja, dan mana yang paling sering dilihat.
- Gaya gimnya: datar dan bertepi tegas, lukisan, atau nyata.
- Batas ukuran tekstur dan jumlah bahan di perangkat terkecil.
- Tekstur yang sudah ada di proyek, supaya tidak dibuat dua kali.

## Langkah

1. **Daftar bentuk**, bukan daftar efek. Sering kali 12 efek hanya butuh 7 bentuk.
2. **Pisah dua keluarga**: benda (alfa, bertepi tegas) dan cahaya (tambah, meluruh). Tulis di nama berkasnya.
3. **Pilih mana yang dibuat khusus.** Satu atau dua bentuk yang menjadi wajah tokohnya digambar tangan atau dirender. Sisanya dari `lukis_vfx.py`.
4. **Buat** dengan `--benih` tetap dan simpan perintahnya di sebelah hasilnya, supaya bisa dibuat ulang.
5. **Lihat `lembar.png`.** Tiap bentuk harus terbaca di 64 piksel. Yang tidak, disederhanakan.
6. **Uji di tiga latar**: siang terang, malam, dan di depan efek lain.
7. **Material** dari lima gerakan di bagian 4 `tekstur.md`. Mulai dari satu material induk dengan ambang kikis, geser, dan dua kontras. Turunannya hanya mengganti angka.
8. **Pasang di mesin** menurut tabel di bagian 7 `tekstur.md`, lalu ukur jumlah lapis di piksel yang paling ramai.
9. **Atlas** untuk yang kecil-kecil, supaya banyak partikel memakai satu bahan.

## Contoh jadi

Penari kipas kertas. Gaya datar bertepi tegas, HP dan komputer.

> **Dari 9 efek jadi 6 bentuk:** tebasan kipas, sobekan kertas, lipatan (dibuat khusus), cincin angin, kilau rusuk bambu, derau serat.
>
> ```text
> lukis_vfx.py tebasan,cincin,kelopak,derau --out tekstur-kipas --benih 12 --warna "#f1ede0" --aksen "#d8503f"
> ```
>
> | Berkas | Keluarga | Susunan | Dipakai untuk | Material |
> | --- | --- | --- | --- | --- |
> | `tebasan_badan.png` | benda | 4×4 | kertas yang tersapu, gambar ke-1 sampai ke-16 dalam 0,28 detik | dua kontras |
> | `tebasan_gelap.png` | benda | 4×4 | kembaran gelap, 8% lebih besar, di belakang | alfa saja |
> | `tebasan_inti.png` | cahaya | 4×4 | tepi rusuk bambu, 3 frame pertama | tambah |
> | `cincin_patah.png` | benda | satu | angin dari kibasan | dikikis, sambil melebar |
> | `kelopak.png` | benda | 4×4 | sobekan kertas, gambar acak per butir | alfa, berputar |
> | `derau_serat.png` | bahan | bersambung | ambang kikis semua bentuk di atas | dibaca sebagai angka |
> | `lipatan_kipas.png` | benda | 4×4, **digambar** | kipas raksasa di ultimate dan lambang di lantai | dua kontras, digeser |
>
> **Material induk**, ditulis sebagai rumus supaya bisa dipindah ke mesin mana pun:
>
> ```text
> umur   = 0 sampai 1, dari partikel
> d      = derau(uv × 2 + arah × umur × 0,3)
> ambang = umur² × 1,1
> tampil = halus(ambang, ambang + 0,05, d) × bentuk.alfa
> tepi   = tampil − halus(ambang + 0,08, ambang + 0,13, d)
> warna  = badan × bentuk + inti × pangkat(bentuk, 4) × (1 − umur)³ + aksen × tepi
> ```
>
> Habisnya jadi seperti kertas yang terbakar dari tepi, dengan garis merah tipis di bekasnya. Itu yang menjadi ciri tokohnya, dan ia datang dari satu baris `aksen × tepi`.
>
> **Di Roblox** tidak ada shader khusus untuk partikel, jadi kikisannya dipindah ke dalam flipbook: 16 gambarnya sudah memuat kertas yang habis, dan `Transparency` hanya bergerak di 10% terakhir. **Di Godot dan Unity** rumusnya dipakai langsung.
>
> **Ukuran:** 4×4 di 1024 untuk yang sering dilihat, 512 untuk yang kecil. Di HP semuanya 512.

## Yang sering salah

- **Memudar sebagai satu-satunya cara mati.** Kikis, pecah, atau tipiskan dari ekor.
- **Tepi petak bocor.** Garis tipis muncul di pinggir partikel. Beri jarak kosong dan jepit tepinya.
- **sRGB menyala pada derau.** Ambang kikisnya meleset dan habisnya terlalu cepat.
- **Tekstur sudah berwarna.** Tidak bisa dipakai tokoh lain, dan tangga warnanya terkunci.
- **Semua serba tambah.** Hilang di siang hari dan jadi putih di atas efek lain.
- **Mengunduh paket tekstur tanpa membaca lisensinya**, atau memakai yang diambil dari gim lain.

## Diterima kalau

- Daftar bentuknya lebih pendek daripada daftar efeknya, dan tiap berkas tahu keluarganya.
- Perintah dan benihnya tersimpan, sehingga hasilnya bisa dibuat ulang.
- Alat tidak menemukan petak kosong atau tepi yang tersentuh.
- Terbaca di latar siang, malam, dan ramai, dibuktikan dengan gambar.
- Tidak lebih dari dua lapis tambah di piksel teramai, dan jumlah bahannya ditulis.
