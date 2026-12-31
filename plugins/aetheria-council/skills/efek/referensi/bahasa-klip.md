# Bahasa waktu klip sinematik

Dari lima klip buatan komunitas yang dibedah per frame dengan `bedah_klip.py`: penghentian waktu (hanya efek suara), retakan dimensi (musik padat), pembelahan langit (musik), satu adegan bermotif serangga bersayap, dan satu latihan berisi lima jurus. Klip gim resmi ada di `gaya-gim.md` dan `ultimate.md`. Gambar dilihat sebagai frame diam, suara hanya diukur. Yang disimpan di sini pola waktunya, bukan isi klipnya.

## Pola yang muncul di tiga klip pertama

**Sesuatu diambil 2 sampai 4 frame (70 sampai 130 ms) sebelum hantaman, lalu semuanya kembali tepat di hantaman.** Yang diambil bisa volume, bass, cahaya, atau ketiganya. Tanpa lubang ini, puncak yang keras pun terasa datar.

Tiga bentuk lubang yang terukur:

| Bentuk | Yang terjadi | Cocok untuk |
| --- | --- | --- |
| hening penuh | suara berhenti mati 0,4 sampai 0,7 detik, layar hitam dengan satu garis atau titik terang | puncak tunggal, waktu berhenti |
| lubang spektrum | volume turun 6 sampai 10 dB dan hanya nada tengah yang tersisa, bass masuk bersama kilat | adegan dengan musik padat |
| penyempitan | selama 200 sampai 250 ms spektrum menyempit ke 60 sampai 250 Hz, lalu terbuka lebar saat benda bertemu | benturan senjata, tabrakan |

## Aturan yang bisa dipakai ulang

1. **Perubahan dunia punya sebab yang terlihat.** Dunia berganti di belakang benda yang menyapu, bukan memudar sendiri. Benda itu menyapu satu putaran dalam sekitar 1,4 detik.
2. **Hitungan yang makin dekat.** Detak atau langkah cahaya datang dengan jarak mengecil, misalnya 0,33 lalu 0,27 lalu 0,20 detik, dan tiap langkah punya suaranya sendiri. Loudness-nya ikut naik, sekitar 9 dB dari awal sampai akhir rangkaian.
3. **Gambar sesudah suara, selisih kecil.** Suara mulai satu frame sebelum gambar puncak, tidak pernah sesudahnya.
4. **Hantaman punya urutan frame.** Yang terukur: putih dengan siluet hitam, negatif, inti putih, lalu kembali normal dengan cakram kejut sekitar 9 frame dan percikan jingga. Setiap frame gambar yang berbeda, bukan kilat yang sama diulang.
5. **Kamera menyusul dua frame kemudian.** Sesudah hantaman, kamera memotong ke bidang lebar, bukan bersamaan.
6. **Hantaman terbesar berada di bawah.** Sekitar 70% energinya di 60 sampai 250 Hz. Serangan tajam di 1 sampai 4 kHz yang membuatnya terbaca di speaker kecil.
7. **Ayunan cepat, ancang-ancang lama.** Ancang-ancang 12 frame, ayunan 3 frame. Pose lalu dikunci lebih dari satu detik dengan getaran kecil.
8. **Coretan tebasan hidup sebentar.** Sabit tebasan berubah bentuk selama sekitar 8 frame, petir berganti bentuk tiap 1 sampai 2 frame.
9. **Akibatnya punya ekor.** Hantaman utama diikuti ekor suara sekitar 2,5 detik, atau dentum rendah berulang tiap 0,65 detik saat dunia menutup.
10. **Tinggalkan satu benda tenang.** Dunia kembali, lalu satu sisa kecil jatuh, menyala redup, atau jadi debu. Itu yang diingat orang.
11. **Penutup sebagai pembuka yang dibalik** membuat adegan pendek terasa utuh.
12. **Satu motif di semua ukuran.** Di satu klip, benda yang sama tampil sendirian di jari, lalu sebagai kawanan yang menutup layar, cincin di sekeliling matahari, lambang raksasa, pola retakan di badan target, dan terakhir kembali ke jari. Penonton tidak pernah bertanya apa hubungannya.
13. **Enam sampai dua belas gambar tinta, semuanya berbeda.** Di klip latihan, target memutih tepat satu frame, lalu gambarnya berganti tiap frame selama 0,25 sampai 0,5 detik, dan yang terakhir ditahan dua frame. Rinciannya di `tinta.md`.
14. **Dua palet, satu jangkar warna.** Dunianya berganti dari hangat ke dingin, bendanya tetap sewarna. Mata tidak kehilangan tokohnya.
15. **Pusat cahaya pecah menurut urutan**: inti putih, garis mendatar, serpih, cincin di permukaan, cipratan, lalu kilau kedua sekitar 0,35 detik kemudian. Lambangnya muncul lagi sesudah itu sebagai hadiah.

## Yang sengaja tidak ditiru

Dua klip memakai 4,5 sampai 5,5 kilat per detik. Pedoman WCAG 2.3.1 membatasi tiga per detik karena risiko kejang pada sebagian orang. Rasa ramainya bisa didapat dengan mengganti gambar di frame yang tidak menambah selisih terang: bentuk, arah garis, atau warna, dengan tingkat terang yang tetap.

## Cara membedah klip lain

1. Jalankan `bedah_klip.py`, baca `laporan.md`.
2. Lihat `lembar.png`, lalu 15 frame di sekitar tiap puncak.
3. Untuk tiap puncak tulis empat hal: sebab, yang diambil sebelumnya, urutan frame, ekornya.
4. Pindahkan sebagai perbandingan, bukan angka mutlak, kalau tempo adeganmu berbeda.
