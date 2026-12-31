---
name: desain-warna
description: "Menyusun palet dan pasangan huruf: peran tiap warna, kontras yang dihitung, mode gelap, dan skala huruf."
argument-hint: "[untuk apa, suasananya, warna atau huruf yang sudah ada, dan yang tidak disukai]"
disable-model-invocation: true
---

# Palet dan huruf

Baca `{akar}/bersama/spesialis.md` dan `{akar}/skills/desain/referensi/warna-tipe.md`. `{akar}` berarti `${CLAUDE_PLUGIN_ROOT}`. Alatnya: `python {akar}/skills/desain/alat/cek_warna.py`.

Palet itu daftar peran, bukan deretan kotak cantik. Warna tanpa pekerjaan akan dipakai sembarangan di minggu kedua.

## Yang perlu jelas dulu

- Dipakai di mana (layar, cetak, dua-duanya) dan dilihat dalam cahaya apa.
- Warna yang sudah terikat: logo lama, seragam, warna status yang sudah dikenal orang.
- Warna pesaing atau tetangganya, dan warna yang tidak disukai pengguna.

## Langkah

1. **Ambil warna dari dunianya**: bahan, tempat, waktu, benda. Foto atau sebutkan sumbernya. "Biru karena tepercaya" bukan sumber.
2. **Tulis perannya dulu**: latar, permukaan, tinta, tinta redup, garis, ciri, dan warna arti (berhasil, hati-hati, bahaya). Tujuh sampai sembilan cukup.
3. **Tentukan terangnya**, baru ronanya. Latar dan tinta dulu, lalu ciri.
4. **Buat tangganya** dengan `cek_warna.py tangga` dari warna ciri, dan ambil anak tangga yang dibutuhkan saja.
5. **Hitung semua pasangan yang akan bertemu** dengan `cek_warna.py kontras`. Yang gagal digeser terangnya, ronanya dibiarkan.
6. **Lihat dalam abu-abu dan dengan simulasi buta warna.** Dua warna arti yang jadi kembar harus dibantu bentuk atau kata.
7. **Mode gelap disusun sendiri**: latar hampir hitam yang berona, warna ciri naik terangnya, bidang menyala diperkecil.
8. **Huruf**: uji dengan nama dan kalimat aslinya, tetapkan skala dan peran, catat lisensinya.

## Contoh jadi

Papan tinggi air sungai untuk warga bantaran, dibuka di HP, sering waktu hujan malam. Sumber warna: air sungai sore, papan ukur kayu, lampu peringatan.

> | Peran | Terang | Gelap | Dipakai untuk |
> | --- | --- | --- | --- |
> | latar | `#f3f6f7` | `#0f1a20` | halaman |
> | permukaan | `#ffffff` | satu tingkat lebih terang dari latar | kartu grafik |
> | tinta | `#14232b` | `#dfe9ed` | teks |
> | tinta redup | `#4a5f69` | `#9fb3bc` | jam, satuan |
> | garis isian | `#748a94` | `#5f7682` | batas isian |
> | ciri | `#1f6f8b` | `#7eb3c9` | garis tinggi air, tautan |
> | siaga | `#e79448` | sama | bidang, teksnya tinta gelap |
> | bahaya | `#b3261e` | `#f08a80` | bidang, teksnya putih di mode terang |
>
> **Kontras yang dihitung:** tinta di latar 14,82. Redup 6,17. Putih di ciri 5,67. Tinta gelap di siaga 6,69. Putih di siaga hanya 2,41, jadi tidak pernah dipakai. Mode gelap: tinta 14,31, ciri 7,72, bahaya 7,28.
>
> **Yang gagal lalu diperbaiki:** garis isian awalnya `#7f959f`, 2,89:1 di latar, di bawah batas 3:1. Digelapkan jadi `#748a94`, 3,33:1.
>
> **Yang ketahuan dalam abu-abu:** ciri dan bahaya hampir sama terang, 1,15:1. Jadi bahaya selalu bidang penuh dengan kata "BAHAYA" dan angka tinggi air, tidak pernah hanya garis merah di samping garis biru.
>
> **Huruf:** satu keluarga sans dengan angka selebar sama, karena halamannya nyaris semua angka. Angka tinggi air 56, judul 22, isi 16, satuan 14. Judul ke isi 1,375 kali.

## Yang sering salah

- **Palet lima warna dari situs palet** tanpa peran. Semuanya jenuh sedang, tidak ada yang bisa jadi latar atau tinta.
- **Abu-abu netral di sebelah warna hangat atau dingin.** Terlihat kotor. Condongkan sedikit ke rona cirinya.
- **Menaikkan kontras dengan mengganti rona.** Geser terangnya, warnanya tetap terasa sama.
- **Mode gelap hasil dibalik.** Bayangan jadi cahaya, dan warna jenuh menyilaukan.
- **Dua huruf yang mirip.** Kelihatan salah pasang. Pilih satu, atau pilih yang jelas beda tugasnya.
- **Huruf dicoba dengan "Lorem ipsum".** Masalahnya baru muncul di huruf besar, angka, dan nama yang panjang.

## Diterima kalau

- Tiap warna punya nama peran dan tempat pakai, dan tidak ada warna yatim.
- Semua pasangan yang dipakai punya angka kontras dari alatnya, juga di mode gelap.
- Status masih terbaca dalam abu-abu.
- Huruf sudah diuji dengan isi aslinya, dan lisensinya ditulis.
- Paletnya ditulis sebagai variabel (CSS atau tabel) yang bisa langsung dipakai.
