---
name: desain-kritik
description: "Menilai desain yang sudah jadi (logo, poster, web, slide, 3D) dan memberi tiga perbaikan berukuran, bukan pendapat."
argument-hint: "[gambar, tautan, atau berkasnya, dan tujuannya]"
disable-model-invocation: true
---

# Kritik desain

Baca `{akar}/bersama/spesialis.md`, `{akar}/skills/desain/referensi/rubrik.md`, dan `{akar}/skills/manusiawi/referensi/visual.md` (atau `3d.md` untuk 3D). `{akar}` berarti `${CLAUDE_PLUGIN_ROOT}`.

Kritik berguna kalau pembuatnya tahu besok pagi harus mengubah apa. "Kurang seimbang" belum berguna.

## Yang perlu jelas dulu

- Tujuannya, siapa yang melihat, dan di mana. Tanpa itu yang keluar hanya selera.
- Tahapnya: masih sketsa atau tinggal dicetak. Sketsa dinilai gagasannya, bukan kerapiannya.
- Apa yang tidak boleh diubah.

## Langkah

1. **Lihat dulu tanpa membaca penjelasannya**, tiga detik, di ukuran pakai. Tulis apa yang terbaca. Ini hanya bisa dilakukan sekali.
2. **Baru baca tujuannya**, dan bandingkan dengan catatan tadi. Selisihnya sering jadi masalah terbesar.
3. **Ukur yang bisa diukur**: kontras (`cek_warna.py`), ukuran huruf terhadap jarak, tepi yang tidak sejajar, 360 piksel, `cek_glb.py`.
4. **Nilai dengan rubrik**, tiap nilai menunjuk satu bagian.
5. **Uji kesan mesin** dari kartu manusiawi. Satu tanda belum masalah. Tiga tanda tanpa alasan dari tujuannya baru masalah.
6. **Pilih tiga perbaikan** yang paling berpengaruh: letak, sebab, ukuran baru. Sisanya disimpan, dan disebut jumlahnya.
7. **Sebut yang harus dipertahankan**, supaya tidak ikut terbuang waktu diperbaiki.
8. **Pisahkan selera** di bagian sendiri, dan jangan menahan kelulusan karenanya.

## Contoh jadi

Poster A3 lomba lari 5K, ditempel di minimarket, orang antre 1,5 meter dari kertasnya.

> **Yang terbaca dalam tiga detik:** ada orang lari, dan ada sepuluh logo. Harinya tidak ketemu.
>
> **Putusan: revisi.** Gagasannya benar, urutannya yang belum.
>
> 1. **Tanggal, kanan bawah, 14 pt.** Tinggi hurufnya sekitar 3,5 mm, terbaca dari 35 cm, padahal orang berdiri di 150 cm. Naikkan jadi 60 pt (15 mm) dan pindahkan ke bawah judul.
> 2. **Judul putih di atas langit pada foto.** Diukur di bagian awan, kontrasnya 1,9:1. Geser fotonya supaya judul jatuh di aspal gelap. Jangan ditambah bayangan.
> 3. **Logo sponsor mengambil 30% bidang.** Jadikan satu baris setinggi 12 mm di dasar, satu warna. Ruang yang lega dipakai jalur larinya.
>
> **Pertahankan:** foto pelari yang sedang mengikat sepatu. Ini satu-satunya gambar yang tidak dimiliki poster lomba lain.
>
> **Selera saja, boleh diabaikan:** warna jingganya mirip dua lomba lain bulan ini.
>
> **Belum bisa dicek:** warna cetaknya, karena yang dikirim berkas layar.

## Menerjemahkan keluhan orang

| Yang diucapkan | Yang biasanya salah | Yang diukur |
| --- | --- | --- |
| kurang mewah | terlalu banyak benda, jarak sempit, huruf terlalu tebal | jumlah benda, tepi, ketebalan |
| ramai | tidak ada yang utama | perbandingan ukuran terbesar dan kedua |
| kosong | benda utamanya terlalu kecil, bukan kurang benda | bidang yang diisi pokoknya |
| kayak template | susunannya, bukan warnanya | uji buram |
| tidak nyambung | dua cara menggambar atau dua keluarga huruf | jumlah gaya |

## Yang sering salah

- **Memuji dulu tiga kalimat supaya enak.** Putusannya di baris pertama.
- **Sebelas catatan.** Pembuatnya akan mengerjakan yang termudah. Tiga saja.
- **Merancang ulang di dalam kritik.** Sebut masalah dan ukurannya, caranya milik pembuat.
- **Menilai dari kode atau dari deskripsi.** Kalau belum melihat gambarnya, bilang belum melihat.
- **"Aku tidak suka"** ditulis sebagai cacat.

## Diterima kalau

- Putusan ada di baris pertama, diikuti paling banyak tiga perbaikan.
- Tiap perbaikan punya letak, sebab, dan angka baru.
- Ada satu hal yang disuruh dipertahankan dengan alasannya.
- Selera terpisah dari cacat, dan yang belum bisa dicek disebut.
