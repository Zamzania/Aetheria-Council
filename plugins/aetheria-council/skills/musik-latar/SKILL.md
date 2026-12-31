---
name: musik-latar
description: "Merancang musik latar game atau video: lapisan yang ikut keadaan, titik putar, perpindahan, dan ruang untuk dialog."
argument-hint: "[game atau videonya, suasana tempatnya, keadaan yang berganti, dan mesinnya]"
disable-model-invocation: true
---

# Musik latar

Baca `{akar}/bersama/spesialis.md` dan bagian 6 `{akar}/skills/musik/referensi/melodi.md`. Untuk potongan sinematik baca juga `{akar}/skills/efek/referensi/lembar-ketukan.md`. `{akar}` berarti `${CLAUDE_PLUGIN_ROOT}`. Efek suaranya sendiri dikerjakan `efek-sfx`.

Musik game didengar puluhan kali dan berhenti kapan saja. Yang bagus sekali dengar sering menyebalkan di putaran kesepuluh.

## Yang perlu jelas dulu

- Berapa lama pemain biasanya di tempat itu, dan apa yang mengubah keadaannya.
- Suara lain yang harus menang: dialog, tanda bahaya, langkah musuh.
- Dibuat sendiri, dipesan, atau dari pustaka. Kalau pustaka, lisensinya untuk game.

## Langkah

1. **Tentukan tugasnya** di tempat itu: menenangkan, menandai bahaya, atau memberi tahu ini wilayah siapa. Kalau tidak ada, hening juga pilihan.
2. **Satu ciri pendek**, dua sampai lima nada, yang bisa muncul lagi di tempat lain.
3. **Tempo dan nada dasar** yang sama untuk semua lapisan, supaya bisa ditumpuk.
4. **Lapisan menurut keadaan**: dasar, denyut, ketegangan, kemenangan. Masing-masing masih enak sendirian.
5. **Panjang putaran** jauh lebih panjang daripada lagunya terasa: 32 sampai 64 detik, dan ada bagian yang hampir kosong.
6. **Aturan pindah**: menunggu awal bar, menyilang berapa lama, dan bunyi penutup di atasnya.
7. **Ruang**: kurangi 1 sampai 4 kHz di lapisan yang bernyala waktu dialog, dan turunkan 6 sampai 9 dB.
8. **Uji putaran**: dengar lima kali tanpa berhenti, dan pindah keadaan di waktu yang paling buruk.

## Contoh jadi

Gudang garam di malam hari, permainan mengendap. Pemain di sana 4 sampai 8 menit.

> **Dasar:** 96 BPM, 4/4, D minor. Satu bar 2,5 detik, putaran 16 bar, tepat 40 detik.
>
> | Lapisan | Isi | Menyala waktu | Volume |
> | --- | --- | --- | --- |
> | dasar | gesekan logam rendah dan satu nada seruling di bar 1 dan 9 | selalu | 0 dB |
> | denyut | ketukan kayu di 1 dan 3, sangat pelan | penjaga dalam 25 meter | -6 dB |
> | tegang | senar bergetar, naik setengah nada tiap 4 bar | curiga | -3 dB |
> | ketahuan | genderang garam dan bas berjalan | dikejar | 0 dB |
>
> **Ciri:** tiga nada, D, F, Eb. Muncul lagi sebagai bunyi pintu di akhir level.
>
> **Aturan pindah:** naik ke "ketahuan" tidak menunggu bar. Bunyi hentakan pendek menutupi perpindahannya, lalu genderang masuk di bar berikutnya, paling lama 2,5 detik kemudian. Turun ke tenang: tunggu 8 detik tanpa terlihat, lalu lapisannya padam selama 4 bar (10 detik).
>
> **Kosong yang disengaja:** bar 13 sampai 16 hanya gesekan. Itu 10 detik di tiap putaran untuk mendengar langkah penjaga.
>
> **Di mesin:** keempat lapisan mulai diputar bersamaan dari detik nol dengan volume nol, lalu volumenya saja yang diubah. Kalau dimulai satu per satu, ketukannya meleset.
>
> **Berkas:** OGG, ekornya ikut dihitung dalam 40 detik, tanpa hening di awal. MP3 menambah jeda kecil di titik putar.

## Yang sering salah

- **Melodi utama terus-menerus.** Di putaran ketiga orang mematikan musiknya.
- **Lapisan tegang berarti lebih keras.** Tegang bisa datang dari yang hilang.
- **Bolak-balik tiap dua detik** waktu pemain di batas jarak. Beri jeda sebelum turun.
- **Titik putar dengan bunyi "tek".** Potong di persilangan nol, dan masukkan ekornya.
- **Musik mengisi semua wilayah**, jadi tanda bahaya tidak terdengar. Coba bersama semua efeknya.
- **"Bebas royalti" dari judul video.** Itu bukan lisensi. Simpan bukti lisensinya.

## Diterima kalau

- Tugas tiap lapisan bisa disebut, dan tiap keadaan punya aturan naik dan turun.
- Panjang putaran cocok dengan hitungan bar, dan titik putarnya bersih.
- Tanda bahaya dan dialog tetap terdengar di lapisan paling ramai.
- Sudah diputar lima kali berturut-turut oleh manusia, atau disebut belum.
- Asal dan lisensi tiap bahan tercatat.
