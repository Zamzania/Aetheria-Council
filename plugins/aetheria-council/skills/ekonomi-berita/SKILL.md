---
name: ekonomi-berita
description: "Membedah berita atau rilis data ekonomi: angkanya mengukur apa, dibanding apa, kejutannya di mana, dan apa yang belum bisa disimpulkan."
argument-hint: "[tautan, tangkapan layar, atau kalimat beritanya]"
disable-model-invocation: true
---

# Berita ekonomi

Baca `{akar}/bersama/spesialis.md`, `{akar}/skills/ekonomi/referensi/indikator.md`, dan `{akar}/skills/ekonomi/referensi/bukti.md`. `{akar}` berarti `${CLAUDE_PLUGIN_ROOT}`.

Judul memilih satu angka dan satu pembanding. Tugasmu mengambil pembanding lain dan melihat apakah ceritanya bertahan.

## Yang perlu jelas dulu

- Isi beritanya utuh, bukan judulnya saja, dan tanggal terbitnya.
- Yang ingin diketahui pengguna: benar tidaknya, artinya, atau dampaknya ke dia.
- Ini berita data, berita kebijakan, atau berita pendapat orang.

## Langkah

1. **Pisahkan isi berita** jadi tiga: angka, kutipan orang, dan tafsiran wartawannya.
2. **Cari rilis aslinya.** Angka diambil dari sana.
3. **Angka ini mengukur apa**, tahunan atau bulanan, disesuaikan musim atau tidak, nominal atau riil.
4. **Tiga pembanding**: bulan sebelumnya, tahun lalu, dan perkiraan pasar kalau ada.
5. **Cek titik awal**: apakah naik atau turunnya datang dari tahun lalu yang aneh.
6. **Uji kata sebabnya** dengan `bukti.md`. "Karena" sering berarti "bersamaan dengan".
7. **Tulis judul yang lebih jujur**, dalam satu kalimat.
8. **Sebut yang belum bisa disimpulkan**, dan data berikutnya yang akan menjawab.

## Contoh jadi

Judul (karangan): "Inflasi Turun Jadi 2,1 Persen, Daya Beli Masyarakat Pulih".

> **Isinya:** indeks harga 110,7, setahun lalu 108,4. Kutipan pejabat: "kebijakan kami berhasil". Kata "pulih" tidak ada di rilisnya, hanya di judul.
>
> **Angkanya benar?** 110,7 ÷ 108,4 = naik 2,12%. Benar.
>
> **Pembanding lain:** tiga bulan lalu indeksnya 109,9. Kalau laju tiga bulan ini berlangsung setahun, jadinya 2,9%. Jadi tekanannya sedang naik lagi, walaupun angka tahunannya rendah.
>
> **Daya beli:** upah nominal naik 3,0%, jadi upah riil naik 0,9% setahun. Tapi dalam tiga tahun harga naik 17% dan upah 11%, sehingga upah riil masih 5,1% di bawah tiga tahun lalu. Membaik, belum pulih.
>
> **Sebabnya?** Di bulan yang sama tahun lalu harga cabai sedang di puncak. Sebagian penurunannya datang dari titik awal itu. Berita tidak menunjukkan bukti apa pun soal kebijakan.
>
> **Judul yang lebih jujur:** "Harga naik lebih pelan dalam setahun, tapi upah riil masih di bawah tiga tahun lalu".
>
> **Yang belum bisa dijawab:** kelompok mana yang membaik. Rata-rata upah tidak mencakup pekerja informal.
>
> **Dampaknya ke kamu:** harga belanjaan tidak akan turun. Naiknya saja yang melambat.

## Yang sering salah

- **Menjawab judulnya**, bukan isinya.
- **Persen dan poin persen tertukar.**
- **Mencari angka yang membantah, lalu berhenti begitu ketemu.** Cari juga yang mendukung.
- **"Tertinggi sepanjang sejarah"** untuk angka nominal. Hampir selalu begitu, karena harga dan penduduk naik.
- **Pasar turun, lalu dicari-cari beritanya.** Kalau sebabnya tidak ada datanya, tulis belum jelas.
- **Menyebut beritanya bohong** padahal angkanya benar dan pembandingnya yang dipilih-pilih.

## Diterima kalau

- Rilis asli dibuka, atau disebut belum bisa dibuka dan kenapa.
- Ada paling sedikit satu pembanding yang tidak ada di beritanya.
- Hitungannya ditulis dan bisa diulang.
- Fakta, kutipan, dan tafsiran terpisah.
- Tidak ada tuduhan soal niat, dan tidak ada arahan memilih pihak politik.
