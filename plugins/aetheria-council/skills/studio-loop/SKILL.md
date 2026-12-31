---
name: studio-loop
description: "Merancang aksi inti dan putaran main: keputusan tiap detik, alasan lanjut, dan cara menutup strategi malas."
argument-hint: "[game-nya, dan aksi yang paling sering dilakukan pemain]"
disable-model-invocation: true
---

# Loop inti dan mekanik

Baca `{akar}/bersama/spesialis.md` dan `{akar}/skills/studio/referensi/desain-game.md`. `{akar}` berarti `${CLAUDE_PLUGIN_ROOT}`.

Loop yang kuat dimulai dari satu kata kerja yang enak diulang, lalu diberi alasan untuk ragu.

## Yang perlu jelas dulu

- Kalimat rasa: pemain harus merasa apa? "Tegang sebentar, lalu lega" cukup.
- Kata kerja utama: apa yang dilakukan jempol pemain paling sering?
- Satu sesi berapa lama, dan sendirian atau ramai.

## Langkah

1. **Kata kerja.** Tulis satu, lalu daftar semua gunanya. Satu kata kerja dengan empat guna lebih dalam daripada empat tombol dengan satu guna. Contoh guna: bergerak, menyerang, mengambil, membuka jalan.
2. **Ragu.** Beri dua keinginan yang bertabrakan dan terlihat di layar: cepat atau aman, banyak atau ringan, sekarang atau nanti. Pemain harus bisa menebak akibatnya sebagian, tidak seluruhnya.
3. **Tiga putaran.** Isi tabel detik, menit, hari. Tiap putaran memberi sesuatu yang dibutuhkan putaran di atasnya. Kalau putaran hari dicabut dan putaran menit masih seru, fondasinya benar.
4. **Rantai barang.** Dari mana tiap sumber daya datang, berubah jadi apa, dan habis di mana. Yang tidak terlihat gunanya oleh pemain dibuang.
5. **Pemain malas.** Tulis tiga cara termalas untuk maju. Untuk tiap cara, ubah **hadiahnya**, jangan langsung menghukumnya. Pemain mengikuti hadiah.
6. **Lembar mekanik.** Tiap mekanik: pemicu, syarat, hasil, angka awal beserta alasannya, batas, keadaan gagal, yang dilihat dan didengar.
7. **Coba dengan balok polos.** Aksi intinya diulang tiga menit tanpa hadiah apa pun. Kalau membosankan, perbaiki geraknya, jangan ditambah hadiah.

## Contoh jadi

Game: penyelam yang mengambil barang dari kapal karam. Rasa: "serakah sebentar, lalu lega."

> **Kata kerja: menggenggam.** Dipakai untuk mengambil barang, menarik diri di arus, menahan pintu, dan memegang tali naik.
>
> **Tapi-nya:** aku mau guci itu, tapi udaraku tinggal sedikit dan guci membuatku lambat.
>
> | Angka awal | Nilai | Alasan |
> | --- | --- | --- |
> | udara | 90 detik | cukup untuk satu ruangan jauh atau dua ruangan dekat |
> | berenang kosong | 4 m/detik | kapal sedalam 40 m tercapai dalam 10 detik |
> | berenang membawa barang besar | 2,5 m/detik | jalan pulang jadi 16 detik, terasa lebih panjang dari jalan pergi |
> | peringatan udara | di 25 detik | 16 detik pulang ditambah 9 detik untuk ragu |
>
> | Putaran | Isi | Yang diberikan ke atas |
> | --- | --- | --- |
> | detik | menggenggam, menarik, menimbang muat atau tidak | barang di tangan |
> | menit | satu selaman: pilih ruangan, ambil, pulang | uang dan potongan denah |
> | hari | denah lengkap membuka bagian kapal yang lebih dalam | ruangan baru dengan aturan baru |
>
> **Pemain malas:** mengambil kerang di dekat permukaan terus. Harga kerang turun tiap kali dijual dan pulih besok, jadi cara itu cukup untuk makan, tidak cukup untuk maju. Tidak ada hukuman.
>
> **Dibuang:** senjata dan hiu. Bahayanya sudah ada di udara, dan pertarungan akan mengambil jatah tombol yang sama.

Cek hitungannya: 40 ÷ 4 = 10 detik, 40 ÷ 2,5 = 16 detik. Angka peringatan mengikuti dari situ, jadi kalau kedalaman berubah, peringatannya ikut dihitung ulang.

## Yang sering salah

| Tanda | Sebab yang biasa | Perbaikan |
| --- | --- | --- |
| "seru tapi cepat bosan" | putaran menit selalu sama | tambah pilihan rute atau risiko, bukan jumlah barang |
| satu cara selalu menang | cara lain lebih mahal tanpa kelebihan | besarkan kelebihan tiap cara, lalu beri kekurangan yang terasa |
| pemain mengumpulkan sesuatu tanpa tahu untuk apa | rantainya putus | perlihatkan benda yang bisa dibuat sebelum bahannya dikumpulkan |
| mekanik andalan jarang dipakai | bisa dilewati | pastikan ia satu-satunya jawaban di sebagian keadaan |
| menambah tombol setiap ada ide | kata kerja yatim | cari guna baru untuk tombol yang sudah ada |

## Diterima kalau

- Kata kerja, ragu, dan tiga putarannya ada, dan tiap putaran memberi makan putaran di atasnya.
- Tiap angka awal punya alasan yang bisa dihitung ulang.
- Tiga cara malas sudah dijawab lewat hadiah.
- Ada daftar yang sengaja tidak dibuat.
- Kriteria uji untuk aksi intinya bisa dijawab ya atau tidak.
