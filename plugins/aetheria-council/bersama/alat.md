# Menjalankan alat

Semua alat adalah skrip Python 3.10 ke atas di `{akar}/skills/*/alat/`. Beri tanda kutip pada path yang bisa berisi spasi.

| Alat | Butuh | Perintah sesudah awalan |
| --- | --- | --- |
| `efek/alat/bedah_klip.py` | numpy, ffmpeg | `<klip.mp4> --out <folder> [--puncak <detik>] [--semua] [--periksa <catatan>]` |
| `efek/alat/rakit_sfx.py` | numpy, pillow kalau mau gambar gelombang | `<ketukan.json> --out <folder>` |
| `efek/alat/lukis_vfx.py` | numpy, pillow | `<jenis atau "semua"> --out <folder> [--warna --aksen --benih --siluet]` |
| `efek/alat/pratinjau_vfx.py` | numpy, pillow, ffmpeg untuk mp4 (tanpa itu gif) | `<ketukan.json> --out <folder> [--suara campur.wav]` |
| `efek/alat/panggung_3d.py` | Chrome atau Edge, internet untuk pustaka three.js, pillow untuk `lembar`, ffmpeg untuk `rekam` dan `--acuan` | `siapkan <folder>`, lalu `buka`, `lembar`, atau `rekam` |
| `efek/alat/racik_sfx.py` | numpy, pillow kalau mau spektrogram | `<ketukan.json> --out <folder> --unsur <nama> [--nada "D4 A4" --ragam 4]` |
| `efek/alat/racik_adegan.py` | numpy | `<naskah.json> --out <folder>` |
| `efek/alat/redam_kilat.py` | numpy, ffmpeg | `<masuk.mp4> <keluar.mp4> [--batas 3]` |
| `musik/alat/ukur_audio.py` | numpy, ffmpeg | `mix <berkas> [--acuan <berkas>]` atau `vokal <berkas>` |
| `riset/alat/check_claims.py` dengan sumber PDF | pypdf atau `pdftotext` | lihat `--help` |
| sisanya | Python saja | lihat `--help` |

- Dengan `uv`, tidak ada yang dipasang ke komputer: `uv run --no-project --python 3.12 --with numpy --with pillow python "{akar}/skills/efek/alat/bedah_klip.py" ...`
- Tanpa `uv`, pakai Python yang sudah punya pustakanya.
- `panggung_3d.py siapkan` mengunduh dua tokoh contoh, 38 MB. Tunggu "ya", atau pakai `--tanpa-model`.
- Memasang Python, `uv`, atau ffmpeg menunggu "ya".
