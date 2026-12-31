---
name: studio-ui
description: "Merancang atau membenahi HUD dan menu game: letak, ukuran sentuh, semua keadaan, dan pemeriksaan di HP kecil."
argument-hint: "[layar yang dibuat, atau keluhannya]"
disable-model-invocation: true
---

# HUD dan menu game

Baca `{akar}/bersama/spesialis.md` dan `{akar}/skills/studio/referensi/ui-game.md`. Untuk warna dan huruf, tambah `{akar}/skills/desain/referensi/warna-tipe.md`. `{akar}` berarti `${CLAUDE_PLUGIN_ROOT}`.

HUD yang bagus tidak diperhatikan sampai dibutuhkan. Menu yang bagus selesai dalam dua sentuhan.

## Yang perlu jelas dulu

- Layar terkecil yang didukung, dan alat masukannya: sentuh, gamepad, mouse.
- Komponen, huruf, dan ikon yang sudah dipakai game itu.
- Keputusan yang diambil pemain sambil melihat layar ini.

## Langkah

1. **Daftar pertanyaan pemain.** "Masih bisa bertahan? Jurusku siap? Ke mana?" Tiap unsur layar menjawab satu pertanyaan. Yang tidak menjawab apa pun dibuang.
2. **Kapan dibutuhkan.** Selalu, saat bertarung, saat berubah, atau saat dicari. Hanya yang pertama yang tinggal di layar.
3. **Letak.** Tengah layar milik permainan. Yang saling berhubungan berdekatan. Di HP, sudut bawah milik jempol.
4. **Hitung luas.** Jumlah luas semua kotak dibagi luas layar. Di bawah 11% untuk HUD.
5. **Semua keadaan.** Kosong, memuat, gagal, terkunci beserta alasannya, penuh, nama 20 huruf, jumlah tujuh angka, bahasa yang dua kali lebih panjang.
6. **Jalan masuk dan keluar.** Dari mana dibuka, satu tindakan utamanya apa, bagaimana kembali. Tombol kembali selalu di tempat yang sama.
7. **Dunia yang sama.** Bentuk, bahan, dan bunyi panel datang dari dunia game itu, tapi teksnya tetap di atas bidang tenang.
8. **Ukur di tiap ukuran layar** lewat data: keluar layar, bertumpuk, teks terpotong, sasaran sentuh terlalu kecil.

## Contoh jadi

HUD game aksi di HP mendatar, patokan 800 × 360.

> | Unsur | Menjawab | Letak | Ukuran | Muncul |
> | --- | --- | --- | --- | --- |
> | Nyawa | masih bisa bertahan? | kiri atas, di bawah bilah platform | 180 × 20 | selalu. Berdenyut hanya di bawah 25% |
> | Tiga jurus | siap belum? | kanan bawah, melingkari jempol, di luar tombol lompat | 56 × 56 | selalu saat memegang senjata |
> | Peta kecil | ke mana? | kanan atas | 90 × 90 | hilang saat bertarung |
> | Tujuan | sedang apa? | tengah atas | 220 × 28 | 5 detik saat berubah, lalu tinggal ikon |
>
> **Luasnya:** 3.600 + 3 × 3.136 + 8.100 + 6.160 = 27.268 dari 288.000 piksel, 9,5%. Saat bertarung peta hilang, jadi 6,7%. Di sepertiga tengah layar: nol.
>
> **Jurus belum siap:** ikon meredup dan terisi dari bawah, angka detik muncul hanya di bawah 3. **Kena jeda panjang:** getar kecil dan bunyi tumpul, tanpa pesan teks.
>
> **Dibuang:** tulisan "HP 100/100" (pemain melihat panjangnya), tombol pengaturan (masuk ke menu jeda), dan daftar misi (jadi satu tujuan).
>
> **Keadaan yang diuji:** nyawa 1%, tiga jurus jeda bersamaan, tujuan berbahasa Jerman 38 huruf (dua baris, tinggi jadi 44), bilah atas platform muncul.

## Yang sering salah

| Salah | Akibat | Perbaikan |
| --- | --- | --- |
| semua informasi tampil terus | yang penting tenggelam | pindahkan ke "saat berubah" |
| kartu gelap bening dengan garis ungu | terasa dasbor kantor | bahan dari dunia game |
| tombol di atas tongkat gerak | jalan malah membuka tas | jarak dari sudut jempol di `ui-game.md` |
| diperiksa di layar komputer saja | teks 9 piksel di HP | hitung di ukuran terkecil dulu |
| ikon tanpa nama untuk hal yang jarang dipakai | pemain menebak | nama pendek, atau tampil saat ditahan |
| jendela konfirmasi untuk semua hal | orang menekan "ya" tanpa membaca | konfirmasi hanya untuk yang tidak bisa dibatalkan |

## Diterima kalau

- Tiap unsur punya pertanyaan yang dijawabnya dan waktu munculnya.
- Tabel lolos dan gagal ada untuk semua ukuran layar, dengan angka.
- Sasaran sentuh 44 piksel ke atas, kontras teks 4,5:1 ke atas, dihitung dengan `{akar}/skills/desain/alat/cek_warna.py` kalau warnanya sudah pasti.
- Semua keadaan di langkah 5 punya gambar atau keterangan.
- Bisa dijalankan penuh dengan gamepad kalau game-nya mendukung.
