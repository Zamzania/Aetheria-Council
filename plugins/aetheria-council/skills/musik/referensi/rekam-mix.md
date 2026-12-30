# Rekam dan mix rumahan

## 1. Rekam dulu yang benar

- Ruang yang empuk: lemari baju terbuka, selimut di belakang penyanyi. Jangan di tengah ruang kosong atau menempel dinding.
- Jarak mic sejengkal, sedikit miring dari mulut, dengan penyaring letupan.
- Puncak masukan di sekitar -12 dBFS, tidak pernah menyentuh 0.
- Rekam 10 detik ruang kosong. Itu yang menunjukkan dengung.
- Rekam kering. Gema untuk telinga penyanyi boleh, tapi tidak ikut tersimpan.
- Dua jalur suara (misalnya satu untuk rekam dan satu untuk siaran langsung) memakai pengolahan berbeda. Yang rekam hampir tanpa pengolahan, yang langsung memakai gerbang dan kompresor.

## 2. Ukur

`ukur_audio.py mix rekaman.wav --acuan lagu_acuan.wav` memberi loudness, puncak, tujuh pita dibandingkan dengan acuan, kecocokan mono, kepadatan, dan potongan yang klip. Acuan dipakai untuk membandingkan keseimbangan, bukan untuk disalin.

## 3. Gejala

| Kata | Pita | Langkah pertama |
| --- | --- | --- |
| dengung | 80 sampai 200 Hz | potong rendah vokal di 80 sampai 100, cari satu nada yang menonjol |
| keruh | 200 sampai 500 | kurangi 2 sampai 4 dB di 250 sampai 400 pada pad, gitar, atau vokal, bukan di master |
| seperti kotak | 500 sampai 900 | potongan sempit, biasanya dari ruangnya |
| sengau | 0,9 sampai 1,8 kHz | potong 2 sampai 3 dB |
| tajam | 2 sampai 5 kHz | EQ dinamis, hanya saat muncul |
| desis | 5 sampai 10 kHz | de-esser 3 sampai 6 dB di puncaknya saja |
| redup | 10 sampai 16 kHz | rak tinggi 1,5 sampai 3 dB, sesudah desis beres |
| vokal tenggelam | 2 sampai 4 kHz di instrumen | beri tempat di instrumen sebelum menaikkan vokal |

### EQ vokal per wilayah nada

Satu grafik EQ untuk seluruh lagu sering memperbaiki nada tengah dan merusak nada tinggi.

1. **Ukur dari rekaman mentah.** Aplikasi rekam dan preset sering sudah mengubah warna suara beberapa desibel, jadi EQ yang disusun dari hasil jadi akan meleset. Rekam 30 sampai 60 detik tanpa efek, musiknya hanya di headphone: bagian rendah, tengah, dan tinggi, ditambah beberapa detik bicara.
2. **Pisahkan tiga wilayah nada**, lalu cari pita yang membengkak hanya di salah satunya. Yang naik di nada rendah (sekitar 100 sampai 200 Hz) terdengar ngebass. Yang naik di nada tinggi (sekitar 2 sampai 5 kHz) terdengar cempreng.
3. **Potong pita yang hanya milik wilayah itu**, 2 sampai 4 dB. Kalau pitanya dipakai semua wilayah, pakai EQ dinamis, karena EQ biasa selalu menyala.
4. **Suara acuan didekati, bukan disalin.** Bandingkan hanya di nada yang sama, dan ambil sekitar 60% selisihnya. Warna suara sendiri yang membuat orang mengenali penyanyinya. Selisih yang datang dari cara bernyanyi, seperti napas dan tenaga, tidak bisa dikejar dengan EQ.
5. **Cek batasnya**: sesudah EQ, nada rendah tidak lebih ngebass, nada tinggi tidak lebih cempreng, dan desisnya tidak naik dibanding aslinya. Kemiripan yang melanggar ini ditolak.
6. **Bandingkan** sebelum dan sesudah di volume yang disamakan, di tiga wilayah itu.

Jarak mic dinamis: sekitar 6 sampai 8 cm untuk nada rendah, mundur ke 15 sampai 20 cm untuk nada tinggi. Lebih dekat menambah bass.

### "Suaramu kekecilan"

Cek dari hulu, satu per satu, sebelum menyentuh EQ: volume masukan mic di sistem, volume rekam alat virtualnya di sistem (sering tertinggal jauh di bawah 100), gerbang yang menelan awal kata, volume di pencampur, lalu pengaturan suara di aplikasi yang mendengar.

## 4. Urutan

1. Seimbangkan volume saja. Sebagian besar mix selesai di sini.
2. Bagian rendah: satu pemilik per oktaf.
3. Vokal: potong rendah, kompresor 3 sampai 6 dB dengan rasio 3:1 sampai 4:1, de-esser, lalu otomasi volume per kata.
4. EQ: mengurangi sebelum menambah.
5. Ruang: gema pendek dan gaung, dipotong di bawah 200 Hz dan di atas 7 kHz, jeda awal 20 sampai 60 ms supaya vokal tetap di depan.
6. Lebar: yang rendah tetap di tengah. Cek dalam mono.
7. Loudness paling akhir.

## 5. Angka serah

- Layanan putar umumnya menyamakan ke sekitar -14 LUFS. Lagu keras tidak dihukum selain diturunkan, dan yang terlalu padat jadi terdengar kecil.
- Puncak sejati di bawah -1 dBTP sesudah diubah ke AAC atau MP3.
- Lagu dan video untuk media sosial: uji di speaker HP, earphone murah, dan volume sangat pelan.

## 6. Membandingkan

Samakan loudness dulu, lalu ganti bolak-balik di detik yang sama. Ubah satu hal per putaran. Tulis: detik, angka sebelum, angka sesudah, dan apa yang harus didengar.

Pilihan tambahan di luar plugin ini: `mix-check` dari Babinci/skills-for-makers (MIT) untuk uji fase kick dan bass, deteksi klik, dan halaman banding A/B.
