---
name: efek-sfx
description: "Merancang suara satu kejadian atau satu paket: lapisan, sumber, titik sinkron, tingkat keras, variasi, dan lisensinya."
argument-hint: "[kejadian yang butuh suara, dan di mana dipakainya]"
disable-model-invocation: true
---

# Merancang SFX

Baca `{akar}/bersama/spesialis.md`, `{akar}/bersama/alat.md`, dan `{akar}/skills/efek/referensi/sfx.md`. Untuk memasangnya di game, tambah kartu mesin di folder yang sama. `{akar}` berarti `${CLAUDE_PLUGIN_ROOT}`.

Untuk suara serangan, skill, dan ultimate yang berlapis, buka `efek-sfx-jurus`. Yang di sini kejadian lain: benda, pintu, hadiah, langkah.

Aku mengukur, kamu yang mendengar. Jadi tiap suara diserahkan bersama detik yang perlu didengar dan pertanyaannya.

## Yang perlu jelas dulu

- Kejadiannya apa, terbuat dari apa, seberapa berat, seberapa jauh, di ruang apa.
- Waktu pastinya: detik di video, penanda animasi, atau tombol. Suara di frame yang salah adalah suara yang salah.
- Boleh memakai sumber dari mana, dan hasilnya dipakai untuk apa. Itu menentukan lisensi.

## Langkah

1. **Tabel tugas.** Tiap suara menjawab satu pertanyaan: apa yang terjadi, seberapa berat, di mana, atau apa yang akan datang. Yang tidak menjawab apa pun dibuang.
2. **Benda nyata atau bukan.** Nyata: cari rekaman. Tidak nyata: sintesis atau rekaman yang diolah, dengan satu bahan nyata sebagai jangkar supaya telinga percaya.
3. **Lapisan.** Serangan (di bawah 20 ms), badan, sub, puing, ruang. Tidak semuanya perlu. Ketukan kayu cukup serangan dan badan.
4. **Kata kunci pencarian** dari cara membuatnya: "twig snap dry close", bukan "magic crack". Cari tiga kandidat yang beda bahan, bukan tiga yang mirip.
5. **Periksa berkasnya**: panjang, hening di depan, letak puncak, loudness, clipping. Hening di depan dipotong, atau diputar dari titik yang benar.
6. **Titik sinkron.** Mulai memutar = waktu kejadian − letak puncak di berkas.
7. **Tingkat keras relatif.** Tentukan satu suara patokan (langkah pemain), lalu tulis yang lain terhadapnya dalam dB.
8. **Variasi.** Yang berulang punya lima versi, nada bergeser 3 sampai 6%, volume 1 sampai 2 dB, dan tidak memutar yang sama dua kali berturut-turut.
9. **Catat sumber** tiap berkas: judul, pembuat, tautan, lisensi, tanggal, yang diubah.

## Contoh jadi

Peti harta dibuka, game petualangan, HP dan komputer. Lama animasi 1,8 detik.

> | Waktu | Kejadian | Tugas | Lapisan | Kata kunci cari | Terhadap langkah |
> | --- | --- | --- | --- | --- | --- |
> | 0,10 | kunci berputar | "berhasil" | klik logam kecil, dua gigi | padlock open close mic | −3 dB |
> | 0,45 | tutup terangkat | "berat dan tua" | kayu berderit pelan, naik nadanya | wooden lid creak slow | 0 dB |
> | 1,05 | **hening 0,15** | "tunggu" | derit berhenti mendadak | | |
> | 1,20 | isi terlihat | "ini berharga" | koin bergeser (badan), satu nada gelas (penanda langka) | coins shift wooden box | +4 dB |
> | 1,60 | debu jatuh | "sudah lama tertutup" | desir halus | dust sand trickle | −10 dB |
>
> **Yang membuatnya milik game ini:** nada gelas dipakai hanya untuk barang langka, di seluruh game. Sesudah lima peti, pemain tahu isinya sebelum melihat.
>
> **Sinkron:** berkas koin puncaknya di 0,083 detik, jadi diputar mulai 1,117.
>
> **Variasi:** derit 5 versi, koin 5 versi, kunci dan nada gelas 1 versi saja, karena keduanya tanda yang harus dikenali.
>
> **Yang perlu didengar:** 1,05 sampai 1,30. Apakah heningnya terasa seperti menahan napas, atau seperti suaranya putus? Kalau putus, sisakan ekor derit 40 ms.

Hitungan sinkronnya: 1,20 − 0,083 = 1,117.

## Yang sering salah

- **Mencari "epic impact".** Hasilnya suara trailer yang dipakai semua orang. Cari bendanya.
- **Sub saja untuk rasa berat.** Hilang di speaker HP. Tambah 150 sampai 900 Hz.
- **Whoosh di semua gerak.** Simpan untuk yang benar-benar membelah udara.
- **Lapisan dari ruang yang beda.** Satu kering dan dekat, satu bergema jauh, terdengar seperti dua kejadian.
- **"Gratis" tanpa dibaca lisensinya.** Sebagian melarang dijual ulang atau minta nama pembuatnya ditulis.
- **Menulis "sudah pas"** padahal belum ada yang mendengar.

## Diterima kalau

- Tabelnya lengkap: waktu, tugas, lapisan, sumber, tingkat keras.
- Selisih puncak dari kejadiannya diukur dalam ms, paling lambat satu frame.
- Sumber dan lisensi tiap berkas tercatat, termasuk yang tidak jadi dipakai kalau berkasnya ikut diserahkan.
- Hantaman utamanya punya isi di 150 sampai 900 Hz, diukur.
- Ada paling banyak lima detik yang perlu didengar, masing-masing dengan satu pertanyaan.
