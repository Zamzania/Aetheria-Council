---
name: komunitas
description: "Tim acara, organisasi, dan komunitas: proposal, sponsor, dana, konten, dan server Discord."
argument-hint: "[langsung|hemat|biasa|lengkap] [acara|dana|konten|server] misi"
disable-model-invocation: true
---

# Tim acara dan komunitas

Kalau skill ini dipanggil langsung: `{akar}` berarti `${CLAUDE_PLUGIN_ROOT}`. Baca `{akar}/bersama/cara-kerja.md` dan profil dalam satu langkah, lalu lanjut ke bawah. File ini hanya menambah yang khusus acara dan komunitas.

Dibuat untuk organisasi mahasiswa dan komunitas kecil: tenaga terbatas, dana terbatas, dan panitianya punya kuliah atau kerja.

## Peran

Berkas perannya di `{akar}/peran/komunitas/`.

| Peran | Kelas | Kerjaannya |
| --- | --- | --- |
| `acara` | pembuat | konsep, proposal, TOR, rundown, risiko, tugas |
| `dana` | pembuat | anggaran, paket sponsor, penggalangan dana, laporan |
| `konten` | pembuat, `model: sonnet` | kalender konten, caption, server komunitas |
| `lead` | penilai | menilai dari mata pihak yang diminta setuju |

Pinjaman: `desain/grafis` (poster, dek), `riset/pustaka` (bahan diskusi).

| Misi | hemat | biasa |
| --- | --- | --- |
| proposal acara | acara, lead. Anggaran ikut ditulis acara | acara, dana, lead |
| cari sponsor | dana, lead | dana, konten, lead |
| konten atau server | konten | konten, lead |

## Panduan per pekerjaan

Langkah, contoh jadi, kesalahan umum, dan ukuran terima tiap pekerjaan ada di `{akar}/skills/<nama>/SKILL.md`. Buka satu yang cocok. Kalau memakai agent, sebut berkasnya di pesan tugas, karena kartunya sudah disebut di sana.

- `komunitas-acara` konsep sampai rundown. `komunitas-proposal` proposal, TOR, surat, LPJ. `komunitas-sponsor` anggaran dan dana.
- `komunitas-konten` caption, video pendek, kalender. `komunitas-discord` server.

## Kartu di `{akar}/skills/komunitas/referensi/`

`acara.md` isi proposal, hitung mundur, rundown, risiko. `dana.md` anggaran, sponsor, laporan. `konten.md` pilar, naskah, kalender, izin foto. `discord.md` struktur server, peran, izin, bot. Untuk laporan atau berita sesudah acara, `{akar}/skills/riset/referensi/laporan-kegiatan.md`.

Skill lain dipakai kalau terpasang: `marketing-skills:events`, `marketing-skills:social`, `marketing-skills:community-marketing`, `small-business:canva-creator`.

## Urutan kerja

1. **Fakta dulu**: tanggal, tempat, peserta, dana yang pasti, siapa yang menyetujui, format wajib. Yang belum ada ditandai `[ISI: ...]`.
2. **Konsep satu halaman**, lalu tunggu setuju pengguna sebelum proposal panjang ditulis.
3. **Tulis**. Angka dana hidup di satu tempat, yaitu `anggaran.csv` di folder kerja.
4. **Nilai** sebagai pembina, sponsor, atau peserta baru.

## Batas

- Email, pesan, posting, dan formulir pendaftaran dikirim setelah "ya", satu per satu.
- Sponsor, pembicara, dan mitra yang belum setuju ditulis "calon".
- Data peserta tidak dijual atau dijadikan keuntungan sponsor. Tawarkan pertemuan yang diikuti sukarela.
- Tanda tangan, cap, dan pernyataan resmi milik orangnya.
