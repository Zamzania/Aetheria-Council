---
name: riset-kutipan
description: "Memeriksa sitasi satu per satu: sumbernya nyata, isinya memang mengatakan itu, tidak ditarik, dan formatnya seragam."
argument-hint: "[naskah atau daftar pustakanya, gaya sitasi, dan bagian yang paling dikhawatirkan]"
disable-model-invocation: true
---

# Kutipan dan daftar pustaka

Baca `{akar}/bersama/spesialis.md`, bagian 5 `{akar}/skills/riset/referensi/bahasa.md`, dan bagian 3 `{akar}/skills/riset/referensi/integritas.md`. `{akar}` berarti `${CLAUDE_PLUGIN_ROOT}`. Alatnya di `{akar}/skills/riset/alat/`.

Ada dua pertanyaan yang sering dicampur: apakah sumber ini ada, dan apakah sumber ini mengatakan itu. Yang kedua lebih sering salah.

## Yang perlu jelas dulu

- Gaya dan edisinya, dan kebiasaan kampus (Ibid., hlm., kota terbit).
- Berapa banyak dan yang mana dulu. Lebih dari 40 sebaiknya lewat skill `riset` dengan dua pemeriksa.
- Berkas sumber yang sudah diunduh, supaya bisa dibaca sampai halamannya.

## Langkah

1. **Beri nomor semua butir**: tiap catatan kaki atau sitasi, dan tiap entri daftar pustaka.
2. **Petakan** catatan kaki ke daftar pustaka dengan `prepare_audit.py` lalu `catatan_kaki.py`. Catat yang tidak punya pasangan di dua arah.
3. **Data terbitan**: `verify_references.py`. Yang tidak ditemukan dicari dengan tangan, karena buku, peraturan, dan jurnal kecil sering tidak ada di sana.
4. **Penarikan**: `check_retractions.py`.
5. **Buka sumbernya** dan baca halaman yang dirujuk. Salin kalimat aslinya ke lembar kerja.
6. **Beri kelompok** A sampai D menurut artinya di bawah.
7. **Format** paling akhir, sesudah isinya pasti.
8. **Jumlahkan**. Jumlah kelompok harus sama dengan jumlah butir.

| Kelompok | Arti | Tindakan |
| --- | --- | --- |
| A | dibuka, dan isinya cocok | selesai |
| B | sumbernya nyata, halamannya belum bisa dibaca | pinjam atau unduh, sebutkan caranya |
| C | detailnya belum pasti | cari lagi, atau ganti sumber |
| D | isinya bertentangan atau tidak mengatakan itu | ubah kalimat, atau ganti sumber |

## Contoh jadi

> **Butir 1, buku teori, gaya Chicago 17.**
> Tertulis: "Ostrom, 1990, Governing the Commons, Cambridge."
> Menjadi, catatan pertama: Elinor Ostrom, *Governing the Commons: The Evolution of Institutions for Collective Action* (Cambridge: Cambridge University Press, 1990), 90.
> Catatan berikutnya: Ostrom, *Governing the Commons*, 90.
> Daftar pustaka: Ostrom, Elinor. *Governing the Commons: The Evolution of Institutions for Collective Action*. Cambridge: Cambridge University Press, 1990. https://doi.org/10.1017/CBO9780511807763.
> Kelompok **B** sampai halaman 90 dibuka di bukunya. DOI-nya terdaftar.
>
> **Butir 2 sampai 4 (karangan, untuk bentuk laporannya).**
>
> | No | Kalimat di naskah | Yang ada di sumber | Kelompok | Usul |
> | --- | --- | --- | --- | --- |
> | 2 | "partisipasi naik 40% (S04)" | hlm. 8: "40% responden mengaku ikut", tanpa ukuran sebelumnya | D | "40% responden mengaku ikut" |
> | 3 | "Peraturan Nomor 12 Tahun 2020" | nomor itu ada di undang-undang dan peraturan pemerintah, isinya beda | C | tulis jenis dan judul lengkapnya, buka naskah resminya |
> | 4 | "semua peneliti sepakat (S02, S05, S09)" | S09 menolak pendapat itu di hlm. 21 | D | "S02 dan S05 berpendapat ..., S09 tidak setuju karena ..." |
>
> **Rekap:** 58 butir. A 46, B 7, C 3, D 2. Jumlahnya 58.

## Tanda sumber karangan

- DOI terbuka ke artikel lain, atau tidak terdaftar.
- Penulis dan jurnalnya nyata, judulnya tidak ada di daftar isi volume itu.
- Tahun dan nomor volume tidak cocok dengan jurnalnya.
- Semua detailnya rapi, tapi tidak ada satu pun orang yang mengutipnya.

Satu tanda belum bukti. Cari judul persisnya, lalu daftar isi edisinya.

## Yang sering salah

- **DOI terbuka = benar.** DOI bisa terbuka ke artikel yang salah. Cocokkan judul dan penulisnya.
- **Mengutip abstrak untuk klaim yang ada di isi.**
- **"Tidak ada di Crossref" ditulis palsu.** Buku dan peraturan sering tidak ada di sana.
- **Sembilan sumber dalam satu catatan.** Pecah klaimnya.
- **Menyamakan format sebelum mengecek isi.** Rapi dan salah tetap salah.
- **Menaikkan butir ke A dari ingatan.**

## Diterima kalau

- Semua butir punya kelompok, dan jumlahnya cocok.
- Kelompok A punya halaman, kutipan pendek, dan tanggal cek.
- Butir D punya usul kalimat baru.
- Tidak ada catatan kaki tanpa pasangan di daftar pustaka, dan sebaliknya.
- Satu gaya dan satu edisi dari awal sampai akhir.
- Yang harus diunduh atau dipinjam pengguna ada di satu daftar.
