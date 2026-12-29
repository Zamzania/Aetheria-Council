# Performa

## 1. Jatah

60 FPS berarti 16,67 ms per frame untuk semuanya: logika, fisika, gambar, UI. 30 FPS berarti 33,3 ms. Median sebaiknya 10% di bawah jatah, dan 1% frame terlambat masih di bawah jatah. Rata-rata menyembunyikan sentakan, jadi tidak dipakai sendirian.

## 2. Urutan mengukur

1. Pilih adegan paling berat yang wajar: jumlah pemain penuh, efek jalan, tempat paling rapat.
2. Catat angka awal sebelum menyentuh apa pun.
3. Cari siapa yang membatasi: prosesor, kartu gambar, atau memori. Turunkan resolusi. Kalau FPS naik, kartu gambarnya.
4. Perbaiki biang terbesar saja.
5. Ukur lagi di adegan yang sama, tulis selisihnya.

## 3. Biang yang biasa

| Gejala | Biang | Perbaikan termurah |
| --- | --- | --- |
| panggilan gambar tinggi | mesh atau tekstur sama dengan id berbeda, banyak material | samakan id, gabung material |
| memori tinggi | tekstur 2K dan 4K di benda kecil | turunkan ke 512 atau 1024 |
| lambat saat efek | transparan bertumpuk | kurangi lapisan, perkecil bidang |
| lambat merata | cahaya berbayang | sisakan satu atau dua |
| tersendat berkala | pembersihan memori, membuat objek saat bertarung | kumpulan objek yang dipakai ulang |
| makin lama makin berat | koneksi dan objek tidak dibersihkan | hitung sebelum dan sesudah satu putaran main |
| prosesor penuh | kerja per frame untuk benda jauh | 0,2 sampai 0,5 detik sekali untuk yang jauh |

## 4. Angka patokan

- Partikel hidup di layar: 400 untuk komputer, 100 untuk HP.
- Tekstur: 512 untuk kebanyakan benda, 1024 untuk yang besar atau dekat.
- Contoh dari dokumentasi Roblox: satu tim menjaga di bawah 1.000 panggilan gambar dan satu juta segitiga pada perangkat patokannya. Itu contoh, bukan batas umum. Tanpa patokan sendiri, mulai dari 600 dan 800 ribu untuk HP.

## 5. Jujur soal alat

Editor menjalankan server dan klien sekaligus, jadi memorinya lebih besar. Emulator perangkat hanya meniru ukuran layar. HP asli melambat karena panas sesudah beberapa menit, jadi uji sepuluh menit, bukan sepuluh detik.
