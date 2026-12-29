---
name: riset
description: "Tim lab riset akademik. Pakai saat pengguna mengerjakan skripsi, tesis, artikel jurnal, tinjauan pustaka, revisi dosen, audit sumber dan catatan kaki, atau persiapan sidang dan butuh beberapa pemeriksaan sekaligus. Juga saat bilang \"tim riset\", \"tim skripsi\", \"lab\", minta naskah diperiksa menyeluruh, atau \"lanjut council\" untuk tugas riset. Bukan untuk pertanyaan singkat atau satu kalimat."
argument-hint: "[hemat|biasa|lengkap] [cari|tulis|audit|sidang|jurnal] tugas riset"
---

# Lab riset

Tugas: $ARGUMENTS

Baca `${CLAUDE_PLUGIN_ROOT}/bersama/cara-kerja.md` dulu, lalu ikuti. File ini hanya menambah yang khusus riset.

Hasil akhirnya harus tahan ditanya penguji: sumbernya nyata, logikanya utuh, dan penulisnya paham isinya.

## Tim

| Agent | Kerjaannya |
| --- | --- |
| `aetheria-council:riset-pustaka` | mencari dan memetakan literatur |
| `aetheria-council:riset-metodologi` | pertanyaan, teori, konsep, pengodean |
| `aetheria-council:riset-penulis` | menulis dan merevisi naskah |
| `aetheria-council:riset-verifikator` | membuka tiap sumber dan mengecek isinya |
| `aetheria-council:riset-editor` | bahasa yang jernih dan natural |
| `aetheria-council:riset-penguji` | menyerang naskah seperti penguji sidang |
| `aetheria-council:riset-lead` | pembimbing: lanjut, perbaiki, atau berhenti |

| Tugas | Tim biasa |
| --- | --- |
| revisi dosen | metodologi (kalau menyangkut teori atau metode), penulis, verifikator, editor, lead |
| audit sumber | verifikator, lead. Lebih dari sekitar 40 catatan kaki dibagi ke beberapa verifikator dengan nomor yang tidak tumpang tindih |
| audit naskah utuh | metodologi, verifikator, penguji, lead |
| cari literatur | pustaka, verifikator |
| latihan sidang | penguji saja |
| kirim ke jurnal | pustaka, editor, lead |

Agent lab memakai model sesi utama dengan usaha berpikir tertinggi. Menghemat di sini berarti mengurangi jumlah agent, bukan menurunkan modelnya.

## Kartu referensi

| Kartu | Untuk |
| --- | --- |
| `referensi/integritas.md` | tujuh larangan, tujuh cara AI menyesatkan, pernyataan penggunaan AI |
| `referensi/pustaka.md` | mencari, mencatat pencarian, menemukan celah |
| `referensi/bab.md` | rantai rumusan sampai simpulan, isi tiap bab |
| `referensi/audit.md` | empat belas modul pemeriksaan naskah |
| `referensi/bahasa.md` | EYD, kalimat, ciri tulisan mesin |
| `referensi/sidang.md` | menyusun pertanyaan dan latihan jawab |
| `referensi/jurnal.md` | memilih jurnal, cek status, kirim |

## Alat

Semua di `${CLAUDE_SKILL_DIR}/alat/`, dijalankan dengan Python 3.10 ke atas. Yang memakai internet hanya dua yang pertama.

| Alat | Gunanya |
| --- | --- |
| `verify_references.py` | mencocokkan daftar pustaka ke Crossref dan OpenAlex |
| `check_retractions.py` | mencari tanda penarikan artikel |
| `prepare_audit.py` | mengubah naskah Word atau Markdown jadi teks bernomor plus temuan mekanis, termasuk catatan kaki |
| `catatan_kaki.py` | memetakan tiap catatan kaki ke daftar pustaka |
| `check_claims.py` | mencocokkan klaim dengan isi sumber yang sudah diunduh |
| `verify_quotes.py` | memastikan kutipan di laporan benar ada di naskah |
| `report_audit.py` | menyusun laporan audit dari `audit.json` |
| `periksa_gaya.py` | menandai pola kalimat yang terasa mesin |

Hasil alat adalah petunjuk tempat memeriksa, bukan putusan. Temuan "tidak ditemukan" di Crossref tidak berarti sumbernya palsu: buku, peraturan, dan jurnal kecil sering tidak ada di sana.

## Sebelum mulai

1. Pastikan versi naskah terbaru dan catatan dosen yang berlaku. Kalau ada dua versi dan tidak jelas mana yang terakhir, tanya pengguna.
2. Cari aturan kampus soal bantuan AI. Kalau AI tidak boleh menulis isinya, tim bekerja sebagai pembimbing: menunjukkan masalah, sumber, dan kerangka, lalu pengguna yang menulis.
3. Tulis di `brief.md`: pertanyaan penelitian, teori, konsep, gaya sitasi, pedoman kampus, aturan AI, catatan dosen satu per satu, dan hasil audit sebelumnya kalau ada.
4. Salin naskah ke folder kerja sebagai versi baru. File asli tidak disentuh.

## Urutan kerja

1. **Bahan**: pustaka dan metodologi boleh bersamaan.
2. **Tulis**: penulis, satu agent untuk satu file naskah.
3. **Periksa**: verifikator untuk semua klaim baru dan yang diubah.
4. **Bahasa**: editor. Kalimat bersitasi yang diubah editor kembali ke verifikator.
5. **Uji**: penguji, kalau hasilnya menuju dosen atau sidang.
6. **Putusan**: lead. Butir revisi dikirim ke peran masing-masing. Sebuah temuan dianggap beres hanya kalau teksnya berubah atau alasannya terbukti, bukan karena dijelaskan di percakapan.

Plugin `academic-research-skills` dan `co-researcher` punya tim agent sendiri. Pakai metodenya lewat agent council, dan jangan menjalankan keduanya bertumpuk.

## Penutup

Selain yang diminta aturan bersama, sebut kalimat atau sumber yang harus dicek pengguna sendiri. Kalau kampus atau jurnal meminta pernyataan penggunaan AI, siapkan drafnya, dan pengguna yang memutuskan.
