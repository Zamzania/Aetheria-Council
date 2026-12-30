# Server Discord

Dibaca 29 Desember 2026. Batas teknis Discord bisa berubah, cek docs.discord.com untuk pekerjaan bot.

## 1. Cetak biru dulu

Tulis sebagai tabel: kategori, kanal, jenis, siapa yang bisa melihat, siapa yang bisa menulis, isi pesan sematan pertama. Tunjukkan ke pengguna. Server yang sudah hidup tidak diubah tanpa daftar perubahan yang disetujui.

**Server yang sudah hidup dibaca dulu**, lewat bot atau daftar dari pengguna: kategori, kanal, peran, urutannya, dan bot lain yang sudah memegang suatu tugas.

- Sambungkan ke yang ada, dan jangan membuat kembarannya. Nama dibandingkan sesudah diratakan: huruf hias dikembalikan ke huruf biasa (normalisasi Unicode NFKC), emoji dan tanda dibuang, huruf kecil semua. Tanpa itu kanal bernama huruf Fraktur dianggap tidak ada, lalu dibuat lagi.
- Yang tidak cocok ditanyakan, bukan ditebak.

## 2. Susunan

- 12 sampai 20 kanal untuk server baru. Kanal kosong membuat server terasa mati. Tambah saat yang lama mulai ramai.
- Paling atas "mulai di sini", hanya baca: selamat datang, aturan, pengumuman.
- Kategori staf tertutup sejak hari pertama, dengan catatan tindakan.
- Peran membuka sesuatu atau menandai staf. Peran hiasan paling banyak satu kelompok.
- Nama kanal bergaya boleh, asal terbaca pembaca layar dan bisa dicari. Huruf hias dari simbol Unicode sering dibaca huruf demi huruf, jadi pakai di judul kategori saja.
- Pesan selamat datang berisi tiga langkah pertama yang nyata.

## 3. Aturan

Lima sampai delapan butir, kalimat biasa, dengan apa yang terjadi kalau dilanggar. AutoMod untuk spam, tautan mencurigakan, dan daftar kata. Tangga tindakan: diingatkan, dibisukan, dikeluarkan, diblokir. Siapa pun yang ditindak tahu alasannya dan cara bandingnya.

## 4. Izin

- `@everyone` tanpa izin menyebut semua orang, mengelola, atau memakai webhook.
- Izin diberikan lewat kategori, kanal mengikuti. Pengecualian sesedikit mungkin.
- Tanpa "lihat kanal", semua izin lain tidak berarti. Di utas ada izin menulis tersendiri.
- Peran bot diletakkan di atas peran yang ia atur, dan tidak diberi Administrator untuk pemakaian sehari-hari.
- Verifikasi dua langkah untuk semua staf.

## 5. Menghidupkan

Satu kegiatan kecil yang berulang di hari yang sama mengalahkan acara besar sekali. Sambut orang baru dengan pertanyaan yang mudah dijawab. Beri tugas kecil ke anggota yang rajin. Ukur orang yang menulis tiap minggu, bukan jumlah anggota.

## 6. Bot buatan sendiri

- Token bot adalah kata sandi. Hanya di variabel lingkungan, tidak pernah di chat atau repo. Bocor berarti diatur ulang saat itu juga.
- Perintah garis miring tidak butuh izin khusus. Minta izin membaca pesan hanya kalau memang perlu.
- Jawab interaksi dalam 3 detik, atau tunda dulu. Token balasannya berlaku 15 menit.
- Penyaring kata diuji dulu ke ratusan pesan biasa dari obrolan sehari-hari, dalam bahasa yang dipakai anggota. Hitung salah tuduhnya sebelum dinyalakan. Mulai dari mode mencatat saja, baru menindak.
- Yang menghapus atau mengubah banyak hal minta nama targetnya diketik ulang, membuat cadangan lebih dulu, dan menyebut cara mengembalikannya.
- Pesan 2.000 huruf, paling banyak 10 embed. Matikan sebutan otomatis lewat `allowedMentions`.
- Mengotomatiskan akun pengguna biasa dilarang.
- Kodenya dikerjakan sebagai kerja kode biasa, dengan `agent-skills:*` kalau terpasang, bukan oleh agent konten.
