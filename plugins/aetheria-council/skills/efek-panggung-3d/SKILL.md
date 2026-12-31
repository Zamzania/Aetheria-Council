---
name: efek-panggung-3d
description: "Menyusun jurus di ruang 3D sungguhan: badan, kain, kamera, cahaya, dan efek, lalu menyandingkannya dengan klip contohmu."
argument-hint: "[jurusnya, siapa yang memakai, panjangnya, dan klip contoh kalau ada]"
disable-model-invocation: true
---

# Panggung 3D

Baca `{akar}/bersama/spesialis.md` dan `{akar}/bersama/alat.md`, lalu `adegan-3d.md`, `panggung-3d.md`, `frame-demi-frame.md`, dan `gaya-gim.md` di `{akar}/skills/efek/referensi/`. Untuk ultimate tambah `ultimate.md` dan `adegan-megah.md`, untuk serangan tambah `kena-dan-kombo.md`. `{akar}` berarti `${CLAUDE_PLUGIN_ROOT}`.

Efek gim besar terasa besar karena badan, kain, kamera, dan cahayanya bekerja bersama. Di gambar datar keempatnya tidak ada, dan partikel sebagus apa pun tidak menggantikannya. Skill ini menyusun semuanya di satu adegan 3D yang bisa diputar, digeser per frame, dan disandingkan dengan klip contoh, sebelum satu pun dipasang ke mesin gim.

## Yang perlu jelas dulu

- Jurusnya apa: hit, tangkisan, kombo, skill, atau ultimate, dan siapa yang kena.
- **Klip contohnya**, dan bagian mana yang disukai: kameranya, posenya, warnanya, atau ledakannya. Tanpa klip, pilih gaya di `gaya-gim.md` dan sebutkan.
- Senjata, warna badan dan aksennya, motifnya.
- Mesin tujuannya, supaya yang disusun di sini bisa dipindah.
- Boleh atau tidak mengunduh dua tokoh contoh, 38 MB, CC0. Pengguna boleh memakai VRM miliknya sendiri.

## Langkah

1. **Bedah klipnya sampai ke kamera.** `bedah_klip.py` untuk waktu dan kilat. Tambah `--semua`, lalu lihat tiap frame di sekitar momen yang mau dikejar dan tulis enam hal: jarak kamera, garis badan, kain, cahaya di lantai dan muka, bentuk utama, yang tersisa. Ini bahan bandingan di langkah 9.
2. **Lembar ketukan** menurut `lembar-ketukan.md`. Untuk ultimate, tulis juga daftar jarak kameranya, 5 sampai 9.
3. **Siapkan panggung.** `panggung_3d.py siapkan`, lalu salin `adegan/mulai.js` ke nama jurusnya. Buka `kombo.js` atau `ultimate.js` kalau butuh contoh yang lebih penuh.
4. **Badan dulu, tanpa efek.** Tulis `Lakon` penyerang dan korbannya. Gambar satu lembar. Kalau siluetnya belum bercerita, efek belum boleh dimulai.
5. **Kamera.** Bertarung: satu bidikan yang mengitari pasangan. Ultimate: tiap bidikan punya tugas, dan pergantiannya ditutup sesuatu.
6. **Tujuh lapisan, satu per satu**, urut dari yang paling penting: bentuk utama, cahaya titik, garis tajam, kilat inti, percikan, puing, asap, lalu bekas di lantai. Lihat lembarnya sesudah tiap dua lapisan.
7. **Dunia ikut kena.** Tepi badan korban menyala, lantai berganti warna, latar turun ke gelap tepat sebelum terang, daun dan kain tersapu.
8. **Puncaknya:** tinta dari adegan yang sama, warna dibalik kalau ultimate, lalu warna kembali saat latarnya masih gelap. Ledakannya `Gumpal`, bukan bola cahaya, dan sesudahnya ada susulan dan benda yang rusak.
9. **Sandingkan.** `panggung_3d.py lembar --acuan`. Nilai tiap pasangan menurut bagian 8 `adegan-3d.md`, kerjakan ulang **satu** momen terendah, lalu sandingkan lagi. Paling sedikit dua putaran.
10. **Suara dan video.** `racik_sfx.py` untuk satu jurus, atau `racik_adegan.py` untuk adegan yang punya musik, dari ketukan yang sama, lalu `panggung_3d.py rekam --suara campur.wav`. Ukur hasilnya dengan `bedah_klip.py`: kilat paling banyak tiga per detik. Lewat sedikit, redam dengan `redam_kilat.py`.
11. **Pindahkan** angkanya ke mesin menurut bagian 7 `panggung-3d.md`: baris pose, kunci kamera, waktu tiap lapisan.

## Contoh jadi

Tangkisan pas untuk pendekar pedang, gaya aksi. Contohnya klip permainan yang tangkisannya diperlambat hampir satu detik. Ini potongan dari `adegan/kombo.js`, waktu gerak 2,04 sampai 3,16, dan bisa dijalankan. Di videonya daftar `PETA` menggesernya sedikit supaya bilahnya bertemu tepat di detik 2,4.

