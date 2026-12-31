---
name: riset-bab
description: "Menulis atau merapikan bab skripsi, tesis, atau makalah: kerangka, paragraf bersitasi, pembahasan, dan simpulan yang menjawab."
argument-hint: "[bab atau subbab mana, bahan dan sumbernya, pedoman kampus, dan aturan AI kampusmu]"
disable-model-invocation: true
---

# Menulis bab

Baca `{akar}/bersama/spesialis.md`, `{akar}/skills/riset/referensi/integritas.md`, `bab.md`, dan `bahasa.md` di folder itu, lalu bagian akademik `{akar}/skills/manusiawi/referensi/tulisan.md`. `{akar}` berarti `${CLAUDE_PLUGIN_ROOT}`.

Kalau kampus melarang teks buatan AI, yang keluar dari sini kerangka, bukti, dan pertanyaan. Penggunanya yang menulis. Naskah yang akan diserahkan lebih aman lewat skill `riset`, karena ada pemeriksa yang tidak ikut menulis.

## Yang perlu jelas dulu

- Aturan kampus soal AI, dan pedoman penulisannya.
- Rantai rumusan, tujuan, konsep, dan data yang sudah disetujui.
- Bahannya: `sumber.md`, transkrip, tabel, catatan pembimbing.

## Langkah

1. **Tugas babnya** dalam satu kalimat: sesudah membaca ini, pembaca menerima apa.
2. **Kerangka klaim.** Tiap paragraf satu kalimat klaim. Baca klaimnya berurutan, sudah meyakinkan belum.
3. **Pasang bukti** ke tiap klaim: nomor sumber dan halaman. Klaim tanpa bukti ditandai `[PERLU: ...]`, dihapus, atau dilemahkan.
4. **Tulis per paragraf**: klaim, bukti, arti bukti itu untuk pertanyaan. Dengan kata sendiri.
5. **Sambungkan** lewat isi, bukan lewat "selain itu".
6. **Cocokkan kekuatan kata** dengan buktinya, memakai tabel di bagian 5 `bab.md`.
7. **Periksa rantai**: istilah sama dengan rumusan, dan tidak ada teori yang berhenti di Bab II.
8. **Bahasa** satu kali, lalu `periksa_gaya.py` sebagai petunjuk.
9. **Serahkan** dengan daftar yang belum terbukti dan yang harus dibaca ulang penulisnya.

## Contoh jadi

Satu paragraf Bab IV, dari klaim sampai jadi. Data karangan.

> **Klaim:** Yang bertahan mengubah aturannya sendiri, yang tutup tidak.
>
> **Bukti:** notulen kasus 1, rapat Maret 2021 (jadwal timbang pindah ke Minggu, diusulkan anggota). Notulen kasus 2, lima perubahan dalam tiga tahun. Kasus 3 dan 4: aturan dinas 2019 ditempel sampai tutup, dikuatkan dua mantan anggota.
>
> **Lawan bukti:** di kasus 4 pernah ada usul mengubah harga, tapi tidak pernah dibahas.
>
> **Paragrafnya:**
> "Kedua bank sampah yang bertahan mengubah aturannya sesudah berdiri. Di kasus 1, anggota meminta jadwal penimbangan dipindah ke hari Minggu karena kebanyakan dari mereka bekerja di pabrik sampai Sabtu, dan rapat Maret 2021 menyetujuinya.¹ Kasus 2 mencatat lima perubahan dalam tiga tahun, dari jadwal sampai cara membagi hasil.² Di kasus 3 dan 4, aturan dari dinas tahun 2019 masih tertempel dengan kata yang sama ketika kegiatannya berhenti.³ Seorang mantan anggota kasus 4 mengingat satu usul untuk mengubah harga beli, tetapi usul itu tidak pernah masuk rapat.⁴ Perbedaannya, dengan demikian, ada pada tersedianya tempat untuk mengubah aturan. Usulnya sendiri muncul di kedua kelompok. Temuan ini sejalan dengan gagasan Ostrom bahwa pihak yang terkena aturan perlu bisa ikut mengubahnya."⁵
>
> **Kenapa usul di kasus 4 ikut ditulis:** tanpa itu, klaimnya jadi "yang tutup pasif", padahal buktinya bilang mereka mencoba. Klaimnya jadi lebih tepat, bukan lebih lemah.
>
> **Yang belum:** halaman untuk gagasan Ostrom harus dibuka penulisnya sebelum catatan kaki 5 diisi.

## Tugas tiap bab dalam satu kalimat

| Bab | Sesudah membaca, pembaca menerima |
| --- | --- |
| I | masalah ini nyata, belum terjawab, dan bisa dijawab di sini |
| II | kacamata ini cocok, dan aku tahu apa yang akan dicari dengannya |
| III | kalau aku mengikuti langkah ini, aku akan menemukan hal yang sama |
| IV | datanya menunjukkan ini, dan inilah artinya |
| V | pertanyaannya sudah dijawab, sampai batas ini |

## Yang sering salah

- **Paragraf dibuka nama orang.** "Menurut A" berturut-turut. Buka dengan klaimmu, A jadi buktinya.
- **Bab IV menceritakan data, tidak menafsirkannya.**
- **Bukti yang tidak cocok disembunyikan.** Penguji akan menemukannya.
- **Simpulan membawa hal baru** atau mengulang isi Bab IV.
- **Latar belakang mulai dari dunia, lalu Asia, lalu Indonesia.** Mulai dari masalahnya.
- **Kata kepastian naik sendiri** waktu disunting: "berhubungan" jadi "memengaruhi".

## Diterima kalau

- Klaim semua paragraf bisa dibaca berurutan sebagai satu argumen.
- Tiap klaim faktual punya sumber dan halaman, atau tanda `[PERLU: ...]`.
- Istilah kunci sama dengan rumusan masalah.
- Ada paling sedikit satu bukti yang tidak cocok, dan dijelaskan.
- Penulisnya bisa menjelaskan tiap paragraf dengan kata-katanya sendiri. Berkas lama tidak ditimpa.
