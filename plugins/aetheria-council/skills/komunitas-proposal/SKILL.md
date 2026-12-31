---
name: komunitas-proposal
description: "Menulis proposal kegiatan, TOR pembicara, surat, atau laporan pertanggungjawaban yang jelas dan angkanya cocok."
argument-hint: "[kegiatannya, ditujukan ke siapa, format lembaga, dan bahan yang sudah ada]"
disable-model-invocation: true
---

# Proposal dan dokumen kegiatan

Baca `{akar}/bersama/spesialis.md`, bagian 1 sampai 3 `{akar}/skills/komunitas/referensi/acara.md`, bagian 1 `{akar}/skills/komunitas/referensi/dana.md`, dan `{akar}/skills/manusiawi/referensi/tulisan.md`. `{akar}` berarti `${CLAUDE_PLUGIN_ROOT}`.

Yang menyetujui biasanya membaca halaman pertama, anggaran, dan tanda tangan. Tulis untuk orang itu.

## Yang perlu jelas dulu

- Siapa yang menyetujui, dan apa yang ia khawatirkan: uang, keamanan, atau nama lembaga.
- Format dan nomor surat lembaga. Minta satu contoh yang pernah disetujui.
- Yang sudah pasti dan yang masih calon: tempat, tanggal, pembicara, dana.

## Langkah

1. **Tabel fakta** dulu: nama kegiatan, hari dan tanggal, jam, tempat, jumlah, narahubung. Semua dokumen mengambil dari sini.
2. **Satu kalimat permintaan**: apa yang kamu minta dari pembacanya, dan kapan jawabannya dibutuhkan.
3. **Tujuan yang bisa dicek**, paling banyak tiga, dan ukuran keberhasilannya memakai angka yang sama.
4. **Latar belakang** dari fakta yang dekat dengan pembacanya. Satu halaman cukup.
5. **Anggaran** dari `anggaran.csv`, dengan sumber harga dan status dananya.
6. **Isi bagian lain** menurut format lembaga. Yang belum pasti ditulis "calon" atau `[ISI: ...]`.
7. **Cocokkan angka**: jumlah peserta di anggaran, susunan acara, dan tujuan harus sama.
8. **Baca sebagai penolak**: tulis tiga alasan menolak, lalu jawab di dokumennya.

## Contoh jadi

Potongan proposal "Betulkan Bareng" ke pengurus RW.

> **Permintaan:** Kami memohon pemakaian balai RW pada Sabtu, 24 April 2027, pukul 07.00 sampai 14.00, dan jawabannya kami tunggu paling lambat 10 April supaya pengumuman bisa berjalan dua minggu.
>
> **Latar belakang (pembuka):** "Selama Januari, petugas kebersihan RW 05 mencatat 31 barang elektronik kecil dibuang di dua titik kumpul: kipas angin, setrika, dan rice cooker paling banyak. Sebagian hanya putus kabel. Di RW yang sama ada sembilan warga yang bekerja sebagai teknisi." `[ISI: konfirmasi angka 31 ke petugas kebersihan]`
>
> **Tujuan:** (1) 40 barang diperiksa, (2) sedikitnya 24 barang bisa dipakai lagi, (3) 10 warga mendaftar jadi relawan berikutnya.
>
> | Pos | Rincian | Jumlah |
> | --- | --- | --- |
> | Biaya tetap | listrik dan kebersihan balai 750.000, bahan solder dan suku cadang 480.000, cetak 150.000, P3K 120.000 | 1.500.000 |
> | Per orang | minum dan kudapan 12.000 × 75 (60 tamu, 15 relawan) | 900.000 |
> | Tak terduga | 15% dari 2.400.000 | 360.000 |
> | **Jumlah** | | **2.760.000** |
> | Kas kelompok (pasti) | | 1.000.000 |
> | **Masih dicari** | | **1.760.000** |
>
> **Tiga alasan menolak, dan jawabannya di dokumen:** takut kebakaran (dua alat pemadam, solder hanya di meja berlapis keramik), takut barang hilang (kartu nomor rangkap dua), takut balai kotor (tim beres-beres sampai 14.00, nama penanggung jawabnya ditulis).

## TOR pembicara

Alasan mengundang orang ini, bukan orang di bidang ini: "karena Ibu yang menulis panduan garansi bengkel tahun lalu". Tiga pertanyaan pemandu, bukan judul besar. Sebut honor atau tidak ada honor di halaman yang sama dengan jadwalnya.

## Laporan pertanggungjawaban

Susunannya mengikuti proposal supaya bisa dibandingkan: tujuan dan hasilnya berdampingan, anggaran rencana dan nyata berdampingan, selisih di atas 10% dijelaskan, nota dinomori, dan yang tidak tercapai ditulis apa adanya.

## Yang sering salah

- **"Di era globalisasi ini".** Paragraf pertama terbuang. Mulai dari 31 barang di tempat sampah.
- **Tujuan yang tidak bisa dicek.** "Meningkatkan kepedulian" tidak akan pernah ada di laporan.
- **Pembicara ditulis pasti padahal belum menjawab.** Tulis "calon".
- **Jumlah peserta beda** di tiga halaman.
- **Lampiran disebut tapi tidak ada.**
- **Semua kalimat pasif.** "Akan dilaksanakan oleh" bisa jadi "kami melaksanakan", kecuali format lembaga memintanya.

## Diterima kalau

- Halaman pertama menyebut apa yang diminta, tanggal, jumlah uang, dan batas jawabannya.
- Penjumlahan anggaran dihitung ulang dengan skrip atau rumus, dan cocok.
- Nama, tanggal, dan jumlah sama di semua halaman.
- Semua yang belum pasti bertanda, dan daftarnya dikumpulkan di pesan serahmu.
- Format lembaga diikuti, dan tidak ada tanda tangan yang dibuatkan.
