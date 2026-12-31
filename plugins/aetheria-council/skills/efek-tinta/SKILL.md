---
name: efek-tinta
description: "Membuat rangkaian impact frame bergaya tinta: gambarnya sungguhan, urutannya punya cerita, dan kilatnya aman."
argument-hint: "[serangan atau adegannya, arah pukulannya, dan warna efeknya]"
disable-model-invocation: true
---

# Impact frame bergaya tinta

Baca `{akar}/bersama/spesialis.md`, `{akar}/bersama/alat.md`, dan `{akar}/skills/efek/referensi/tinta.md`. Untuk memasangnya, tambah satu kartu mesin di folder yang sama. `{akar}` berarti `${CLAUDE_PLUGIN_ROOT}`.

Setengah lusin gambar yang lewat dalam seperlima detik. Tidak ada yang sempat membacanya satu per satu, tapi semua orang merasakan apakah gambarnya sungguhan.

## Yang perlu jelas dulu

- Kejadian mana yang mendapat tinta. Paling banyak satu rangkaian tiap 10 detik.
- Titik kena di layar dan arah tenaganya.
- Siluet tokoh dan target, kalau ada PNG atau rendernya.
- Pengaturan "kurangi gerak" di gimnya sudah ada atau belum.

## Langkah

1. **Tulis ceritanya dalam satu baris.** Tenaga datang, menyentuh, menembus, meledak, reda. Tiap gambar satu kata kerja.
2. **Pilih jumlah** dari berat kejadiannya: 2 sampai 3 untuk hantaman berat, 5 sampai 10 untuk ultimate.
3. **Pilih bentuk** dari kosakata di bagian 2 `tinta.md`. Bentuk yang bertetangga harus beda jenis.
4. **Kunci polaritas.** Hitam dulu beberapa gambar, putih sekali, selesai. Garis latarnya mengalir dalam satu babak, bukan diacak ulang tiap gambar: latar yang berganti total juga terhitung kilat. Warna efek di satu atau dua gambar.
5. **Buat bahannya.** Kalau adegannya 3D, paksa adegan itu sendiri jadi dua warna dengan kamera yang tetap bergerak (`tinta: 1` di `efek-panggung-3d`, atau pass layar penuh di mesinnya). Kalau tidak, `lukis_vfx.py tinta`, beserta `--siluet`. Coba tiga `--benih`, lihat `lembar.png`.
6. **Buang yang lemah.** Lima gambar kuat mengalahkan delapan yang rata. Yang paling kuat ditahan dua frame.
7. **Gambar ulang satu.** Satu gambar yang memuat motif tokohnya dibuat khusus: bentuk itu yang tidak dimiliki jurus lain.
8. **Sambungkan ke kedua sisinya**: satu frame berwarna sebelum tinta, satu frame gelap berwarna sesudahnya.
9. **Bunyi**: kering dan tajam selama tinta, bas menunggu. `racik_sfx.py` sudah melakukannya kalau kolom `tinta` diisi.
10. **Versi lembut** dibuat bersamaan, bukan belakangan.

## Contoh jadi

Palu besar memukul lonceng retak di puncak menara. Kamera dari bawah, tenaga datang dari kiri. 30 fps, 7 gambar.

```text
lukis_vfx.py tinta --out tinta-lonceng --jumlah 7 --benih 21 --warna "#e8c15a" --aksen "#6fd3ff" --layar 1280x720
```

| Frame | Gambar | Latar | Isinya | Kata kerja |
| --- | --- | --- | --- | --- |
| 0 | (berwarna) | malam | bintang kecil di bibir lonceng, palunya memutih | menyentuh |
| 1 | pancar | hitam | goresan putih rapat ke kanan, jarang ke kiri | masuk |
| 2 | baji | hitam | garis kuning kuningan dari tepi layar, tengahnya kosong | menekan |
| 3 | **digambar khusus** | hitam | penampang lonceng satu garis, retaknya merambat dari bibir ke mahkota | menembus |
| 4 | sama, ditahan | hitam | | |
| 5 | serpih | hitam | jarum terlempar ke kanan atas | melepas |
| 6 | busur | **putih** | lingkaran kuas dari pusat lonceng | berbunyi |
| 7 | bercak | kuning | pusat putih bergigi, bercak hitam di sudut | pecah |
| 8 | (berwarna) | biru tua, gelap | lonceng kembali, garis cahaya di retaknya | |

> **Kenapa hanya 5 dari 7 yang dipakai:** sabitnya dibuang karena palu tidak menyabit, jadi bentuknya berbohong tentang gerakannya. Tempatnya diisi penampang lonceng. Gambar ketujuh mengulang bentuk pancar.
>
> **Kenapa putihnya di frame 6:** di situlah loncengnya berbunyi. Terang datang sebagai suara, bukan sebagai pukulan.
>
> **Aman:** rangkaian asli dari alat 1 kilat per detik. Sesudah satu gambar diganti, hitung ulang di mesinnya, karena urutannya sudah lain. Polaritasnya berganti sekali, dan kuningnya bukan merah jenuh.
>
> **Bunyi:** frame 1 sampai 5 hanya logam kering dan gores kapur. Dengung lonceng dan bas mulai di frame 8.
>
> **Versi lembut:** hanya penampang lonceng, garis putih 60% di latar biru tua, ditahan 0,2 detik.
>
> **Memasang:** enam PNG dimuat sebelum pertarungan, satu bidang menutup layar di atas dunia dan di bawah tombol, satu gambar per langkah 1/30 detik. Dimatikan oleh fungsi pulih yang sama dengan kamera.

## Yang sering salah

- **Latar putih duluan.** Mata silau, lalu gambar berikutnya tidak terbaca.
- **Pusatnya di tengah layar** padahal kenanya di kiri. Taruh di titik kena.
- **Tombol dan batang nyawa ikut tertutup.** Pemain merasa gimnya macet.
- **Gambar dimuat saat dibutuhkan.** Kedipan pertama jadi bidang kosong.
- **Garis simetris dari pusat.** Rapatkan di arah tenaga, longgarkan di belakangnya.
- **Kena biasa ikut bertinta** karena terlihat keren. Sesudah semenit tidak ada yang terasa besar.

## Diterima kalau

- Tiap gambar punya satu kata kerja, dan bentuk yang bertetangga berbeda.
- Paling sedikit satu gambar memuat motif tokohnya.
- Kilat dihitung alat dan paling banyak tiga per detik, dan polaritas berganti paling banyak dua kali.
- Pusat dan arah garisnya cocok dengan titik kena di kamera sungguhan.
- Versi lembutnya ada dan benar-benar terpanggil saat pengaturannya menyala.
