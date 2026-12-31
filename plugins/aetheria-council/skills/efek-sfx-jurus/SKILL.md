---
name: efek-sfx-jurus
description: "Meracik suara serangan, skill, dan ultimate berlapis, tepat di frame-nya, dengan motif nada dan berkas siap pasang."
argument-hint: "[jurusnya, unsurnya, rekaman yang dipunya, dan mesinnya]"
disable-model-invocation: true
---

# Suara jurus

Baca `{akar}/bersama/spesialis.md`, `{akar}/bersama/alat.md`, lalu `sfx-jurus.md`, `unsur.md`, dan `lembar-ketukan.md` di `{akar}/skills/efek/referensi/`. Untuk pemasangan, tambah `sfx.md` dan satu kartu mesin. `{akar}` berarti `${CLAUDE_PLUGIN_ROOT}`.

Jurus terdengar besar karena yang sebelumnya kosong. Aku bisa mengukur kosongnya, tepatnya, dan isinya. Yang memutuskan enak atau tidak tetap telingamu.

## Yang perlu jelas dulu

- Lembar ketukannya, atau video dengan detik kenanya. Tanpa itu, suara dan gambar akan dirancang terpisah.
- Benda aslinya: senjata dari apa, unsurnya apa, dipukulkan ke apa.
- Rekaman yang boleh dipakai, dan untuk apa hasilnya. Itu menentukan lisensi.
- Musik pertarungannya, kalau ada: tangga nada dan seberapa padat di bawah 100 Hz.

## Langkah

1. **Kelas** jurusnya, lalu lapisan mana yang boleh ada menurut bagian 1 `sfx-jurus.md`.
2. **Motif** dua sampai lima nada milik tokoh, dibuat sendiri, di tangga nada musiknya.
3. **Racikan pertama** dengan `racik_sfx.py`, unsur dan motifnya. Baca catatan "Periksa" dan lihat `racik.png`.
4. **Cari rekaman** untuk yang bendanya nyata, dengan kata kunci dari cara membuatnya. Tiga kandidat yang beda bahan.
5. **Lapisi** lewat kolom `bunyi`. Tiap rekaman menggantikan satu lapisan, bukan menumpuk di atasnya.
6. **Ukur lagi.** Lubang sebelum puncak, bas selama tinta, speaker HP, mono.
7. **Ragam** untuk yang berulang: tiga sampai lima versi tiap kena.
8. **Kalau adegannya butuh musik juga**, pindah ke `racik_adegan.py` menurut `suara-adegan.md`.
9. **Terhadap musik.** Musik turun 6 dB selama 0,1 detik di puncak dan kembali dalam 0,2 sampai 0,4 detik.
10. **Serahkan** berkas `satuan/` dengan tabel titik sinkron, sumber dan lisensi tiap rekaman, dan paling banyak lima titik yang perlu didengar.

## Contoh jadi

Penabuh gong. Ultimate 5 detik: ia memukul udara, dan gongnya baru berbunyi di dada musuh.

> ```json
> {"judul": "Satu gong", "sebab": "Penabuh memukul udara, dan gongnya baru berbunyi di dada musuh", "kelas": "ultimate", "panggung": "dunia",
>  "fps": 30, "durasi": 5.0, "ketukan": [
>   {"t": 0.0,  "nama": "pemukul diangkat", "jenis": "tenang", "kuat": 0.1},
>   {"t": 0.4,  "nama": "disentuh", "jenis": "pemicu", "kuat": 0.3},
>   {"t": 0.9,  "nama": "diayun", "jenis": "naik", "sampai": 2.3, "kuat": 0.6},
>   {"t": 2.3,  "nama": "tanpa bunyi", "jenis": "hening", "sampai": 2.7, "kuat": 0},
>   {"t": 2.7,  "nama": "berbunyi", "jenis": "hantam", "rupa": "pukul", "kuat": 1.0, "kilat": true, "tinta": 0.2},
>   {"t": 3.05, "nama": "udara bergetar", "jenis": "akibat", "rupa": "serpih", "sampai": 4.5, "kuat": 0.5},
>   {"t": 4.2,  "nama": "dengung", "jenis": "sisa", "kuat": 0.2}]}
> ```
>
> ```text
> racik_sfx.py gong.json --out gong --unsur logam --nada "D3 A3 D4" --ragam 3
> ```
>
> | Yang diukur | Hasil | Artinya |
> | --- | --- | --- |
> | serangan terhadap ketukan | 0 ms | pas di frame pertama |
> | 80 ms sebelum puncak | 42 dB lebih pelan | lubangnya ada |
> | bas selama tinta | 50 dB di bawah ledakan | basnya memang menunggu |
> | isi ledakan | 34% di bawah 80 Hz, 32% di 80 sampai 300, 33% di 300 sampai 4.000 | tidak hanya bas |
> | speaker HP | hilang 4,3 dB | masih besar di HP |
> | bagian paling keras | 2,92 detik | sesudah tintanya habis |
>
> | Lapisan | Dari alat | Diganti rekaman | Kata kunci | Terhadap ledakan |
> | --- | --- | --- | --- | --- |
> | sentuhan pertama | nada D3 terbalik | kuku di tepi gong kecil | gong edge scrape soft close | −20 dB |
> | tarikan | gesekan logam naik | tetap | | −9 dB |
> | tinta | goresan kering | pemukul kayu di kain tebal | wooden mallet muted hit | −6 dB |
> | badan ledakan | nada batang logam | gong besar, dipotong 1,2 detik | large gong single strike dry | 0 dB |
> | bas | derau rendah | tetap | | −3 dB |
> | dengung akhir | D3 | ekor gong yang sama, dari 1,2 detik | (berkas yang sama) | −20 dB |
>
> **Kenapa nadanya rendah:** gong punya nada dasar, dan D3 A3 D4 terdengar sebagai satu benda. Tiga nada tinggi akan terdengar seperti lonceng angin.
>
> **Yang perlu didengar:** 2,5 sampai 2,7, apakah kosongnya terasa sebagai "ke mana bunyinya?" Itulah lelucon jurus ini. Lalu 4,2 sampai akhir, apakah dengungnya selesai sebelum pemain bergerak lagi?

`05_berbunyi.wav` punya titik sinkron 0,188 detik, jadi diputar mulai 2,70 − 0,188 = 2,512.

## Yang sering salah

- **Rekaman ditumpuk di atas racikan** tanpa mematikan lapisan yang sama. Serangannya jadi kabur.
- **Dua lapisan memegang bas.** Saling menghapus, dan hasilnya malah kecil.
- **Riser sampai ke hantaman.** Tidak ada lubang, jadi tidak ada ledakan.
- **Motif dari lagu terkenal.** Kena hak cipta, dan pemain teringat lagunya.
- **Semua berkas dimulai di detik 0** padahal ada desir di depannya. Pakai titik sinkron.
- **Menulis "sudah megah"** tanpa ada yang mendengar.

## Diterima kalau

- `racik_sfx.py` selesai tanpa catatan "Periksa", atau catatannya dijawab.
- Tiap berkas satuan punya titik sinkron, dan di mesinnya selisihnya paling banyak satu frame.
- Tiap rekaman punya sumber, lisensi, dan lapisan yang digantikannya.
- Yang berulang punya paling sedikit tiga ragam.
- Titik yang perlu didengar ditulis, paling banyak lima, masing-masing satu pertanyaan.
