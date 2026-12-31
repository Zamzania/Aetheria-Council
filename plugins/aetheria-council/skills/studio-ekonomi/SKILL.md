---
name: studio-ekonomi
description: "Menyusun harga, hadiah, dan kemajuan dalam game lewat simulasi, supaya tidak macet dan tidak banjir uang."
argument-hint: "[mata uang, sumbernya, dan yang bisa dibeli, atau tabel yang sudah ada]"
disable-model-invocation: true
---

# Ekonomi dan kemajuan dalam game

Baca `{akar}/bersama/spesialis.md` dan bagian 4 dan 8 di `{akar}/skills/studio/referensi/desain-game.md`. `{akar}` berarti `${CLAUDE_PLUGIN_ROOT}`.

Yang disetel sebenarnya waktu, bukan harga. Pemain merasakan "lima menit lagi", bukan "1.200 koin".

## Yang perlu jelas dulu

- Berapa menit sampai barang pertama, berapa jam sampai isi utama habis, dan berapa lama satu sesi.
- Semua sumber dan penghabis tiap mata uang, termasuk hadiah harian, kode, dan jual beli antar pemain.
- Data pemain sungguhan kalau game-nya sudah jalan. Data mengalahkan simulasi.

## Langkah

1. **Tabel waktu dulu.** Untuk tiap tingkat, tulis berapa menit yang pantas. Awal pendek, lalu naik pelan. Baru harganya dihitung: harga = menit × penghasilan per menit di tingkat itu.
2. **Tiga pemain.** Santai (20 menit sehari, setengah penghasilan terbaik), rajin (dua jam), dan pemburu celah (selalu di sumber terbaik).
3. **Simulasikan** 1, 7, dan 30 hari dengan skrip kecil. Cari tiga hal: hari tanpa apa pun yang bisa dibeli, uang yang menumpuk tanpa guna, dan sumber yang mengalahkan semua sumber lain.
4. **Setiap sumber punya penghabis** yang disukai: gaya, kemudahan, ruang, percepatan. Penghabis yang terasa seperti denda membuat orang pergi.
5. **Undian.** Hitung harapan dan nasib terburuk. Peluang p berarti rata-rata 1 ÷ p percobaan, tapi satu dari dua puluh orang butuh sekitar 3 ÷ p. Pasang jaminan di sekitar 2 ÷ p.
6. **Perubahan pada game yang jalan**: jangan mengambil yang sudah dipunyai pemain. Ubah sumber ke depan, umumkan alasannya, dan simpan tabel lama.
7. Semua angka tinggal di satu tabel yang bisa diubah tanpa menyentuh kode.

## Contoh jadi

Alat dengan 15 tingkat. Harga mulai 100 dan naik 1,6 kali per tingkat. Penghasilan mulai 20 per menit dan naik 1,35 kali.

```python
total = 0
for n in range(1, 16):
    harga, per_menit = 100 * 1.6 ** (n - 1), 20 * 1.35 ** (n - 1)
    menit = harga / per_menit
    total += menit
    if n in (1, 5, 10, 15):
        print(n, round(harga), round(per_menit), round(menit, 1), round(total / 60, 1))
```

| Tingkat | Harga | Penghasilan per menit | Menit untuk tingkat ini | Jam sejak awal |
| --- | --- | --- | --- | --- |
| 1 | 100 | 20 | 5 | 0,1 |
| 5 | 655 | 66 | 9,9 | 0,6 |
| 10 | 6.872 | 298 | 23,1 | 2 |
| 15 | 72.058 | 1.336 | 53,9 | 5,3 |

> **Bacaannya:** pemain rajin selesai dalam tiga hari, terlalu cepat untuk game yang mau dimainkan sebulan. Pemain santai, dengan setengah penghasilan dan 20 menit sehari, butuh sekitar 32 hari, dan di tingkat 15 ia menunggu lima hari untuk satu barang. Dua masalah yang berlawanan, jadi menaikkan harga akan memperbaiki satu dan merusak yang lain.
>
> **Saran:** biarkan harga. Tambah jalur samping mulai tingkat 8 (hiasan dan ruang simpan) supaya pemain rajin punya tujuan lain, dan beri pesanan harian yang setara 15 menit kerja supaya pemain santai tidak tertinggal jauh.
>
> **Undian joran langka 2%:** rata-rata 50 kali, tapi satu dari dua puluh orang masih kosong sesudah sekitar 150 kali. Jaminan dipasang di percobaan ke-100.

Pelajaran dari angkanya: selisih kecil antara dua laju (1,6 dan 1,35) yang menentukan panjang game. Menit per tingkat naik 1,6 ÷ 1,35 = 1,185 kali.

## Yang sering salah

| Salah | Yang terjadi | Perbaikan |
| --- | --- | --- |
| harga ditebak satu per satu | ada tingkat yang lebih cepat dari tingkat sebelumnya | tulis menitnya, hitung harganya |
| hanya menguji pemain rajin | pemain santai berhenti di minggu kedua | tiga jenis pemain, selalu |
| hadiah harian lebih besar daripada bermain | orang masuk, ambil, keluar | hadiah harian paling banyak setara 15 sampai 20 menit main |
| rata-rata undian dipakai sebagai janji | satu dari dua puluh orang marah | sebut peluangnya, pasang jaminan |
| menambah nol di belakang setiap isi baru | angka lama tidak berarti | tambah jenis tujuan, bukan besarnya angka |

## Diterima kalau

- Ada tabel menit per tingkat, dan skrip simulasinya bisa dijalankan ulang.
- Tiga jenis pemain sudah dihitung untuk 1, 7, dan 30 hari.
- Tidak ada sumber yang lebih dari dua kali lebih baik daripada sumber lain di tingkat yang sama tanpa alasan.
- Peluang dan harga terlihat sebelum membeli. Aturan undian berbayar platformnya dicek hari ini.
