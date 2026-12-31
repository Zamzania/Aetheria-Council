---
name: desain-web
description: "Merancang dan membuat halaman web atau layar aplikasi: tugas utama, semua keadaan, HP dulu, dan dicek di peramban."
argument-hint: "[halaman atau layarnya, untuk siapa, dan apa yang harus bisa mereka lakukan]"
disable-model-invocation: true
---

# Halaman web dan layar aplikasi

Baca `{akar}/bersama/spesialis.md`, `{akar}/skills/desain/referensi/ui-web.md`, dan bagian 1 dan 3 `{akar}/skills/manusiawi/referensi/visual.md`. `{akar}` berarti `${CLAUDE_PLUGIN_ROOT}`. Kalau skill desain web lain terpasang, pakai satu saja untuk kodenya.

Mulai dari orang yang membukanya di HP dengan satu tangan dan sinyal jelek. Halaman yang selamat di sana hampir selalu bagus di layar besar.

## Yang perlu jelas dulu

- Satu hal yang harus bisa dilakukan orang di halaman ini, dan dari mana mereka datang.
- Isi aslinya: teks, foto, angka. Yang belum ada ditandai, tidak dikarang.
- Halaman baru atau bagian dari situs yang sudah ada. Kalau sudah ada, warna, huruf, dan komponennya dipakai ulang.

## Langkah

1. **Kalimat tugas.** "Di sini orang ..." Satu halaman satu kalimat.
2. **Urutan isi menurut pertanyaan pengunjung**, bukan menurut struktur organisasi. Bagian tanpa pertanyaan dihapus.
3. **Daftar keadaan** sebelum tampilan: kosong, memuat, gagal, berhasil, satu butir, terlalu banyak, teks panjang, luring.
4. **Arah tampilan** satu kalimat dari dunia pokoknya. Kalau urusannya selera, tunjukkan dua potong kecil dulu.
5. **Bangun dari 360 piksel ke atas**, HTML semantik dulu tanpa gaya. Kalau urutannya masih masuk akal tanpa CSS, susunannya benar.
6. **Beri gaya** dengan variabel warna, jarak, dan huruf. Tidak ada angka lepas di komponen.
7. **Buka di peramban** di 360, 768, dan 1440. Lihat tangkapan layarnya, selesaikan tugasnya dengan papan ketik, isi dengan data jelek.
8. **Perbaiki satu putaran**, lihat lagi, berhenti kalau sudah tahan.

## Contoh jadi

Jadwal lapangan bulu tangkis RW. Tugas: "Di sini orang tahu jam kosong malam ini dan memesannya tanpa menelepon."

> **Urutan di HP:** hari ini dan tanggalnya, lalu jam yang kosong, lalu cara pesan, lalu aturan, dan terakhir siapa pengurusnya. Foto lapangan tidak di atas, karena semua yang datang sudah tahu lapangannya.
>
> **Bentuk:** tiap jam satu baris setinggi 56 piksel, jam di kiri, status di kanan. Yang kosong bisa ditekan seluruh barisnya. Yang terisi menampilkan nama regu, supaya orang tahu harus nego dengan siapa.
>
> | Keadaan | Yang tampil |
> | --- | --- |
> | ada yang kosong | baris kosong naik ke atas, dengan hitungan "3 jam kosong malam ini" |
> | penuh | "Malam ini penuh. Besok kosong jam 19.00 dan 21.00", keduanya bisa ditekan |
> | memuat | kerangka baris setinggi aslinya, supaya halaman tidak meloncat |
> | gagal memuat | jadwal terakhir yang tersimpan, dengan tulisan "diperbarui 16.20", dan tombol "Coba lagi" |
> | jam keburu diambil | "Jam 20.00 baru saja dipesan regu lain. Jam 21.00 masih kosong", dan isian nama tidak hilang |
> | berhasil | jam, tanggal, nama regu, dan cara membatalkan |
>
> **Tombol:** "Pesan jam 20.00", bukan "Kirim". Sesudah ditekan, tombolnya mati sampai ada jawaban, supaya tidak memesan dua kali.
>
> **Yang ditemukan waktu dibuka di 360 piksel:** nama regu "Persatuan Bapak-Bapak Blok C" mendorong statusnya keluar layar. Namanya dipotong dua baris, dan statusnya dikunci lebarnya.

## Yang sering salah

- **Halaman depan yang bercerita tentang pembuatnya.** Pengunjung datang membawa tugas.
- **Hanya keadaan terbaik yang digambar.** Halaman dinilai orang di hari jaringannya jelek.
- **Menyembunyikan yang penting di balik ikon garis tiga.** Kalau hanya ada tiga menu, tampilkan ketiganya.
- **Pesan gagal "Terjadi kesalahan".** Tulis apa yang gagal, apakah datanya aman, dan langkah berikutnya.
- **Teks abu-abu muda supaya "bersih".** Di bawah matahari tidak terbaca. Batasnya 4,5:1.
- **Angka, testimoni, dan logo mitra karangan** sebagai pengisi. Tinggalkan kotak bertanda.
- **Bilang sudah dicek padahal hanya membaca kodenya.**

## Diterima kalau

- Tugas utamanya selesai di 360 piksel dengan papan ketik saja dan dengan ibu jari saja.
- Semua keadaan di tabel ada dan sudah dilihat.
- Tidak ada gulir mendatar di tiap lebar, kontras lolos, fokus terlihat, konsol bersih.
- Gambar punya ukuran tertulis, dan halaman tidak meloncat waktu dimuat.
- Yang belum bisa dicek disebut. Mengunggah ke internet menunggu "ya".
