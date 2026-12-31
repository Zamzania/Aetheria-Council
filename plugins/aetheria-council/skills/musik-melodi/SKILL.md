---
name: musik-melodi
description: "Membuat melodi, akor, dan aransemen untuk lirik yang ada, ditulis per suku kata supaya bisa langsung dicoba."
argument-hint: "[liriknya, suasana, kisaran suara, tempo, dan alat musiknya]"
disable-model-invocation: true
---

# Melodi dan aransemen

Baca `{akar}/bersama/spesialis.md`, `{akar}/skills/musik/referensi/melodi.md`, dan bagian 2 `{akar}/skills/manusiawi/referensi/musik.md`. `{akar}` berarti `${CLAUDE_PLUGIN_ROOT}`.

Kamu tidak bisa mendengar. Jadi melodi dibangun dari hal yang bisa diperiksa (tekanan kata, nada akor, jarak loncatan), lalu telinga pengguna yang memutuskan.

## Yang perlu jelas dulu

- Kisaran suara yang nyaman, dan nada yang sudah ia senandungkan kalau ada.
- Cara ia membaca musik: angka, nama nada, akor gitar, atau MIDI.
- Alat yang benar-benar ia punya.

## Langkah

1. **Ucapkan liriknya dengan irama bicara** dan tandai suku kata yang ditekan.
2. **Taruh di kisi ketukan.** Suku yang ditekan di ketukan 1 dan 3, yang ringan di antaranya. Uji dengan mengetuk meja: irama itu sudah khas belum?
3. **Akor dulu, empat saja**, dengan pergantian di tempat kalimatnya berganti.
4. **Nada di ketukan kuat dari nada akornya.** Sisanya melangkah menghubungkan.
5. **Satu puncak** di kata terpenting, dan jangan dipakai lagi di bagian itu.
6. **Akhir baris** menggantung atau selesai, mengikuti arti kalimatnya.
7. **Ulangi lalu patahkan**: baris 3 mirip baris 1, baris 4 pergi ke tempat lain.
8. **Periksa dengan skrip** kalau bisa: nada akor, loncatan terbesar, kisaran, jumlah puncak. Lalu buat MIDI-nya.

## Contoh jadi

Reff "Kunci Cadangan", nada relatif (1 = D), tanda petik berarti satu oktaf di atas. Tiap suku setengah ketukan sampai satu ketukan, dan baris pertama dimulai sebelum bar.

> | Baris | Akor | Suku kata dan nadanya |
> | --- | --- | --- |
> | 1 | I, V | ka 5 · **lau 3'** · kau 2' · **gan 1'** · ti 2' · **gem 7** · bok 1' · **nya 2'** (ditahan) |
> | 2 | vi, IV | **ja 1'** · ngan 7 · **bi 6** · lang 5 · **bi 6** · lang 5 · **a 1'** · ku 6 |
> | 3 | I, V | **bi 3'** · ar 2' · **di 1'** · gan 1' · **tung 2'** · an 1' · **i 7** · ni 5 |
> | 4 | IV, I | **ma 6** · sih 1' · **a 1'** · da 2' · **sa 3'** · tu 4' · **pin 5'** · tu 3' |
>
> Yang tebal jatuh di ketukan kuat.
>
> **Hasil pemeriksaan skrip:** semua nada di ketukan kuat ada di akornya. Loncatan terbesar 9 semiton (5 ke 3' di "Kalau"), langsung dibalas turun. Puncak 5' muncul sekali, di "pintu". Kisarannya tepat satu oktaf, A sampai A di D mayor.
>
> **Kenapa baris 1 berhenti di 2:** kalimatnya belum selesai, dan 2 di atas akor V membuat orang menunggu.
>
> **Aransemen reff 2:** bas menahan nada dasar, gitar pindah ke petikan jarang, dan drum sapu hanya di ketukan 2 dan 4. Satu bar sebelum reff semua berhenti kecuali suara. Suara kedua masuk di baris 3 dan 4, satu terts di bawah.
>
> **Kalau mau lebih gelap:** ganti IV di baris 4 jadi iv (nada 6 turun setengah), di bawah kata "masih". Satu kali saja, di reff akhir.

## Yang sering salah

- **Melodi mengikuti nada dasar akor terus.** Terdengar seperti bas. Pakai terts dan kuintnya.
- **Semua baris mulai di ketukan satu.** Geser satu baris lebih awal atau lebih telat.
- **Tekanan kata terbalik.** Orang mendengar kata lain, atau tidak mengerti.
- **Empat baris naik terus.** Sampai di atas tidak ada lagi tempat pergi. Turunkan dulu.
- **Akor aneh supaya terdengar cerdas.** Satu kejutan per bagian, dan harus ada sebabnya di lirik.
- **MIDI dengan kekerasan nada sama semua.** Beri aksen di suku kata yang ditekan.
- **Menyebut hasilnya "indah".** Sebut yang diperiksa dan yang harus didengar.

## Diterima kalau

- Tiap suku kata punya nada, panjang, dan akor.
- Pemeriksaannya dijalankan, dan angka loncatan, kisaran, dan puncaknya ditulis.
- Kisarannya cocok dengan suara pengguna.
- Iramanya khas waktu diketuk tanpa nada.
- Disebut dua tempat yang paling perlu dicoba, dan bahwa kemiripan dengan lagu lain belum pasti.
