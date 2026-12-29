# Menjalankan alat

Semua alat adalah skrip Python 3.10 ke atas di `{akar}/skills/*/alat/`. Beri tanda kutip pada path yang bisa berisi spasi.

| Alat | Butuh | Perintah sesudah awalan |
| --- | --- | --- |
| `efek/alat/bedah_klip.py` | numpy, ffmpeg | `<klip.mp4> --out <folder>` |
| `efek/alat/rakit_sfx.py` | numpy, pillow kalau mau gambar gelombang | `<ketukan.json> --out <folder>` |
| `musik/alat/ukur_audio.py` | numpy, ffmpeg | `mix <berkas> [--acuan <berkas>]` atau `vokal <berkas>` |
| `riset/alat/check_claims.py` dengan sumber PDF | pypdf atau `pdftotext` | lihat `--help` |
| sisanya | Python saja | lihat `--help` |

- Dengan `uv`, tidak ada yang dipasang ke komputer: `uv run --no-project --python 3.12 --with numpy --with pillow python "{akar}/skills/efek/alat/bedah_klip.py" ...`
- Tanpa `uv`, pakai Python yang sudah punya pustakanya.
- Memasang Python, `uv`, atau ffmpeg menunggu "ya".
