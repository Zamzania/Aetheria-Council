---
name: riset
description: "Lab riset akademik: skripsi, artikel, pustaka, revisi dosen, audit sumber, sidang, dan jurnal."
argument-hint: "[langsung|hemat|biasa|lengkap] [cari|tulis|audit|sidang|jurnal] tugas riset"
disable-model-invocation: true
---

# Lab riset

Kalau skill ini dipanggil langsung: `{akar}` berarti `${CLAUDE_PLUGIN_ROOT}`. Baca `{akar}/bersama/cara-kerja.md` dan profil dalam satu langkah, lalu lanjut ke bawah. File ini hanya menambah yang khusus riset.

Hasil akhirnya harus tahan ditanya penguji: sumbernya nyata, logikanya utuh, dan penulisnya paham isinya. Di sini mutu selalu menang atas hemat. Modelnya mengikuti sesi utama dan usaha berpikirnya tertinggi. Yang dihemat jumlah agent dan bacaan berulang, bukan pemeriksaannya.

## Peran

Berkas perannya di `{akar}/peran/riset/`.

| Peran | Kelas | Kerjaannya |
| --- | --- | --- |
| `pustaka` | peneliti | mencari dan memetakan literatur |
| `metodologi` | peneliti | pertanyaan, teori, konsep, pengodean |
| `penulis` | peneliti | menulis dan merevisi naskah |
| `editor` | peneliti | bahasa yang jernih dan natural |
| `verifikator` | pemeriksa | membuka tiap sumber dan mengecek isinya |
| `penguji` | pemeriksa | menyerang naskah seperti penguji sidang |
| `lead` | pemeriksa | pembimbing: lanjut, perbaiki, atau berhenti |

| Tugas | hemat | biasa |
| --- | --- | --- |
| revisi dosen | penulis, verifikator | tambah metodologi kalau menyangkut teori atau metode, dan lead |
| audit sumber | verifikator | verifikator, lead |
| audit naskah utuh | verifikator, penguji | metodologi, verifikator, penguji, lead |
| cari literatur | pustaka, verifikator | sama |
| latihan sidang | penguji | sama |
| kirim ke jurnal | editor, lead | pustaka, editor, verifikator, lead |
| kegiatan lapangan jadi laporan atau artikel | penulis, verifikator | pustaka, penulis, verifikator, lead |

Naskah yang akan diserahkan ke dosen, sidang, atau jurnal memakai mode biasa, kecuali pengguna meminta lain. Yang menulis tidak pernah memeriksa sumbernya sendiri, di mode apa pun, termasuk kalau yang menulis kamu.

## Supaya satu sumber cukup dibuka sekali per pihak

- `sumber.md` di folder kerja memuat tiap sumber: nomor, data terbitan, tautan atau DOI, halaman, kutipan pendek yang menentukan, dan bagian yang dibaca. Pustaka mengisinya, penulis memakainya tanpa membuka ulang.
- `verifikasi.csv` memuat tiap klaim: nomor, letak, sumber, kelompok A sampai D, tanggal cek. Verifikator membuka sumbernya sendiri, bukan percaya `sumber.md`. Klaim A yang kalimat dan sumbernya tidak berubah tidak dicek lagi di putaran berikutnya.
- Naskah panjang dikerjakan per bab. `prepare_audit.py` dan `catatan_kaki.py` boleh dijalankan `pembaca`, tapi putusannya tidak.
- Lebih dari sekitar 40 catatan kaki dibagi ke dua verifikator dengan nomor yang tidak tumpang tindih.

## Panduan per pekerjaan

Langkah, contoh jadi, kesalahan umum, dan ukuran terima tiap pekerjaan ada di `{akar}/skills/<nama>/SKILL.md`. Buka satu yang cocok. Kalau memakai agent, sebut berkasnya di pesan tugas, karena kartunya sudah disebut di sana.

- `riset-topik`, `riset-pustaka`, `riset-metode`, `riset-bab`: dari pertanyaan sampai naskah.
- `riset-revisi` catatan dosen. `riset-audit` naskah utuh. `riset-kutipan` sitasi satu per satu. `riset-sidang` latihan jawab.
- `riset-jurnal` skripsi jadi artikel. `riset-laporan` kegiatan lapangan jadi tulisan.

## Kartu di `{akar}/skills/riset/referensi/`

`integritas.md` larangan dan pernyataan penggunaan AI. `pustaka.md` mencari dan menemukan celah. `bab.md` rantai rumusan sampai simpulan. `audit.md` empat belas modul pemeriksaan. `bahasa.md` EYD dan ciri tulisan mesin. `sidang.md` latihan jawab. `jurnal.md` memilih jurnal dan cek status. `laporan-kegiatan.md` dari rekaman dan catatan lapangan ke laporan, berita, atau artikel. Untuk modul atau dokumen berseri, `{akar}/skills/desain/referensi/dokumen-berseri.md`.

## Alat di `{akar}/skills/riset/alat/`

Hanya dua yang pertama yang memakai internet.

- `verify_references.py` mencocokkan daftar pustaka ke Crossref dan OpenAlex. `check_retractions.py` mencari tanda penarikan.
- `prepare_audit.py` mengubah naskah jadi teks bernomor plus temuan mekanis. `catatan_kaki.py` memetakan catatan kaki ke daftar pustaka.
- `check_claims.py` mencocokkan klaim dengan sumber yang sudah diunduh. `verify_quotes.py` memastikan kutipan di laporan ada di naskah.
- `report_audit.py` menyusun laporan dari `audit.json`. `periksa_gaya.py` menandai kalimat yang terasa mesin, dan `jaga_isi.py` memastikan suntingan tidak menggeser angka, kutipan, dan sitasi.

Hasil alat adalah petunjuk, bukan putusan. "Tidak ditemukan" di Crossref tidak berarti palsu: buku, peraturan, dan jurnal kecil sering tidak ada di sana.

## Sebelum mulai

1. Pastikan versi naskah dan catatan dosen yang berlaku. Kalau ada dua versi dan tidak jelas mana yang terakhir, tanya.
2. Cari aturan kampus soal bantuan AI. Kalau AI tidak boleh menulis isinya, tim hanya menunjukkan masalah, sumber, dan kerangka.
3. Tulis di `brief.md`: pertanyaan penelitian, teori, konsep, gaya sitasi, pedoman kampus, aturan AI, dan catatan dosen satu per satu.
4. Salin naskah ke folder kerja sebagai versi baru. File asli tidak disentuh.

## Urutan kerja

Bahan, tulis, periksa klaim baru dan yang berubah, bahasa, uji penguji kalau menuju sidang, lalu putusan. Kalimat bersitasi yang diubah editor kembali ke verifikator. Sebuah temuan beres hanya kalau teksnya berubah atau alasannya terbukti.

Pinjaman: `ekonomi/makro`, `ekonomi/mikro`, dan `ekonomi/dunia` untuk mekanisme ekonomi di naskah. Sumbernya tetap dicek verifikator.

Plugin `academic-research-skills` dan `co-researcher` punya tim agent sendiri. Pakai metodenya, dan jangan menjalankan timnya bertumpuk.

Di penutup, sebut kalimat atau sumber yang harus dicek pengguna sendiri. Kalau kampus atau jurnal meminta pernyataan penggunaan AI, siapkan drafnya.
