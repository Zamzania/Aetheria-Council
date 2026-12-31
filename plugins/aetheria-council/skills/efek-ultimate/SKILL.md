---
name: efek-ultimate
description: "Merancang ultimate sekelas gim besar, gambar dan suaranya per frame, lengkap dengan video pratinjau dan trek suaranya."
argument-hint: "[tokoh, senjata atau kekuatannya, panjangnya, dan mesinnya]"
disable-model-invocation: true
---

# Ultimate

Baca `{akar}/bersama/spesialis.md` dan `{akar}/bersama/alat.md`, lalu `ultimate.md`, `frame-demi-frame.md`, `adegan-3d.md`, `gaya-gim.md`, `tinta.md`, `unsur.md`, dan `lembar-ketukan.md` di `{akar}/skills/efek/referensi/`. Saat memasang ke mesin, baru buka `tekstur.md` dan satu kartu mesin. `{akar}` berarti `${CLAUDE_PLUGIN_ROOT}`.

Ultimate yang diingat orang punya satu alasan, satu bentuk, satu lubang, dan satu ledakan. Semua yang lain ada untuk membuat ledakan itu terasa jauh.

## Yang perlu jelas dulu

- Siapa tokohnya, bekerja dengan benda apa, dan **apa yang ia lakukan pada dunia**.
- Kameranya bebas atau dikunci, dan gimnya aksi langsung atau giliran. Itu memilih susunannya: goresan atau panggung.
- Dipakai tiap berapa detik. Di bawah 60 detik, ultimatenya 2,5 sampai 3,5 detik.
- Mesin, HP paling lemah yang didukung, dan berapa pemain bisa memakainya bersamaan.

## Langkah

1. **Kalimat sebab.** "X melakukan Y pada Z, karena itu W." Ledakan yang tidak punya sebab hanya latar yang ramai.
2. **Satu motif, empat ukuran.** Benda dari cerita tokohnya, dipakai sebagai butiran, sebagai tirai penutup kamera, sebagai bentuk raksasa, dan sebagai benda terakhir yang tersisa.
3. **Dua warna dan tangganya.** Badan dan aksen, lalu urutan mendinginnya: putih, badan, nada tetangga, nada dalam. Paling bagus kalau urutannya punya alasan fisik.
4. **Lembar ketukan.** Mulai dari salah satu susunan di bagian 3 `ultimate.md`, ganti sebab, nama, dan panjangnya. Tiga perempat waktu berada sebelum puncak.
5. **Suara dulu.** `racik_sfx.py` dengan unsur dan motif nadanya. Kalau waktunya sudah tegang tanpa gambar, gambarnya akan bekerja.
6. **Pratinjau.** `pratinjau_vfx.py` dengan `--suara campur.wav`. Buka `lembar.png` dan lihat frame puncaknya satu per satu.
7. **Panggung 3D** kalau ada klip contoh, atau tokohnya terlihat di layar: pindah ke `efek-panggung-3d` untuk pose, kain, 5 sampai 9 jarak kamera, dan cahaya di badan. Pratinjau datar hanya membuktikan waktunya.
8. **Isi yang sesudah puncak.** 4 sampai 8 susulan, satu benda yang rusak, dan lantai yang dicat ulang, menurut bagian 3 sampai 5 `adegan-megah.md`. Kalau ultimatenya punya waktu tetap, kunci kejadian besarnya ke ketukan musik lewat `efek-ketukan`.
9. **Ganti bentuk bawaan.** Tekstur dari `efek-tekstur`, dipasang di kolom `lapisan`. Bentuk utama dibuat khusus. Yang bawaan dimatikan dengan `"bawaan": false` kalau sudah ada gantinya.
10. **Frame puncak ditulis**, frame 0 sampai 30: gambar, kamera, tubuh, suara, seperti contoh di bawah.
11. **Pasang di mesin** menurut kartunya, bentuk utama dulu, lalu cahaya, permukaan, serpih, udara, sisa.
12. **Tiga versi lain**: untuk pemain di sekitarnya, untuk HP kecil, dan untuk "kurangi gerak".
13. **Pulihkan semuanya** lewat satu fungsi, di semua jalan keluar: selesai, dilewati, mati, pindah tempat.

## Contoh jadi

Peniup kaca, gim aksi, sekali per pertarungan, 6,6 detik.

