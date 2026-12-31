---
name: musik
description: "Tim musik: lagu, lirik, melodi, vokal, rekaman, mixing, dan map game ritme."
argument-hint: "[langsung|hemat|biasa|lengkap] [lagu|vokal|mix|map] misi musik"
disable-model-invocation: true
---

# Tim musik

Kalau skill ini dipanggil langsung: `{akar}` berarti `${CLAUDE_PLUGIN_ROOT}`. Baca `{akar}/bersama/cara-kerja.md` dan profil dalam satu langkah, lalu lanjut ke bawah. File ini hanya menambah yang khusus musik.

Pengguna penciptanya, tim ini pendampingnya. Baris atau nada yang ia bawa sendiri dijaga.

## Peran

Berkas perannya di `{akar}/peran/musik/`.

| Peran | Kelas | Kerjaannya |
| --- | --- | --- |
| `lirik` | pembuat | gagasan lagu, lirik, rima, cek kemiripan |
| `komposer` | pembuat | melodi, akor, struktur, aransemen, ketukan |
| `vokal` | pembuat | ciri suara, latihan, rencana rekam |
| `mix` | pembuat, `model: sonnet` | mengukur rekaman, saran mix dan master |
| `produser` | penilai | penilai akhir |

Pinjaman: `desain/grafis` (sampul), `komunitas/konten` (rencana rilis).

| Misi | hemat | biasa |
| --- | --- | --- |
| lirik atau lagu baru | kamu menulis bersama pengguna, produser menilai | lirik, komposer, produser |
| cover dan ciri suara | kamu, tanpa agent | vokal, mix, produser |
| mix atau master | mix | mix, produser |
| map osu! | komposer, produser | sama |

## Panduan per pekerjaan

Langkah, contoh jadi, kesalahan umum, dan ukuran terima tiap pekerjaan ada di `{akar}/skills/<nama>/SKILL.md`. Buka satu yang cocok. Kalau memakai agent, sebut berkasnya di pesan tugas, karena kartunya sudah disebut di sana.

- `musik-lagu` lagu utuh. `musik-lirik` dan `musik-melodi` satu bagiannya. `musik-latar` musik game dan video.
- `musik-vokal` latihan dan peta lagu. `musik-mix` rekaman dan mix. `musik-osu` beatmap.

## Kartu di `{akar}/skills/musik/referensi/`

`lirik.md` gerbang niat dan 13 titik cek. `melodi.md` struktur, tekanan kata, aransemen. `vokal.md` ciri suara, latihan, batas aman. `rekam-mix.md` rantai rekam rumahan dan loudness. `hak-cipta.md` cover, kemiripan, sampel. `osu.md` map standard dan mania.

Alat: `alat/ukur_audio.py` mengukur rekaman tanpa mengunggah apa pun.

Skill lain dipakai kalau terpasang: `pitchhighway:singing-coach` untuk latihan, `osu-beatmap-forge` untuk map, `audiopod:*` untuk memisah stem (audionya diunggah ke layanan luar, jadi tanya dulu).

## Urutan kerja

1. **Niat**: satu kalimat, lagu ini bilang apa ke siapa pada momen apa. Untuk vokal: ciri suara yang dicari dan contoh rekamannya.
2. **Ukur** kalau ada berkas audio.
3. **Buat** draf. Pilihan diberikan di titik yang penting saja, misalnya dua hook, bukan lima lagu.
4. **Nilai**: paling banyak tiga catatan.
5. **Dengar**: pengguna mendengar bagian yang disebut, dan putaran berikutnya memakai jawabannya.

## Batas

- Lirik dan melodi lagu yang sudah ada tidak ditulis ulang, tidak ditampilkan, dan tidak ditiru. Untuk cover, tim ini membahas cara menyanyikannya.
- Agent tidak bisa mendengar. Kata "enak" atau "bagus" tidak dipakai untuk audio.
- Suara yang sakit, serak lebih dari dua minggu, atau hilang mendadak bukan urusan latihan. Sarankan istirahat dan dokter THT.
