---
name: desain-poster
description: "Merancang poster acara, poster ilmiah, atau feed: isi, urutan baca, ukuran huruf sesuai jarak, dan berkas cetak."
argument-hint: "[acaranya atau isinya, ukuran, dan dilihat dari mana]"
disable-model-invocation: true
---

# Poster dan feed

Baca `{akar}/bersama/spesialis.md`, `{akar}/skills/desain/referensi/cetak-sosmed.md`, dan `{akar}/skills/desain/referensi/warna-tipe.md`. `{akar}` berarti `${CLAUDE_PLUGIN_ROOT}`.

Poster dibaca sambil berdiri atau lewat, oleh orang yang memutuskan dalam tiga detik. Semua ukuran di bawah dihitung dari jarak itu.

## Yang perlu jelas dulu

- Ditempel atau diunggah di mana, dan orang berdiri sejauh apa.
- Teks wajib: nama, tanggal, jam, tempat, harga, cara daftar, logo yang harus ada.
- Bahan asli yang tersedia: foto, gambar, data. Tanpa bahan asli, gagasannya harus hidup dari huruf dan bentuk.

## Langkah

1. **Teks dulu, sampai selesai.** Potong sampai yang tersisa memang dibaca orang berdiri. Fakta dicek ke sumbernya.
2. **Bagi tiga lapis**: berhenti (satu hal, terbaca dari jauh), mengerti (apa, kapan, di mana), bertindak (cara ikut).
3. **Satu gambaran dari isi acaranya sendiri.** Buat dua atau tiga sketsa kotak kasar, pengguna memilih, baru dibangun.
4. **Hitung huruf dari jarak.** Tinggi huruf kapital sekitar 10 mm per meter. Dalam poin: tinggi kapital mm kira-kira poin × 0,25.
5. **Kisi dan tepi** ditetapkan sebelum benda pertama diletakkan. Semua benda duduk di kisi itu, dan yang keluar memang sengaja.
6. **Warna**: latar, tinta, satu aksen. Cek dengan `{akar}/skills/desain/alat/cek_warna.py`.
7. **Kode QR** paling sedikit sepersepuluh jarak pindai, dengan tulisan apa yang dibukanya.
8. **Cetak percobaan A4** atau lihat di HP untuk feed. Baru buat berkas jadinya.

## Contoh jadi

Poster A2 (420 × 594 mm) "Pasar Benih", tukar benih antar warga, ditempel di gang dan warung. Orang lewat sekitar 3 meter.

> **Gagasan:** rak benih. Bidangnya dibagi seperti laci: 6 kolom 56,7 mm, celah 6, tepi 25. Tiap laci berisi satu foto benih asli milik peserta, difoto dari atas di kertas putih. Beberapa laci sengaja kosong, dan judulnya duduk di laci yang kosong itu.
>
> | Lapis | Isi | Ukuran | Terbaca dari |
> | --- | --- | --- | --- |
> | berhenti | PASAR BENIH | 120 pt, kapital 29,6 mm | 3 m |
> | mengerti | Sabtu 17 April 2027, 07.00 sampai 11.00, halaman balai RW 05 | 46 pt | 1,1 m |
> | mengerti | Bawa benih apa saja, pulang bawa benih lain. Tanpa uang. | 28 pt | 0,7 m |
> | bertindak | Daftar meja, kode QR, nomor panitia | 18 pt | 0,4 m |
>
> **Warna:** latar kuning jagung `#f2c230`, tinta `#1d1a12` (10,37:1), dan laci kosong putih supaya fotonya bersih. Kuning dipilih karena dinding gang di sana kebanyakan kusam, jadi kertasnya terlihat duluan. Putih di atas kuning cuma 1,67:1, jadi tidak pernah dipakai untuk teks.
>
> **QR:** 60 mm, dipindai dari paling jauh 60 cm. Tulisan di bawahnya: "Daftar meja, gratis". Isinya alamat pendek yang tercetak juga, untuk yang tidak bisa memindai.
>
> **Versi feed 1080 × 1350:** hanya dua lapis pertama dan tiga laci. Kalimat ajakannya pindah ke caption. Bukan poster A2 yang dikecilkan, karena 18 pt di sana jadi tidak terbaca di HP.

## Untuk poster ilmiah

Judulnya kalimat temuan, bukan nama topik. A1 cukup 300 sampai 500 kata. Satu gambar atau grafik utama memakai 40% bidang, dan isinya berurutan: masalah, cara, temuan, batasnya. Templat panitia menang atas semua ini.

## Yang sering salah

- **Semua info sama besar.** Kalau tanggal sebesar judul dan logo sebesar tanggal, mata tidak tahu mulai dari mana.
- **Latar foto penuh, teks di atasnya.** Taruh teks di bidang tenang, atau potong fotonya. Lapisan gelap setengah transparan itu tambalan.
- **Sembilan logo mitra sebaris judul.** Satu baris di bawah, tinggi matanya disamakan, satu warna.
- **Judul diberi bayangan supaya terbaca.** Kontrasnya yang kurang. Ubah latarnya.
- **Lupa hari.** "17 April" tanpa "Sabtu" membuat orang membuka kalender. Cek harinya di kalender juga.
- **Warna layar dikirim ke cetak.** Hijau dan jingga menyala akan meredup. Minta contoh cetak.

## Diterima kalau

- Orang yang melihat tiga detik bisa menyebut acaranya dan harinya.
- Tiap ukuran huruf bisa dijelaskan dengan jarak bacanya.
- Hari, tanggal, jam, tempat, dan alamat QR sudah dicek ke sumber dan sama di semua versi.
- Lebihan 3 mm, teks 5 mm di dalam garis potong, foto 300 dpi di ukuran jadi.
- Hasilnya sudah dilihat utuh sebagai gambar, tidak hanya diperiksa dari kodenya.
