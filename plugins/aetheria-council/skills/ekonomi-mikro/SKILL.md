---
name: ekonomi-mikro
description: "Membedah satu pasar: siapa yang mengubah harga, seberapa peka pembelinya, siapa menanggung pajak, dan strategi penjualnya."
argument-hint: "[pasar atau barangnya, kejadiannya, dan angka yang kamu punya]"
disable-model-invocation: true
---

# Ekonomi mikro satu pasar

Baca `{akar}/bersama/spesialis.md` dan `{akar}/skills/ekonomi/referensi/mikro.md`. `{akar}` berarti `${CLAUDE_PLUGIN_ROOT}`. Alat hitung dan grafiknya: `python {akar}/skills/ekonomi/alat/kurva.py`. Untuk soal kuliah, hitung sampai selesai lalu jelaskan langkahnya.

Hampir semua pertanyaan mikro selesai kalau tiga hal jelas: pasarnya yang mana, apa yang berubah, dan siapa yang bisa menghindar.

## Yang perlu jelas dulu

- Batas pasarnya: barang apa, di mana, dan apa penggantinya.
- Yang berubah harga barang itu sendiri, atau hal lain di sekitarnya.
- Mau memahami, mengerjakan soal, atau menentukan harga usaha.

## Langkah

1. **Gambar batas pasar** dan sebut dua pengganti terdekat.
2. **Lihat harga dan jumlah bersama-sama**, lalu tentukan kurva yang bergeser.
3. **Seberapa peka**: elastisitas dari penelitian, dari data penjualan, atau kisaran yang masuk akal.
4. **Hitung keadaan sebelum dan sesudah** lewat `kurva.py`.
5. **Siapa menanggung**: pembeli, penjual, pekerja, pemasok, kas negara.
6. **Struktur pasarnya**: apakah penjual bisa menentukan harga, dan kenapa lawan tidak masuk.
7. **Kalau lawan ikut menjawab**, buat tabel hasil dan cari keseimbangannya.
8. **Ubah asumsinya**: elastisitas rendah dan tinggi, jangka pendek dan panjang.

## Contoh jadi

"Harga beras di kota ini mau ditahan. Lebih baik harga tertinggi atau subsidi?" Garis lurus untuk belajar, harga dalam ribu rupiah: permintaan 180 - 6P, penawaran -20 + 4P (karangan).

> **Awal:** harga 20, jumlah 60. Elastisitas permintaan -2,00, penawaran 1,33.
>
> | | Harga tertinggi 16 | Subsidi 5 per satuan |
> | --- | --- | --- |
> | dibayar pembeli | 16, kalau kebagian | 18 |
> | diterima penjual | 16 | 23 |
> | jumlah terjual | 44, padahal dicari 84 | 72 |
> | uang negara | 0, ditambah pengawasan | 360 |
> | surplus pembeli (awal 300) | 455, terbagi tidak rata | 432 |
> | surplus penjual (awal 450) | 242 | 648 |
> | kerugian bersih | 53 | 30 |
>
> **Yang tidak terlihat di tabel:** pada harga tertinggi, 40 satuan yang dicari tidak ada. Angka surplus 455 menganggap beras jatuh ke orang yang paling membutuhkan. Kenyataannya jatuh ke yang antre paling pagi atau punya kenalan.
>
> **Subsidinya untuk siapa:** dari 360 uang negara, pembeli mendapat tambahan 132 (37%), penjual 198 (55%), dan 30 hilang. Penjual lebih banyak menikmati karena pembelinya lebih peka: porsi pembeli = 1,33 ÷ (1,33 + 2,00) = 40% dari tiap rupiah subsidi per satuan.
>
> **Pilihan ketiga:** uang tunai 360 langsung ke rumah tangga termiskin. Harga pasar tidak dirusak, dan bagian yang sampai lebih besar. Syaratnya data penerimanya benar.
>
> **Kalau asumsinya diubah:** beras biasanya jauh lebih tidak peka daripada -2. Dengan elastisitas -0,3, porsi pembeli dari subsidi naik jadi sekitar 82%. Jadi angka elastisitas itu yang harus dicari dulu sebelum memilih.

## Yang sering salah

- **"Harga naik karena penjual serakah."** Penjual selalu ingin lebih. Apa yang berubah sekarang?
- **Gerak di sepanjang kurva dicampur dengan geseran kurva.**
- **Menghitung pajak ditanggung siapa dari undang-undangnya.**
- **Pasar digambar terlalu sempit**, lalu semua orang tampak monopoli.
- **Memakai garis lurus contoh sebagai data nyata.**
- **"Efisien" ditulis seolah sama dengan "adil".**

## Diterima kalau

- Pasar, pengganti, dan yang berubah disebut di awal.
- Angkanya keluar dari alat, dan rumusnya bisa diikuti.
- Ada hasil untuk elastisitas rendah dan tinggi.
- Disebut siapa untung, siapa menanggung, dan siapa yang tidak kebagian.
- Data nyata bersumber, dan angka contoh disebut contoh.
