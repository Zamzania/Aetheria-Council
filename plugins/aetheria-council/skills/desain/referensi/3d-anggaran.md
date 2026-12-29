# Anggaran, tekstur, dan nama

Semua angka di sini titik awal untuk merencanakan. Yang menentukan adalah pengukuran di perangkat tujuan, pada adegan paling ramai.

## 1. Segitiga dan tekstur per jenis (komputer dan konsol)

| Jenis | LOD0 | LOD1 / LOD2 | Tekstur | Material |
| --- | --- | --- | --- | --- |
| karakter utama | 60 sampai 100 ribu | 15 sampai 30 / 5 sampai 10 ribu | 2K | 3 sampai 6 |
| karakter biasa | 20 sampai 35 ribu | 8 sampai 15 / 2 sampai 5 ribu | 1K sampai 2K bersama | 1 sampai 3 |
| bos atau makhluk besar | 120 sampai 200 ribu | 40 / 12 ribu | 2K sampai 4K | 4 sampai 8 |
| kendaraan pemain | 60 sampai 120 ribu | 20 sampai 40 / 5 sampai 10 ribu | 2K | 3 sampai 6 |
| senjata utama | 10 sampai 30 ribu | 3 / 1 ribu | 2K | 1 sampai 2 |
| modul bangunan | 0,5 sampai 5 ribu | varian siluet | ubin 1K sampai 2K | 1 sampai 2 |
| prop kecil | 0,3 sampai 3 ribu | 0,1 sampai 1 ribu | atlas bersama | 1 |

## 2. Batas perencanaan per platform

Dipakai `cek_glb.py --target`.

| Target | Segitiga per prop | Segitiga per karakter | Material | Tepi tekstur | Pengaruh tulang |
| --- | --- | --- | --- | --- | --- |
| `hp` | 3.000 | 15.000 | 2 | 1024 | 4 |
| `web` | 10.000 | 30.000 | 2 | 2048 | 4 |
| `vr` | 10.000 | 40.000 | 3 | 2048 | 4 |
| `konsol` | 30.000 | 80.000 | 4 | 4096 | 4 |
| `pc` | 50.000 | 150.000 | 6 | 4096 | 4 |
| `roblox` | 20.000 per mesh (batas keras) | sama, per mesh | 1 per mesh | 1024 disarankan, 4096 batas | 4 (batas keras) |

Aturan proyek yang lebih ketat selalu menang. Jalankan dengan `--segitiga` untuk memakai angkanya.

## 3. Memori tekstur

Tanpa kompresi dengan mipmap: 1024 sekitar 5 MB, 2048 sekitar 21 MB, 4096 sekitar 85 MB. Naik satu tingkat berarti empat kali lipat. Kompresi GPU memotongnya jauh, jadi ukur di mesin.

- Satu kerapatan untuk satu keluarga aset, dalam piksel per meter. Patokan: 512 untuk lingkungan orang ketiga, 1024 untuk yang dilihat dekat.
- Wajah dan titik pandang mendapat ruang sendiri. Tali, gesper, dan lis berbagi trim. Prop kecil berbagi atlas.
- Jarak antar pulau UV 8 sampai 16 piksel pada 2K, supaya mip kecil tidak bocor.

## 4. Peta tekstur

| Peta | Ruang warna | Catatan |
| --- | --- | --- |
| warna dasar | sRGB | tanpa cahaya dan bayangan |
| normal | data | OpenGL (hijau ke atas) untuk Blender, Godot, Unity, Roblox, dan glTF. DirectX (hijau dibalik) untuk Unreal |
| kekasaran | data | bervariasi |
| logam | data | 0 atau 1 untuk hampir semua bahan |
| penutupan | data | opsional |
| menyala | sRGB | hanya kalau perlu |

Tulis kemasan saluran per mesin. Tidak ada satu kemasan yang berlaku di semua tempat, jadi simpan peta aslinya.

## 5. LOD

- Turunkan saat ukurannya di layar mengecil, bukan karena jarak semata.
- Yang dibuang dulu: ornamen kecil, lalu gabung material, lalu loop dalam. Yang terakhir disentuh: garis kepala, bahu, dan senjata.
- Uji perpindahannya saat bergerak.
- Roblox, Godot, dan Unreal (Nanite) bisa membuat LOD sendiri. Unity membaca akhiran `_LOD0`.

## 6. Panggilan gambar

Mesh dan tekstur yang sama persis bisa digambar sekaligus. Karena itu kit kecil yang dipakai ulang mengalahkan banyak benda unik. Satu material tambahan sering lebih mahal daripada seribu segitiga. Transparan yang bertumpuk mahal di HP.

## 7. Nama

Awalan: `CH_` karakter, `CR_` makhluk, `AR_` bangunan, `VH_` kendaraan, `PR_` prop, `WP_` senjata, `EN_` lingkungan. Lalu nama, bagian, LOD: `CH_Kesatria_Badan_LOD0`. Soket `SOCKET_`, tabrakan `COL_` atau sesuai mesin, pemotong `CUT_`, acuan `REF_`. Tidak ada `.001` di berkas serah. Kebiasaan nama proyek menang.

## 8. aset.json

```json
{
  "nama": "PR_PetiTua",
  "jenis": "prop",
  "ukuran_m": [0.8, 0.5, 0.5],
  "segitiga": {"LOD0": 1840},
  "material": 1,
  "tekstur": [{"peta": "warna", "piksel": 1024, "ruang": "sRGB"}],
  "pivot": "tengah bawah",
  "soket": [{"nama": "SOCKET_engsel", "arah": "+Y keluar"}],
  "bahan_luar": [{"judul": "Oak Planks", "pembuat": "...", "tautan": "...", "lisensi": "CC0"}],
  "dugaan": ["tinggi kaki peti"],
  "cek": {"alat": "cek_glb.py", "target": "hp", "lolos": true},
  "belum_dicek": ["impor di mesin tujuan"]
}
```
