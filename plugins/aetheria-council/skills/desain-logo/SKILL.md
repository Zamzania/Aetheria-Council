---
name: desain-logo
description: "Merancang logo dari gagasan sampai berkas SVG, diuji di 16 piksel, satu warna, dan di antara pesaing."
argument-hint: "[nama, usahanya apa, siapa yang melihat, dan dipasang di mana]"
disable-model-invocation: true
---

# Logo

Baca `{akar}/bersama/spesialis.md` dan `{akar}/skills/desain/referensi/logo-brand.md`. `{akar}` berarti `${CLAUDE_PLUGIN_ROOT}`. Untuk berkas aturan pakai lengkap (susunan, foto, contoh), lanjut ke skill `desain`.

Logo itu tanda pengenal. Ia tidak perlu menceritakan usahanya, cukup milik satu merek saja dan tetap jalan di ukuran terkecil.

## Yang perlu jelas dulu

- Nama persis, termasuk huruf besar kecilnya, dan apakah boleh dipendekkan jadi inisial.
- Tempat terkecil ia dipakai (ikon situs, cap, bordir) dan tempat terbesarnya.
- Tiga pesaing atau tetangga di bidangnya, dan satu benda, tempat, atau kebiasaan yang hanya dimiliki merek ini.

## Langkah

1. **Tulis klisenya.** Tiga gambar yang dipakai semua orang di bidang itu. Itu daftar terlarang.
2. **Delapan sampai dua belas gagasan, satu kalimat masing-masing**, diambil dari cerita mereknya, bukan dari bidangnya. Tiap kalimat menyebut kenapa ini milik mereka.
3. **Pilih tiga yang caranya beda**: misalnya satu dari huruf, satu dari benda, satu dari ruang kosong.
4. **Tulis konstruksinya dulu** dalam angka: satuan, lebar pokok, jari-jari, celah. Baru gambar.
5. **Gambar SVG-nya**, lalu render dan lihat di 512, 32, dan 16 piksel, hitam di putih dan terbalik. Menulis SVG tanpa melihat hasilnya sama dengan menggambar sambil tutup mata.
6. **Versi kecil sendiri** kalau di 16 piksel celahnya menutup. Gagasannya sama, bagiannya dikurangi, titiknya pas di kisi piksel.
7. **Sandingkan** dengan tiga pesaing dalam ukuran dan warna yang sama. Tertukar berarti kembali ke langkah 2.
8. **Tunjukkan tiga itu dulu** dengan satu saran. Berkas lengkap dibuat sesudah satu dipilih.

## Contoh jadi

Bengkel sepeda "Kolong Ruji", letaknya di kolong jembatan layang. Klise yang dibuang: roda gigi, kunci pas menyilang, sepeda dari samping.

> **Gagasan terpilih:** kolongnya sendiri. Jembatan jadi balok tebal dengan lengkung kosong, dan di dalam kosongnya berdiri satu roda. Dibaca cepat, bentuknya juga seperti gerbang masuk bengkel.
>
> **Konstruksi, bidang 100:** balok x 8 sampai 92, y 16 sampai 84. Tebal tiang 12. Lengkung jari-jari 30 berpusat di (50, 62). Roda jari-jari 20 berpusat di (50, 64), lubang poros 8, jadi tebal rodanya 12, sama dengan tiang. Roda menyentuh garis tanah yang sama dengan tiang.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
  <path id="jembatan" d="M8 16H92V84H80V62A30 30 0 0 0 20 62V84H8Z"/>
  <path id="roda" fill-rule="evenodd" d="M50 44A20 20 0 1 0 50 84A20 20 0 1 0 50 44ZM50 56A8 8 0 1 1 50 72A8 8 0 1 1 50 56Z"/>
</svg>
```

> **Yang terlihat waktu dirender:** 32 piksel aman. Di 16 piksel tepi baloknya jadi abu-abu dan lubang porosnya tinggal dua titik. Jadi versi kecilnya digambar di kisi 16: lubang dibuang, tiang tepat 2 piksel, celah tepat 2 piksel.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16">
  <path d="M1 3H15V14H13V11A5 5 0 0 0 3 11V14H1Z"/><circle cx="8" cy="11" r="3"/>
</svg>
```

> **Yang ditolak:** huruf K dari ruji sepeda, karena di 32 piksel rujinya hilang dan tinggal huruf K biasa.

## Yang sering salah

- **Dua gagasan dalam satu tanda.** Roda, jembatan, inisial, dan percikan sekaligus. Pilih satu, buang sisanya.
- **Artinya hanya hidup kalau diterangkan.** Orang melihat bentuknya, bukan paragraf di sebelahnya.
- **Bentuk putih ditumpuk untuk membuat lubang.** Di latar berwarna akan muncul kotaknya. Pakai `evenodd`.
- **Gradasi menutupi bentuk yang lemah.** Kalau hitam polosnya biasa saja, logonya biasa saja.
- **Celah yang hampir sama.** 11 dan 12 terlihat seperti salah. Samakan, atau bedakan dengan jelas.
- **Langsung menyerahkan 30 berkas.** Satu arah belum disetujui, kerjanya sia-sia.

## Diterima kalau

- Gagasannya bisa disebut dalam satu kalimat dan tidak cocok untuk pesaing sebelah.
- Sudah dilihat di 512, 32, dan 16 piksel, satu warna, dan terbalik, dan yang terlihat ditulis.
- SVG-nya tanpa teks hidup, gambar tempel, filter, dan garis yang belum jadi bidang.
- Tidak ada bacaan lain waktu dicerminkan atau diputar.
- Disebut bahwa kemiripan dengan merek terdaftar belum dicek, beserta tempat mengeceknya.
