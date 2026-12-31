---
name: studio-performa
description: "Membuat game lancar: mengukur dulu, menemukan biang terbesar, memperbaiki satu, lalu mengukur lagi."
argument-hint: "[game atau adegan yang berat, dan perangkatnya]"
disable-model-invocation: true
---

# Kelancaran game

Baca `{akar}/bersama/spesialis.md`, `{akar}/skills/studio/referensi/performa.md`, dan kartu mesinnya (`target-roblox.md` atau `target-lain.md`, folder yang sama). Untuk aset 3D, `{akar}/skills/desain/referensi/3d-anggaran.md`. `{akar}` berarti `${CLAUDE_PLUGIN_ROOT}`.

Biang yang ditebak biasanya salah. Ukur, perbaiki yang terbesar, ukur lagi.

## Yang perlu jelas dulu

- Perangkat patokan: HP murah yang nyata dipakai pemainnya, bukan komputer pembuatnya.
- Beratnya kapan: selalu, saat efek, saat ramai, atau makin lama makin parah.
- Batas yang tidak boleh dikorbankan: siluet, jarak pandang, jumlah pemain.

## Langkah

1. **Adegan uji** yang bisa diulang: tempat paling padat, pemain penuh, efek berjalan, kamera di titik yang sama, 60 detik.
2. **Angka awal**: median waktu per frame, 1% terlambat, panggilan gambar, segitiga, memori, partikel hidup.
3. **Siapa yang membatasi.** Kecilkan resolusi gambar. Kalau jadi lancar, kartu gambarnya. Kalau tidak, prosesor. Kalau lancar lalu berhenti mendadak, memori.
4. **Urutkan biang** menurut milidetik yang dimakannya, bukan menurut yang paling mudah.
5. **Satu perbaikan**, yang hasilnya paling besar dan paling sedikit terlihat. Tulis ramalan hematnya.
6. **Ukur lagi** di adegan yang sama. Hasilnya dibandingkan dengan ramalan. Kalau meleset jauh, pemahamannya salah, jadi kembali ke nomor 3.
7. **Berhenti** kalau jatahnya tercapai dengan sisa 10%. Sesudah itu tiap perbaikan mengorbankan sesuatu tanpa ada yang merasakannya.
8. **Uji panas**: sepuluh menit di perangkat asli.

## Contoh jadi

Kota pelabuhan, target 30 FPS di HP murah (jatah 33,3 ms).

> **Awal:** median 46 ms, 1% terlambat 71 ms. Resolusi diperkecil separuh: 31 ms. Jadi kartu gambar yang membatasi.
>
> | Biang | Bukti | Perkiraan hemat | Yang hilang |
> | --- | --- | --- | --- |
> | 214 lampu minyak, masing-masing cahaya berbayang | 38 terlihat sekaligus dari dermaga | 9 ms | bayangan kecil di dinding |
> | 61 tekstur 2048 di benda sekecil gelas | memori tekstur 610 MB | 2 ms, dan mencegah berhenti mendadak | tidak terlihat dari jarak main |
> | peti yang sama diunggah sebagai 14 mesh berbeda | 14 id, bentuk sama | 3 ms | tidak ada |
> | daun transparan bertumpuk 6 lapis | penghitung lapisan di pohon alun-alun | 4 ms | pinggiran daun sedikit lebih kasar |
>
> **Urutan:** bayangan lampu dimatikan kecuali dua yang terdekat, lalu mesh peti disamakan, lalu tekstur jadi 512, lalu daun.
>
> | Sesudah | Median | 1% terlambat |
> | --- | --- | --- |
> | awal | 46 | 71 |
> | bayangan lampu | 36 | 58 |
> | mesh disamakan | 33 | 49 |
> | tekstur 512 | 31 | 40 |
> | daun 6 jadi 3 lapis | 28 | 36 |
>
> Median 28 ms, 16% di bawah jatah. 1% terlambat 36 ms masih lewat sedikit, sebabnya kapal yang dimuat mendadak. Itu pekerjaan berikutnya, dan dilaporkan, tidak disembunyikan.

Cek sisanya: (33,3 − 28) ÷ 33,3 = 16%.

## Yang sering salah

- **Memakai FPS rata-rata.** Rata-rata 40 bisa berarti lancar lalu macet setiap dua detik.
- **Mengukur di editor.** Server dan klien jalan bersamaan di sana. Pakai untuk membandingkan sebelum dan sesudah, bukan untuk menyatakan lancar.
- **Lima perbaikan sekaligus.** Tidak ketahuan mana yang menolong, dan mana yang merusak tampilan.
- **Mengurangi segitiga lebih dulu.** Sering bukan itu biangnya. Lihat bayangan, tumpukan transparan, dan panggilan gambar.
- **Kerja per frame untuk benda jauh.** 0,2 sampai 0,5 detik sekali sudah cukup.

## Diterima kalau

- Ada angka sebelum dan sesudah di adegan yang sama, median dan 1% terlambat.
- Tiap perbaikan menyebut apa yang hilang dari tampilan.
- Yang belum diukur di perangkat asli ditulis jelas.
- Perubahan aset pengguna disalin dulu, dan penggantiannya menunggu "ya".
