---
name: analisis-portofolio
description: "Memeriksa portofolio dalam persen: penyebab rugi yang sama, uji guncangan, biaya, dan aturan sendiri, tanpa menanyakan jumlah uang."
argument-hint: "[porsi tiap aset dalam persen, tujuannya, dan kapan uangnya dipakai]"
disable-model-invocation: true
---

# Memeriksa portofolio

Baca `{akar}/bersama/spesialis.md` dan `{akar}/skills/analisis/referensi/investasi.md`. `{akar}` berarti `${CLAUDE_PLUGIN_ROOT}`.

Yang diperiksa susunannya, bukan jumlahnya. Persentase sudah cukup. Keputusannya milik pengguna, dan untuk keputusan besar sarankan perencana berizin.

## Yang perlu jelas dulu

- Porsi dalam persen, tujuan tiap bagian, dan kapan dipakai.
- Dana darurat dan utang berbunga tinggi: sudah beres atau belum. Cukup ya atau tidak.
- Turun berapa persen yang pernah ia alami, dan apa yang ia lakukan waktu itu.

## Langkah

1. **Urutan dasarnya** dulu: bantalan, utang mahal, baru investasi.
2. **Cocokkan jangka**: uang yang dipakai dalam tiga tahun tidak bergantung pada aset yang bisa turun separuh.
3. **Kelompokkan menurut penyebab rugi**, bukan menurut nama.
4. **Buka bungkusnya**: isi reksa dana dan ETF, sepuluh teratasnya.
5. **Uji guncangan** dengan kejadian yang pernah terjadi, lalu hitung naik berapa persen untuk kembali.
6. **Biaya dan pajak** setahun, dan akibatnya dalam 20 tahun.
7. **Aturan sendiri**: kapan ditinjau, kapan diseimbangkan, apa yang membuatnya menjual.
8. **Tulis pilihan dan akibatnya**, dua atau tiga, tanpa memilihkan.

## Contoh jadi

Pengguna menulis: "40% saham teknologi Amerika, 25% kripto, 25% obligasi negara, 10% kas. Sebagian buat DP rumah dua tahun lagi." (Angka guncangannya anggapan untuk uji.)

> **Penyebab ruginya cuma satu setengah.** Saham teknologi dan kripto sama-sama jatuh waktu bunga naik dan uang longgar mengering. Jadi 65% bergantung pada hal yang mirip, walaupun namanya banyak.
>
> | Guncangan | Saham -50% | Kripto -75% | Obligasi -10% | Kas | Seluruhnya |
> | --- | --- | --- | --- | --- | --- |
> | sumbangan | -20,0 | -18,75 | -2,5 | 0 | **-41,25%** |
>
> Untuk kembali perlu naik 70%. Guncangan sebesar itu untuk masing-masing aset pernah terjadi.
>
> **Masalah yang paling mendesak bukan porsinya, tapi jangkanya.** Uang DP rumah dua tahun lagi tidak boleh ikut turun 41%. Berapa persen dari seluruhnya yang untuk DP? Itu satu-satunya angka yang perlu kamu jawab.
>
> **Pilihan, dengan akibatnya:**
> 1. Pisahkan porsi DP ke kas dan obligasi pendek sekarang. Akibatnya: kalau pasar naik, bagian itu ketinggalan.
> 2. Pindahkan bertahap selama enam bulan. Akibatnya: penyesalan lebih kecil, risikonya masih ada di tengah jalan.
> 3. Biarkan, dan siap menunda rumahnya kalau turun. Akibatnya sudah tertulis di tabel.
>
> **Aturan yang disarankan ditulis sekarang, waktu tenang:** ditinjau tiap Januari, diseimbangkan kalau satu bagian meleset 10 poin, dan tidak ada keputusan di hari yang turunnya lebih dari 5%.

## Yang sering salah

- **Sepuluh nama disebut menyebar.** Sepuluh koin adalah satu taruhan.
- **Korelasi dari tahun yang tenang.** Lihat bulan-bulan terburuknya.
- **Menanyakan jumlah uang.** Tidak perlu, dan jangan dicatat.
- **Menyusunkan porsi ideal** untuk orang yang keadaannya tidak kamu tahu.
- **Dana 1% setahun dianggap kecil.** Dalam 30 tahun sekitar seperempat hasil akhirnya.
- **Menyuruh jual.** Tulis pilihan dan akibatnya.

## Diterima kalau

- Tidak ada nominal, harga beli, atau nomor akun yang ditanya atau ditulis.
- Aset dikelompokkan menurut penyebab ruginya.
- Uji guncangan dihitung, dengan persen untuk kembali.
- Uang berjangka pendek dipisahkan dalam pembahasannya.
- Pilihannya punya akibat masing-masing, dan yang memutuskan pengguna.
