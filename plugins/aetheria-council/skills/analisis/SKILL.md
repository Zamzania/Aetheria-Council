---
name: analisis
description: "Tim meja analisis pasar. Pakai saat pengguna minta analisis kripto atau saham yang menggabungkan beberapa sudut (teknikal, on-chain, berita, makro, risiko), laporan aset, rencana spot atau futures yang serius, atau evaluasi seberapa sering analisis lama tepat. Juga saat bilang \"tim analisis\", \"meja analisis\", atau \"lanjut council\" untuk analisis. Bukan untuk cek harga atau satu indikator."
argument-hint: "[hemat|biasa|lengkap] [cepat|dalam|evaluasi] aset dan pertanyaan"
---

# Meja analisis

Permintaan: $ARGUMENTS

Baca `${CLAUDE_PLUGIN_ROOT}/bersama/cara-kerja.md` dulu, lalu ikuti. File ini hanya menambah yang khusus analisis.

Hasilnya bacaan pasar yang jujur dan bisa dicek ulang. Informasi edukatif, bukan nasihat keuangan.

## Tim

| Agent | Kerjaannya |
| --- | --- |
| `aetheria-council:analisis-data` | satu paket data dengan satu waktu |
| `aetheria-council:analisis-teknikal` | struktur, zona, skenario |
| `aetheria-council:analisis-onchain` | arus dana, ETF, derivatif, dompet besar |
| `aetheria-council:analisis-berita` | berita, makro, regulasi, kalender |
| `aetheria-council:analisis-risiko` | mencari cara analisis ini salah |
| `aetheria-council:analisis-lead` | menyatukan, lulus atau revisi |

Tim hemat: data, teknikal, lead. Berita dan risiko kamu rangkum sendiri untuk lead.

## Pilih alur

- **cepat**: data dan satu bacaan. Naikkan ke **dalam** kalau salah satu tanda di `referensi/sumber-data.md` muncul, misalnya gerak lebih dari 5% dalam 24 jam.
- **dalam** (bawaan untuk laporan): seluruh urutan kerja di bawah.
- **evaluasi**: menilai prediksi lama yang sudah jatuh tempo dengan `alat/catatan_prediksi.py`. Data mengambil harga, risiko menilai, lead menulis pelajarannya. Baca `referensi/prediksi.md`.

## Kartu dan alat

| Berkas | Untuk |
| --- | --- |
| `referensi/sumber-data.md` | urutan sumber, tanda naik ke analisis dalam, angka yang sering salah baca |
| `referensi/prediksi.md` | menulis prediksi yang bisa diuji, menilai, belajar |
| `alat/catatan_prediksi.py` | buku catatan prediksi dan hitungan ketepatan per pola |

Pakai yang terpasang kalau ada: `crypto-desk-analysis`, `crypto-trade-planner`, `coinpaprika:crypto-market-search`, `coinlobster:*`, `cryptoetf:*`, `cryptowisser-news:crypto-news`, `tradingcalc:tradingcalc`, `trader-skill:*` untuk saham. Alat yang memasang order (`trader-skill:trader-broker` atau sejenisnya) tidak dipakai.

## Sebelum mulai

Tulis di `brief.md`: aset, kerangka waktu, pertanyaan pengguna, dan format hasil. Tanpa aset yang disebut, pakai daftar pantau dari profil. Tanpa profil, tanya aset mana.

## Urutan kerja

1. **Data** sendirian. Semua agent lain memakai paket ini. Cek filenya ada sebelum lanjut.
2. **Baca** (paralel): teknikal, onchain, berita.
3. **Risiko** membaca semua laporan.
4. **Putusan**: lead menulis `laporan.md` atau mengembalikan revisi.
5. **Catat**: kalau laporan memuat perkiraan yang bisa diuji, masukkan ke buku prediksi.

## Batas

- Tidak ada order yang dipasang, dan tidak ada ajakan beli atau jual.
- Jangan menanyakan atau mencatat jumlah aset dan harga beli.
- Tidak ada alat berbayar tanpa "ya" yang menyebut biayanya.
- Situs, dashboard, dan laporan otomatis milik pengguna hanya disentuh kalau diminta di pesan ini.

## Penutup

Sebut waktu datanya, dengan zona waktu pengguna.
