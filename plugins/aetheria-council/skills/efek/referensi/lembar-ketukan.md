# Lembar ketukan

Satu berkas `ketukan.json` jadi kontrak waktu untuk sutradara, VFX, suara, kamera, animasi, dan kode. Semua waktu dalam detik. Frame dihitung dari `fps`.

```json
{
  "judul": "Tebasan pembuka gerbang",
  "sebab": "Kesatria menebas, gerbang terbelah karena tebasannya",
  "fps": 60,
  "durasi": 6.0,
  "ketukan": [
    {"t": 0.0, "nama": "tenang", "jenis": "tenang", "kuat": 0.1},
    {"t": 1.2, "nama": "genggaman", "jenis": "pemicu", "kuat": 0.25, "gambar": "tangan mengencang", "suara": "logam pelan"},
    {"t": 1.6, "nama": "tarik", "jenis": "naik", "sampai": 2.7, "kuat": 0.5, "gambar": "cahaya ditarik ke bilah"},
    {"t": 2.7, "nama": "hening", "jenis": "hening", "sampai": 2.82, "kuat": 0},
    {"t": 2.82, "nama": "tebas", "jenis": "hantam", "kuat": 1.0, "kilat": true, "kamera": "lebar 2 frame kemudian"},
    {"t": 2.94, "nama": "retak", "jenis": "akibat", "sampai": 4.6, "kuat": 0.45},
    {"t": 5.2, "nama": "serpih terakhir", "jenis": "sisa", "kuat": 0.15}
  ]
}
```

## Kolom

- `jenis`: `tenang`, `pemicu`, `detak`, `naik`, `hening`, `hantam`, `akibat`, `sisa`. `rakit_sfx.py` membaca nama-nama ini.
- `kuat`: 0 sampai 1 terhadap puncak. Tepat satu ketukan bernilai 1.
- `sampai`: hanya untuk yang berlangsung, seperti `naik`, `hening`, `akibat`.
- `kilat`: true kalau layar penuh berubah terang.
- `gambar`, `suara`, `kamera`, `ringan`: catatan untuk pembuatnya. `ringan` berisi versi untuk perangkat kecil.

## Kolom tambahan untuk pratinjau dan peracik suara

Dibaca `pratinjau_vfx.py` dan `racik_sfx.py`, diabaikan alat lain. Semuanya boleh kosong.

| Kolom | Di mana | Isi |
| --- | --- | --- |
| `kelas` | atas | `ringan`, `berat`, `skill`, `ultimate` (bawaan). Mengatur ukuran, gelapnya latar, dan lapisan suara |
| `panggung` | atas | `dunia` (bawaan) atau `ruang`: arena robek terbuka ke ruang lain sejak `naik` |
| `rupa` | ketukan | `hantam`: `tebas`, `tusuk`, `pukul`, `panah`, `petir`, `tanah`, `tangkis`. `pemicu`: `kilau`, `dash`, `tameng`, `sembuh`. `akibat`: `kelopak`, `bara`, `serpih` |
| `tinta` | puncak | lama gambar tinta, 0 sampai 0,6 detik. Bawaan 0,17 untuk ultimate, 0 untuk yang lain |
| `bawaan` | ketukan | `false` mematikan gambar bawaan alat, supaya hanya `lapisan` buatanmu yang tampil |
| `lapisan` | ketukan | daftar gambar buatanmu, lihat di bawah |
| `bunyi` | ketukan | daftar rekaman, lihat bagian 5 `sfx-jurus.md` |

Satu `lapisan`:

```json
{"gambar": "segel", "t": 0.0, "umur": 0.8, "x": 0.63, "y": 0.82, "besar": [0.3, 1.2], "putar": [0, 40],
 "kurva": "cepat", "warna": "badan", "terang": 2.0, "campur": "tambah", "datar": true}
```

`gambar`: letak PNG-mu terhadap berkas ketukan, atau salah satu dari `tebasan_inti`, `tebasan_badan`, `tebasan_gelap`, `kilau_empat`, `kilau_datar`, `pijar`, `percik`, `cincin_kejut`, `cincin_patah`, `spiral`, `segel`, `retak`, `petir`, `tiang`, `serpih`, `kelopak`, `asap`, `asap_terang`. `besar`: lebar terhadap tinggi layar, awal dan akhir. `kurva`: `cepat`, `meledak`, `lambat`, `rata`, `lunak`. `warna`: `inti`, `badan`, `aksen`, `dalam`, atau kode hex. `datar` merebahkannya di lantai. `jumlah` (sampai 60) dan `sebar` (jarak terhadap tinggi layar) melemparkannya ke segala arah sebagai butiran.

## Syarat sah

1. Tepat satu ketukan `kuat` 1.
2. Ada `hening` yang berakhir di puncak, panjang 0,07 sampai 0,7 detik.
3. Tidak ada tiga jarak antar ketukan berturut-turut yang sama persis, kecuali memang detak.
4. `kilat` paling banyak tiga dalam satu detik mana pun, dan paling banyak dua per kejadian.
5. Sesudah puncak masih ada ekor. Untuk pukulan ringan, semuanya selesai dalam 0,3 sampai 0,4 detik. Pukulan berat 1,1 detik. Ultimate 3,5 detik.

`rakit_sfx.py`, `racik_sfx.py`, dan `pratinjau_vfx.py` memeriksa butir 1, 2, dan 4 lebih dulu. Untuk satu pukulan ringan pun tulis `hening` 0,07 detik sebelumnya: itu saat ayunannya sudah lewat dan kenanya belum terjadi.

## Titik sinkron

Waktu di lembar adalah saat kejadiannya terlihat. Berkas suara dan animasi punya titik sinkron sendiri, yaitu posisi puncaknya di dalam berkas.

    mulai memutar = waktu ketukan - titik sinkron berkas

Satu frame lebih awal masih terasa pas. Satu frame terlambat sudah terasa salah. Di game, efek diikat ke penanda animasi atau waktu server, bukan ke jeda yang ditebak.
