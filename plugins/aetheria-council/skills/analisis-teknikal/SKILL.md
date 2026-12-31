---
name: analisis-teknikal
description: "Membaca grafik dengan urut: struktur, zona, momentum, lalu rencana jika-maka dengan batas salah dan hitungan peluang impas."
argument-hint: "[aset, kerangka waktu, gambar grafik atau datanya]"
disable-model-invocation: true
---

# Membaca grafik

Baca `{akar}/bersama/spesialis.md` dan `{akar}/skills/analisis/referensi/teknikal.md`. `{akar}` berarti `${CLAUDE_PLUGIN_ROOT}`. Bacaan yang ingin diuji ketepatannya dicatat lewat `prediksi.md` di folder yang sama. Aturan yang ingin dibuktikan dikerjakan `analisis-strategi`.

Grafik memberi tempat dan batas salah. Ia tidak memberi kepastian, dan laporan yang jujur menyebut kapan bacaannya batal.

## Yang perlu jelas dulu

- Aset, bursa, dan kerangka waktunya. Jam tutup lilin berbeda antar bursa.
- Yang diminta bacaan atau rencana. Kalau hanya "gimana chartnya", rencana tidak ditulis.
- Datanya: gambar, atau angka dari konektor. Dari gambar, levelnya perkiraan.

## Langkah

1. **Ambil harga** dari dua sumber, tulis jamnya, dan buang lilin yang belum tutup.
2. **Kerangka besar dulu**, lalu turun satu tingkat. Yang kecil tidak membatalkan yang besar.
3. **Struktur**: urutan puncak dan lembah, dengan angkanya.
4. **Zona**, paling banyak tiga, masing-masing berupa rentang dan alasan orang bereaksi di sana.
5. **Penguat atau peringatan**: satu momentum, satu volume. Bukan lima indikator dari harga yang sama.
6. **Dua skenario** jika-maka, termasuk yang tidak kamu suka.
7. **Batas salah** di tempat yang membatalkan alasannya, dengan ruang sekitar satu ATR.
8. **Hitung rasio dan peluang impasnya**, kalau rencana diminta. Rasio jelek berarti menunggu.
9. **Sebut yang di luar grafik**: rilis data, pembukaan token, rapat bank sentral.

## Contoh jadi

Aset X, harga 101,8 (karangan), harian, ATR 2,6.

> **Mingguan:** naik. Lembahnya 74, 83, 92, puncaknya 88, 97, 108.
>
> **Harian:** sedang turun di dalam kenaikan itu, dari 108. Belum ada lembah harian baru yang selesai.
>
> **Zona:**
> - 94 sampai 97: puncak mingguan lama (97) yang pernah jadi penahan, dan turun 61,8% dari gerak 92 ke 108 jatuh di 98,1, tepat di atasnya.
> - 106 sampai 108: puncak terakhir. Tempat orang yang terjebak ingin keluar.
>
> **Penguat:** volume turun selama harga turun, jadi belum ada yang buru-buru keluar. **Peringatan:** RSI harian membuat puncak lebih rendah di 108.
>
> **Jika** harian menyentuh 94 sampai 97 lalu tutup kembali di atas 99, struktur mingguannya masih utuh. **Jika** harian tutup di bawah 91,4, bacaan naik ini salah, dan 83 jadi tempat berikutnya yang dilihat orang.
>
> **Rencana, karena diminta (hipotetis):**
>
> | | Masuk | Batas salah | Sasaran | Rasio | Winrate impas |
> | --- | --- | --- | --- | --- | --- |
> | menunggu konfirmasi | 99,5 | 91,4 | 108 | 1,05 | 48,8% |
> | di dalam zona | 96,0 | 91,4 | 108 | 2,61 | 27,7% |
>
> Yang pertama lebih tenang dan hampir tidak menguntungkan. Yang kedua rasionya bagus dan lebih sering kena batas. Dua-duanya sebelum biaya.
>
> **Di luar grafik:** rilis inflasi hari Rabu. Zona mana pun bisa dilewati dalam satu menit.

## Yang sering salah

- **Menggambar garis sampai setuju dengan keinginan.** Tulis zona sebelum melihat harga sekarang.
- **Turun ke 5 menit** waktu bacaan hariannya batal.
- **Batas salah di angka rugi yang nyaman**, bukan di tempat yang membatalkan alasannya.
- **Istilah tanpa aturan.** "Order block" harus punya definisi yang bisa dihitung.
- **"Bandar memburu batas rugimu."** Itu cerita, bukan yang terukur.
- **Hanya satu skenario.**

## Diterima kalau

- Kerangka besar dibaca lebih dulu, dan tiap level punya alasan.
- Ada harga yang membatalkan bacaan ini.
- Paling banyak tiga zona dan tiga penguat.
- Rasio dan peluang impas dihitung kalau ada rencana.
- Waktu dan sumber harga ditulis. Tidak ada order yang dipasang dan tidak ada kata "pasti".
