---
name: riset-audit
description: "Memeriksa naskah utuh sebelum diserahkan: rantai logika, angka, klaim yang terlalu kuat, sitasi, dan prioritas perbaikan."
argument-hint: "[naskah docx, jenjangnya, pedomannya, dan tanggal serah]"
disable-model-invocation: true
---

# Audit naskah

Baca `{akar}/bersama/spesialis.md`, `{akar}/skills/riset/referensi/audit.md`, dan `{akar}/skills/riset/referensi/integritas.md`. `{akar}` berarti `${CLAUDE_PLUGIN_ROOT}`. Kalau naskahnya kamu yang ikut menulis di percakapan ini, pindah ke skill `riset`, karena pemeriksanya harus pihak yang tidak menulis.

Audit yang berguna menemukan lima hal yang akan ditanya penguji, bukan lima puluh salah ketik.

## Yang perlu jelas dulu

- Jenjang dan jenis penelitiannya, supaya ukurannya pas.
- Pedoman kampus, dan catatan dosen yang sudah pernah diberikan.
- Sisa waktu. Dua hari dan dua bulan menghasilkan urutan perbaikan yang beda.

## Langkah

1. **Siapkan** dengan `prepare_audit.py` ke folder baru yang kosong. Naskah asli tidak disentuh.
2. **Baca utuh sekali** tanpa mencatat apa pun kecuali satu kalimat: apa yang sebenarnya dibuktikan naskah ini.
3. **Cek rantai** rumusan sampai simpulan dengan tabel. Ini yang paling sering putus dan paling mahal kalau terlambat.
4. **Modul satu per satu**, 14 pertanyaan. Tiap modul punya status, juga yang tidak bermasalah.
5. **Angka**: jumlah, tanggal, dan persentase dicocokkan antara teks, tabel, abstrak, dan lampiran.
6. **Sumber**: ambil contoh klaim terpenting dan buka sumbernya. Sisanya untuk `riset-kutipan`.
7. **Cari penjelasan yang tidak bersalah** sebelum menyebut sesuatu berat.
8. **Tulis** `audit.json`, jalankan `report_audit.py`, dan urutkan perbaikan dari hulu.
9. **Tutup dengan pertanyaan sidang** yang lahir dari temuan nyata.

## Contoh jadi

Potongan hasil untuk skripsi empat kasus bank sampah (karangan).

> **Yang dibuktikan naskah ini:** bank sampah yang bertahan punya tempat untuk mengubah aturannya. **Rantainya:** utuh kecuali rumusan kedua, yang tidak punya simpulan.
>
> | ID | Berat | Letak | Masalah | Perbaikan |
> | --- | --- | --- | --- | --- |
> | F1 | besar | hlm. 5 dan 61 | rumusan kedua bertanya peran dinas, Bab V hanya menjawab yang pertama | tambah satu simpulan dari bagian 4.3, buktinya sudah ada di hlm. 47 sampai 50 |
> | F2 | besar | hlm. 52 | "terbukti meningkatkan partisipasi", datanya wawancara empat kasus tanpa angka partisipasi | "menurut enam narasumber, anggota lebih sering datang sesudah jadwal diubah" |
> | F3 | besar | hlm. 9 dan 31 | abstrak menyebut 14 narasumber, Bab III 12, lampiran 12 | samakan jadi 12, cek juga daftar tabel |
> | F4 | kecil | Bab II | konsep "modal sosial" dibahas dua halaman, tidak muncul lagi | hapus, atau pakai di 4.2 |
>
> **Yang sempat dicurigai dan ternyata benar:** jumlah anggota kasus 2 berbeda di hlm. 28 dan 40. Catatan kaki 33 menjelaskan yang satu data awal dan yang satu data akhir. Tidak masuk temuan, tapi sebaiknya tahunnya ditulis di teks.
>
> **Urutan dengan sisa sembilan hari:** F1 (setengah hari), F2 dan kalimat sejenisnya (cari kata "terbukti", "pengaruh", "meningkatkan"), F3, F4. Ejaan terakhir.
>
> **Pertanyaan yang akan datang:** "Rumusan kedua Saudara dijawab di mana?" Sesudah F1 selesai, jawabannya satu kalimat dan satu halaman.
>
> **Tidak bisa dinilai:** kemiripan teks, karena laporannya tidak ada.

## Yang sering salah

- **Mulai dari ejaan.** Halaman itu bisa hilang waktu rantainya dibetulkan.
- **Daftar 80 temuan tanpa urutan.** Penulisnya mengerjakan yang mudah.
- **"Perbaiki lagi bagian ini."** Tulis tindakannya.
- **Menuduh plagiat atau buatan AI dari gaya bahasa.** Itu bukan bukti.
- **Menilai skripsi S1 dengan ukuran disertasi.** Yang dituntut pekerjaan yang benar dan utuh.
- **Membaca separuh dokumen dan tidak bilang.** Sebut halaman yang dibaca.

## Diterima kalau

- Semua modul punya status, dan yang tidak bisa dinilai disebut kenapa.
- Tiap temuan mengutip naskah, menyebut letak, dan punya perbaikan yang bisa langsung dikerjakan.
- Yang berat punya bukti dan sudah dicari penjelasan lainnya.
- Urutan kerjanya cocok dengan sisa waktu.
- Disebut halaman mana yang dibaca penuh dan sumber mana yang dibuka.
