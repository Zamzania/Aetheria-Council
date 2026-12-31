---
name: efek-bedah-klip
description: "Membedah klip contoh per frame, gambar dan suaranya, lalu mengubahnya jadi aturan waktu yang bisa dipakai untuk efek sendiri."
argument-hint: "[path klip.mp4, dan bagian mana yang disukai]"
disable-model-invocation: true
---

# Membedah klip contoh

Baca `{akar}/bersama/spesialis.md`, `{akar}/bersama/alat.md`, `{akar}/skills/efek/referensi/bahasa-klip.md`, `{akar}/skills/efek/referensi/frame-demi-frame.md`, dan `{akar}/skills/efek/referensi/adegan-3d.md`. `{akar}` berarti `${CLAUDE_PLUGIN_ROOT}`.

Yang diambil dari sebuah klip adalah **waktunya**: apa yang terjadi sebelum puncak, berapa lama, dan apa yang tertinggal. Gambar, tokoh, dan suaranya tetap milik pembuatnya.

## Yang perlu jelas dulu

- Bagian mana yang membuat pengguna suka. Kalau ia bilang "keren aja", tunjukkan tiga frame dan tanya yang mana.
- Klipnya mau jadi apa: efek di game, video, atau bahan belajar.
- Klip punya bingkai kabur di atas dan bawah? Potong bagian itu saat mengukur (`--potong`).

## Langkah

1. **Ukur.** Jalankan `efek/alat/bedah_klip.py "<klip>" --out "<folder>"`. Hasilnya `laporan.md` dan `lembar.png`. Alat ini butuh numpy dan ffmpeg.
   Kalau pengguna minta detail penuh, atau klipnya jadi acuan utama, tambah `--semua`: folder `semua/` berisi **setiap** frame, bernomor, berurutan.
2. **Lihat lembarnya sebagai gambar**, lalu baca laporannya. Tandai semua puncak: terang, gerak, dan suara.
3. **Perbesar tiap puncak**: 15 frame di sekitarnya dalam satu gambar.
   ```text
   ffmpeg -ss <detik mulai> -i "<klip>" -vf "fps=30,scale=320:-1,tile=5x3" -frames:v 1 puncak-1.png
   ```
4. **Lihat semua frame, kalau `--semua` dipakai.** Buka lembarnya berurutan tanpa melompat, 3 atau 4 lembar sekali jalan, dan langsung tulis catatannya sebelum lanjut:
   ```text
   345-347 | badan: dada memutar dulu, pinggul menyusul 2 frame ; efek: sabit putih 9% tinggi layar, tepinya berduri ; cahaya: latar hampir hitam
   ```
   Satu baris untuk 1 sampai 3 frame di saat kena, paling panjang 20 frame di bagian tenang. Cek dengan `bedah_klip.py "<klip>" --out "<folder>" --periksa catatan.txt` sampai tidak ada yang bolong. Klip di atas 1.000 frame: bagi per lembar, dan simpan catatan tiap bagian supaya tidak diulang.
5. **Empat pertanyaan untuk tiap puncak.** Sebabnya apa? Apa yang **diambil** 2 sampai 8 frame sebelumnya (volume, bass, cahaya, gerak)? Urutan framenya apa? Ekornya berapa lama?
6. **Kamera, badan, dan cahaya.** Kamera: jarak ke tokoh tiap bidikan, sudut, dan pada frame ke berapa ia memotong. Badan: garis dari kaki sampai senjata, dan berapa lama pose ditahan. Kain: berapa frame tertinggal. Cahaya: apa yang berubah warna di lantai dan muka. Daftarnya di bagian 1 sampai 4 `adegan-3d.md`.
7. **Tulis sebagai aturan**, bukan daftar benda. "Dunia berganti di belakang benda yang menyapu" bisa dipakai lagi. "Ada jam raksasa" tidak.
8. **Ubah jadi perbandingan.** Hening 0,5 detik di klip 8 detik berarti 6%. Efek 3 detik cukup 0,2 detik.
9. **Kalau hasilnya akan dibandingkan dengan klip ini**, catat 6 sampai 10 momen beserta fungsinya sekarang. Itu bahan sandingan di `efek-panggung-3d`.
10. **Buat lembar ketukan** untuk efek pengguna dengan sebab dan bentuk miliknya sendiri, menurut `lembar-ketukan.md`.

## Contoh jadi

Klip 6,4 detik, 30 fps, tokoh membelah jembatan.

> | Puncak | Detik | Yang diambil sebelumnya | Urutan frame | Ekor |
> | --- | --- | --- | --- | --- |
> | 1, kecil | 1,83 | tidak ada | percik 3 frame | 0,4 detik |
> | 2, **utama** | 3,97 | volume turun 9 dB selama 4 frame, layar menggelap separuh | siluet hitam di putih, garis miring searah tebasan, warna kembali, celah terbuka | debu 1,6 detik, satu papan jatuh di 5,9 |
>
> **Aturan yang dibawa:**
> 1. Puncak pertama sengaja kecil dan tanpa hening, supaya yang kedua terasa lebih besar.
> 2. Lubangnya 4 frame (133 ms) dan mengenai suara **dan** cahaya sekaligus.
> 3. Celah jembatan terbuka 5 frame **sesudah** kilat, jadi mata sempat melihat jembatan yang masih utuh.
> 4. Kamera baru memotong lebar 2 frame sesudah puncak.
> 5. Benda terakhir jatuh sendirian, 2 detik kemudian.
>
> **Yang tidak dibawa:** kilatnya lima kali dalam satu detik. Punya kita paling banyak dua.
>
> **Tidak terdengar, hanya diukur:** bunyi di 3,97 kuat di 60 sampai 250 Hz. Dengarkan detik itu: apakah lebih mirip kayu besar yang patah atau logam?

## Yang sering salah

- **Menyalin bendanya.** Hasilnya terasa tiruan yang lebih murah.
- **Melihat satu frame per detik.** Yang menentukan terjadi dalam 2 sampai 8 frame.
- **Bilang "semua frame" padahal hanya diukur.** Alat mengukur tiap frame, tetapi bentuk, pose, dan lapisan hanya terbaca kalau framenya dilihat. Tulis berapa yang dilihat dan berapa yang cuma diukur.
- **Menghitung efek yang paling ramai sebagai puncak.** Puncak itu tempat **perubahan** terbesar, sering didahului bagian paling sepi.
- **Menebak isi suara.** Alatnya mengukur keras dan nadanya. Apa bendanya, tanyakan ke pengguna.
- **Mengejar semua aturan.** Pilih tiga yang paling cocok dengan jurus pengguna.

## Diterima kalau

- Tiap puncak punya jawaban untuk keempat pertanyaan, dengan detik dan frame.
- Tiga sampai lima aturan ditulis tanpa menyebut benda khas klip itu.
- `ketukan.json` untuk efek pengguna sah: satu puncak, ada hening, kilat di bawah batas. Cek dengan `rakit_sfx.py`.
- Disebut jelas bahwa suaranya hanya diukur, dan detik mana yang perlu didengar.
