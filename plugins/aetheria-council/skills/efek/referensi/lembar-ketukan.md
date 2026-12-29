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

## Syarat sah

1. Tepat satu ketukan `kuat` 1.
2. Ada `hening` yang berakhir di puncak, panjang 0,07 sampai 0,7 detik.
3. Tidak ada tiga jarak antar ketukan berturut-turut yang sama persis, kecuali memang detak.
4. `kilat` paling banyak tiga dalam satu detik mana pun, dan paling banyak dua per kejadian.
5. Sesudah puncak masih ada ekor. Untuk pukulan ringan, semuanya selesai dalam 0,4 detik. Pukulan berat 1,1 detik. Ultimate 3,5 detik.

`rakit_sfx.py` memeriksa butir 1, 2, dan 4 sebelum membuat suara.

## Titik sinkron

Waktu di lembar adalah saat kejadiannya terlihat. Berkas suara dan animasi punya titik sinkron sendiri, yaitu posisi puncaknya di dalam berkas.

    mulai memutar = waktu ketukan - titik sinkron berkas

Satu frame lebih awal masih terasa pas. Satu frame terlambat sudah terasa salah. Di game, efek diikat ke penanda animasi atau waktu server, bukan ke jeda yang ditebak.
