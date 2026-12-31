---
name: studio-bos
description: "Merancang satu boss lengkap: ujiannya, pola serangan, fase, celah membalas, dan nyawa yang dihitung."
argument-hint: "[tema boss, game-nya, dan kemampuan pemain]"
disable-model-invocation: true
---

# Boss

Baca `{akar}/bersama/spesialis.md`, bagian 5 di `{akar}/skills/studio/referensi/desain-game.md`, dan kartu mesinnya (`target-roblox.md` atau `target-lain.md`, folder yang sama). `{akar}` berarti `${CLAUDE_PLUGIN_ROOT}`.

Boss adalah ujian dari yang sudah diajarkan game sampai titik itu, ditambah satu kejutan. Musuh biasa yang diperbesar belum jadi boss.

## Yang perlu jelas dulu

- Semua kemampuan pemain di titik itu, dan kerusakan per detik yang **benar-benar** tercapai saat bertarung, bukan di atas kertas.
- Berapa pemain sekaligus, kecepatan lari, dan bentuk menghindarnya.
- Posisi boss di cerita, dan apa yang berubah di dunia sesudah ia kalah.

## Langkah

1. **Kalimat ujian.** "Boss ini menguji A dan B, menghukum kebiasaan C." Contoh kebiasaan: berdiri diam di belakangnya sambil menebas.
2. **Tiga sampai lima serangan dasar.** Tiap serangan punya tanda yang beda (pose, warna, bunyi) dan **satu jawaban benar yang beda**: menghindar menembus, keluar dari daerah, mendekat, melompat, berlindung.
3. **Waktu.** Pukulan tunggal ditandai 0,6 sampai 1 detik, serangan daerah 1 sampai 2 detik. Rangkaian: tanda pertama panjang, berikutnya makin pendek. Sesudah pukulan ada celah 1 sampai 1,5 detik, sesudah serangan terbesar 2 sampai 4 detik.
4. **Cek bisa dihindari.** Jarak lari aman = kecepatan lari × (lama tanda − 0,3 detik kaget − ping). Kalau daerah kenanya lebih lebar dari itu, perpanjang tandanya atau perkecil daerahnya.
5. **Fase.** Dua atau tiga, di batas nyawa yang tetap (66 dan 33 persen, atau 50). Tiap fase mengubah **masalahnya**: ruang menyempit, bantuan datang, satu serangan lama jadi lebih rumit. Kembangkan serangan yang sudah dikenal sebelum menambah yang baru.
6. **Jeda pergantian fase** 2 sampai 4 detik: boss kebal, pemain melihat apa yang berubah, musik pindah.
7. **Nyawa.** Kerusakan per detik nyata × bagian waktu pemain bisa menyerang × lama yang diinginkan. Boss pertama 60 sampai 120 detik, berikutnya 90 sampai 180. Cek juga pemain lemah: paling lama dua kalinya.
8. **Arena.** Tidak ada sudut aman. Semua serangan terlihat di layar.
9. **Kalah dan ulang.** Kembali bertarung dalam 10 detik, tanpa cutscene yang sama dua kali.
10. **Balok polos dulu.** Semua serangan dari balok berwarna, dimainkan sepuluh kali, baru dibuat indah.

## Contoh jadi

Game pedang di Roblox, 1 sampai 4 pemain, lari 16 stud per detik. Boss: penjaga menara lonceng.

> **Ujian:** membaca bunyi dan keluar dari daerah. **Yang dihukum:** menebas dari belakang tanpa bergerak.
>
> | Serangan | Tanda | Lama tanda | Daerah kena | Jawaban | Celah |
> | --- | --- | --- | --- | --- | --- |
> | Ayunan pemukul | pemukul ditarik ke kiri, bunyi rantai | 0,8 | setengah lingkaran depan, 10 stud | menghindar menembus ke belakang | 1,2 |
> | Hantam lantai | pemukul terangkat, satu denting naik | 1,2 | lingkaran 12 stud dari boss | lari keluar | 1,5 |
> | Gema | lonceng di atas berbunyi, cincin digambar di lantai | 1,7 | cincin 14 sampai 26 stud | **mendekat** ke boss | 2,5 |
> | Putar balik | bahu boss menoleh, bunyi gesek | 0,6 | 6 stud di belakang | mundur selangkah | 1 |
>
> **Bisa dihindari?** Hantam lantai: 16 × (1,2 − 0,3 − 0,1) = 12,8 stud, lebih dari 12. Lolos tipis, jadi tandanya tidak boleh dipendekkan. Gema: pemain di bibir luar 26 stud harus masuk 12 stud, butuh 0,75 detik lari, tersedia 1,3. Lolos.
>
> **Fase 2 (66%)**: lonceng retak. Gema muncul dua kali berturut-turut dengan jarak 1,2 detik, yang kedua cincinnya terbalik (aman di luar). **Fase 3 (33%)**: lonceng jatuh ke tengah arena dan jadi penghalang. Hantam lantai sekarang memantul dari lonceng. Tidak ada serangan baru, hanya ruangnya yang berubah.
>
> **Nyawa:** kerusakan nyata 60 per detik, menyerang 55% waktu, target 120 detik. 60 × 0,55 × 120 = 3.960, dibulatkan 4.000. Pemain lemah (35 per detik) butuh 208 detik, masih di bawah dua kali. Untuk 4 pemain dikali 1 + 0,7 × 3 = 3,1, jadi 12.400. Angka 0,7 titik awal, karena pemain ramai saling menghalangi dan ada yang mati.
>
> **Sesudah kalah:** lonceng yang jatuh tetap di sana. Dari kota di bawah, menara itu tidak berbunyi lagi.

Yang membuatnya diingat: jawaban Gema kebalikan dari Hantam lantai. Pemain yang cuma hafal "lari kalau ada tanda" akan kena.

## Yang sering salah

- **Semua serangan jawabannya menghindar mundur.** Pemain tidak berpikir. Beri satu serangan yang jawabannya mendekat.
- **Nyawa ditebak, lalu "digedein biar susah".** Pertarungan jadi lama, bukan menarik. Hitung dari lama yang diinginkan.
- **Fase baru menambah tiga serangan sekaligus.** Pelajaran pemain hangus. Satu perubahan per fase.
- **Tanda yang kadang ada kadang tidak.** Lebih buruk daripada tanda yang pendek, karena tidak bisa dipelajari.
- **Efek boss menutupi tandanya sendiri.** Cek di layar HP, dengan empat pemain menyerang bersamaan.
- **Versi sulit cuma tambah nyawa.** Ganti satu serangannya, atau balik urutannya.

## Diterima kalau

- Kalimat ujiannya ada, dan tiap kemampuan pemain berguna setidaknya sekali.
- Hitungan "bisa dihindari" lolos untuk semua serangan, dengan ping yang wajar.
- Tidak ada dua serangan dengan tanda yang mirip dan jawaban yang beda, kecuali memang itu kejutannya dan bunyinya berbeda jelas.
- Lama pertarungan pemain biasa dan pemain lemah sudah dihitung, lalu diukur.
- Daftar kebutuhan untuk model, efek, suara, dan musik ditulis per serangan.
- Labelnya jujur: rancangan ini "belum dimainkan orang" sampai ada yang mencobanya.
