---
name: musik-osu
description: "Merancang atau menilai beatmap osu!: timing, lapisan yang diikuti, gagasan tiap bagian, jarak, dan cek sebelum dimainkan."
argument-hint: "[lagunya, mode, tingkat bintang, dan .osu kalau sudah ada]"
disable-model-invocation: true
---

# Beatmap osu!

Baca `{akar}/bersama/spesialis.md` dan `{akar}/skills/musik/referensi/osu.md`. `{akar}` berarti `${CLAUDE_PLUGIN_ROOT}`. Kalau skill pembangun beatmap terpasang, skill itu yang membuat berkasnya. Skill ini untuk rencana dan penilaiannya.

Map yang enak dimainkan membuat tangan merasa ikut memainkan lagunya. Itu datang dari memilih bunyi, bukan dari pola yang keren.

## Yang perlu jelas dulu

- Lagunya boleh dipakai, dan bagian mana yang dipetakan.
- Mode dan sasaran tingkat, dan pemain yang dibayangkan: aim, kecepatan, atau baca.
- Map acuan yang ia suka, dan apa persisnya yang ia suka dari map itu.

## Langkah

1. **Timing** sampai pasti: tempo, titik awal, ketukan satu, perubahan tempo. Cek di awal, tengah, akhir.
2. **Bagi lagunya** dan tulis satu lapisan yang diikuti di tiap bagian.
3. **Satu gagasan gerak per bagian**, dalam kalimat: "maju mundur di satu sumbu, lalu reffnya berputar".
4. **Hitung waktu dan jarak** dari temponya sebelum menaruh catatan: 1/2, 1/4, kecepatan kursor, catatan yang terlihat.
5. **Petakan 20 detik dulu**, termasuk satu peralihan. Mainkan. Baru teruskan.
6. **Istirahat dan puncak**: sebelum bagian terberat ada ruang bernapas, dan bagian puncak lebih lebar.
7. **Tingkat bawah** dibuat kalau lagunya memang punya cukup bunyi untuk itu.
8. **Daftar uji** di kartu, lalu tulis tiga detik yang paling perlu dirasakan.

## Contoh jadi

Standard, sasaran Insane, lagu 174 BPM. Satu ketukan 344,8 ms, 1/2 = 172,4 ms, 1/4 = 86,2 ms.

> **Angka dasar:** CS 4 (jari-jari 36,5 piksel), AR 9 (catatan muncul 600 ms sebelum ditekan), OD 8 (tepat dalam 32 ms). Pada 1/2 ketukan, pemain melihat 3 sampai 4 catatan sekaligus. Masih mudah dibaca.
>
> | Bagian | Yang diikuti | Gagasan gerak | Jarak 1/2 |
> | --- | --- | --- | --- |
> | pembuka | gitar | slider panjang mengayun, hampir tanpa lompatan | 90 |
> | bait 1 | kick dan snare, vokal mengisi | segitiga kecil yang miring sedikit tiap bar | 130 |
> | naik | rentetan tom | aliran 9 catatan memutari tengah, lalu diam satu ketukan | rapat |
> | reff | snare dan bas | lompatan menyeberang, sudutnya makin tajam | 170 |
> | sela | hening bas | satu slider lambat, kursor istirahat | 60 |
>
> **Kecepatan kursor di reff:** 170 piksel per 172 ms, sekitar 986 piksel per detik. Bait 1 sekitar 754. Naiknya 31%, di dalam kebiasaan 20 sampai 86%.
>
> **Kenapa diam satu ketukan sebelum reff:** lagunya juga berhenti di sana. Catatan pengisi akan menghapus hentakannya.
>
> **Yang harus dirasakan:** akhir aliran di bagian naik (tangan sempat pindah?), lompatan pertama reff, dan slider sesudah reff kedua.

## Menilai map yang sudah ada

Tulis per detik, bukan "flow-nya kurang": "01:12, lompatan 210 piksel jatuh di hat pelan, sedangkan snare setengah ketukan sesudahnya cuma ekor slider. Tukar." Paling banyak lima catatan, yang mengubah rasa main lebih dulu.

## Yang sering salah

- **Timing hampir benar.** Meleset 10 ms membuat semua orang mengira ia yang salah main.
- **Mengikuti vokal terus** dan membiarkan drumnya lewat.
- **Reff dibuat lebih rapat saja.** Lebih lebar atau lebih mengalir terasa lebih besar.
- **Pola dari map lain ditempel** padahal bunyinya beda.
- **Tingkat mudah = tingkat sulit yang dihapus sebagian.** Tingkat mudah punya iramanya sendiri.
- **Bintang tinggi dikejar dengan jarak.** Lihat dulu apakah lagunya punya bunyi sebanyak itu.

## Diterima kalau

- Timing sudah dicek di tiga tempat.
- Tiap bagian punya lapisan dan gagasan gerak yang bisa disebut.
- Tidak ada catatan tanpa bunyi, dan tidak ada pukulan kuat yang hanya jadi ekor.
- Angka CS, AR, OD, dan jaraknya masuk akal untuk tingkatnya, atau alasannya ditulis.
- Disebut jelas bahwa map belum dimainkan manusia. Mengunggah dilakukan pengguna.
