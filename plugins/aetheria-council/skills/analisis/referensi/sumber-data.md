# Sumber data

## 1. Urutan

1. Skill metode atau konektor milik pengguna yang disebut di brief.
2. Konektor pasar yang tersambung di sesi ini. Cek dulu mana yang hidup.
3. API publik tanpa kunci milik bursa atau penyedia data.
4. Halaman resmi yang dibuka sekarang.

Cuplikan pencarian dan ingatan bukan sumber angka. Alat yang bisa menagih biaya tidak dipanggil tanpa izin.

Pembanding gratis untuk DeFi dan stablecoin (dibaca 29 Desember 2026, tanpa kunci):

- `https://api.llama.fi/v2/chains` nilai terkunci per jaringan
- `https://api.llama.fi/v2/historicalChainTvl/{jaringan}` riwayatnya
- `https://stablecoins.llama.fi/stablecoins` pasokan stablecoin
- `https://api.llama.fi/overview/dexs/{jaringan}` volume bursa terdesentralisasi

Peluang di pasar prediksi hanya menunjukkan apa yang dihargai pesertanya. Tulis volumenya, dan jangan dipakai sebagai ramalan.

## 2. Satu waktu

Semua analis memakai satu paket data. Tulis waktu ambil dalam UTC dan zona pengguna. Kalau lebih dari beberapa jam lewat sebelum laporan selesai, ambil ulang harga terakhir dan sebut perubahannya.

## 3. Naik ke analisis dalam

Mulai cepat. Naik ke dalam kalau salah satu terjadi:

- harga bergerak lebih dari 5% dalam 24 jam
- funding di luar ±0,05% per 8 jam
- volume lebih dari dua kali rata-rata 20 hari
- Fear & Greed di bawah 20 atau di atas 80
- ada berita besar soal regulasi, bursa, atau peretasan dalam 24 jam
- dua sumber harga berbeda mencolok

Ini ambang kerja, bukan sinyal. Ubah kalau aset atau pengguna punya kebiasaan lain.

## 4. Angka yang sering salah baca

| Angka | Jebakannya |
| --- | --- |
| arus ETF | terbit terlambat, dan hari terakhir sering belum lengkap |
| nilai terkunci | naik karena harga tokennya naik, bukan karena uang baru. Lihat juga dalam satuan token |
| open interest | dalam dolar ikut naik bersama harga. Lihat dalam koin |
| funding | bursa memakai selang 1, 4, atau 8 jam. Samakan dulu |
| rasio long dan short | jumlah akun berbeda dari jumlah uang |
| arus ke bursa | bisa perpindahan antardompet milik bursa sendiri |
| volume | volume bursa kecil bisa dibuat-buat |
| dominasi | berubah kalau stablecoin ikut dihitung |
| kapitalisasi | suplai beredar menurut siapa? |
| lilin berjalan | belum tutup, jadi belum mengonfirmasi apa pun |
| persen rugi dan untung | turun 50% butuh naik 100% untuk kembali |

Suasana pasar yang sangat takut atau sangat serakah bisa bertahan lama. Dia bukan sinyal beli atau jual sendirian.

## 5. Cocokkan

Harga dari dua sumber. Angka penting dari dua sumber yang tidak saling mengambil. Kalau berbeda, tulis dua-duanya dan alasannya kalau diketahui: pasangan berbeda, jam tutup berbeda, atau suplai dihitung lain.

## 6. Kalau gagal

Tulis apa yang gagal dan bagian mana dari laporan yang jadi lemah. Laporan dengan lubang yang diakui lebih berguna daripada laporan penuh dengan angka tebakan.
