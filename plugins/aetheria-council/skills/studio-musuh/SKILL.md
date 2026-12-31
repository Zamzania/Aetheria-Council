---
name: studio-musuh
description: "Merancang jenis musuh dan gelombangnya: tugas tiap musuh, tanda serangan, jatah menyerang, dan irama satu ruangan."
argument-hint: "[game-nya, kemampuan pemain, dan musuh yang sudah ada]"
disable-model-invocation: true
---

# Musuh dan gelombang

Baca `{akar}/bersama/spesialis.md`, bagian 5 di `{akar}/skills/studio/referensi/desain-game.md`, dan bagian 3 serta 5 di kartu mesinnya (`target-roblox.md` atau `target-lain.md`, folder yang sama). `{akar}` berarti `${CLAUDE_PLUGIN_ROOT}`.

Musuh itu pertanyaan, dan kemampuan pemain jawabannya. Dua musuh dengan jawaban yang sama sebenarnya satu musuh.

## Yang perlu jelas dulu

- Semua kemampuan pemain, kerusakannya, dan jarak jangkaunya.
- Berapa pemain sekaligus, dan perangkat terkecilnya. HP membatasi jumlah musuh hidup.
- Musuh yang sudah ada, supaya yang baru tidak kembar.

## Langkah

1. **Tabel tugas.** Satu baris per musuh: pertanyaannya, jawaban terbaik, jawaban kedua, dan apa yang terjadi kalau dibiarkan 5 detik. Kemampuan pemain yang tidak jadi jawaban terbaik siapa pun berarti tidak dibutuhkan game ini.
2. **Tanda serangan.** Musuh kecil 0,3 sampai 0,5 detik, pukulan berat 0,5 sampai 0,8, serangan daerah 1 sampai 2 detik. Tiap tanda punya tiga saluran: pose, warna bahaya yang tidak dipakai hal lain, dan bunyi yang mulai bersama ancang-ancang. Di game daring tambah ping yang wajar.
3. **Celah.** Sesudah serangan besar musuh diam 1 sampai 1,8 detik. Itu hadiah untuk pemain yang membaca tandanya.
4. **Reaksi.** Apa yang musuh lakukan saat terluka, sendirian, atau kehilangan pemimpinnya. Satu reaksi lebih berkesan daripada tambahan nyawa.
5. **Anggaran ruangan.** Tiap musuh punya harga. Tiap ruangan punya jatah yang naik dengan kedalaman. Yang disetel jatahnya, bukan nyawa musuhnya.
6. **Irama.** Tiga gelombang dibagi sekitar 30, 15, 55 persen: buka, tarik napas, puncak. Gelombang pertama hanya berisi musuh yang ditonjolkan ruangan itu, lalu dicampur.
7. **Jatah menyerang.** Batasi yang hidup sekaligus (2 sampai 3 di awal, 6 sampai 8 di akhir) dan yang menyerang sekaligus (1 sampai 2 di awal, 3 sampai 4 di akhir). Musuh yang antre tetap bergerak mengitari pemain.
8. **Kemunculan.** Ada tanda di tempat munculnya, tidak pernah di belakang atau di atas pemain, jarak antar kemunculan sekitar 0,2 detik.

## Contoh jadi

Game aksi pedang, pemain punya tebasan, pukulan berat pemecah perisai, dan lemparan.

| Musuh | Pertanyaannya | Jawaban terbaik | Jawaban kedua | Dibiarkan 5 detik | Harga |
| --- | --- | --- | --- | --- | --- |
| Penggigit | "berapa yang bisa kamu tangani sekaligus?" | tebasan melebar | mundur sampai mereka berbaris | mengepung dari tiga sisi | 3 |
| Penombak | "berani mendekat?" | masuk sesudah tusukan | lemparan | menusuk dari jarak 12 stud terus | 6 |
| Perisai | "tahu cara membukanya?" | pukulan berat | memutar ke belakang | mendorong pemain ke sudut | 10 |

> **Ruang 4, jatah 60:**
>
> | Gelombang | Jatah | Isi | Yang diuji |
> | --- | --- | --- | --- |
> | 1 | 18 | 6 Penggigit | kendali kerumunan |
> | 2 | 9 | 1 Penombak, 1 Penggigit | tarik napas, memperlihatkan jangkauan tombak |
> | 3 | 32 | 2 Perisai, 1 Penombak, 2 Penggigit | siapa dulu? Perisai menghalangi jalan ke Penombak |
>
> Hidup sekaligus paling banyak 5, menyerang sekaligus 2. Sisa satu jatah dibiarkan.
>
> **Penombak:** mengangkat tombak ke bahu 0,5 detik, ujungnya berwarna bahaya, bunyi kayu ditarik. Tusukan lurus 12 stud. Sesudahnya tombak menancap 1,3 detik, dan itu waktunya masuk. Kalau temannya habis, ia mundur sambil menusuk, jadi pemain tahu ruangan hampir selesai.

Yang membuat gelombang 3 bekerja: pasangannya mengubah urutan sasaran. Perisai sendirian mudah, Penombak sendirian mudah, berdua memaksa pemain memilih.

## Yang sering salah

| Keluhan pemain | Periksa dulu | Jangan langsung |
| --- | --- | --- |
| "terlalu gampang" | jumlah yang boleh menyerang, musuh mati sebelum sempat bergerak | menaikkan nyawa |
| "nggak adil" | serangan dari luar layar, tanda yang kadang dipotong, efek yang menutupi musuh | melambatkan semua musuh |
| "bosan" | dua musuh dengan jawaban sama, ruangan tanpa puncak | menambah jumlah |
| "musuhnya bodoh" | tiap tebasan membuat musuh kaku sehingga tidak pernah membalas | menambah kecerdasan buatan |
| satu ruangan mendadak mematikan | campuran acak menumpuk dua musuh berat | menurunkan semua angka |

## Diterima kalau

- Tiap musuh lolos tabel tugas, dan tidak ada dua baris yang jawabannya sama.
- Dari gambar diam di jarak kamera main, tiap jenis dan siapa yang akan menyerang bisa ditebak dalam satu detik, juga tanpa warna.
- Berdiri diam sambil menekan serangan terus tidak memenangkan ruangan.
- Jumlah harga tiap gelombang cocok dengan jatahnya.
- Diuji di perangkat terkecil dengan jumlah musuh terbanyak.
