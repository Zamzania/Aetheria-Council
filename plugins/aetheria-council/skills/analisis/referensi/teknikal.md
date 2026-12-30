# Membaca grafik

Grafik menunjukkan apa yang sudah dilakukan orang, dan di mana banyak orang akan bereaksi. Ia tidak tahu masa depan. Pakai untuk menyusun rencana dan batas salah, bukan untuk meramal.

## 1. Urutan baca

1. **Kerangka besar dulu**: mingguan, harian, lalu yang lebih kecil. Yang kecil tidak membatalkan yang besar.
2. **Struktur**: naik berarti puncak dan lembah makin tinggi. Turun kebalikannya. Selain itu datar.
3. **Zona**: tempat harga pernah berbalik kuat, ditambah pertemuan rata-rata bergerak, volume, dan Fibonacci. Selalu rentang, bukan satu garis.
4. **Momentum dan volume** sebagai penguat atau peringatan.
5. **Rencana**: jika ini maka itu, dan di harga berapa bacaan ini salah.

Semua dibaca dari lilin yang sudah tutup.

## 2. Indikator, dan apa yang sebenarnya ia ukur

| Indikator | Rumus singkat | Jebakannya |
| --- | --- | --- |
| rata-rata bergerak | rata-rata harga n lilin | terlambat. Di pasar datar memberi tanda palsu terus |
| RSI (14) | 100 − 100 ÷ (1 + rata-rata naik ÷ rata-rata turun) | "jenuh beli" bisa bertahan berminggu-minggu di tren kuat |
| MACD | selisih dua rata-rata | masih turunan harga yang sama, bukan bukti kedua |
| ATR (14) | rata-rata rentang gerak | mengukur besar gerak, bukan arah. Berguna untuk jarak batas rugi |
| pita Bollinger | rata-rata ± 2 simpangan baku | menyentuh pita bukan tanda berbalik |
| volume | | di kripto bisa dibuat-buat, dan tiap bursa berbeda |
| divergensi | harga dan momentum berlawanan | sering muncul berkali-kali sebelum berbalik, atau tidak pernah |

Lima indikator yang dihitung dari harga yang sama bukan lima bukti. Ambil satu untuk arah, satu untuk momentum, dan satu untuk volume.

## 3. Smart Money Concept

Istilahnya banyak dipakai, jadi perlu dipahami. Tiap istilah harus diterjemahkan jadi aturan yang bisa dihitung sebelum dipakai:

| Istilah | Yang dimaksud | Aturan yang bisa diuji |
| --- | --- | --- |
| BOS (struktur ditembus) | penutupan melewati puncak atau lembah terakhir, searah tren | puncak = lebih tinggi dari n lilin di kiri dan kanannya. Sebut n |
| CHoCH (berubah watak) | tembusan pertama ke arah berlawanan | sama, melawan arah BOS terakhir |
| order block | lilin berlawanan terakhir sebelum gerak kuat | gerak kuat = lebih dari k × ATR. Sebut k |
| fair value gap | celah antara sumbu lilin 1 dan lilin 3 | rendah lilin 3 di atas tinggi lilin 1, atau kebalikannya |
| likuiditas dan sweep | batas rugi yang berkumpul di atas puncak atau di bawah lembah | sumbu melewati level, penutupannya kembali |
| premium dan discount | separuh atas dan bawah sebuah rentang | sebut rentang yang dipakai |

**Buktinya sejauh ini lemah.** Dua uji terbuka yang dibaca 30 Desember 2026:

- [FibAlgo](https://github.com/FibAlgo/smart-money-concepts-backtest), kurs mingguan sejak 1974, dibandingkan dengan 1.000 pasar acak. Hampir semua aturan jatuh di dalam rentang kebetulan. Hanya struktur yang ditembus yang di atasnya (57,5% dari 854 kejadian, kebetulan 45,2 sampai 54,7%), dan kelebihannya hilang di data sesudah 1999.
- [StatOasis](https://statoasis.com/overfit/research/ict-backtest-what-survives), empat ETF Amerika harian, tanpa biaya. Tidak satu pun sinyalnya terbukti punya keunggulan yang andal. Order block paling sering mengalahkan masuk acak, tapi semuanya kalah laba dari membeli lalu memegang.

Keduanya data harian atau mingguan, jadi pemakaian dalam sehari belum terjawab. Cerita bahwa "bank memburu batas rugimu" adalah tafsiran, bukan yang terukur. Pakai istilah ini untuk menandai tempat dan menyusun rencana, lalu uji aturannya menurut `uji-strategi.md`.

Urutan laporannya: struktur, zona, dan penjelasannya dulu. Rencana masuk, batas salah, dan sasaran ditulis paling akhir, dan hanya kalau diminta.

## 4. Rencana

- **Batas salah dulu**, di tempat yang membatalkan alasannya, bukan di jumlah rugi yang terasa nyaman. Beri ruang sekitar satu ATR.
- **Ukuran posisi** = risiko yang diterima ÷ jarak ke batas salah. Jarak lebih lebar berarti posisi lebih kecil. Contohnya selalu hipotetis.
- **Hasil dibanding risiko** hanya berarti bersama peluangnya. Winrate minimal = 1 ÷ (1 + rasio). Rasio 2 butuh lebih dari 33,3%, sebelum biaya.
- Tulis juga skenario yang tidak kamu suka.

## 5. Kesalahan yang sering

- Menggambar garis sampai cocok dengan yang diinginkan.
- Mengganti kerangka waktu supaya ceritanya tetap benar.
- "Pola ini winrate-nya 80%" tanpa jumlah contoh, biaya, dan definisinya.
- Memakai lilin yang belum tutup.
- Menganggap level bulat atau Fibonacci punya kekuatan sendiri. Kekuatannya datang dari orang yang memperhatikannya, dan itu bisa berubah.
