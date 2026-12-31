# Tekstur, material, dan partikel

Kartu untuk `efek-tekstur` dan `efek/vfx`. Bedanya efek gim besar dan efek bawaan paling sering ada di sini: gambarnya digambar untuk bentuk itu, lalu digerakkan oleh material, bukan oleh ribuan titik bulat.

## 1. Dua keluarga, jangan dicampur dalam satu gambar

| | Benda (digambar) | Cahaya |
| --- | --- | --- |
| contoh | sabit, serpih, asap kartun, retak, kelopak, segel | kilau, pijar, percik, garis lensa, tiang |
| tepi | tegas, hanya 1 sampai 2 piksel lunak | meluruh lunak sampai nol |
| bentuk | tidak simetris, ada lubang dan sobekan di dalamnya | boleh simetris |
| campuran | alfa | tambah (additive) |
| mati dengan cara | pecah jadi beberapa bagian, dimakan dari ekor | mengecil dan meredup |
| warna saat dibuat | putih di atas tembus pandang, diwarnai di mesin | sama |

Bentuk yang seluruhnya terbuat dari cahaya terlihat seperti kabut. Bentuk yang seluruhnya benda terlihat seperti stiker. Satu efek butuh keduanya: benda membawa siluetnya, cahaya membawa panasnya.

## 2. Membuat bahannya

```text
lukis_vfx.py tebasan,kilau,cincin,serpih,asap --out folder --benih 7 --warna "#5fc8ff"
```

Yang tersedia: `tinta`, `tebasan`, `kilau`, `cincin`, `spiral`, `segel`, `serpih`, `kelopak`, `asap`, `retak`, `petir`, `tiang`, `garis`, `derau`. Hasilnya PNG putih tembus pandang, `daftar.json` dengan cara pakainya, dan `lembar.png` untuk dilihat. Benih yang sama selalu memberi gambar yang sama, jadi satu jurus bisa dibuat ulang kapan saja.

Hasil alat ini **bahan awal**. Jurus yang jadi wajah tokohnya butuh satu bentuk yang digambar khusus, dan sisanya boleh dari sini.

## 3. Lembar bergerak (flipbook)

- Susunan 4×4 di 1024 piksel, 16 gambar, jarak kosong 2 sampai 4 piksel di tepi tiap petak. Alat memeriksa petak kosong dan tepi yang tersentuh.
- Bentuknya mencapai ukuran terbesar di gambar ke-4 sampai ke-6, lalu pecah. Bukan memudar dari awal.
- Benda bergaya gambar tangan diputar 12 sampai 15 fps. Cahaya dan gerak kamera tetap sehalus mesinnya.
- Mulai dari gambar acak untuk serpih dan kelopak, dari gambar pertama untuk sabit dan asap.

## 4. Lima gerakan material yang menggantikan ratusan partikel

Satu kartu besar dengan material yang bergerak sering cukup. Semua waktunya diambil dari **umur partikel**, bukan jam gim, supaya bisa diulang dan dijeda.

1. **Dikikis**: `tampil = halus(ambang, ambang + 0,05, derau)`, ambang naik dari 0 ke 1 sepanjang umur. Tepi yang hampir habis diberi warna paling terang selebar 0,05 sampai 0,1. Ini pengganti memudar.
2. **Digeser lalu dihentikan**: koordinat gambar bergerak cepat di 20% umur pertama, lalu hampir diam. Garis, sinar, dan sabit terasa menyambar.
3. **Kutub**: koordinat diubah jadi sudut dan jarak, sehingga satu garis lurus jadi cincin yang melebar atau pusaran.
4. **Dibelokkan**: gambar digeser oleh derau kecil yang berjalan. Api, air, dan aura hidup dari ini. Cukup 2 sampai 5% lebar gambar.
5. **Dua kontras**: `inti = pangkat(nilai, 4)` dan `badan = nilai`. Inti dikali warna panas, badan dikali warna efek. Satu gambar kelabu menghasilkan dua lapis.

Tepi mesh yang menghadap menyamping dibuat menyala dengan `pangkat(1 − arah lihat · arah permukaan, 3 sampai 5)`. Itu seluruh rahasia tameng dan badan hantu.

## 5. Terang

- Kerjakan terhadap ambang pendar (bloom) gimnya. Badan efek 0,4 sampai 0,9 kali ambang, inti 1,5 sampai 2,5 kali, dan kilat di atas itu paling lama 3 frame.
- Terang paling tinggi di frame lahir, lalu turun ke 1 dalam 10% umur pertama. Ukuran masih boleh tumbuh sesudah terangnya turun.
- Paling banyak dua lapis tambah di piksel yang sama. Selebihnya pakai alfa, atau campuran prakali (warna sudah dikali alfanya) yang bisa jadi keduanya.
- Kembaran gelap di belakang bentuk terang, 5 sampai 10% lebih besar, warna nada terdalam. Tanpa itu efeknya hilang di siang hari.

## 6. Jumlah dan urutan

Dari paket efek siap pakai yang susunannya dipelajari: sekitar sepuluh lapis per efek, kebanyakan lapis isinya **satu** kartu, dan lima dari enam lapis mulai di waktu nol. Sisanya menyusul tiap 0,07 sampai 0,11 detik. Yang membuatnya hidup adalah waktu matinya: lapis yang lahir bersamaan tidak mati bersamaan.

Percikan melambat karena hambatan: `jarak = ln(1 + c · v0 · t) / c`. Dengan c sekitar 5, percikan melesat lalu menggantung, dan itu yang dicari.

## 7. Memasang di mesin

| Mesin | Lembar 4×4 | Tambah atau alfa | Pita sabit |
| --- | --- | --- | --- |
| Roblox | `FlipbookLayout` `Grid4x4`, `FlipbookFramerate` paling tinggi 30 | `LightEmission` 1 atau 0 | `Beam` atau `Trail` dengan `tebasan_pita.png` |
| Godot | `particles_anim_h_frames` dan `v_frames` 4, billboard partikel | `blend_mode` Add atau Mix | mesh sabit, atau `Trail3D` di 4.8 ke atas |
| Unity | *Texture Sheet Animation* 4×4 | shader partikel Additive atau Alpha | mesh sabit atau `TrailRenderer` |
| Unreal | `SubUV` 4×4 di Sprite Renderer | material Additive atau Translucent | Ribbon Renderer atau mesh |
| three.js | geser `texture.offset`, `repeat` 0,25 | `AdditiveBlending` atau `NormalBlending` | geometri sabit |

Gambar bentuk diimpor tanpa kompresi yang merusak alfa, dengan mode tepi dijepit (clamp). Yang bersambung (`derau`, `tiang`) memakai mode ulang. `derau` dibaca sebagai angka, jadi matikan sRGB-nya kalau mesinnya punya pilihan itu.
