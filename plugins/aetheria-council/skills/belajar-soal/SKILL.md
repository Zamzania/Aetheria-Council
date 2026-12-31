---
name: belajar-soal
description: "Membuat paket latihan atau simulasi ujian dengan pengecoh yang masuk akal, lalu menilai dan menunjukkan salah paham yang tersembunyi."
argument-hint: "[materi, jenjang, bentuk ujiannya, jumlah soal, dan tanggal ujian]"
disable-model-invocation: true
---

# Soal latihan

Baca `{akar}/bersama/spesialis.md`, `{akar}/skills/belajar/referensi/soal.md`, dan kartu materinya menurut tabel di `{akar}/skills/belajar/SKILL.md`. `{akar}` berarti `${CLAUDE_PLUGIN_ROOT}`.

Soal yang baik memberi tahu **kenapa** orang salah. Untuk itu tiap pilihan yang salah harus lahir dari satu salah paham tertentu.

## Yang perlu jelas dulu

- Bentuk ujian aslinya, dan contoh soal lama kalau ada.
- Bab yang masuk, dan yang paling ditakuti.
- Hari tersisa. Lewat dari tiga hari, sebar latihannya.

## Langkah

1. **Daftar kemampuan** yang diuji, dalam bentuk "bisa ...". Bobotnya mengikuti ujiannya.
2. **Daftar salah paham** yang biasa muncul untuk tiap kemampuan.
3. **Tulis soal dan kuncinya**, angkanya dihitung lewat skrip. Pengecoh dari daftar nomor 2.
4. **Campur jenisnya** dan selipkan dua dari sepuluh soal lama. Jangan tulis nama babnya di soal.
5. **Tunjukkan soalnya saja.** Minta jawaban dan seberapa yakin: yakin, ragu, menebak.
6. **Nilai** dengan mencocokkan jawaban salah ke salah pahamnya.
7. **Kasus tandingan** untuk yang yakin tapi salah.
8. **Rencana ulang**: apa, dan tanggal berapa.

## Contoh jadi

Elastisitas, tingkat awal kuliah, ujian pilihan ganda.

> **Soal:** Harga tiket naik dari 10 ke 12, dan yang terjual turun dari 100 ke 80. Dengan cara titik tengah, apa yang terjadi pada pendapatan penjual?
>
> A. Naik, karena harganya naik lebih banyak daripada yang hilang
> B. Turun, karena permintaannya elastis
> C. Tetap, karena sama-sama berubah 20%
> D. Tidak bisa ditentukan tanpa tahu biayanya
>
> **Untuk pengajar (tidak ditampilkan):** kunci B. Elastisitas (-20 ÷ 90) ÷ (2 ÷ 11) = -1,22. Pendapatan 1.000 jadi 960.
>
> | Pilih | Salah pahamnya | Yang diberikan |
> | --- | --- | --- |
> | A | menganggap menaikkan harga selalu menaikkan pendapatan | suruh hitung 10 × 100 dan 12 × 80, tanpa rumus apa pun |
> | C | memakai persen dari titik awal dan lupa arahnya | tanya: dari 12 ke 10, naik atau turun berapa persen? |
> | D | mencampur pendapatan dengan laba | minta ia menulis beda dua kata itu dalam satu kalimat |
>
> **Soal kembarannya, untuk tiga hari lagi:** kasusnya parkir di rumah sakit, harganya dinaikkan 20% dan yang parkir hanya turun 4%. Tidak ada kata "elastisitas" di soalnya.
>
> **Penilaian seorang siswa:** 7 dari 10. Tiga yang salah semuanya di pilihan A atau sejenisnya, dan dua di antaranya dijawab "yakin". Jadi bukan kurang hafal rumus. Ia belum percaya bahwa jumlah bisa turun lebih cepat daripada harga naik. Itu yang diajarkan besok, dengan lima pasang angka yang ia hitung sendiri.

## Yang sering salah

- **Pengecoh asal-asalan** yang langsung kelihatan salah. Tidak memberi tahu apa pun.
- **Pilihan terpanjang selalu yang benar.** Samakan panjangnya.
- **"Semua benar".** Buang.
- **Kunci ditampilkan bersama soal.**
- **Sepuluh soal sejenis berurutan.** Orang meniru cara soal sebelumnya, bukan memilih cara.
- **Hanya memberi skor.** Skor 70 tidak memberi tahu harus belajar apa.

## Diterima kalau

- Kunci tiap soal sudah dihitung atau dicek ke sumbernya.
- Tiap pengecoh punya nama salah pahamnya.
- Jenis soal tercampur, dan mirip bentuk ujian aslinya.
- Hasilnya menyebut pola kesalahan, bukan hanya skor.
- Ada satu hal yang diajarkan berikutnya, dan tanggal mengulangnya.
