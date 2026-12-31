---
name: ekonomi-makro
description: "Membaca keadaan ekonomi satu negara: jenis guncangan, jalur kebijakan, utang, dan apa yang mungkin terjadi berikutnya."
argument-hint: "[negara dan periodenya, atau pertanyaan makro yang ingin dijawab]"
disable-model-invocation: true
---

# Ekonomi makro satu negara

Baca `{akar}/bersama/spesialis.md`, `{akar}/skills/ekonomi/referensi/makro.md`, `indikator.md`, dan `data-ekonomi.md` di folder itu. Tambah `dunia.md` kalau kurs atau modal asing ikut bermain. `{akar}` berarti `${CLAUDE_PLUGIN_ROOT}`. Kalau yang diminta diajari, pakai `belajar`.

Satu angka makro hampir tidak berarti apa-apa. Yang bercerita adalah arah beberapa angka sekaligus, dan urutan kejadiannya.

## Yang perlu jelas dulu

- Pertanyaannya: menjelaskan yang sudah terjadi, menilai kebijakan, atau membayangkan yang akan datang.
- Negara, rentang waktu, dan pembandingnya.
- Untuk siapa: tugas kuliah, keputusan usaha, atau ingin paham.

## Langkah

1. **Ambil tujuh angka** dari penerbitnya, dengan arah tiga sampai lima tahun: pertumbuhan riil, inflasi total dan inti, bunga acuan, kurs, transaksi berjalan, keseimbangan fiskal, pekerjaan.
2. **Tentukan guncangannya** dari arah output dan harga (bagian 8 `makro.md`).
3. **Hitung yang riil**: bunga riil, upah riil, kurs riil. Angka nominal sering bercerita kebalikannya.
4. **Telusuri jalurnya**: siapa yang pertama kena, lewat saluran apa, jedanya berapa lama.
5. **Baca jawaban kebijakannya** dan batas yang mengikatnya: inflasi, kurs, utang, politik.
6. **Hitung arah utang** dengan rumus di kartu.
7. **Tulis dua cerita yang bersaing** dan data yang bisa membedakannya, dengan tanggal terbitnya.
8. **Sebut siapa menanggung** dan apa yang belum bisa dijawab.

## Contoh jadi

Negara N (angka karangan), pertanyaannya "kenapa bunga dinaikkan padahal ekonomi melambat?"

> | | Tahun lalu | Sekarang |
> | --- | --- | --- |
> | pertumbuhan riil | 4,8% | 2,1% |
> | inflasi, inti | 3,2%, 2,9% | 7,4%, 4,6% |
> | bunga acuan | 4,5% | 6,5% |
> | mata uang terhadap dolar | | melemah 12% |
> | transaksi berjalan per PDB | -1,2% | -3,1% |
> | utang pemerintah per PDB | 48% | |
>
> **Guncangannya:** output turun dan harga naik, jadi pasokan atau luar negeri, bukan permintaan yang berlebihan. Mata uang melemah dan defisit berjalan melebar menunjuk ke harga energi impor.
>
> **Bunga riilnya justru turun:** dari 4,5 dikurangi 3,2 = +1,3 jadi 6,5 dikurangi 7,4 = -0,9. Jadi bunganya naik, tetapi kebijakannya masih lebih longgar daripada tahun lalu.
>
> **Kenapa tetap dinaikkan:** inti sudah ikut naik dari 2,9 ke 4,6. Artinya kenaikan energi mulai menular ke barang lain dan ke harapan orang. Bunga tidak bisa menurunkan harga minyak, tapi bisa menahan penularannya dan kursnya.
>
> **Utang:** bunga rata-rata 7%, pertumbuhan nominal 9,5%, defisit primer 1,8%. Rasio berubah -1,10 + 1,8 = +0,70 poin. Kalau inflasi kembali tenang dan pertumbuhan nominal tinggal 6,1%, jadinya +0,41 + 1,8 = +2,21 poin per tahun. Inflasi sekarang sedang menolong rasionya, dan pertolongan itu akan hilang.
>
> **Cerita tandingan:** permintaan dari belanja pemerintah tahun lalu. Pembedanya upah dan impor barang modal. Kalau keduanya naik cepat, cerita ini lebih kuat. Data upah terbit bulan depan.
>
> **Yang menanggung:** rumah tangga miskin lewat energi dan pangan, lalu peminjam berbunga mengambang.

## Yang sering salah

- **Mulai dari kesimpulan politik**, lalu mencari angkanya.
- **"Inflasi turun" dibaca harga turun.**
- **Satu bulan jadi tren.** Lihat tiga bulan dan pengaruh musimnya.
- **Kurs jadi rapor ekonomi.** Cek mata uang tetangganya di waktu yang sama.
- **Lupa jeda.** Bunga yang naik bulan ini belum menjelaskan inflasi bulan ini.
- **Rasio dibaca tanpa penyebutnya.**

## Diterima kalau

- Tiap angka punya penerbit, periode, tanggal terbit, dan satuan.
- Guncangannya disebut dengan alasan dari arah output dan harga.
- Paling sedikit satu angka riil dihitung.
- Ada cerita tandingan dan data yang bisa memutuskannya.
- Perkiraan ditulis sebagai kisaran dengan syaratnya, bukan ramalan pasti.
