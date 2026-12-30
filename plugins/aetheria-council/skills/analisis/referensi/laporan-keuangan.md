# Membaca perusahaan dari laporannya

## 1. Mulai dari usahanya

Sebelum angka, jawab dalam lima kalimat: menjual apa, kepada siapa, dibayar bagaimana (sekali, langganan, komisi), biaya terbesarnya apa, dan kenapa pembeli tidak pindah ke yang lain. Kalau belum bisa dijawab, angkanya belum akan berarti.

Lalu cari satu mesin pertumbuhan yang paling dulu habis: jumlah pembeli, harga, toko baru, atau pangsa pasar.

## 2. Tiga laporan, satu cerita

| Laporan | Menjawab | Kaitannya |
| --- | --- | --- |
| laba rugi | untung berapa selama setahun | laba bersih masuk ke saldo laba di neraca |
| neraca | punya apa dan berutang apa di satu tanggal | aset = liabilitas + ekuitas |
| arus kas | uangnya datang dan pergi ke mana | perubahan kas cocok dengan kas di neraca |

Laba adalah pendapat, karena memuat taksiran: umur mesin, piutang yang tak tertagih, nilai persediaan. Kas lebih sulit dibentuk, walaupun waktunya bisa digeser.

Urutan baca yang cepat: opini auditor, catatan kebijakan akuntansi yang berubah, arus kas, neraca, baru laba rugi. Pakai paling sedikit lima tahun, dan laporan yang sudah diaudit kalau ada.

## 3. Rasio yang cukup

| Rasio | Rumus | Artinya |
| --- | --- | --- |
| margin kotor, usaha, bersih | laba ÷ penjualan di tiap tingkat | kuasa harga, lalu disiplin biaya, lalu bunga dan pajak |
| ROE | laba bersih ÷ ekuitas = margin × perputaran aset × pengungkit | naik karena utang berbeda dari naik karena usahanya membaik |
| ROIC | laba usaha sesudah pajak ÷ (ekuitas + utang berbunga − kas yang menganggur) | nilai bertambah hanya kalau di atas biaya modal. Pakai rumus yang sama untuk semua tahun dan pesaing |
| arus kas bebas | arus kas operasi − belanja modal | yang bisa dibagi atau dipakai melunasi utang |
| konversi kas | arus kas operasi ÷ laba bersih | lama di bawah 0,8 berarti laba belum jadi uang |
| utang bersih ÷ EBITDA | | berapa tahun melunasi. Batas wajarnya tergantung kestabilan usahanya |
| penutup bunga | laba usaha ÷ beban bunga | di bawah 2 rapuh kalau bunga naik |
| lancar | aset lancar ÷ utang lancar | lihat isinya, persediaan mati juga dihitung aset |

Bandingkan dengan tiga hal: dirinya sendiri lima tahun, pesaing dekat, dan biaya modalnya. Angka tunggal tidak berarti.

## 4. Tanda laba yang rapuh

- laba naik, arus kas operasi datar atau turun
- piutang atau persediaan tumbuh lebih cepat daripada penjualan, dua tahun berturut-turut
- pendapatan "lain-lain" atau penilaian ulang aset menyumbang lebih dari seperlima laba
- biaya yang dijadikan aset makin besar
- transaksi besar dengan pihak berelasi, piutang ke pemilik, penjualan di minggu terakhir tahun buku
- jumlah saham bertambah terus, kompensasi berbasis saham besar, laba "disesuaikan" jauh di atas laba resmi
- auditor diganti, laporan terlambat, opini selain wajar tanpa pengecualian
- umur penyusutan diperpanjang di tahun yang sulit

Hitung lewat skrip:

```
python {akar}/skills/analisis/alat/nilai_saham.py kualitas laporan.json
```

`contoh` di alat itu menulis berkas contohnya. Hasilnya memuat dua skor yang terkenal:

- **M-Score Beneish**: delapan perbandingan antara tahun ini dan tahun lalu. Di atas −1,78 berarti polanya mirip perusahaan yang pernah merekayasa laba. Banyak perusahaan yang tumbuh cepat juga kena, jadi itu alasan membaca catatan, bukan tuduhan.
- **Z'' Altman**: modal kerja, laba ditahan, laba usaha, dan ekuitas. Di bawah 1,1 daerah bahaya, di atas 2,6 aman, untuk perusahaan yang bukan pabrik dan pasar berkembang.

Keduanya tidak berlaku untuk bank, asuransi, dan perusahaan pembiayaan.

## 5. Yang berbeda per jenis usaha

| Jenis | Lihat |
| --- | --- |
| bank | margin bunga bersih, kredit bermasalah dan cadangannya, biaya terhadap pendapatan, rasio modal, porsi dana murah |
| asuransi | klaim dan biaya terhadap premi, hasil investasi |
| tambang dan komoditas | biaya per ton, cadangan dan umurnya, laba di harga tengah siklus, bukan di puncak |
| properti | penjualan awal, persediaan lahan, utang jatuh tempo, uang muka pelanggan |
| ritel | penjualan toko yang sama, perputaran persediaan, sewa |
| teknologi berlangganan | pelanggan yang bertahan, biaya mendapat pelanggan, arus kas sesudah kompensasi saham |
| induk usaha | arus dividen dari anak, utang di induk, porsi pemegang saham minoritas |

## 6. Manajemen dan pemilik

Siapa pengendalinya, berapa porsinya, dan apakah untungnya datang dari dividen yang juga diterima pemegang saham kecil. Bandingkan janji di laporan tahunan tiga tahun lalu dengan hasilnya. Baca alasan tiap penerbitan saham baru.

## 7. Sumber

Laporan resmi dari situs perusahaan, bursa (idx.co.id untuk Indonesia), atau regulator (SEC EDGAR untuk Amerika). Konektor data keuangan dipakai untuk mempercepat, dan angka yang menentukan dicek ke laporannya. Catat: konsolidasi atau induk saja, mata uang, satuan, tahun buku, dan sudah diaudit atau belum.

## 8. Hasil

1. Usahanya dalam lima kalimat.
2. Tabel lima tahun: penjualan, laba usaha, laba bersih, arus kas bebas, ROIC, utang bersih, jumlah saham.
3. Apa yang menggerakkan perubahannya.
4. Mutu labanya, dengan tanda dan penjelasannya.
5. Tiga pertanyaan yang belum terjawab, dan di mana jawabannya mungkin ada.
