# Desain gerak

## 1. Enam aturan

1. **Benda di depan jadi pergantiannya.** Judul atau bentuk membesar melewati kamera, dan adegan berikutnya sudah menunggu di belakangnya. Tidak ada celah kosong.
2. **Satu pelaku tetap.** Satu bentuk, kartu, kursor, atau kata bertahan dari adegan ke adegan. Tanpa itu, animasi sebagus apa pun terasa seperti slide.
3. **Padat karena bertingkat.** Satu gerak utama, beberapa gerak penyerta yang bergeser waktunya, lalu detail halus. Tidak semuanya mulai dan berhenti bersama.
4. **Kecepatan berubah.** Pergi cepat, tiba melambat, diam cukup untuk dibaca.
5. **Potongan keras boleh** kalau arah, ukuran, atau bahannya nyambung dan geraknya berlanjut sesudah potongan.
6. **Sebab ke akibat.** Tiap gerak menghasilkan sesuatu yang terlihat.

## 2. Tempo

- Video 30 detik: 12 sampai 15 komposisi, masing-masing 1,4 sampai 3,5 detik.
- Tidak ada diam total lebih dari 0,6 detik, kecuali kartu penutup.
- Pokok gambar mengisi 60 sampai 85% bidang.
- Frame pertama sudah komposisi jadi, karena itu yang jadi sampul.
- Teks dibaca dua kali dalam hati sebelum pergi. Kartu penutup 1,5 sampai 2 detik.

## 3. Animasi logo

Paling lama dua sampai tiga detik. Geraknya lahir dari gagasan logonya: kalau tandanya garis yang memotong, ia memotong. Bukan berputar lalu bersinar. Berakhir tepat di logo yang benar, tanpa lentingan yang mengubah bentuknya.

## 4. Suara

- Musik membawa, efek menandai. Desir pendek dan bersih di pergantian yang nyata, klik kecil di aksi yang nyata.
- Desir yang isinya di bawah 150 Hz terdengar seperti dentum berulang. Potong bawahnya.
- Loudness: sekitar -14 LUFS untuk yang bertenaga, -16 untuk yang tenang, puncak sejati di bawah -1 dBTP.
- Kunci ketukannya di `ketukan.json` bersama tim efek. Potongan gambar jatuh di ketukan.

## 5. Alat

HTML dan CSS dengan satu jam pusat, canvas, SVG, Remotion, atau Blender. Syaratnya satu: frame yang sama menghasilkan gambar yang sama setiap kali dirender. Jangan memakai `setTimeout` atau angka acak tanpa benih.

## 6. Pemeriksaan

- Tiap frame silang adegan dicek: tidak ada teks menimpa teks, tidak ada frame kosong.
- Kilat di bawah tiga per detik (`bedah_klip.py` bisa menghitungnya).
- Ditonton tanpa suara: apakah orang masih tahu ini tentang apa?
- Terbaca di layar HP.
- Animasi untuk web punya versi "kurangi gerak".
