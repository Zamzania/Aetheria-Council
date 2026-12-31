---
name: desain-dokumen
description: "Menata dokumen: laporan, panduan, modul belajar, atau seri berkas yang rapi, konsisten, dan enak dibaca di layar maupun cetak."
argument-hint: "[isi atau berkasnya, pembacanya, kertas atau layar, dan templat kalau ada]"
disable-model-invocation: true
---

# Dokumen

Baca `{akar}/bersama/spesialis.md` dan `{akar}/skills/desain/referensi/dokumen-berseri.md`. `{akar}` berarti `${CLAUDE_PLUGIN_ROOT}`. Skill dokumen yang terpasang (docx, pdf) dimuat untuk cara membuat berkasnya.

Dokumen yang rapi terlihat dari gaya yang dipakai, bukan dari hiasannya. Kalau judul dibuat dengan menebalkan teks satu per satu, daftar isinya tidak akan pernah benar.

## Yang perlu jelas dulu

- Dibaca di HP, di layar, atau dicetak, dan dijilid di sisi mana.
- Pedoman atau templat lembaga. Kalau ada, templat menang atas semua angka di bawah.
- Satu dokumen atau seri. Seri berarti standarnya dikunci dulu.

## Langkah

1. **Peta isi dulu.** Judul bab dan subbab sebagai daftar, dengan satu kalimat tugas tiap bagian. Tiga tingkat judul paling banyak.
2. **Tetapkan gaya bernama**: judul 1 sampai 3, isi, kutipan, tabel, keterangan gambar, catatan. Tidak ada teks yang diatur tangan di luar itu.
3. **Hitung barisnya.** 45 sampai 75 huruf per baris. Kertas lebar dengan huruf kecil dipersempit, tidak dibiarkan membentang.
4. **Irama jarak**: satu satuan (misalnya 6 poin), dan semua jarak kelipatannya. Jarak di atas judul lebih besar daripada di bawahnya, supaya judul menempel ke isinya.
5. **Tabel**: garis mendatar saja, angka rata kanan dengan jumlah desimal sama, satuan di kepala kolom, kepala tabel berulang di halaman berikutnya.
6. **Penomoran otomatis** untuk bab, tabel, gambar, dan rujukan silang. Daftar isi dibuat dari gaya judul.
7. **Lihat tiap halaman sebagai gambar**: judul sendirian di dasar halaman, tabel terpotong, satu baris terakhir terlempar ke halaman baru.
8. **Uji bukanya**: berkas dibuka di aplikasi lain atau di HP, huruf pengganti bisa menggeser semuanya.

## Contoh jadi

Buku saku relawan posko, A5 (148 × 210 mm), dicetak hitam putih dan dibaca sambil berdiri.

> **Bidang teks:** tepi dalam 20 mm, luar 14, atas 16, bawah 18. Lebar baris 114 mm.
>
> | Gaya | Huruf | Baris | Sebelum / sesudah |
> | --- | --- | --- | --- |
> | Judul bab | 20 pt tebal | 24 pt | mulai halaman baru / 18 pt |
> | Subjudul | 13 pt tebal | 18 pt | 18 pt / 6 pt |
> | Isi | 10,5 pt | 15 pt | 0 / 6 pt |
> | Langkah bernomor | 10,5 pt, nomor tebal di luar tepi | 15 pt | 0 / 6 pt |
> | Peringatan | 10,5 pt, garis kiri 2 pt hitam | 15 pt | 12 pt / 12 pt |
> | Keterangan tabel | 9 pt | 12 pt | 6 pt / 6 pt |
>
> **Hitungan baris:** huruf 10,5 pt rata-rata selebar 1,85 mm, jadi 114 mm memuat sekitar 62 huruf. Masih di dalam 45 sampai 75.
>
> **Keputusan:** nomor langkah dibuat menonjol keluar tepi, karena orang membuka halaman ini sambil bertanya "sekarang langkah keberapa". Peringatan memakai garis, bukan kotak abu-abu, karena fotokopi membuat abu-abu jadi bercak.
>
> **Yang ditemukan waktu dilihat per halaman:** tabel nomor telepon terpotong di antara dua halaman, lalu dipindah utuh ke sampul belakang, tempat yang paling cepat ditemukan.

## Yang sering salah

- **Spasi dan Enter kosong untuk mengatur letak.** Rusak begitu satu kalimat berubah. Pakai jarak di gayanya.
- **Kotak berwarna di tiap halaman.** Kalau semuanya ditonjolkan, tidak ada yang menonjol.
- **Rata kiri kanan tanpa pemenggalan kata.** Muncul sungai putih di antara kata. Pakai rata kiri, atau nyalakan pemenggalan bahasa Indonesia.
- **Judul yang isinya label.** "Pendahuluan" boleh kalau pedoman memintanya. Selain itu sebutkan isinya.
- **Dokumen kedua lebih tipis daripada yang pertama** tanpa ada yang memutuskan. Bandingkan jumlahnya berdampingan.
- **Menimpa berkas lama.** Versi baru disimpan dengan nomor baru.

## Diterima kalau

- Mengubah satu gaya mengubah semua teks yang memakainya.
- Daftar isi, nomor tabel, dan rujukan silang dibuat otomatis dan cocok.
- Semua halaman sudah dilihat sebagai gambar, dan yang ditemukan disebut.
- Tidak ada baris di atas 80 huruf, tabel yang terpotong tanpa kepala, atau judul sendirian di dasar halaman.
- Untuk seri: `standar.md` ada, dan dokumen baru sudah dicocokkan dengannya.