> **Sebab:** pedang lawan jatuh dari atas, dan pendekarnya menahan dengan bilah melintang tepat sebelum kena.
> **Warna:** semua serangannya biru. Emas hanya keluar di sini, jadi pemain tahu ini tangkisan tanpa membaca tulisan.
>
> **Badan.** Lawan yang memberi tenaga, pendekar yang menahan:
>
> ```js
> // lawan: angkat, jatuh dalam 4 frame, tertahan
> { t: 2.04, e: 'io', akar: [0, 0, -0.9], p: [-10, -20, 0], tR: [-0.16, 0.52, -0.14], b: [-0.05, 0.7, -0.75], dua: 1 },
> { t: 2.28, e: 's', akar: [0, 0, -0.7] },
> { t: 2.41, e: 'i', akar: [0, 0, 0.12], p: [16, 8, 0], tR: [-0.06, 0.24, 0.54], b: [0.12, 0.8, 0.6] },
> { t: 3.02, e: 'l', akar: [0, 0, 0.06] },
> // pendekar: melangkah masuk, bilah melintang, tangan kiri menopang punggung bilah
> { t: 2.40, e: 'i2', akar: [0, 0, 1.62], h: [0, -0.30, 0.08], tR: [-0.18, 0.24, 0.44], b: [0.86, 0.44, 0.18], tL: [0.30, 0.34, 0.44] },
> { t: 2.50, e: 'l', tR: [-0.17, 0.20, 0.42], h: [0, -0.33, 0.05] },   // tenaganya turun ke lutut
> { t: 3.02, e: 's', akar: [0, 0, 1.58] },
> ```
>
> | Detik | Kamera | Gambar | Dunia |
> | --- | --- | --- | --- |
> | 2,36 | 3,9 m, setinggi dada | belum ada apa-apa, hanya pedang lawan yang jatuh | senja biasa |
> | 2,42 | turun ke 2,55 m dalam 0,16 detik, miring 8 derajat | dua gambar tinta (0,065 detik), bintang emas di titik temu bilah | buram pancar 0,22, guncangan 1,7 |
> | 2,50 | 2,5 m | cincin tipis melebar, 170 percikan emas yang langsung mengerem, 60 biru | latar turun 80%, lampu emas mewarnai kedua muka |
> | 2,6 sampai 3,0 | merayap ke 2,25 m | dua badan diam, percikan dan kain masih jalan | tepi badan menyala |
> | 3,16 | melompat balik ke 3,6 m | satu tebasan biru membalas | terang kembali dalam 0,14 detik |
>
> **Disandingkan dengan klipnya**, putaran pertama ke putaran kedua:
>
> | Momen | Putaran 1 | Yang diubah | Putaran 2 |
> | --- | --- | --- | --- |
> | jarak kamera saat tertahan | 1, muka pendekar tertutup lengannya | kamera pindah ke sisi muka, sudut 118 jadi 82 derajat | 2. Di klipnya satu tokoh sangat dekat dan satunya jauh, di sini keduanya sejajar |
> | garis badan | 1, bilah lawan menembus badan | bilah lawan dinaikkan | 2 |
> | terang dan gelap | 1, langitnya masih terang jadi emasnya tenggelam | latar turun dari 62 jadi 80% | 2 |
> | kamera bergerak cepat | 1, tiangnya jadi pelangi | belang warna dipisah dari buram gerak | 3 |
> | detail muka dan pakaian | 1 | tidak bisa dikejar dengan model contoh | 1, ditulis di laporan |
>
> **Dibuang:** kilat layar kedua. Gelapnya sudah cukup, dan jatah kilatnya dipakai skill sesudahnya.

Nilai di tabel itu penilaian pembuatnya sendiri dari frame diam. Di pekerjaan sungguhan, serahkan lembarnya ke pengguna atau penilai yang tidak ikut membuat.

## Yang sering salah

- **Efek dulu, badan belakangan.** Hasilnya cahaya bagus di sekitar patung.
- **Kamera satu jarak.** Ini beda yang paling kelihatan waktu disandingkan, dan paling murah diperbaiki.
- **Pendar terlalu besar.** Muka dan bentuknya hilang. Turunkan `bias` dulu, baru kurangi jumlah efeknya.
- **Lampu titik lupa dipasang.** Efeknya terang, badannya tetap warna senja.
- **Kaki tidak ikut berpindah.** Tokohnya meluncur. Ubah `fR` dan `fL` di tiap langkah.
- **Kain meledak di potongan kamera** atau saat badan melompat jauh. Daftarkan detiknya di `lompat`.
- **Membandingkan detik, bukan fungsi.** Puncakmu dibandingkan dengan ancang-ancang mereka.
- **Meniru tokohnya.** Yang diambil jarak, waktu, dan susunan cahayanya.

## Diterima kalau

- Lembar badan tanpa efek sudah bisa dibaca: siapa menyerang, ke arah mana, siapa kena.
- Ultimatenya memakai paling sedikit lima jarak kamera, dan serangan biasanya tidak memotong sama sekali.
- Lembar sandingannya ada, dinilai dua putaran, dan yang tidak terkejar ditulis apa adanya.
- `bedah_klip.py` menghitung paling banyak tiga kilat per detik di video akhirnya.
- Disebut apa yang belum dicek: suara yang belum didengar, dan mesin yang belum dicoba.
