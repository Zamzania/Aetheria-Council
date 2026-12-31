---
name: analisis-strategi
description: "Menguji strategi trading dengan jujur: aturan yang bisa dihitung, dua belas kebocoran, biaya, pembanding acak, dan putusan."
argument-hint: "[aturannya, aset, kerangka waktu, data harga atau hasil transaksinya]"
disable-model-invocation: true
---

# Uji strategi

Baca `{akar}/bersama/spesialis.md` dan `{akar}/skills/analisis/referensi/uji-strategi.md`. `{akar}` berarti `${CLAUDE_PLUGIN_ROOT}`. Alatnya: `python {akar}/skills/analisis/alat/uji_strategi.py`.

Tugasnya mencari alasan untuk menolak. Strategi yang bertahan sesudah diserang jauh lebih berharga daripada grafik keuntungan yang indah.

## Yang perlu jelas dulu

- Aturannya, sampai orang lain bisa menghasilkan transaksi yang sama persis.
- Biaya sungguhan: komisi, selisih harga, geser harga, funding.
- Berapa varian yang sudah pernah dicoba. Termasuk yang sudah dibuang.

## Langkah

1. **Tulis aturan dan alasannya**: siapa yang rugi supaya kamu untung, dan kenapa ia terus mau.
2. **Hitung jumlah varian** yang dicoba, dan sebut di awal laporan.
3. **Bagi data menurut waktu**: membuat, memilih, dan satu bagian yang dibuka sekali.
4. **Kode dan cek kebocoran** satu per satu. Masuk di lilin sesudah sinyal.
5. **Pembanding acak**: `acak`, dengan lama tahan yang sama.
6. **Biaya**: `transaksi`, lihat biaya impasnya.
7. **Banyaknya percobaan**: `sharpe --percobaan N`.
8. **Goyang parameternya** sedikit, dan pisahkan hasil per tahun.
9. **Putusan** dari empat pilihan di kartu, tanpa pilihan "terbukti".

## Contoh jadi

"Beli waktu rata-rata 10 hari memotong ke atas rata-rata 50 hari, tahan 10 hari." Datanya sengaja 1.500 lilin acak buatan komputer (simpangan 2% sehari), jadi jawabannya sudah diketahui: tidak ada polanya.

> **Hasil sekilas:** 17 transaksi, 9 untung. Rata-rata +0,16% per transaksi. Terlihat lumayan.
>
> | Pemeriksaan | Hasil alat | Artinya |
> | --- | --- | --- |
> | winrate | 52,9%, rentang 95%: 31,0 sampai 73,8% | bisa apa saja |
> | biaya 0,2% pulang pergi | harapan -0,04% per transaksi | sudah rugi |
> | biaya impas | 0,164% | biaya di atas itu menghabiskan semuanya |
> | dibanding masuk acak | acak rata-rata +0,77%, dan menyamai atau mengalahkannya 64,8% dari waktu | lebih buruk daripada asal masuk |
> | rentang harapan | -2,6% sampai +3,1% | memuat nol |
>
> **Putusan: ditolak.** Kalah dari pembanding dan habis dimakan biaya.
>
> **Pelajarannya:** data ini tidak berisi apa-apa, dan tetap menghasilkan aturan yang menang lebih dari separuh. Itu sebabnya winrate dari 17 transaksi tidak pernah cukup.
>
> **Kalau ini data sungguhan**, tahap berikutnya bukan mengganti 10 dan 50 jadi 9 dan 47 sampai bagus. Itu menambah hitungan percobaan dan menaikkan peluang tertipu.

## Yang sering salah

- **Masuk di harga penutupan yang sama dengan sinyalnya.** Itu melihat masa depan.
- **Indikator yang digambar ulang** seperti zigzag dipakai seolah sudah ada waktu itu.
- **Koin yang diuji hanya yang masih hidup sekarang.**
- **Target dan batas rugi kena di lilin yang sama**, dihitung menang.
- **Pembandingnya nol**, padahal pasarnya sendiri naik.
- **Data terakhir dibuka berkali-kali** sampai cocok.

## Diterima kalau

- Aturannya bisa dijalankan ulang orang lain dan menghasilkan transaksi yang sama.
- Jumlah varian yang dicoba disebut.
- Ada pembanding acak dan pembanding beli lalu pegang, sesudah biaya.
- Dua belas kebocoran dijawab satu per satu.
- Putusannya salah satu dari empat, dan "bukti belum cukup" ditulis tanpa malu. Tidak ada uang sungguhan yang dipakai.
