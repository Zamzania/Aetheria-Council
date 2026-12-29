# UI dalam game

## 1. Ruang

- Tengah layar milik permainan. HUD tetap di bawah sekitar 11% luas layar, dan nol di tengah.
- Di HP mendatar, kiri bawah milik tongkat gerak, kanan bawah milik lompat. Sekitar 110 × 100 dan 95 × 90 piksel di sudutnya tidak dipakai untuk hal lain.
- Bilah atas platform memakan sekitar 58 piksel di Roblox. Hormati daerah aman dan lekuk kamera.
- Patokan HP kecil: 800 × 360, dengan daerah yang benar-benar aman sekitar 705 × 280.
- Menu penuh boleh menutupi layar, tapi satu sentuhan menutupnya.

## 2. Ukuran

- Sasaran sentuh 44 piksel ke atas.
- Teks 14 ke atas, atau 12 tebal dengan garis tepi.
- Kontras 4,5:1 untuk teks, 3:1 untuk ikon. Teks di atas dunia game butuh garis tepi atau alas.
- Sisakan 30 sampai 40% lebar untuk bahasa lain dan angka besar.
- Paling banyak dua huruf.

## 3. Yang dibaca saat bertarung

Nyawa, bahaya, jeda jurus, tujuan. Selebihnya muncul saat dibutuhkan lalu pergi. Tanda dari luar layar memakai panah di tepi, dihitung di ruang kamera supaya arah di belakang tidak terbalik.

## 4. Keadaan

Kosong, memuat, gagal, terkunci dengan alasannya, baru, penuh, sedang dipakai, nama 20 huruf, jumlah 1.234.567, bahasa yang dua kali lebih panjang.

## 5. Perangkat

Rancang untuk sentuh dulu, lalu gamepad, lalu mouse. Tunjukkan tombol sesuai alat yang sedang dipakai. Navigasi gamepad diuji dengan benar-benar menelusurinya.

## 6. Gerak

120 sampai 200 ms, keluar lebih cepat daripada masuk. Angka yang berubah dihitung naik di bawah satu detik. Tidak ada yang berdenyut terus-menerus kecuali bahaya.

## 7. Memeriksa lewat data

Untuk tiap ukuran layar proyek, hitung posisi dan ukuran sebenarnya: keluar layar, bertumpuk dengan tombol bawaan, teks terpotong, sasaran terlalu kecil, luas HUD. Tulis hasilnya sebagai tabel lolos dan gagal.

Untuk Roblox ada pemeriksa siap pakai: `ui_device_check.luau` di plugin roblox-skills milik RoDesigner (MIT). Kalau terpasang, pakai. Kalau tidak, hitungan di atas cukup.
