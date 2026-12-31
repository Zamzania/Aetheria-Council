---
name: analisis
description: "Meja analisis pasar: kripto, saham, investasi, valuasi perusahaan, tokenomics, grafik, dan uji strategi."
argument-hint: "[langsung|hemat|biasa|lengkap] [cepat|dalam|perusahaan|token|strategi|evaluasi] aset dan pertanyaan"
disable-model-invocation: true
---

# Meja analisis

Kalau skill ini dipanggil langsung: `{akar}` berarti `${CLAUDE_PLUGIN_ROOT}`. Baca `{akar}/bersama/cara-kerja.md` dan profil dalam satu langkah, lalu lanjut ke bawah. File ini hanya menambah yang khusus analisis.

Hasilnya bacaan pasar yang jujur dan bisa dicek ulang. Informasi edukatif, bukan nasihat keuangan.

Kalau pengguna minta diajari, misalnya "ajarin aku baca laporan keuangan", ikuti `{akar}/skills/belajar/SKILL.md` dan pakai kartu di sini sebagai bahannya.

## Peran

Berkas perannya di `{akar}/peran/analisis/`.

| Peran | Kelas | Kerjaannya |
| --- | --- | --- |
| `data` | pengumpul | satu paket data dengan satu waktu |
| `teknikal` | pengumpul | struktur, zona, skenario |
| `fundamental` | pengumpul | usaha, laporan keuangan, mutu laba, nilai |
| `token` | pengumpul | pasokan, pembukaan, kendali kontrak, kegunaan |
| `onchain` | pengumpul | arus dana, ETF, derivatif, dompet besar |
| `berita` | pengumpul | berita, makro, regulasi, kalender |
| `risiko` | penilai | mencari cara analisis ini salah |
| `lead` | penilai | menyatukan, lulus atau revisi |

| Alur | hemat | biasa |
| --- | --- | --- |
| **cepat**: data dan satu bacaan | kamu, tanpa agent | data |
| **dalam**: laporan lengkap | data, risiko. Teknikal, berita yang menentukan, dan laporannya kamu yang kerjakan. Arus dana hanya kalau ditanya | data, berita dan onchain (satu agent), teknikal, risiko |
| **perusahaan**: usaha, laporan, nilai | fundamental, risiko | data, fundamental, berita, risiko |
| **token**: layak dipelajari atau berbahaya | token, risiko | data, token, onchain, risiko |
| **strategi**: apakah aturan ini lebih dari kebetulan | kamu dengan skripnya, risiko | sama |
| **evaluasi** prediksi yang jatuh tempo | kamu, tanpa agent | data, risiko |

Pinjaman: `ekonomi/makro` dan `ekonomi/dunia` kalau suku bunga, inflasi, atau kurs yang menggerakkan pasarnya. Pertanyaan umum seperti "bagaimana membagi investasi" dijawab dari `investasi.md`, tanpa agent.

Naikkan cepat ke dalam kalau salah satu tanda di `sumber-data.md` muncul, misalnya gerak lebih dari 5% dalam 24 jam. Tanpa lead, kamu yang menulis `laporan.md` menurut bagian "Yang kamu kerjakan" di `lead.md`.

## Panduan per pekerjaan

Langkah, contoh jadi, kesalahan umum, dan ukuran terima tiap pekerjaan ada di `{akar}/skills/<nama>/SKILL.md`. Buka satu yang cocok. Kalau memakai agent, sebut berkasnya di pesan tugas, karena kartunya sudah disebut di sana.

- `analisis-saham` membaca perusahaan. `analisis-valuasi` menaksir nilainya. `analisis-kripto` satu koin atau token.
- `analisis-teknikal` grafik. `analisis-strategi` uji aturan trading. `analisis-portofolio` susunan aset dalam persen.

## Kartu dan alat di `{akar}/skills/analisis/`

- `referensi/sumber-data.md` urutan sumber dan angka yang sering salah baca. `referensi/prediksi.md` menulis dan menilai prediksi.
- `referensi/laporan-keuangan.md` tiga laporan, rasio, tanda laba yang rapuh. `referensi/valuasi.md` cara menurut jenis usaha, DCF, DCF terbalik, kelipatan.
- `referensi/investasi.md` portofolio, biaya, angka dasar, menyebar risiko, tanda penipuan.
- `referensi/kripto.md` jenis aset, tokenomics, memeriksa kontrak, DeFi, kontrak abadi, siklus, aturan.
- `referensi/teknikal.md` struktur, indikator, Smart Money Concept beserta buktinya, rencana. `referensi/uji-strategi.md` dua belas kebocoran dan cara membaca hasil uji.
- `alat/catatan_prediksi.py` buku catatan prediksi. `alat/nilai_saham.py` valuasi dan mutu laba. `alat/uji_strategi.py` winrate, harapan, Sharpe, dan banding dengan masuk acak.

Skill lain dipakai kalau terpasang: `crypto-desk-analysis`, `crypto-trade-planner`, `coinpaprika:crypto-market-search`, `coinlobster:*`, `cryptoetf:*`, `cryptowisser-news:crypto-news`, `tradingcalc:tradingcalc`, `trader-skill:*` untuk saham. Yang memasang order, seperti `trader-skill:trader-broker`, tidak dipakai.

## Urutan kerja

1. Tulis aset, kerangka waktu, pertanyaan, dan format hasil. Tanpa aset yang disebut, pakai daftar pantau dari profil. Tanpa itu, tanya.
2. **Data** dulu dan sendirian. Semua yang lain memakai paket ini. Yang masuk percakapan ringkasannya, bukan seluruh OHLC.
3. **Baca**, lalu **risiko**, lalu `laporan.md`.
4. Perkiraan yang bisa diuji masuk ke buku prediksi.

## Batas

- Tidak ada order yang dipasang, dan tidak ada ajakan beli atau jual.
- Jangan menanyakan atau mencatat jumlah aset dan harga beli.
- Tidak ada alat berbayar tanpa "ya" yang menyebut biayanya.
- Situs, dashboard, dan laporan otomatis milik pengguna hanya disentuh kalau diminta di pesan ini.
- Waktu data disebut di penutup, dengan zona waktu pengguna.
