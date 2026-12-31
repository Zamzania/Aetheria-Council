---
name: riset-revisi
description: "Mengerjakan catatan dosen, penguji, atau penelaah: tabel catatan, usul perubahan, revisi di salinan, dan surat jawaban."
argument-hint: "[catatannya apa adanya, naskahnya, dan mana yang diminta memilih]"
disable-model-invocation: true
---

# Revisi

Baca `{akar}/bersama/spesialis.md`, bagian 5 sampai 7 `{akar}/skills/riset/referensi/sidang.md`, bagian 6 `{akar}/skills/riset/referensi/jurnal.md` untuk penelaah jurnal, dan `{akar}/skills/riset/referensi/integritas.md`. `{akar}` berarti `${CLAUDE_PLUGIN_ROOT}`.

Catatan penguji sering menunjuk gejalanya. "Bab II terlalu panjang" bisa berarti teorinya tidak dipakai. Cari sebabnya sebelum memotong.

## Yang perlu jelas dulu

- Catatannya kata per kata, siapa yang mengatakan, dan mana yang wajib.
- Naskah terakhir yang dipegang dosen, bukan yang ada di komputermu saja.
- Tenggat, dan apakah hasilnya perlu ditandatangani penguji.

## Langkah

1. **Salin semua catatan** apa adanya ke tabel. Satu baris satu permintaan. Kalimat yang berisi dua permintaan dipecah.
2. **Tafsirkan**: apa yang diminta, dan masalah apa yang ada di baliknya. Yang tidak jelas ditandai untuk ditanyakan.
3. **Urutkan dari hulu**: rumusan, konsep, metode, analisis, simpulan, bahasa. Memperbaiki kalimat dulu berarti mengerjakannya dua kali.
4. **Usulkan perubahan** dan bagian yang ikut terdampak. Yang meminta memilih dijawab dengan satu rekomendasi.
5. **Tunggu "ya"** butir per butir, baru mengubah naskah.
6. **Ubah di salinan** dengan nomor versi baru, yang berubah disorot kuning.
7. **Lacak dampaknya**: istilah yang sama di bab lain, abstrak, daftar isi, nomor tabel, daftar pustaka.
8. **Isi tabel jawaban**: catatan, yang diubah, halaman baru, atau alasan tidak mengubah.
9. **Baca ulang** sebagai pengujinya: apakah catatannya benar-benar terjawab, atau hanya disinggung?

## Contoh jadi

Tiga catatan sesudah seminar proposal (karangan).

> | No | Catatan apa adanya | Yang sebenarnya diminta | Usul | Ikut berubah |
> | --- | --- | --- | --- | --- |
> | 1 | "Rumusan nomor 2 ini kan sudah dijawab nomor 1" | dua rumusan memakai data dan indikator yang sama | gabung jadi satu rumusan "mengapa", rumusan "bagaimana" jadi langkah analisisnya | tujuan, tabel metode, sistematika, abstrak |
> | 2 | "Kenapa cuma yang berhasil? Pilih, tambah yang gagal atau ganti pertanyaannya" | tidak ada pembanding | **tambah dua yang tutup.** Pertanyaan "mengapa" tidak bisa dijawab tanpa pembanding, dan dua pengurusnya sudah mau bicara | pilihan kasus, jumlah wawancara dari 6 jadi 12, jadwal mundur 2 minggu |
> | 3 | "Bahasanya dirapikan" | contohnya di halaman 7 dan 12: kalimat tanpa subjek | perbaiki dua halaman itu dulu, lalu seluruh bab memakai pola yang sama | tidak ada |
>
> **Urutan:** 2, 1, 3. Kalau kasusnya berubah, rumusannya ikut berubah.
>
> **Tabel jawaban untuk nomor 2:** "Kasus ditambah menjadi empat: dua yang bertahan dan dua yang berhenti (hlm. 24 sampai 26). Alasan pemilihannya di hlm. 25. Jumlah narasumber dan jadwal disesuaikan (hlm. 28 dan 33)."
>
> **Yang tidak diikuti, dengan alasan:** saran menambah teori modal sosial. Pedoman meminta satu teori, dan indikator kepercayaannya sudah masuk di pengawasan. Ini dibawa ke pembimbing dulu, tidak diputuskan sendiri.

## Kalimat untuk tidak setuju dengan sopan

"Terima kasih atas sarannya. Kami mempertimbangkan [saran], tetapi mempertahankan [pilihan] karena [bukti, halaman]. Supaya jelas bagi pembaca, alasannya sekarang ditulis di halaman [n]." Penelaah hampir selalu lebih puas kalau ada kalimat baru di naskahnya, walaupun sarannya tidak diikuti.

## Yang sering salah

- **Mengubah tanpa bertanya.** Naskahnya milik pengguna.
- **Mengerjakan dari yang mudah.** Bahasa dirapikan, lalu bagiannya dihapus.
- **"Sudah diperbaiki"** tanpa halaman.
- **Dua dosen berlawanan, dipilih diam-diam.** Bawa ke pembimbing dengan satu usul.
- **Rumusan berubah, abstrak lama.** Cari istilah lamanya di seluruh naskah.
- **Menimpa berkas** yang sudah diberi komentar dosen.

## Diterima kalau

- Jumlah baris jawaban sama dengan jumlah permintaan.
- Tiap jawaban menunjuk halaman baru yang sudah dicek ada.
- Istilah lama tidak tersisa, sudah dicari di seluruh naskah.
- Versi lama utuh, versi baru bernomor, dan perubahannya terlihat.
- Yang harus diputuskan atau diisi pengguna dikumpulkan di satu daftar.
