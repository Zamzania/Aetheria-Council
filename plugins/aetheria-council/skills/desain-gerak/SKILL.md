---
name: desain-gerak
description: "Merancang gerak: animasi logo, transisi layar, video penjelas, atau teks bergerak, dengan waktu per frame."
argument-hint: "[apa yang bergerak, lamanya, dipakai di mana, dan alatnya]"
disable-model-invocation: true
---

# Gerak

Baca `{akar}/bersama/spesialis.md` dan `{akar}/skills/desain/referensi/gerak.md`. `{akar}` berarti `${CLAUDE_PLUGIN_ROOT}`. Untuk efek game pakai `efek-skill` atau `efek-ultimate`, untuk bunyinya `efek-sfx`.

Gerak yang baik menjelaskan sesuatu: dari mana datangnya, apa yang berubah, mana yang penting. Gerak yang tidak menjelaskan apa pun dihapus.

## Yang perlu jelas dulu

- Jenisnya: umpan balik di layar, pembuka, atau video. Ukuran waktunya beda jauh.
- Berapa kali orang melihatnya. Yang dilihat tiap hari harus pendek dan sunyi.
- Bentuk akhir yang harus tepat, dan alat untuk membuatnya.

## Langkah

1. **Satu kalimat sebab.** "Garisnya memotong karena mereknya tukang kaca."
2. **Gambar frame akhir dulu**, lalu frame pertama, lalu yang di tengah. Animasi yang mundur dari hasil jarang nyasar.
3. **Pilih satu pelaku** yang bertahan dari awal sampai akhir.
4. **Tabel waktu** per benda: mulai, lama, lengkung, dari apa ke apa. Geser mulai antar benda 40 sampai 120 ms.
5. **Lengkungnya**: datang melambat, pergi mempercepat, dan yang dilempar punya sedikit lewat lalu kembali. Kecepatan rata hanya untuk mesin dan pita berjalan.
6. **Sisakan diam** sebelum yang penting dan sesudahnya.
7. **Render, lihat frame per frame** di titik pergantian, lalu tonton sekali di HP tanpa suara.
8. **Versi kurang gerak**: ganti perpindahan dengan pudar pendek, atau langsung ke frame akhir.

## Contoh jadi

Animasi logo tukang kaca "Bening Jaya", 1,6 detik, 30 fps (48 frame), untuk awal video pendek. Tandanya huruf B yang dipotong satu garis miring.

> **Sebab:** kaca dipotong dengan sekali gores lalu dipatahkan. Jadi hurufnya tidak "muncul", ia tersisa sesudah dipatahkan.
>
> | Frame | Detik | Yang terjadi | Lengkung |
> | --- | --- | --- | --- |
> | 0 sampai 5 | 0 sampai 0,17 | satu lembar kaca persegi, diam, garis tepinya saja | tidak ada |
> | 6 sampai 14 | 0,20 sampai 0,47 | mata pemotong menggores miring dari kiri bawah ke kanan atas | rata, karena tangan menekan tetap |
> | 15 sampai 20 | 0,50 sampai 0,67 | diam. Goresannya terlihat, belum patah | tidak ada |
> | 21 | 0,70 | patah: potongan kanan bergeser 3 satuan dalam satu frame | tanpa peralihan |
> | 22 sampai 33 | 0,73 sampai 1,10 | sisa lembarnya jatuh keluar bidang, tinggal huruf B | mempercepat |
> | 34 sampai 47 | 1,13 sampai 1,57 | logo jadi, diam. Nama merek muncul pudar 6 frame | melambat |
>
> **Bunyi:** gores kering 0,3 detik, hening 0,2 detik, satu klik patah. Tidak ada musik.
>
> **Kenapa hening itu penting:** orang yang pernah melihat kaca dipotong menahan napas di situ. Tanpa enam frame itu, patahnya cuma perpindahan.
>
> **Versi kurang gerak:** frame 47, pudar masuk 200 ms.

## Ukuran cepat untuk layar aplikasi

| Gerak | Lama | Lengkung CSS |
| --- | --- | --- |
| tombol ditekan | 80 sampai 120 ms | `ease-out` |
| menu, keterangan melayang | 120 sampai 180 ms | `cubic-bezier(0.2, 0, 0, 1)` |
| panel, lembar bawah | 240 sampai 320 ms | sama |
| keluar | sekitar 2/3 dari masuknya | `cubic-bezier(0.4, 0, 1, 1)` |

## Yang sering salah

- **Semua benda masuk dari bawah sambil memudar.** Itu gerak bawaan. Tanya dari mana benda itu datang.
- **Berputar, membesar, bersinar.** Tiga-tiganya tidak punya sebab.
- **Lentingan di benda serius.** Angka saldo tidak memantul.
- **Animasi menahan orang.** Tombolnya harus bisa ditekan sebelum gerakannya selesai.
- **Frame pertama kosong.** Di feed, itu sampulnya.
- **Acak tanpa benih atau `setTimeout`.** Tiap render hasilnya beda, dan tidak bisa diperiksa.

## Diterima kalau

- Tiap gerak punya sebab yang bisa disebut.
- Tabel waktu cocok dengan hasil render, dicek di frame pergantiannya.
- Frame terakhir sama persis dengan bentuk aslinya.
- Tidak ada kilat lebih dari tiga per detik, dan versi kurang gerak ada untuk web.
- Sudah ditonton di ukuran HP tanpa suara dan masih dimengerti.
