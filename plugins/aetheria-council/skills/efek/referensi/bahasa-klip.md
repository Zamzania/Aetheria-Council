# Bahasa waktu klip sinematik

Dari tiga klip pendek buatan komunitas yang dibedah per frame dengan `bedah_klip.py`: satu bertema penghentian waktu (hanya efek suara), satu retakan dimensi (musik padat), satu pembelahan langit (musik). Gambar dilihat sebagai frame diam, suara hanya diukur. Yang disimpan di sini pola waktunya, bukan isi klipnya.

## Pola yang muncul di ketiganya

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

## Yang sengaja tidak ditiru

Salah satu klip memakai sampai 4,5 kilat per detik. Pedoman WCAG 2.3.1 membatasi tiga per detik karena risiko kejang pada sebagian orang. Rasa ramainya bisa didapat dengan mengganti gambar di frame yang tidak menambah selisih terang: bentuk, arah garis, atau warna, dengan tingkat terang yang tetap.

## Cara membedah klip lain

1. Jalankan `bedah_klip.py`, baca `laporan.md`.
2. Lihat `lembar.png`, lalu 15 frame di sekitar tiap puncak.
3. Untuk tiap puncak tulis empat hal: sebab, yang diambil sebelumnya, urutan frame, ekornya.
4. Pindahkan sebagai perbandingan, bukan angka mutlak, kalau tempo adeganmu berbeda.