> **Sebab:** ia meniup langit jadi gelembung kaca, lalu mengetuknya sampai pecah.
> **Motif:** lengkung kaca. Sebagai butiran: beling. Sebagai tirai: dinding gelembung yang lewat di depan kamera. Sebagai bentuk raksasa: langit yang melengkung. Sebagai sisa: satu pecahan yang masih membawa bintang.
> **Warna:** jingga kaca panas, aksen hijau botol. Mendinginnya sungguhan: putih, jingga, merah bata, hijau, bening.
>
> ```json
> {"judul": "Malam di dalam kaca", "sebab": "Peniup kaca meniup langit jadi gelembung, lalu mengetuknya sampai pecah",
>  "kelas": "ultimate", "panggung": "ruang", "fps": 30, "durasi": 6.6, "ketukan": [
>   {"t": 0.0,  "nama": "menarik napas", "jenis": "tenang", "kuat": 0.1},
>   {"t": 0.5,  "nama": "ujung pipa menyala", "jenis": "pemicu", "kuat": 0.3},
>   {"t": 1.0,  "nama": "langit ditiup", "jenis": "naik", "sampai": 3.3, "kuat": 0.6, "bawaan": false, "lapisan": [
>     {"gambar": "cincin_patah", "t": 0.1, "umur": 2.2, "x": 0.63, "y": 0.55, "besar": [0.1, 1.5], "putar": [0, 25], "kurva": "lunak", "terang": 1.2},
>     {"gambar": "spiral", "t": 0.7, "umur": 1.6, "x": 0.63, "y": 0.55, "besar": [1.3, 0.9], "putar": [0, 200], "kurva": "rata", "warna": "dalam", "terang": 0.9}]},
>   {"t": 1.9,  "nama": "bintang terperangkap", "jenis": "detak", "kuat": 0.3},
>   {"t": 2.7,  "nama": "kaca mengeras", "jenis": "detak", "kuat": 0.4},
>   {"t": 3.3,  "nama": "kuku diangkat", "jenis": "hening", "sampai": 3.75, "kuat": 0},
>   {"t": 3.75, "nama": "satu ketukan", "jenis": "hantam", "rupa": "pukul", "kuat": 1.0, "kilat": true, "tinta": 0.2, "lapisan": [
>     {"gambar": "retak", "t": 0.23, "umur": 1.6, "x": 0.63, "y": 0.5, "besar": [1.5, 1.6], "warna": "inti", "terang": 1.6},
>     {"gambar": "serpih", "t": 0.23, "umur": 1.1, "x": 0.63, "y": 0.5, "besar": [0.1, 0.2], "jumlah": 22, "sebar": 0.9, "kurva": "meledak", "warna": "aksen", "campur": "alfa"}]},
>   {"t": 4.1,  "nama": "hujan kaca", "jenis": "akibat", "rupa": "serpih", "sampai": 6.0, "kuat": 0.55},
>   {"t": 5.6,  "nama": "satu pecahan", "jenis": "sisa", "kuat": 0.2}]}
> ```
>
> | Frame (30 fps) | Gambar | Kamera dan tubuh | Suara |
> | --- | --- | --- | --- |
> | −14 sampai −1 | semua gelap, satu garis pantulan di dinding kaca | diam. Hanya kukunya yang bergerak | satu nada sangat tipis, lalu kosong 80 ms |
> | 0 | bintang empat lengan di ujung kuku, musuh memutih | diam | kuku ke gelas: tajam, tanpa bas |
> | 1 sampai 6 | tinta: pancar, baji jingga, serpih, sabit, busur di latar putih, bercak jingga | bergeser 1% per gambar | tiga goresan kering, kiri, kanan, kiri |
> | 7 | warna kembali, inti putih, latar masih gelap | mundur 8% dalam 2 frame | bas dan badan jatuh di sini |
> | 8 sampai 15 | langit retak dari titik ketuk, beling hijau terlempar | guncang 10 frame, meluruh | kaca pecah lebar, akor motif |
> | 16 sampai 25 | beling gelap lewat di depan cahaya, bintangnya ikut jatuh | melebar pelan | gelombang kedua, bagian paling keras |
> | 26 ke atas | jingga jadi hijau, lalu bening | diam | denting makin jarang, satu nada terakhir |
>
> **Hasil ukur** (`--unsur es --nada "E5 B5 G#5"`): kilat 2 per detik, bagian nyaris putih paling besar 8,1% layar. Kenanya tepat di ketukan, 80 ms sebelumnya 44 dB lebih pelan, dan bas selama tinta 49 dB di bawah ledakan.
>
> **Pemain lain** melihat retakan dan beling saja, 1,2 detik, tanpa kamera. **HP:** gelembung satu bidang, beling 8. **Kurangi gerak:** satu gambar tinta ditahan 0,2 detik, tanpa guncangan.
>
> **Dibuang:** api dari pipa dan naga kaca. Keduanya lebih ramai, dan keduanya bisa milik tokoh lain.

## Yang sering salah

- **Puncak datang di tengah** dan pemain menunggu. Di permainan, puncaknya di tiga perempat, lalu akibatnya jalan terus sambil pemain bergerak. Yang boleh panjang sesudah puncak hanya sinematik.
- **Sepi sesudah puncak.** Satu ledakan lalu kosong terasa kecil, sebesar apa pun ledakannya.
- **Latar tidak digelapkan.** Efeknya lalu dinaikkan terus sampai layarnya putih.
- **Bas bersama frame tinta.** Ledakannya kehilangan tempat mendarat.
- **Tiga warna atau lebih.** Yang tertinggal di ingatan jadi tidak satu pun.
- **Kameranya satu jarak.** Klip gim yang diukur memakai 5 sampai 9 jarak dalam satu ultimate, dan tiap pergantiannya ditutup sesuatu.
- **Tokohnya berpose, dunianya yang bekerja.** Tangannya harus menyebabkan tiap perubahan.
- **Bentuk bawaan alat dibiarkan.** Itu balok penyangga, bukan jurusnya.

## Diterima kalau

- Motif dan sebabnya gagal kalau dipindah ke tokoh lain.
- `pratinjau_vfx.py` dan `racik_sfx.py` selesai tanpa catatan "Periksa", atau catatannya dijawab.
- Kilat paling banyak tiga per detik, dan selisih gambar dan suara di puncak paling banyak satu frame di mesinnya.
- Semua yang diubah kembali seperti semula, juga saat dibatalkan di tengah tinta.
- Rubrik di `rubrik.md` rata-rata 2,3 ke atas, dan ditulis apa yang belum dilihat mata dan didengar telinga pengguna.
