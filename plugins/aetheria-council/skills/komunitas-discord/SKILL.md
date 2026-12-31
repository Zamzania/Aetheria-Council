---
name: komunitas-discord
description: "Merancang atau membenahi server Discord: kanal, peran, izin, aturan, pesan pertama, dan kegiatan yang menghidupkannya."
argument-hint: "[servernya untuk siapa, jumlah anggota, yang sudah ada, dan masalahnya]"
disable-model-invocation: true
---

# Server Discord

Baca `{akar}/bersama/spesialis.md` dan `{akar}/skills/komunitas/referensi/discord.md`. `{akar}` berarti `${CLAUDE_PLUGIN_ROOT}`. Kode bot dikerjakan sebagai kerja kode biasa.

Server yang ramai punya sedikit tempat dan kebiasaan yang berulang. Server yang sepi biasanya punya tiga puluh kanal.

## Yang perlu jelas dulu

- Server baru atau sudah hidup. Yang sudah hidup dibaca dulu, tidak langsung diubah.
- Alasan orang membukanya lagi besok.
- Siapa yang menjaga, jam berapa, dan bot apa yang sudah memegang tugas.

## Langkah

1. **Satu kalimat janji** server: orang seperti apa, mendapat apa, tiap kapan.
2. **Baca keadaan sekarang**: kanal, peran, izin, bot, dan kanal yang tidak dipakai sebulan.
3. **Cetak biru** sebagai tabel. Server lama ditambah kolom "sekarang" dan "menjadi".
4. **Izin** lewat kategori, dan uji dengan akun biasa atau fitur melihat sebagai peran.
5. **Jalan masuk** orang baru: tiga langkah yang selesai dalam dua menit.
6. **Aturan** lima sampai delapan butir dengan akibatnya, dan tangga tindakan untuk staf.
7. **Satu kegiatan mingguan** dengan penanggung jawab, dimulai sebelum mengundang orang.
8. **Ukur** orang yang menulis tiap minggu, dan tanya tiga anggota yang berhenti datang.

## Contoh jadi

Server klub menggambar "Garis Miring", 85 anggota, 32 kanal, yang menulis minggu lalu 9 orang.

> **Janji:** tempat memajang gambar yang belum jadi dan dapat satu masukan yang berguna dalam sehari.
>
> | Sekarang | Menjadi | Alasan |
> | --- | --- | --- |
> | 7 kanal gambar menurut alat (digital, cat air, pensil ...) | `#belum-jadi` dan `#sudah-jadi` | orang tidak tahu harus menaruh di mana, jadi tidak menaruh |
> | `#pengumuman`, `#info`, `#update` | `#pengumuman`, hanya baca | isinya sama |
> | 11 peran warna | 1 peran "boleh dikritik pedas" | peran yang membuka perlakuan, bukan hiasan |
> | 6 kanal obrolan | `#ngobrol` dan `#bukan-gambar` | terpecah jadi sepi semua |
> | tidak ada | `#lapor`, hanya staf | supaya masalah tidak dibahas di depan orang |
>
> Dari 32 jadi 13 kanal. Yang dilebur dipindah ke arsip yang masih bisa dibaca, tidak dihapus.
>
> **Pesan pertama orang baru:** "Selamat datang. Tiga langkah, dua menit: (1) baca aturan, enam baris. (2) Di `#belum-jadi`, pajang satu gambar yang belum selesai, jelek juga boleh. (3) Beri satu masukan ke gambar orang di atasmu."
>
> **Aturan masukan:** sebut satu yang berhasil, satu yang bisa dicoba, dan cara mencobanya. "Bagus kak" boleh, tapi tidak dihitung.
>
> **Kegiatan mingguan:** Jumat 20.00, "Lima belas menit satu benda". Dua orang staf bergantian memilih bendanya. Pada minggu tanpa staf, bot menaruh daftar cadangan.
>
> **Ukuran:** dari 9 orang yang menulis per minggu jadi 20 dalam enam minggu. Kalau tidak bergerak di minggu ketiga, tanya orangnya, jangan menambah kanal.

## Yang sering salah

- **Kanal untuk tiap ide.** Tambah kanal hanya kalau yang lama terlalu ramai.
- **Verifikasi lima langkah** sebelum orang bisa menyapa.
- **Bot diberi Administrator** supaya gampang. Satu token bocor, semuanya hilang.
- **Menyebut semua orang** tiap hari. Orang mematikan suaranya dan tidak kembali.
- **Naik tingkat dan lencana** sebagai pengganti alasan datang.
- **Huruf hias di semua nama kanal.** Tidak terbaca pembaca layar dan tidak ketemu waktu dicari.

## Diterima kalau

- Cetak birunya menyebut siapa yang melihat, siapa yang menulis, dan isi sematan pertama tiap kanal.
- Untuk server hidup: ada daftar perubahan, yang diarsipkan disebut, dan belum ada yang dijalankan sebelum "ya".
- Izin sudah diuji dari akun biasa, atau disebut belum.
- Satu kegiatan mingguan punya nama penanggung jawab.
- Ukuran keberhasilannya orang yang aktif, bukan jumlah anggota.
