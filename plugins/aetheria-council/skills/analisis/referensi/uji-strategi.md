# Menguji strategi

Hampir semua strategi terlihat bagus di data yang dipakai untuk membuatnya. Tugas uji ini mencari alasan untuk menolaknya.

## 1. Tulis aturannya sebelum melihat hasil

Aset, kerangka waktu, rentang tanggal, syarat masuk, syarat keluar, ukuran posisi, dan biaya. Orang lain harus bisa menghasilkan transaksi yang sama persis dari tulisan itu. Kata "kuat", "jelas", dan "dekat" diganti angka.

Tulis juga **kenapa** ini seharusnya jalan: siapa yang ada di sisi sebaliknya, dan kenapa ia mau terus rugi.

## 2. Dua belas kebocoran

| Kebocoran | Cek |
| --- | --- |
| melihat masa depan | sinyal dari penutupan, tapi masuk di harga penutupan yang sama. Masuk harus di lilin berikutnya |
| indikator yang berubah | puncak dan lembah baru pasti sesudah beberapa lilin. Zigzag dan sejenisnya digambar ulang |
| yang selamat saja | daftar asetnya diambil hari ini, jadi yang sudah mati tidak ikut |
| data yang direvisi | memakai laporan keuangan atau data ekonomi sebelum tanggal terbitnya |
| biaya | komisi, selisih harga, geser harga. Dihitung dari nilai posisi penuh, bukan dari jaminannya |
| funding | posisi beli membayar saat positif. Tandanya sering terbalik |
| likuidasi | dicek ke harga terendah dan tertinggi lilin, bukan penutupannya |
| dua batas dalam satu lilin | kalau target dan batas rugi sama-sama tersentuh, anggap batas rugi dulu atau pakai lilin lebih kecil |
| ukuran | pesananmu lebih besar dari yang diperdagangkan di jam itu |
| satu masa saja | diuji hanya di pasar naik |
| sampel yang tumpang tindih | seratus sinyal di minggu yang sama bukan seratus bukti |
| dicoba berkali-kali | semua varian yang pernah dicoba dihitung, termasuk yang dibuang |

## 3. Pembanding

Hasil sendirian tidak berarti. Bandingkan dengan membeli lalu memegang, dengan masuk acak sebanyak dan selama itu, dan dengan aturan paling sederhana yang ada, misalnya satu rata-rata bergerak.

```
python {akar}/skills/analisis/alat/uji_strategi.py acak harga.csv --tahan 5
python {akar}/skills/analisis/alat/uji_strategi.py transaksi hasil.csv --biaya 0.2
python {akar}/skills/analisis/alat/uji_strategi.py sharpe harian.csv --per-tahun 365 --percobaan 40
```

## 4. Membaca angkanya

- **Winrate** tidak berarti sendirian. Harapan per transaksi = winrate × rata-rata untung − (1 − winrate) × rata-rata rugi − biaya. Winrate 80% dengan untung 1 dan rugi 5 tetap rugi.
- **Rentangnya**: tujuh menang dari sepuluh cocok dengan peluang sebenarnya antara sekitar 40 dan 89%. Tujuh ratus dari seribu, antara 67 dan 73%.
- **Biaya impas** adalah rata-rata hasil sebelum biaya. Kalau itu 0,1% dan biayamu 0,2%, tidak ada yang perlu diuji lagi.
- **Turun terdalam** di data lama adalah batas bawah dari yang akan terjadi.
- **Sharpe yang dikempiskan** menjawab: sesudah mencoba N varian, apakah yang terbaik ini lebih bagus daripada yang diharapkan dari keberuntungan? Contoh dari makalah aslinya: Sharpe tahunan 2,5 selama lima tahun turun jadi peluang 90% sesudah 100 percobaan dihitung, di bawah patokan 95%.

## 5. Membagi data

Bagi menurut waktu, tidak diacak: bagian untuk membuat aturan, bagian untuk memilih, dan bagian terakhir yang dibuka **sekali**. Kalau sesudah melihat bagian terakhir aturannya diubah, bagian itu sudah terpakai.

Geser parameternya sedikit. Aturan yang bagus di 14 dan rusak di 13 dan 15 menemukan kebetulan.

## 6. Putusan

| Putusan | Kapan |
| --- | --- |
| **ditolak** | kalah dari pembanding, atau hilang sesudah biaya |
| **bukti belum cukup** | contohnya sedikit, atau rentangnya memuat nol. Ini hasil yang paling sering, dan jujur |
| **layak diuji maju** | bertahan di semua yang di atas. Catat tebakannya di buku prediksi (`prediksi.md`) tanpa uang |
| **rusak** | hasilnya datang dari salah satu kebocoran di bagian 2 |

Tidak ada putusan "terbukti menguntungkan". Lolos uji berarti belum terbantah di data itu.
