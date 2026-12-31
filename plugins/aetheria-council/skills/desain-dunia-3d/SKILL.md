---
name: desain-dunia-3d
description: "Menyusun tempat 3D: kit modular, skala, titik pandang, cahaya, sebaran alam, dan anggaran satu adegan."
argument-hint: "[tempatnya, dipakai untuk apa di game, luasnya, dan mesinnya]"
disable-model-invocation: true
---

# Dunia dan lingkungan 3D

Baca `{akar}/bersama/spesialis.md`, `{akar}/skills/desain/referensi/3d-lingkungan.md`, `3d-anggaran.md`, dan bagian mesinmu di `3d-target.md`. `{akar}` berarti `${CLAUDE_PLUGIN_ROOT}`. Alur bermain dan letak musuhnya urusan `studio-level`. Skill ini mengurus bentuk dan rasanya.

Tempat yang meyakinkan dibangun dari alasan: kenapa orang tinggal di sini, dari mana airnya, lewat mana mereka jalan. Hiasan mengikuti alasan itu.

## Yang perlu jelas dulu

- Yang dilakukan pemain di sana dan berapa lama.
- Luas dan tinggi dalam meter atau stud, dan kecepatan jalan pemain.
- Gaya aset yang sudah ada, dan perangkat terkecil yang harus kuat.

## Langkah

1. **Tiga alasan tempat itu ada**, masing-masing meninggalkan bekas yang terlihat.
2. **Denah kotak** dengan orang pembanding. Jalan kaki di dalamnya sebelum menghias.
3. **Titik pandang**: dari jalan utama selalu ada satu tujuan yang terlihat. Tentukan tiga gambar yang harus indah, dari mata pemain.
4. **Kit**: satu kisi, satu letak pivot, daftar potongan paling pendek yang bisa menyusun semuanya.
5. **Uji kit** 2 × 2 dan satu putaran 90 derajat sebelum teksturnya dibuat.
6. **Susun**, lalu pecah polanya: varian rusak, tinggi beda sedikit, benda yang menandakan orang.
7. **Cahaya**: satu sumber utama dengan arah yang jelas, satu isi, dan satu aksen di tujuan.
8. **Alam dan sebaran** bergerombol, mengikuti air, naungan, dan kemiringan.
9. **Hitung satu adegan** dari titik paling ramai, lalu ukur di perangkat kecilnya.

## Contoh jadi

Dermaga nelayan, tempat pemain naik perahu dan menjual ikan. Target HP.

> **Alasan:** air di sini tenang karena ada karang pemecah ombak, pasar pindah ke atas air sesudah gudang lama terbakar, dan perahu datang waktu subuh. Bekasnya: karang di kejauhan, tiang gosong di pangkal dermaga, lampu gantung di tiap lapak.
>
> **Bentuk:** huruf L, 20 × 4 m lalu 12 × 4 m, luas 128 meter persegi. Kisi 2 m, jadi 32 petak lantai. Lebar 4 m cukup untuk dua orang berpapasan dan satu berhenti.
>
> **Kit, 12 potongan:** lantai utuh, lantai berlubang, lantai miring, tepi, sudut dalam, sudut luar, tiang, tiang gosong, pagar, tangga ke air, atap lapak, meja lapak.
>
> | Isi | Jumlah × segitiga | Total |
> | --- | --- | --- |
> | lantai | 32 × 240 | 7.680 |
> | tiang | 36 × 120 | 4.320 |
> | pagar | 14 × 180 | 2.520 |
> | lapak | 3 × 2.400 | 7.200 |
> | perahu | 4 × 1.500 | 6.000 |
> | prop (keranjang, jaring, lampu) | 30 × 300 | 9.000 |
> | **Satu adegan** | | **36.720** |
>
> **Bahan:** tiga. Satu trim kayu untuk seluruh kit, satu atap dan kain, satu atlas prop.
>
> **Tiga gambar:** ujung dermaga dengan perahu pertama datang, dilihat dari pangkal. Barisan lampu lapak dari air. Tiang gosong dengan gudang lama di belakangnya, dekat titik masuk supaya orang bertanya.
>
> **Pemecah pola:** 5 dari 32 petak memakai varian berlubang, tiap tiang diputar kelipatan 90 derajat dan tingginya beda sampai 8 cm, dan satu petak diganti papan baru yang warnanya belum pudar.
>
> **Belum dicek:** jumlah segitiga itu rencana. Yang menentukan tetap FPS di HP terkecil waktu pasar ramai.

## Yang sering salah

- **Hiasan ditabur rata.** Bagi jadi tempat ramai dan tempat kosong, supaya ramainya terasa.
- **Pintu dan lorong seukuran asli** di kamera orang ketiga. Besarkan 10 sampai 25%, sama di semua tempat.
- **Cahaya dari mana-mana.** Tidak ada bayangan yang menunjuk arah, jadi tidak ada bentuk.
- **Dunia bersih tanpa bekas dipakai.** Tambahkan jalur yang terinjak, noda air, barang yang ditinggal.
- **Satu mesh raksasa.** Tidak bisa dipakai ulang, dan selalu digambar utuh.
- **Pohon miring mengikuti lereng.** Baca bagian 6 kartunya.

## Diterima kalau

- Orang baru tahu harus jalan ke mana dalam lima detik tanpa penunjuk.
- Kit lolos uji 2 × 2, tanpa celah dan bidang kembar.
- Tiga gambar yang dijanjikan ada dan dilihat dari kamera pemain.
- Hitungan satu adegan ada, dan disebut mana yang sudah diukur di perangkat.
- Tidak ada celah yang menjebak, dan tabrakannya lebih sederhana dari bentuknya.
