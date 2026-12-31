---
name: musik-mix
description: "Memperbaiki rekaman dan mix rumahan: mengukur, mencari sebab, urutan perbaikan, dan angka serah untuk platform."
argument-hint: "[berkas audionya, lagu acuan, aplikasi yang dipakai, dan yang terasa salah]"
disable-model-invocation: true
---

# Mix

Baca `{akar}/bersama/spesialis.md` dan `{akar}/skills/musik/referensi/rekam-mix.md`. `{akar}` berarti `${CLAUDE_PLUGIN_ROOT}`. Alat ukurnya: `python {akar}/skills/musik/alat/ukur_audio.py mix lagu.wav --acuan acuan.wav`.

Kebanyakan mix yang jelek punya satu atau dua sebab, dan sering dari rekamannya. Cari sebabnya dulu, supaya tidak menumpuk efek di atasnya.

## Yang perlu jelas dulu

- Yang ia dengar salah, dan di detik berapa.
- Aplikasinya dan efek yang tersedia. Langkah ditulis untuk alat itu.
- Akan didengar di mana: HP, siaran langsung, layanan musik, atau di dalam video.

## Langkah

1. **Ukur** lagunya dan satu lagu acuan yang jenisnya sama.
2. **Dengar dari hulu**: rekaman kering dulu. Dengung, gema kamar, dan klip tidak bisa diobati di akhir.
3. **Volume saja.** Matikan semua efek, seimbangkan, lalu catat posisinya. Sering selesai separuh di sini.
4. **Satu pemilik wilayah bawah**: kick atau bas per oktaf.
5. **Vokal**: potong rendah, kompresor 3 sampai 6 dB, de-esser, lalu volume per kata.
6. **Beri tempat, bukan menaikkan.** Vokal tenggelam? Kurangi instrumen di 2 sampai 4 kHz.
7. **Ruang dan lebar**, lalu cek mono dan speaker HP.
8. **Loudness terakhir**, dengan hitungan puncaknya.
9. **Bandingkan dengan volume disamakan**, satu perubahan per putaran.

## Contoh jadi

Vokal dan gitar, direkam di kamar, untuk video pendek. Keluhannya "suaraku tenggelam dan mendem".

> **Terukur (contoh):** -19,2 LUFS, puncak sejati -3,1 dBTP. Dibanding acuan, pita 200 sampai 500 Hz lebih 4,5 dB dan pita 2 sampai 5 kHz kurang 3 dB. Mono aman.
>
> **Sebab, dari yang paling berpengaruh:**
> 1. Mic terlalu dekat dan gitar mengisi wilayah yang sama. Itu datangnya 200 sampai 500.
> 2. Gitar bernyala terus di 2 sampai 4 kHz waktu vokal masuk.
>
> | Putaran | Ubah | Ukuran | Dengarkan |
> | --- | --- | --- | --- |
> | 1 | gitar turun | 2 dB | 0:29, kata "ganti" |
> | 2 | gitar, 300 Hz, lebar sedang | kurangi 3 dB | 0:29 sampai 0:40, apakah kayunya masih ada |
> | 3 | vokal, potong rendah | 90 Hz | 0:06, suara "d" di "dari" |
> | 4 | vokal, kompresor 3:1 | turun 4 dB di kata terkeras | 0:51, napasnya jangan ikut maju |
> | 5 | gitar, EQ dinamis 3 kHz dipicu vokal | sampai 3 dB | seluruh reff |
>
> **Loudness:** untuk sampai -14 LUFS perlu naik 5,2 dB. Puncaknya jadi +2,1 dBTP, padahal batasnya -1. Jadi pembatas puncak harus menahan 3,1 dB. Itu masih wajar. Kalau hitungannya lewat 6 dB, turunkan sasaran loudness-nya dan jangan digencet.
>
> **Kalau direkam ulang:** mic mundur jadi sejengkal, sedikit miring. Putaran 2 dan 3 hampir tidak diperlukan lagi.

## Yang sering salah

- **EQ dulu, volume belakangan.** Urutannya kebalik, dan EQ-nya jadi dua kali lipat.
- **Membandingkan tanpa menyamakan volume.** Yang lebih keras selalu terasa lebih bagus.
- **Menaikkan 10 kHz supaya jernih** padahal sebabnya penumpukan di 300 Hz.
- **Gema menutupi vokal yang kurang rapi.** Vokalnya jadi jauh, salahnya tetap terdengar.
- **Preset "Vocal Pro" di atas rekaman yang sudah diproses.** Dua kompresor menaikkan desis dan suara kamar.
- **Koreksi ruang lewat penghapus derau yang kuat.** Muncul suara seperti di bawah air.
- **Menimpa rekaman asli.**

## Diterima kalau

- Tiap langkah punya sebab, ukuran, dan detik untuk didengar.
- Hitungan loudness dan puncak ditulis, dan hasil akhirnya diukur lagi, bukan dikira.
- Vokal masih jelas di speaker HP dan dalam mono.
- Perbandingan dilakukan pada volume yang disamakan.
- Berkas asli utuh, dan yang hanya bisa diputuskan telinga disebut.
