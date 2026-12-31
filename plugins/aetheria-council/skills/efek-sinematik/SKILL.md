---
name: efek-sinematik
description: "Merancang cutscene dan adegan besar 3 sampai 12 detik: sebab, lembar ketukan, kamera, satu puncak, dan cara memulihkan dunia."
argument-hint: "[tokoh, senjata atau kekuatannya, dan mesinnya]"
disable-model-invocation: true
---

# Cutscene dan adegan besar

Baca `{akar}/bersama/spesialis.md`, lalu `lembar-ketukan.md`, `bahasa-klip.md`, dan `vfx.md` di `{akar}/skills/efek/referensi/`, ditambah satu kartu mesin di folder yang sama (`target-roblox.md` atau `target-lain.md`). `{akar}` berarti `${CLAUDE_PLUGIN_ROOT}`. Kalau skill VFX mesinnya terpasang, misalnya `roblox-vfx-forge`, muat untuk cara membuatnya.

Untuk ultimate dalam pertarungan, pakai `efek-ultimate`. Yang di sini adegan yang diceritakan: boss muncul, gerbang terbuka, tokoh pergi, langit berubah.

Adegan besar bekerja karena dunia berubah, lalu berhenti, lalu satu hal terjadi. Jumlah partikel tidak pernah menggantikan itu.

## Yang perlu jelas dulu

- Siapa tokohnya, terbuat dari apa kekuatannya, dan **kenapa sekarang**.
- Diputar kapan: sekali dalam cerita, tiap masuk arena, atau tiap boss kalah. Yang diputar berulang harus bisa dilewati.
- Pemain memegang kendali atau tidak selama adegannya, dan apa yang boleh berubah di dunia sesudahnya.
- Pemain lain ikut melihatnya atau tidak.

## Langkah

1. **Kalimat sebab.** "X melakukan Y, dan karena itu dunia Z." Kalau dunia berubah tanpa ada yang menyebabkannya, adegannya cuma latar yang berganti.
2. **Bentuk khas.** Satu bentuk yang bisa digambar hitam di kertas kecil, datang dari senjata atau cerita tokoh. Buat tiga pilihan, buang yang bisa dipakai tokoh lain.
3. **Ketukan.** Tenang, pemicu kecil, dunia berubah, tersusun, hening, puncak, akibat, sisa. Panjangnya tidak rata. Sebagian besar waktu dipakai **sebelum** puncak.
4. **Yang diambil sebelum puncak**: suara, cahaya, atau gerak. Pilih dua.
5. **Puncak** dirancang per frame untuk 8 frame pertama, menurut bagian 5 `vfx.md`.
6. **Kamera.** Pelan hampir sepanjang waktu, mendekat sebelum puncak, melebar sesudahnya. Tiap potongan menjawab: apa yang baru diketahui penonton?
7. **Balok polos.** Jalankan ketukannya dengan kotak dan trek pandu dari `rakit_sfx.py`. Kalau waktunya sudah terasa di sini, sisanya tinggal dipercantik. `pratinjau_vfx.py` membuatkan video kasarnya dari lembar yang sama.
8. **Panggung 3D** kalau tokohnya ikut berakting atau ada klip contoh: `efek-panggung-3d`. Adegan `studio` di sana contoh dunia yang diganti, benda besar yang dirakit, hening, lalu pulih.
9. **Lapisan satu per satu**: bentuk utama, cahaya, permukaan, serpihan, udara, sisa.
10. **Pulihkan semuanya.** Cahaya, kamera, volume, langit, dan objek, di setiap jalan keluar: selesai, dilewati, mati, dan pindah tempat.
11. **Versi ringan** untuk HP dan versi "kurangi gerak". Tulis ketukan mana yang tetap ada.

## Contoh jadi

Tokoh: penenun. Kekuatannya benang. Adegan pembuka babak terakhir, 6 detik, sekali dalam cerita.

