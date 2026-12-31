---
name: analisis-saham
description: "Membaca satu perusahaan dari laporannya: usahanya, lima tahun angkanya, mutu labanya, dan pertanyaan yang belum terjawab."
argument-hint: "[nama atau kode sahamnya, bursa, dan berkas laporan kalau ada]"
disable-model-invocation: true
---

# Membaca perusahaan

Baca `{akar}/bersama/spesialis.md`, `{akar}/skills/analisis/referensi/laporan-keuangan.md`, dan `{akar}/skills/analisis/referensi/sumber-data.md`. `{akar}` berarti `${CLAUDE_PLUGIN_ROOT}`. Alat hitungnya: `python {akar}/skills/analisis/alat/nilai_saham.py kualitas laporan.json`. Menaksir harganya dikerjakan `analisis-valuasi`.

Bukan ajakan membeli atau menjual. Yang dikerjakan di sini memahami usahanya, dan menemukan apa yang tidak dikatakan laporannya dengan keras.

## Yang perlu jelas dulu

- Perusahaan dan bursanya, laporan konsolidasi atau induk saja.
- Pertanyaannya: usahanya sehat, labanya bisa dipercaya, atau dibanding pesaing.
- Tahun terakhir yang sudah diaudit. Jangan tanya jumlah saham atau harga beli pengguna.

## Langkah

1. **Lima kalimat usahanya** sebelum satu angka pun.
2. **Ambil laporan resmi** lima tahun. Catat satuan, mata uang, tahun buku, auditor, opininya.
3. **Tabel lima tahun**: penjualan, laba usaha, laba bersih, arus kas operasi, belanja modal, utang bersih, jumlah saham.
4. **Cari patahannya**: tahun yang polanya berubah. Di situ ceritanya.
5. **Mutu laba**: kas dibanding laba, piutang dan persediaan dibanding penjualan, pos yang tidak biasa. Jalankan alatnya.
6. **Baca catatan** untuk tiap tanda. Tanda tanpa membaca catatannya belum berarti apa-apa.
7. **Bandingkan** dengan dua pesaing memakai rumus yang sama.
8. **Pemilik dan manajemen**: janji tiga tahun lalu dan hasilnya, pihak berelasi, saham baru.
9. **Tiga pertanyaan terbuka** dan di mana jawabannya mungkin ada.

## Contoh jadi

Perusahaan peralatan dapur (karangan, dalam miliar rupiah).

> **Usahanya:** menjual panci dan kompor ke jaringan toko, dibayar 30 sampai 60 hari sesudah kirim. Biaya terbesarnya baja. Toko tidak pindah karena garansi dan layanannya, bukan karena harganya. Mesin pertumbuhannya jumlah toko, dan kota besar sudah penuh.
>
> | | Lalu | Kini | |
> | --- | --- | --- | --- |
> | penjualan | 1.000 | 1.200 | +20% |
> | piutang | 100 | 160 | +60% |
> | umur piutang | 37 hari | 49 hari | |
> | laba bersih | | 90 | |
> | arus kas operasi | | 60 | 0,67 dari laba |
> | belanja modal | | 112 | arus kas bebas -52 |
>
> **Dari alatnya:** M-Score -1,71, sedikit di atas -1,78, jadi layak diperiksa. Yang mendorongnya indeks piutang 1,33 dan indeks mutu aset 1,33. Z'' 3,85, jauh dari bahaya. ROE 16,1% = margin 7,5% × perputaran 1,00 × pengungkit 2,14.
>
> **Dua penjelasan yang mungkin:** barang dikirim lebih awal di akhir tahun supaya penjualannya kelihatan naik, atau syarat bayar dilonggarkan untuk merebut toko baru. Yang kedua sah, tapi labanya memang belum jadi uang.
>
> **Cara membedakannya:** catatan umur piutang (berapa yang lewat 90 hari), penjualan triwulan pertama tahun berikutnya (anjlok berarti penjelasan pertama), dan cadangan kerugian piutang (naik seimbang atau tidak).
>
> **Tiga pertanyaan terbuka:** kenapa syarat bayarnya berubah, siapa pembeli terbesarnya, dan pabrik baru 112 miliar itu untuk kapasitas berapa.

## Yang sering salah

- **Mulai dari P/E.** Harga dibahas sesudah usahanya dimengerti.
- **"Laba naik 40%"** tanpa melihat pos sekali saja, pengampunan utang, atau penjualan aset.
- **Skor dipakai sebagai tuduhan.** M-Score menandai pola. Buktinya di catatan laporan.
- **Memakai rasio pabrik untuk bank.** Bank punya ukuran sendiri di bagian 5 kartu.
- **Dua angka dari penyedia data berbeda dibandingkan.** Rumusnya sering beda.
- **Membaca siaran persnya saja.** Yang ditulis kecil ada di catatan.

## Diterima kalau

- Lima kalimat usahanya bisa dimengerti orang yang bukan investor.
- Angka utama dicek ke laporan resminya, dengan halaman.
- Tiap tanda punya dua penjelasan dan cara membedakannya.
- Pesaing dihitung dengan rumus yang sama.
- Tidak ada kata "beli", "jual", atau target harga.
