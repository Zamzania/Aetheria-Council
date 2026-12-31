---
name: riset-pustaka
description: "Mencari dan memetakan literatur: kata kunci, catatan pencarian, tabel sumber, peta perdebatan, dan celah yang bisa dibuktikan."
argument-hint: "[pertanyaan penelitianmu, bidangnya, dan sumber yang sudah kamu punya]"
disable-model-invocation: true
---

# Pustaka

Baca `{akar}/bersama/spesialis.md`, `{akar}/skills/riset/referensi/pustaka.md`, dan `{akar}/skills/riset/referensi/integritas.md`. `{akar}` berarti `${CLAUDE_PLUGIN_ROOT}`. Kalau skill tinjauan pustaka lain terpasang, pakai satu untuk metode pencariannya.

Sumber yang tidak kamu buka tidak masuk daftar. Lebih baik delapan yang dibaca daripada tiga puluh yang dikumpulkan.

## Yang perlu jelas dulu

- Pertanyaannya, dan dipakai untuk bagian apa: latar, teori, penelitian terdahulu, atau pembanding hasil.
- Batas tahun, bahasa, dan jenis sumber menurut pedoman.
- Akses kampus ke pangkalan data berbayar.

## Langkah

1. **Pecah pertanyaan** jadi gejala, konteks, kacamata. Tulis padanan Indonesia dan Inggris, dan istilah lamanya.
2. **Cari di dua tempat atau lebih**, dan catat tiap pencarian saat itu juga.
3. **Saring dari judul dan abstrak** dengan aturan yang ditulis dulu: relevan, bisa dipercaya, akan dipakai.
4. **Kejar ke belakang dan ke depan** dari tiga yang paling dekat: daftar pustakanya, dan siapa yang mengutipnya.
5. **Buka dan baca**, lalu isi `sumber.md`. Halaman ditulis saat membaca, tidak dicari belakangan.
6. **Susun peta perdebatan** menurut posisi. Masukkan juga yang melemahkan dugaan pengguna.
7. **Turunkan celah** dari keterbatasan yang ditulis para penelitinya sendiri.
8. **Cek penarikan** dengan `{akar}/skills/riset/alat/check_retractions.py`, dan data terbitannya dengan `verify_references.py`.

## Contoh jadi

Pertanyaan: mengapa sebagian bank sampah bertahan sesudah bantuan berhenti dan sebagian tutup. Nama peneliti di contoh ini diganti huruf dan bukan sumber nyata, kecuali buku Ostrom.

> | Kelompok | Indonesia | Inggris |
> | --- | --- | --- |
> | gejala | bertahan, keberlanjutan, tutup, mati suri | survival, discontinuation, abandonment |
> | konteks | bank sampah, pengelolaan sampah berbasis masyarakat | waste bank, community-based waste management |
> | kacamata | kelembagaan lokal, aksi bersama | collective action, common-pool resources, polycentric governance |
>
> | Tanggal | Tempat | Kata kunci | Hasil | Diambil |
> | --- | --- | --- | --- | --- |
> | 4 Mei | Google Scholar | "waste bank" AND (survival OR discontinuation) | 41 | 6 |
> | 4 Mei | GARUDA | bank sampah keberlanjutan | 88 | 5 |
> | 5 Mei | daftar pustaka dan pengutip dari A, C, F | | 23 | 4 |
>
> **Peta perdebatan:**
> - **Uangnya kurang** (A, B, D): yang tutup kehilangan pembeli dan modal. Bukti terkuat: data harga pembelian D. Lemahnya: tidak menjelaskan yang bertahan dengan harga sama.
> - **Aturannya yang menentukan** (C, F): yang bertahan punya kesepakatan sendiri soal jadwal dan pembagian. Lemahnya: hanya melihat yang berhasil, jadi tidak ada pembanding.
> - **Orangnya** (E): satu tokoh yang menggerakkan. Lemahnya: tidak menjelaskan kenapa tokoh serupa gagal di tempat lain.
>
> **Celah, dari kata mereka sendiri:** C (hlm. 14) menulis bahwa semua kasusnya masih berjalan. F menyarankan membandingkan dengan yang berhenti. Jadi: "C dan F menunjukkan pentingnya aturan yang dibuat warga, tetapi keduanya hanya meneliti yang bertahan. Penelitian ini membandingkannya dengan yang tutup."
>
> **Kacamata:** Elinor Ostrom, *Governing the Commons* (Cambridge University Press, 1990), dibaca dari bukunya sendiri, bukan dari ringkasan di artikel A.

## Bentuk satu baris `sumber.md`

`S07 | nama, tahun, judul, jurnal, volume(nomor), halaman | DOI | dibaca: penuh, 12 Mei | tanya, cara, temuan, batasnya | kutipan pendek + halaman | dipakai: Bab II dan IV`

## Yang sering salah

- **Mengutip dari kutipan orang.** Buka aslinya, atau tulis "dalam".
- **"Belum ada yang meneliti"** tanpa catatan pencarian.
- **Ringkasan satu artikel satu paragraf.** Itu daftar, bukan tinjauan.
- **Sumber karangan dari chatbot.** Judulnya masuk akal, DOI-nya mengarah ke artikel lain. Buka semuanya.
- **Hanya mengambil yang setuju.**
- **Indeks dianggap tetap.** Status Scopus dan SINTA berubah, jadi tulis tanggal ceknya.

## Diterima kalau

- Tiap sumber punya tautan atau DOI yang kamu buka, dan ditulis bagian mana yang dibaca.
- Catatan pencarian ada dan bisa diulang orang lain.
- Perdebatannya punya paling sedikit dua posisi, dengan lemahnya masing-masing.
- Kalimat celah menunjuk halaman, bukan dugaan.
- Yang tidak bisa dibuka ditulis "belum bisa dibuka", dengan cara mendapatkannya yang sah.
