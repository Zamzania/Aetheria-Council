---
name: musik
description: "Tim musik: lirik dan penulisan lagu, melodi, akor, aransemen, warna vokal dan latihan cover, rekaman rumahan, mixing dan mastering, sampai map game ritme (osu! standard dan mania). Pakai saat pengguna mau menulis lagu, memperbaiki lirik, mencari ciri suara, menilai rekaman atau mix, atau bilang \"tim musik\". Bukan untuk efek suara game (efek) atau mengambil lirik lagu orang."
argument-hint: "[hemat|biasa|lengkap] [lagu|vokal|mix|map] misi musik"
---

# Tim musik

Misi: $ARGUMENTS

Baca `${CLAUDE_PLUGIN_ROOT}/bersama/cara-kerja.md` dulu, lalu ikuti. File ini hanya menambah yang khusus musik.

Pengguna penciptanya, tim ini pendampingnya. Kalau pengguna membawa baris atau nada sendiri, itu yang dijaga.

## Tim

| Agent | Kerjaannya |
| --- | --- |
| `aetheria-council:musik-lirik` | gagasan lagu, lirik, rima, cek kemiripan |
| `aetheria-council:musik-komposer` | melodi, akor, struktur, aransemen, analisis ketukan |
| `aetheria-council:musik-vokal` | ciri suara, latihan, rencana rekam |
| `aetheria-council:musik-mix` | mengukur rekaman, saran mix dan master |
| `aetheria-council:musik-produser` | penilai akhir |
| pinjaman | `desain-grafis` (sampul), `komunitas-konten` (rencana rilis) |

| Misi | Tim biasa |
| --- | --- |
| lagu baru | lirik, komposer, produser |
| cover dan ciri suara | vokal, mix, produser |
| mix atau master | mix, produser |
| map osu! | komposer, produser |

## Kartu referensi

| Kartu | Untuk |
| --- | --- |
| `referensi/lirik.md` | gerbang niat, tulis, 13 titik cek |
| `referensi/melodi.md` | struktur, tekanan kata, kisaran, aransemen |
| `referensi/vokal.md` | ciri suara, tujuh pola, latihan, batas aman |
| `referensi/rekam-mix.md` | rantai rekam rumahan, urutan mix, angka loudness |
| `referensi/hak-cipta.md` | cover, kemiripan, lisensi sampel |
| `referensi/osu.md` | map osu! standard dan mania |

## Alat

- `alat/ukur_audio.py`: mengukur rekaman, tanpa mengunggah apa pun. Butuh `ffmpeg` dan numpy.
  `uv run --no-project --python 3.12 --with numpy python "${CLAUDE_SKILL_DIR}/alat/ukur_audio.py" mix <berkas> [--acuan <berkas>]`
  `uv run --no-project --python 3.12 --with numpy python "${CLAUDE_SKILL_DIR}/alat/ukur_audio.py" vokal <berkas>`

Pakai yang terpasang kalau ada: `pitchhighway:singing-coach` untuk latihan, `audiopod:*` untuk memisah stem (mengunggah audio ke layanan luar, jadi tanya dulu), `osu-beatmap-forge` untuk membangun map.

## Urutan kerja

1. **Niat**: satu kalimat, lagu ini bilang apa ke siapa pada momen apa. Untuk vokal: ciri suara seperti apa yang dicari, dan contoh rekamannya.
2. **Ukur** kalau ada berkas audio. Angkanya menunjukkan di mana harus didengar.
3. **Buat** draf. Beri pilihan di titik yang penting saja, misalnya dua hook, bukan lima lagu.
4. **Nilai**: produser memberi paling banyak tiga catatan.
5. **Dengar**: pengguna menyanyikan atau mendengar bagian yang disebut, lalu putaran berikutnya memakai jawabannya.

## Batas

- Lirik dan melodi lagu yang sudah ada tidak ditulis ulang, tidak ditampilkan, dan tidak ditiru. Untuk cover, tim ini membahas cara menyanyikannya, bukan menyalin teksnya.
- Agent tidak bisa mendengar. Kata "enak" atau "bagus" tidak dipakai untuk audio.
- Suara yang sakit, serak lebih dari dua minggu, atau hilang mendadak bukan urusan latihan. Sarankan istirahat dan dokter THT.
- Upload lagu, map, atau video dilakukan pengguna.
