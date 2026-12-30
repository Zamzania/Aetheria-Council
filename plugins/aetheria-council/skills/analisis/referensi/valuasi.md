# Menaksir nilai

Harga adalah yang dibayar. Nilai adalah uang yang akan dihasilkan, ditimbang dengan waktu dan risikonya. Hasil valuasi selalu berupa rentang, dan gunanya mengetahui **apa yang harus benar** supaya harganya masuk akal.

## 1. Pilih cara menurut usahanya

| Usaha | Cara utama | Pembanding | Jangan |
| --- | --- | --- | --- |
| mapan, arus kasnya stabil | DCF | EV/EBIT, P/E | memakai pertumbuhan tahun terbaiknya |
| tumbuh cepat, belum untung | cerita jadi angka: ukuran pasar, pangsa, margin saat matang, modal yang dibutuhkan, peluang gagal | EV/penjualan perusahaan yang sudah matang | P/E |
| bank dan asuransi | P/B dibanding ROE, atau diskonto dividen | P/E | DCF arus kas bebas, karena utang adalah bahan bakunya |
| siklus: tambang, kapal, semen | laba di tengah siklus | P/B, biaya penggantian | P/E rendah di puncak siklus, yang tampak murah padahal tidak |
| kelompok usaha | jumlah tiap bagian, dikurangi utang induk | potongan harga yang lazim | satu kelipatan untuk semuanya |
| properti dan pemilik aset | nilai aset bersih | hasil sewa | nilai buku lama |
| tertekan | nilai kalau dijual dan urutan siapa dibayar dulu | | menganggap usahanya pasti berlanjut |

Pakai dua cara yang berbeda. Kalau hasilnya berjauhan, selisihnya adalah pertanyaan terpentingmu.

## 2. DCF selangkah demi selangkah

1. **Arus kas bebas** hari ini, dibersihkan dari yang sekali saja.
2. **Pertumbuhan** beberapa tahun ke depan, dari sebab yang bisa disebut: berapa pembeli, berapa harga. Tumbuh butuh modal: pertumbuhan ≈ ROIC × porsi yang ditanam kembali.
3. **Tingkat diskonto** = hasil bebas risiko + premi untuk risikonya, dalam **mata uang yang sama** dengan arus kasnya. Arus kas rupiah didiskonto dengan tingkat rupiah.
4. **Nilai sesudah tahun terakhir** = arus kas tahun berikutnya ÷ (diskonto − pertumbuhan terminal). Pertumbuhan terminal tidak boleh di atas pertumbuhan nominal ekonominya, karena perusahaan itu akhirnya akan lebih besar daripada negaranya.
5. Kurangi utang bersih dan hak minoritas, bagi dengan jumlah saham **sesudah** opsi dan konversi.

```
python {akar}/skills/analisis/alat/nilai_saham.py dcf nilai.json
```

Skrip itu memberi tiga skenario, tabel kalau asumsinya digeser, porsi nilai dari masa jauh, dan **DCF terbalik**: pertumbuhan berapa yang sudah dihitung harga sekarang.

DCF terbalik biasanya lebih berguna daripada DCF biasa. Contoh: "harga ini baru pas kalau arus kasnya tumbuh 10,6% per tahun selama lima tahun, padahal sepuluh tahun terakhir ia hanya 6%". Kalimat itu bisa didebat dengan fakta.

## 3. Kelipatan

- **P/E** = harga ÷ laba per saham. Kebalikannya kira-kira imbal hasil laba. Rusak kalau labanya sekali saja, atau utangnya sangat berbeda.
- **EV/EBIT** dan **EV/EBITDA**: EV = nilai pasar saham + utang − kas + minoritas. Adil untuk membandingkan perusahaan dengan utang berbeda. EBITDA melupakan bahwa mesin harus diganti.
- **P/B** wajar ≈ (ROE − g) ÷ (biaya ekuitas − g). Bank dengan ROE di bawah biaya modalnya memang pantas di bawah nilai buku.
- **PEG** hanya sapuan kasar, dan tidak melihat risiko atau modal yang dibutuhkan.

Kelipatan rendah bisa berarti murah, atau pasar tahu sesuatu. Pembandingnya harus mirip dalam pertumbuhan, margin, risiko, dan negara. Tulis kenapa ia dipilih.

## 4. Asumsi diberi label

| Asumsi | Angka | Jenis | Dasar | Kalau meleset |
| --- | --- | --- | --- | --- |

Jenisnya: **fakta** (dari laporan), **perkiraan** (dari panduan atau analis, dengan tanggalnya), **tebakan** (milikmu). Yang jenisnya tebakan dan pengaruhnya besar masuk tabel pergeseran.

## 5. Tesis yang bisa salah

Tulis dua sampai empat tiang yang menopang nilainya. Untuk tiap tiang: angka yang dipantau, seberapa sering, dan angka berapa yang meruntuhkannya. Lalu tulis kasus melawan dirimu sendiri dengan sungguh-sungguh, seperti ditulis orang yang menjual sahamnya kepadamu.

Harga turun bukan bukti tesisnya salah, dan harga naik bukan bukti benar. Yang membuktikan adalah angka di tiangnya.

## 6. Kesalahan yang sering

- Menyetel asumsi sampai hasilnya cocok dengan harga yang diinginkan.
- Menghitung sampai dua desimal dari tebakan yang rentangnya puluhan persen.
- Menaikkan diskonto untuk risiko yang sebenarnya bisa ditulis sebagai skenario, sehingga dihitung dua kali.
- Mencampur arus kas dalam rupiah dengan suku bunga dolar.
- Lupa pengenceran saham.
- "Diskon 60% dari harga tertinggi" dipakai sebagai alasan murah.

Tulis rentang dan syaratnya. Tidak ada target harga tunggal dan tidak ada ajakan membeli.