> **Sebab:** ia menarik satu benang dari udara, dan langit ternyata kain yang ikut tertarik.
> **Bentuk khas:** satu garis lurus sangat tipis dari jarinya ke langit. Kerutannya menyebar dari garis itu.
>
> ```json
> {"judul": "Kain langit", "sebab": "Penenun menarik benang, langit ikut tertarik", "fps": 60, "durasi": 6.0,
>  "ketukan": [
>   {"t": 0.0,  "nama": "berdiri",       "jenis": "tenang", "kuat": 0.1},
>   {"t": 0.7,  "nama": "jari menjepit", "jenis": "pemicu", "kuat": 0.2, "gambar": "satu titik terang di ujung jari"},
>   {"t": 1.1,  "nama": "ditarik",       "jenis": "naik", "sampai": 3.2, "kuat": 0.55, "gambar": "langit berkerut menuju garis, bayangan awan miring"},
>   {"t": 3.2,  "nama": "tegang",        "jenis": "hening", "sampai": 3.62, "kuat": 0, "gambar": "semua diam, benang bergetar satu piksel"},
>   {"t": 3.62, "nama": "putus",         "jenis": "hantam", "kuat": 1.0, "kilat": true, "kamera": "melebar 2 frame kemudian"},
>   {"t": 3.75, "nama": "kain jatuh",    "jenis": "akibat", "sampai": 5.1, "kuat": 0.45, "gambar": "langit turun sebagai lipatan, menutup menara di kejauhan"},
>   {"t": 5.5,  "nama": "sehelai",       "jenis": "sisa", "kuat": 0.15, "gambar": "satu benang turun ke telapak tangannya"}]}
> ```
>
> **Delapan frame puncak:** (1) garis benang tebal hitam di langit pucat, tokoh jadi siluet. (2) garisnya terbelah dua. (3) dua ujungnya melenting, tinta mengikuti arah lenting. (4) warna kembali, lebih gelap dari semula. (5 sampai 8) kerutan langit lepas dari tengah ke tepi.
>
> **Kamera:** dari tangan, mendekat 15% selama tarikan, diam saat tegang, potong ke lebar dari belakang tokoh di frame ke-2 sesudah putus. Tidak ada guncangan sampai kain menyentuh tanah di 4,3.
>
> **Dibuang:** benang warna-warni, tokoh melayang, lingkaran di tanah. Ketiganya bisa ada di jurus siapa saja.
>
> **HP:** kerutan langit jadi satu tekstur yang bergeser, lipatan 3 bukan 12. **Kurangi gerak:** kilat diganti langit yang menggelap 0,3 detik, kamera tidak memotong.

Bagian sebelum puncak 3,6 dari 6 detik, 60%. Heningnya 0,42 detik, 7% dari adegan.

## Yang sering salah

| Terasa | Sebabnya | Ubah |
| --- | --- | --- |
| panjang dan membosankan | tarikan tidak punya kejadian baru | tiap 0,5 sampai 0,8 detik satu perubahan yang terlihat |
| ramai, tidak ingat apa-apa | dua atau tiga puncak sama besar | sisakan satu, yang lain diturunkan separuh |
| puncaknya biasa saja | tidak ada yang diambil sebelumnya | hening dan gelap dulu |
| tempelan di atas tokoh | tubuhnya diam berpose | tangannya yang menyebabkan semuanya |
| pemain lain kesal | menutupi layar mereka 6 detik | pemain lain melihat versi 1,5 detik tanpa kamera |
| langit tetap ungu sesudah selesai | satu jalan keluar tidak memulihkan | satu fungsi pulih untuk semua jalan |

## Diterima kalau

- Kalimat sebabnya ada, dan bentuk khasnya gagal kalau dipindah ke tokoh lain.
- `ketukan.json` lolos `rakit_sfx.py`, puncaknya satu, kilatnya paling banyak dua.
- Selisih gambar dan suara di puncak paling banyak satu frame, diukur.
- Sisa objek, cahaya, kamera, dan volume kembali persis, juga saat dibatalkan di tengah.
- Rubrik di `rubrik.md` rata-rata 2,3 ke atas, dan ditulis bahwa mata pengguna belum menilainya.
