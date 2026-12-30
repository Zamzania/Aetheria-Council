# Standar mutu studio

Dipakai pembuat sebagai target dan lead sebagai alat ukur. Aturan proyek menang kalau berbeda.

"Mendekati AAA" di sini berarti gaya yang utuh, detail yang disengaja, umpan balik yang terasa, dan tidak ada bagian yang kelihatan belum selesai. Bukan berarti jumlah poligon setinggi-tingginya.

## Desain
- Dalam 10 detik pertama pemain baru melakukan sesuatu dan mendapat balasan. Dalam 30 detik ia tahu tujuannya, tanpa membaca paragraf.
- Setiap aksi penting dijawab oleh gambar, suara, dan perubahan keadaan.
- Selalu ada satu tujuan dekat dan satu tujuan jauh yang terlihat.

## Cerita
- Nama dan kejadian cocok dengan kanon.
- Tempatnya bercerita walaupun semua dialog dilewati.

## Level
- Dari titik mana pun di jalur utama, ada landmark atau petunjuk arah.
- Tidak ada benda tumpang tindih, melayang, tenggelam, atau tembus.
- Pengulangan aset tidak terlihat dalam satu bidang pandang.

## 3D
- Siluet dikenali saat aset dihitamkan dan dikecilkan ke ukuran main.
- Tepi menangkap cahaya, dan tidak ada tebal nol pada benda padat.
- Kekasaran bervariasi, logam benar-benar logam, dan arah normal benar.
- Tingkat langka lebih tinggi berarti bentuk dan bahan lebih mewah, bukan ganti warna.
- Lolos `cek_glb.py` untuk mesin tujuannya, dengan batas proyek kalau ada.

## Efek, kamera, animasi
- Ada tahap tenang, isyarat, jeda, puncak, dan pulih. Puncaknya satu dan jelas paling besar.
- Bentuknya khas untuk jurus itu, bukan bola atau cincin polos bawaan.
- Efek dan suara menempel pada penanda animasi.
- Tidak menutupi lawan atau tanda bahaya terlalu lama, dan tidak meninggalkan sisa objek.
- Kilat layar penuh paling banyak tiga per detik, dan ada versi "kurangi gerak".

## Satu keluarga, tiap anggota berbeda
Sebelum membuat satu keluarga (ras, senjata, elemen, monster, ikan), tulis tabel pembedanya, satu baris per anggota:

| Anggota | Siluet | Gerak | Bahan | Bunyi | Tanda yang hanya miliknya |
| --- | --- | --- | --- | --- | --- |

- Dua anggota yang bedanya cuma warna berarti belum selesai. Bedakan paling sedikit di dua kolom, salah satunya siluet atau gerak.
- Makin langka, makin kaya: bentuk lebih rumit, bahan lebih mewah, efek berlapis, dan bunyi sendiri. Yang biasa tetap rapi dan sederhana, supaya yang langka terasa.
- Yang sudah ada didata dulu, supaya yang baru tidak kembar dengan yang lama.

## Kode
- Di game daring, server memeriksa setiap permintaan klien.
- Data pemain lama tetap terbaca, dan gagal memuat tidak pernah menimpa data.
- Konsol bersih dari kesalahan baru.

## UI
- Muat dan terbaca di HP Android kecil, dan tidak tertutup jempol.
- Semua keadaan ada: kosong, memuat, gagal, terkunci.

## Suara
- Awal suara pas dengan kejadiannya, dan pengulangan punya variasi.
- Hantaman utama terdengar di speaker HP.

## Performa
- Jatah 60 FPS adalah 16,67 ms per frame. Ukur di satu perangkat patokan sepanjang pengerjaan.
- Pakai ulang mesh dan tekstur supaya bisa digabung. Kurangi transparansi bertumpuk, cahaya berbayang, dan partikel.

## Sebelum bilang selesai
- Setiap kriteria terima punya bukti dan labelnya.
- Yang belum dicek ditulis, terutama tampilan di dalam game, perangkat asli, dan rasa main menurut manusia.
