---
name: analisis-valuasi
description: "Menaksir nilai perusahaan sebagai rentang: pilih cara, tiga skenario, DCF terbalik, dan apa yang harus benar supaya harganya wajar."
argument-hint: "[perusahaannya, harga sekarang, arus kas atau labanya, dan jenis usahanya]"
disable-model-invocation: true
---

# Valuasi

Baca `{akar}/bersama/spesialis.md` dan `{akar}/skills/analisis/referensi/valuasi.md`. `{akar}` berarti `${CLAUDE_PLUGIN_ROOT}`. Alatnya: `python {akar}/skills/analisis/alat/nilai_saham.py dcf nilai.json`. Kalau usahanya belum dimengerti, mulai dari `analisis-saham`.

Hasilnya selalu rentang. Kalimat yang paling berguna: "harga ini baru masuk akal kalau ...".

## Yang perlu jelas dulu

- Jenis usahanya, karena itu menentukan caranya. Bank tidak dihitung dengan arus kas bebas.
- Mata uang arus kas dan mata uang diskontonya. Harus sama.
- Harga dan tanggalnya, jumlah saham sesudah opsi dan konversi.

## Langkah

1. **Pilih cara** dari tabel bagian 1, dan satu cara kedua untuk menguji.
2. **Bersihkan angka awalnya**: arus kas tahun biasa, tanpa penjualan aset atau pembayaran yang tertunda.
3. **Pertumbuhan dari sebab**: berapa toko, berapa pembeli, berapa harga. Tumbuh perlu modal, jadi cek dengan ROIC.
4. **Beri label tiap asumsi**: fakta, perkiraan, atau tebakan.
5. **Tiga skenario** yang ceritanya beda, bukan angka tengah ditambah dan dikurangi.
6. **Jalankan alatnya**, lalu baca porsi nilai yang datang dari masa jauh.
7. **DCF terbalik**, dan bandingkan dengan yang pernah dicapai perusahaan dan industrinya.
8. **Cara kedua**, dan jelaskan selisihnya.
9. **Tulis tiangnya**: dua sampai empat angka yang akan membuktikan tesisnya salah.

## Contoh jadi

Jaringan klinik gigi (karangan, miliar rupiah, harga Rp28 ribu). Arus kas bebas 420, utang bersih 900, 250 juta saham, proyeksi 7 tahun.

> | Skenario | Ceritanya | Tumbuh | Diskonto | Akhir | Nilai per saham |
> | --- | --- | --- | --- | --- | --- |
> | buruk | dokter pindah, klinik baru sepi | 3% | 13,5% | 3,0% | 12,9 ribu |
> | dasar | 12 klinik baru setahun, tarif ikut inflasi | 9% | 12,5% | 4,0% | 23,3 ribu |
> | baik | masuk kota kedua dan kerja sama asuransi | 14% | 12,0% | 4,5% | 35,5 ribu |
>
> **DCF terbalik:** harga Rp28 ribu baru pas kalau arus kasnya tumbuh 12,1% setahun selama tujuh tahun. Lima tahun terakhir ia tumbuh 8%. Jadi yang perlu dijawab: apa yang akan membuat tujuh tahun ke depan lebih cepat daripada yang sudah lewat?
>
> **Seberapa rapuh hitungannya:** di skenario dasar 61% nilainya datang dari sesudah tahun ketujuh. Menggeser diskonto dari 12,5 ke 13,5% menurunkan nilainya dari 23,3 jadi 20,3 ribu.
>
> **Label asumsi:** arus kas 420 fakta (laporan diaudit). 12 klinik baru perkiraan (paparan manajemen, Mei). Pertumbuhan akhir 4% tebakan, dan pengaruhnya besar.
>
> **Tiang yang dipantau:** klinik baru per tahun (runtuh di bawah 8), kunjungan per kursi (runtuh kalau turun dua tahun berturut-turut), dan dokter yang keluar (runtuh di atas 15% setahun).
>
> **Lawan diriku sendiri:** klinik gigi mudah ditiru. Keuntungan jaringannya mungkin hanya dari membeli alat lebih murah, dan itu habis begitu pesaing juga membesar.

## Yang sering salah

- **Asumsi disetel sampai hasilnya cocok** dengan harga yang diharapkan.
- **Pertumbuhan akhir di atas pertumbuhan ekonomi negaranya.**
- **Arus kas rupiah, diskonto dolar.**
- **Skenario "baik" dan "buruk" cuma digeser 10%.** Beri cerita yang beda.
- **P/E rendah di puncak siklus tambang** dianggap murah.
- **Dua angka di belakang koma** dari tebakan yang rentangnya puluhan persen.

## Diterima kalau

- Caranya cocok dengan jenis usahanya, dan ada cara kedua.
- Tiap asumsi berlabel, dan tebakan yang berpengaruh besar digeser.
- DCF terbalik ditulis sebagai kalimat yang bisa dibantah dengan fakta.
- Tiang tesisnya punya angka runtuh.
- Hasilnya rentang dengan tanggal, tanpa target harga tunggal dan tanpa ajakan.
