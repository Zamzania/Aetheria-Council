---
name: studio-pertarungan
description: "Merancang dan memperbaiki rasa bertarung pemain: serangan, rangkaian, menghindar, berat pukulan, dan pembatalan gerak."
argument-hint: "[senjata atau keluhannya, misalnya pukulannya terasa ringan]"
disable-model-invocation: true
---

# Rasa bertarung pemain

Baca `{akar}/bersama/spesialis.md`, `{akar}/skills/studio/referensi/rasa.md`, dan bagian 6 di `{akar}/skills/efek/referensi/vfx.md`. Untuk Roblox, tambah bagian 3 di `target-roblox.md` milik studio. `{akar}` berarti `${CLAUDE_PLUGIN_ROOT}`.

Rasa berat datang dari urutan waktu. Efek yang ditaruh di atas gerak yang salah hanya membuat gerak yang salah itu lebih ramai. Sesudah waktunya benar, gambar dan bunyi kenanya dikerjakan di `efek-hantaman`, dan rangkaiannya di `efek-kombo`.

## Yang perlu jelas dulu

- Senjata atau gaya apa, dan satu kata untuk rasanya: tajam, berat, lincah, liar.
- Animasinya sudah ada atau belum, dan di mana penanda kenanya.
- Lawan utamanya. Kecepatan serangan pemain diukur terhadap tanda serangan musuh.

## Langkah

1. **Ukur yang sekarang.** Untuk tiap serangan catat tiga angka: ancang-ancang, aktif, pulih. Ambil dari penanda animasi atau log, jangan dari perasaan.
2. **Tentukan peran tiap serangan.** Tiap serangan punya tempat ia paling benar: ringan untuk mengisi, berat untuk memecah perisai, lari untuk masuk. Kalau satu serangan paling baik di semua tempat, yang lain hiasan.
3. **Susun rangkaian.** Pukulan awal cepat, pukulan akhir punya ancang-ancang lebih panjang dan hasil lebih besar. Pulih terpanjang ada di akhir, supaya menghabiskan rangkaian adalah pilihan.
4. **Pembatalan.** Tulis apa yang boleh memotong apa, dan mulai kapan. Menghindar boleh memotong pulih, tidak boleh memotong ancang-ancang serangan berat. Tanpa aturan ini, pemain merasa tombolnya macet.
5. **Kelonggaran tombol.** Tekan 0,1 sampai 0,15 detik terlalu awal tetap dihitung. Arah serangan dikoreksi sedikit ke lawan terdekat, paling banyak 20 derajat.
6. **Saat kena.** Dalam satu frame: beku pendek, lawan bereaksi, bunyi, percikan searah tebasan. Lawan yang tidak bergerak membuat pukulan apa pun terasa kosong.
7. **Menghindar.** Kebal 0,2 sampai 0,3 detik dari total 0,45 sampai 0,6. Ujungnya harus punya risiko, atau pemain akan menghindar terus.
8. **Hitung ulang** kerusakan per detik tiap rangkaian, lalu bandingkan dengan perannya.

## Contoh jadi

Pedang satu tangan, rasa "tajam".

| Serangan | Ancang | Aktif | Pulih | Total | Kerusakan | Yang memotong pulihnya |
| --- | --- | --- | --- | --- | --- | --- |
| Tebas 1 | 0,12 | 0,08 | 0,22 | 0,42 | 10 | tebas 2 mulai 0,10 sesudah aktif, hindar kapan saja |
| Tebas 2 | 0,10 | 0,08 | 0,22 | 0,40 | 10 | sama |
| Tebas 3 | 0,22 | 0,10 | 0,45 | 0,77 | 22 | hindar mulai 0,20 sesudah aktif |
| Berat | 0,45 | 0,10 | 0,55 | 1,10 | 34, memecah perisai | hindar mulai 0,30 sesudah aktif |

> **Hitungannya:** rangkaian penuh tanpa pembatalan 42 kerusakan dalam 1,59 detik, 26 per detik. Serangan berat 34 dalam 1,10 detik, 31 per detik, tapi ancang-ancangnya 0,45 detik, lebih lama daripada tanda serangan musuh kecil. Jadi berat menang hanya saat lawan sedang pulih. Perannya jelas.
>
> **Keluhan awal, "pukulannya ringan":** ternyata ancang-ancang Tebas 3 cuma 0,10 detik, sama dengan yang lain, dan lawan tidak bergerak saat kena. Yang diubah dua hal: ancang-ancang jadi 0,22, dan lawan terdorong 2 stud dengan badan menoleh. Efek dan suaranya tidak disentuh.
>
> **Perbandingan tiga pukulan:** beku 0, 0, 0,05 detik. Dorongan 0,5, 0,5, 2 stud. Hanya yang terakhir yang menggoyang kamera.

## Yang sering salah

Dibaca dari keluhan pemain, karena mereka menyebut rasanya dan jarang menyebut sebabnya.

| Kata pemain | Biasanya | Ubah |
| --- | --- | --- |
| "ringan", "kayak nebas angin" | lawan tidak bereaksi, ancang-ancang akhir sama pendeknya | reaksi lawan, lalu ancang-ancang |
| "lengket", "berat gerakannya" | tidak ada pembatalan, tekan awal tidak dihitung | aturan potong dan kelonggaran tombol |
| "nggak kena padahal kena" | daerah aktif lebih kecil dari gambar tebasannya | samakan dengan gambar, lebihkan sedikit |
| "spam aja menang" | satu serangan terbaik di semua keadaan | beri lawan yang memaksa serangan lain |
| "lemot" di game daring | menunggu jawaban server sebelum bergerak | gerak dan bunyi jalan di klien, kerusakan di server |

## Diterima kalau

- Tabel ancang, aktif, pulih ada untuk semua serangan, dan total serta kerusakan per detiknya cocok.
- Tiap serangan punya satu keadaan di mana ia pilihan terbaik.
- Aturan pembatalan tertulis dan diuji dengan menekan tombol di tiap tahap.
- Balasan pertama muncul dalam 0,1 detik sesudah tombol ditekan, juga dengan ping 150 ms.
- Bagian yang perlu dirasakan tangan orang disebut, dengan urutan tombol untuk mencobanya.
