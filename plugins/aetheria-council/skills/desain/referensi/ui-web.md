# UI web dan aplikasi

Kalau plugin desain web terpasang (`impeccable:impeccable`, `frontend-design:frontend-design`, `website-design:*`), pakai satu untuk pengerjaannya. Kartu ini berisi yang harus tetap benar siapa pun yang membuatnya.

## 1. Alur

- Satu layar satu tugas utama. Tulis kalimatnya: "Di sini orang ...".
- Hitung langkah dari datang sampai selesai. Tiap langkah yang dihapus lebih berharga daripada tiap hiasan yang ditambah.
- Menu, tombol kembali, dan pencarian bekerja seperti di situs lain. Kejutan disimpan untuk isinya.
- Sepuluh detik pertama halaman depan menjawab: ini apa, untuk siapa, apa langkah berikutnya.

## 2. Keadaan

Kosong (dengan satu ajakan), memuat, sebagian gagal, gagal total, tanpa izin, berhasil, satu butir, seribu butir, teks sangat panjang, gambar tidak ada, luring. Rancangan yang hanya punya keadaan terbaik belum selesai.

## 3. Ukuran

- Sasaran sentuh 44 piksel atau lebih, jarak antar sasaran 8.
- Teks isi 16 piksel atau lebih. Isian di bawah 16 membuat layar iPhone membesar sendiri.
- Uji lebar 360, 390, 768, 1024, 1440. Tidak ada gulir mendatar.
- Baris 45 sampai 75 huruf.

## 4. Bahasa tampilan

- Tombol memakai kata kerja dan bendanya: "Kirim proposal", bukan "Kirim" atau "OK".
- Pesan gagal menyebut apa yang terjadi dan apa yang bisa dilakukan.
- Tanggal, uang, dan angka mengikuti kebiasaan setempat.

## 5. Bisa dipakai semua orang

HTML semantik, label isian yang terlihat, urutan fokus yang masuk akal, cincin fokus yang jelas, keterangan gambar, `lang` yang benar, kontras sesuai kartu warna, dan semuanya bisa dijalankan dengan papan ketik. Hormati `prefers-reduced-motion`.

## 6. Gerak

- 120 sampai 240 ms untuk umpan balik, paling lama 400 ms untuk perpindahan besar.
- Masuk melambat, keluar lebih cepat daripada masuk.
- Yang bergerak `transform` dan `opacity`. Animasi tidak menahan orang mengetik atau menggulir.
- Kerja yang dilakukan ratusan kali sehari tidak dianimasikan.

## 7. Cepat

Gambar berukuran tepat dan berformat modern, ukuran gambar ditulis supaya halaman tidak meloncat, huruf dibatasi dua keluarga, tidak ada pustaka besar untuk hal kecil. Sasaran: LCP di bawah 2,5 detik dan CLS di bawah 0,1.

## 8. Uji di peramban

1. Buka sungguhan, lihat tangkapan layarnya di tiap lebar.
2. Jalankan tugas utamanya dengan papan ketik saja.
3. Isi dengan data ekstrem.
4. Konsol bersih.
5. Bandingkan dengan `arah-terpilih.md`: apakah gagasannya masih terasa, atau sudah kembali jadi templat?
