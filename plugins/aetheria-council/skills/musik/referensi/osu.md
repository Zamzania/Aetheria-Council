# Map osu!

Kalau `osu-beatmap-forge` terpasang, itu yang membangun mapnya. Kartu ini untuk merencanakan dan menilai, dan berlaku juga kalau pengguna memetakan sendiri di editor. Angkanya diukur 4 November 2026 dari 71 tingkat kesulitan osu!standard di 20 set (1,74 sampai 8,45 bintang, 95 sampai 220 BPM). Itu gambaran yang lazim, bukan aturan peringkat.

## 1. Sebelum satu catatan pun

- Waktu dulu: tempo, titik awal, ketukan pertama bar, dan perubahan tempo. Semua yang lain salah kalau ini salah. Selisih 10 ms sudah terasa.
- Bagi lagu jadi bagian, dan tulis lapisan yang diikuti di tiap bagian: drum, vokal, bass, atau melodi. Mengikuti vokal terus-menerus cepat membosankan.
- Lagu menentukan tingkat tertingginya. Tingkat berikutnya baru dibuat kalau menambah sekitar 15% kejadian yang berbunyi atau satu lapisan baru dibanding tingkat di bawahnya. Kalau bedanya cuma jarak atau ukuran lingkaran, tingkat itu dipaksakan. Tulis tingkat mana yang tidak dibuat dan kenapa.
- Uji temponya terhadap semua pukulan drum, lalu bandingkan dengan kelipatan 1/2, 2/3, 3/2, dan 2. Lagu hip-hop sering terbaca dua kali lebih cepat, dan irama 3-3-2 bisa terbaca 1,5 kali lebih cepat. Pilih yang membuat kick jatuh di ketukan 1 dan snare di 2 dan 4.

## 2. Merancang

- Tiap bagian punya satu gagasan gerak. Reff bukan sekadar lebih rapat, tapi lebih lebar atau lebih mengalir.
- Pola lahir dari bunyinya: pukulan drum jadi rentetan, nada panjang jadi slider, hentakan jadi lompatan.
- Beri istirahat sebelum bagian terberat, sama seperti hening sebelum hantaman.
- Jarak antar catatan punya arti yang tetap dalam satu bagian. Perubahan mendadak harus punya alasan di lagunya.

## 3. Ikut drum, lalu vokal

Mengikuti vokal saja membuat map terasa mudah dan membosankan, walaupun semua angkanya wajar.

- **Pukulan drum adalah klik.** Kick, snare, dan tom yang jelas jadi awal objek, bukan ekor slider. Ekor boleh jatuh di vokal, hat pelan, atau hening. Vokal mengisi ruang di antara drum.
- **Rentetan drum terlihat di semua tingkat**, sebagai lingkaran. Batas panjangnya kira-kira 5 catatan di tingkat terendah, 8 di Hard, 9 di Insane, 12 sampai 16 di Extra. Simpan bagian akhirnya, karena itu yang mendorong ke ketukan satu.
- **Tidak ada catatan tanpa bunyi.** Lubang yang memang hening dibiarkan.
- **Bertumpuk hanya untuk bunyi yang sama.** Tiga pukulan snare beruntun boleh bertumpuk. Tom, tom, snare digambar sebagai aliran.
- Rentetan yang mendarat di ketukan kuat ditutup satu lompatan besar.
- Bagian puncak (kiai) lebih lebar 20 sampai 86% daripada bagian lain, dan 5 sampai 40% lebih rapat.

| Tingkat | Bintang | CS | AR | OD | Jarak antar catatan 1/2 ketukan |
| --- | --- | --- | --- | --- | --- |
| Normal | 2,3 sampai 2,5 | 2,9 sampai 3,5 | 5 | 4 | bertumpuk atau sangat dekat |
| Hard | 3,4 sampai 3,75 | 3,6 | 7,6 sampai 8 | 6 | 63 sampai 93 piksel |
| Insane | 4,6 sampai 4,9 | 4 | 8,9 sampai 9 | 7,6 sampai 8,4 | 138 sampai 189 |
| Extra | 5,4 sampai 6,1 | 3,9 sampai 4,25 | 9,3 | 8,6 sampai 9,1 | 176 sampai 210 |

Jarak yang sama lebih sulit di tempo cepat, jadi cek juga kecepatan kursornya.

## 4. Salah map atau salah main?

- Tanda paling jelas ada di replay: kumpulkan selisih waktu tekan per catatan. Kalau rata-ratanya bergeser ke satu arah di semua pemain atau di semua lagu yang sama, mapnya yang geser. Kalau tersebar di kiri dan kanan, itu ketelitian pemain.
- Kalau melesetnya hanya di jenis bunyi tertentu, misalnya bass, titik awalnya diukur dari bunyi yang naiknya pelan. Ukur dari serangan hat atau snare.
- Replay osu!lazer bisa diekspor dari layar hasil. Jangan membuka folder data game tanpa izin pengguna.

## 5. Standard

Aliran kursor searah, sudut yang bisa ditebak, tidak ada catatan yang tertutup nilai gelembung lain tanpa sengaja, slider yang kecepatannya sesuai lagu, putaran hanya kalau ada bunyi yang pantas.

## 6. Mania 4K

- Beban kiri dan kanan seimbang dalam satu bagian. Catatan beruntun di satu jalur dipakai dengan sengaja.
- Akor di hentakan, tunggal di isian. Tahan mengikuti bunyi yang memang panjang.
- Tangga, gelombang, dan lompatan bergantian, bukan satu pola sepanjang lagu.
- Tingkat teratas dihitung dari waktu tekan yang baru, paling sedikit sekitar 5%. Akor yang lebih tebal di irama yang sama bukan tingkat baru.

## 7. Daftar uji

- [ ] ketukan pas di awal, tengah, dan akhir lagu
- [ ] tidak ada catatan di luar bunyi apa pun, dan tidak ada pukulan drum kuat yang tertelan slider
- [ ] bintang naik teratur antar tingkat, tanpa celah besar
- [ ] tidak ada objek keluar layar atau bertumpuk tidak sengaja
- [ ] volume bunyi ketuk mengikuti lagu
- [ ] gambar latar punya izin dan pembuatnya ditulis
- [ ] dimainkan manusia dari awal sampai akhir

Yang terakhir tidak bisa digantikan. Tulis tiga detik yang paling perlu dirasakan.

## 8. Batas

Map tetap di komputer pengguna. Mengunggah dilakukan dari kliennya sendiri. Lagunya hanya dipakai untuk yang memang boleh, dan aturan peringkat dibaca di wiki osu! yang terbaru.
