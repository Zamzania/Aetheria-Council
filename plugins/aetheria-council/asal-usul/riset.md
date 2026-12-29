# Asal-usul: lab riset

## Dipakai

[agustinohalim/academic-writing-skills](https://github.com/agustinohalim/academic-writing-skills), commit `5a2d3e4`. Skrip berlisensi MIT, teksnya CC BY 4.0 (Agustino Halim). Dibaca penuh.

| Bagian | Diambil | Diubah dan kenapa |
| --- | --- | --- |
| `prepare_audit.py`, `report_audit.py`, `modul.py`, `verify_quotes.py` | audit naskah empat belas modul | bisa membaca catatan kaki Word, melewati daftar isi dan teks yang sudah dihapus, dan tidak pernah menghapus folder |
| `verify_references.py`, `check_retractions.py`, `retraction_report.py` | cek data terbitan dan penarikan | tahun pada entri gaya Chicago dan entri "———" terbaca |
| `check_claims.py`, `claim_check/`, `manuscript_body.py` | mencocokkan klaim ke isi sumber | mengikuti catatan kaki, dan mengenal kata bahasa Indonesia |
| `periksa_gaya.py`, `pola/` | pola kalimat mesin | daftar pustaka dan catatan kaki tidak ikut dinilai |
| teks panduan | integritas, bab, audit, ejaan, sidang, jurnal | ditulis ulang jadi tujuh kartu pendek, dengan jalur kualitatif dan dokumen kebijakan |

Tiap berkas kode mencantumkan asal dan perubahannya di baris atas.

Kenapa catatan kaki: aslinya hanya membaca sitasi penulis-tahun. Banyak skripsi ilmu sosial dan hukum memakai catatan kaki gaya Chicago, sehingga semua sumbernya akan dianggap tidak pernah disitasi.

## Ditinggalkan

Ekspor DOCX, pemeriksa bahasa Inggris, kalibrasi panel penelaah, hitung ulang statistik, alat tinjauan sistematis, dan aturan per penerbit. Terlalu khusus untuk satu tim umum, dan bisa dipasang dari repo aslinya.

`academic-research-skills` dan `co-researcher` tidak disalin. Kalau terpasang, metodenya dipakai lewat agent di sini.

## Ditulis sendiri

- `catatan_kaki.py`: memetakan tiap catatan kaki ke daftar pustaka, termasuk bentuk pendek, Ibid., dan peraturan. Undang-undang dan peraturan pemerintah bernomor sama tidak tertukar.
- `pola_sitasi.py`: potongan pola yang dibutuhkan, dilepas dari pemeriksa bahasa Inggris.
- Aturan kampus soal AI diperiksa sebelum menulis. Kalau kampus melarang AI menulis isinya, tim bekerja sebagai pembimbing.
