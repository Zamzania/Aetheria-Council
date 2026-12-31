# Kerajinan SFX

Kartu untuk `efek/sfx`. Agent tidak bisa mendengar. Semua angka di sini untuk menemukan tempat yang harus didengar orang.

## 1. Tugas dulu

Setiap suara menjawab satu pertanyaan: apa yang baru terjadi, seberapa berat, di mana, atau apa yang akan datang. Suara tanpa tugas dibuang. Urutan pentingnya: tanda bahaya, hantaman, gerak pemain, dunia, hiasan.

Lalu satu pertanyaan sumber: **adakah benda di dunia ini yang membuat suara itu?**

- Ada (logam, batu, kain, langkah, kaca): cari rekaman. Sintesis tabrakan dan suara manusia hampir selalu terdengar palsu.
- Tidak ada (sihir, retakan dimensi, waktu berhenti): sintesis atau rekaman yang diolah, dengan satu bahan dunia nyata sebagai jangkar.

## 2. Anatomi hantaman

| Lapisan | Pita | Panjang |
| --- | --- | --- |
| serangan | 1 sampai 4 kHz | di bawah 20 ms |
| badan | 80 sampai 500 Hz | 80 sampai 300 ms |
| sub | 35 sampai 80 Hz | pendek, turun cepat |
| puing | 2 sampai 8 kHz | sesudah badan |
| ruang | sesuai tempatnya | ekor |

- Semua lapisan satu hantaman mulai dalam 5 ms. Satu pengecualian: kalau puncaknya memakai gambar tinta lebih dari 0,1 detik, badan dan basnya menunggu sampai warnanya kembali. Rinciannya di `sfx-jurus.md`.
- Kena lebih keras 4 sampai 8 dB daripada ayunannya.
- Hantaman yang isinya sub saja hilang di speaker HP. Harmonik 150 sampai 900 Hz yang membuatnya terdengar.
- Gelombang sinus yang nadanya turun terdengar seperti drum. Beri derau, bahan nyata, dan bentuk yang tidak rata.

## 3. Hening dan lubang

- Turunkan atau hentikan yang lain 70 sampai 130 ms sebelum puncak. Untuk puncak tunggal, hening penuh 0,4 sampai 0,7 detik.
- Riser berakhir sekitar 80 ms sebelum hantaman, atau tepat di awal lubang. Riser yang menabrak hantaman menghapusnya.
- Tanda bahaya berakhir tepat saat serangannya kena, bukan sebelumnya. Panjang yang lazim 0,4 sampai 1 detik.

## 4. Resep waktu

| Kejadian | Susunan |
| --- | --- |
| tebasan | desir naik 60 sampai 120 ms, potong, kena, dering logam pendek |
| pukulan berat | ancang-ancang rendah, lubang 80 ms, hantaman tiga lapis, puing |
| waktu berhenti | detak yang makin rapat, satu pukulan logam yang dipotong mati, hening, satu detak kecil, lalu langkah cahaya |
| retakan | retak kecil bertambah rapat, lubang spektrum, dentum dan kaca, angin masuk |
| dunia pulih | dentum rendah berulang, tiap kali lebih pelan, lalu satu suara kecil |
| UI | di bawah 120 ms, tanpa sub, satu keluarga bunyi untuk semua tombol |

## 5. Ruang dan jarak

- Satu suara satu jarak. Lapisan dengan gema berbeda terdengar seperti dua tempat.
- Di luar ruangan hampir tidak ada gema, hanya pantulan jauh.
- Udara tempat (angin, kota, hutan) 12 sampai 20 dB di bawah kejadian.

## 6. Campuran

- Grup: utama, efek, UI, musik, tempat. Titik awal: efek 0,7, UI 0,5, musik 0,35.
- Musik turun ke sekitar 40% saat ada hantaman besar atau dialog, lalu kembali pelan.
- Suara berulang: lima variasi atau lebih, nada bergeser 3 sampai 6%, volume 1 sampai 2 dB.
- Batasi jumlah suara sejenis yang berbunyi bersamaan (2 sampai 3), dengan jeda paling sedikit 40 sampai 80 ms.
- Video: sasaran sekitar -14 LUFS, puncak sejati di bawah -1 dBTP. Game: ikuti pedoman platformnya, dan ukur di adegan paling ramai.

## 7. Trek pandu

`rakit_sfx.py ketukan.json --out folder` menghasilkan:

- `pandu.wav`: trek gelap dan rendah dari sintesis sederhana, tepat di waktu ketukan
- `pandu.json`: titik mulai, titik sinkron, dan tingkat keras tiap kejadian
- `pandu.png`: bentuk gelombang dengan garis ketukan

Gunanya mencoba waktu dan lubangnya di bawah animasi. Sesudah waktunya terasa benar, tiap kejadian diganti suara asli dengan titik sinkron yang sama. Trek pandu tidak dipakai sebagai hasil akhir.

Untuk jurus dan ultimate ada `racik_sfx.py`, yang membaca berkas yang sama tapi menghasilkan racikan berlapis per unsur, motif nada, ragam, dan berkas satuan siap pasang. Cara memakainya ada di `sfx-jurus.md`.

## 8. Sumber dan lisensi

Catat untuk tiap berkas: judul, pembuat, tautan, lisensi, tanggal ambil, diubah apa. Lisensi "gratis" sering melarang dijual ulang sebagai berkas suara atau minta nama pembuat ditulis. Kalau proyek punya daftar sumber yang diizinkan, daftar itu menang.

Pilihan tambahan di luar plugin ini: `la-sfx-skill` (MIT) untuk rancangan suara sintesis yang lebih lengkap. Dipasang pengguna sendiri kalau mau.

## 9. Yang dilaporkan

Selisih puncak dari ketukan dalam ms, loudness dan puncak, bagian pita di hantaman utama, jumlah suara bersamaan, lalu paling banyak lima detik yang perlu didengar dan apa yang dicari di sana. Jangan menulis "terdengar bagus".
