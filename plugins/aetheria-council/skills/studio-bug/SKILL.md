---
name: studio-bug
description: "Mencari akar satu bug game sampai terbukti, memperbaikinya di sebabnya, lalu memastikan tidak kembali."
argument-hint: "[gejalanya, langkah memunculkannya, dan pesan kesalahannya]"
disable-model-invocation: true
---

# Mencari akar bug

Baca `{akar}/bersama/spesialis.md`, bagian 1 dan 4 di `{akar}/skills/studio/referensi/uji.md`, dan kartu mesinnya (`target-roblox.md` atau `target-lain.md`, folder yang sama). `{akar}` berarti `${CLAUDE_PLUGIN_ROOT}`.

Perbaikan tanpa cara memunculkan bug-nya hanya tebakan yang belum ketahuan salahnya.

## Yang perlu jelas dulu

- Yang terjadi, yang seharusnya, dan sejak kapan. "Sejak kemarin" berarti lihat perubahan kemarin dulu.
- Terjadi pada siapa: semua orang, satu orang, perangkat tertentu, atau kadang-kadang.
- Pesan kesalahan yang persis, bukan ringkasannya.

## Langkah

1. **Munculkan.** Cari langkah terpendek yang selalu memunculkannya. Makin cepat dan makin pasti, makin mudah sisanya. Untuk yang kadang-kadang, ulangi pemicunya puluhan kali atau tambah jeda jaringan sampai sering muncul.
2. **Cocokkan.** Pastikan yang muncul memang keluhan pengguna, bukan bug lain yang mirip.
3. **Tiga sampai lima dugaan**, diurutkan. Tiap dugaan punya ramalan: "kalau ini sebabnya, maka saat X dimatikan bug-nya hilang." Dugaan tanpa ramalan tidak bisa dibantah.
4. **Uji satu per satu.** Ubah satu hal. Baca nilai sebenarnya, jangan menebak dari kode. Catatan sementara diberi awalan unik supaya mudah dibuang, misalnya `[CEK-7F]`.
5. **Temukan sebab pertama.** Tanya "kenapa" sampai jawabannya keputusan di kode, bukan gejala berikutnya.
6. **Cari semua pemanggilnya.** Sebelum mengubah fungsi, lihat siapa saja yang memakainya. Perbaiki sekali di sumbernya.
7. **Buktikan.** Jalankan langkah yang sama di nomor 1, lalu tetangganya. Buang semua catatan sementara.
8. **Kunci.** Tinggalkan satu tes kecil yang gagal kalau bug-nya kembali.

## Contoh jadi

Gejala: "Boss kadang kena damage dua kali dari satu tebasan."

> **Memunculkan:** tebas 50 kali lewat script uji, catat tiap pengurangan nyawa. Sesudah pemain mati sekali: 50 dari 50 dobel. Sebelum mati: 0 dari 50. Jadi bukan "kadang", tapi "sesudah mati".
>
> | Dugaan | Ramalan | Hasil |
> | --- | --- | --- |
> | 1. sambungan event tebasan dipasang lagi tiap muncul | sesudah mati dua kali, kerusakannya jadi tiga kali | **benar**: 1, 2, 3 kali lipat |
> | 2. dua daerah kena bertumpuk | dobel juga sebelum mati | salah |
> | 3. ping membuat permintaan terkirim ulang | jumlah permintaan yang diterima server dua kali | salah, cuma satu |
>
> **Sebab:** `pasangPedang()` dipanggil di `CharacterAdded`, dan di dalamnya `Tebas.OnServerEvent:Connect(...)`. Sambungan ke event itu tidak ikut hilang saat karakter mati, jadi menumpuk.
>
> **Perbaikan:** sambungan dipindah ke luar, dipasang sekali per server, dan mencari pedang pemain saat event datang. Bukan dengan jeda 0,1 detik antar kerusakan, karena itu menyembunyikan tumpukan yang terus bertambah dan memakan memori.
>
> **Saudaranya:** pola yang sama ada di `Perisai` dan `Panah`. Dua-duanya diperbaiki.
>
> **Bukti:** mati lima kali, tebas 50 kali, 50 pengurangan. Tes `tebas_sesudah_mati` ditambahkan.

## Peta sebab yang sering

| Gejala | Lihat dulu |
| --- | --- |
| makin lama makin parah | sambungan dan objek yang tidak dibersihkan |
| hanya orang lain yang melihatnya | dikerjakan di klien, tidak pernah sampai ke server |
| hanya terjadi sesekali di awal | urutan muat: karakter, UI, data |
| hanya di HP | memori, ukuran sentuh, tombol yang tertutup |
| sesudah keluar dan masuk | penyimpanan dan pemuatan yang balapan |
| di editor jalan, di game asli tidak | izin, penyimpanan data, animasi atau aset yang belum diunggah |
| nilai berubah sendiri | dua script menulis ke tempat yang sama |

## Yang sering salah

- Langsung mengubah kode yang "kelihatannya" salah. Kalau gejalanya hilang, kamu tidak tahu kenapa.
- Satu dugaan saja. Orang lalu mencari bukti yang mendukungnya.
- Menambah pengaman di gejala (`if nyawa then`), sementara sebabnya tetap jalan.
- Ikut merapikan kode lain di perbaikan yang sama, sehingga tidak jelas apa yang memperbaikinya.

## Diterima kalau

- Ada langkah yang memunculkan bug itu, dan hasil sebelum serta sesudahnya ditulis.
- Sebabnya satu kalimat yang menunjuk letaknya di kode.
- Pola yang sama sudah dicari di tempat lain, dengan jumlahnya.
- Tidak ada catatan sementara yang tertinggal, dan konsol tidak punya kesalahan baru.
- Kalau tidak berhasil dimunculkan, itu yang dilaporkan beserta apa yang sudah dicoba dan bahan yang dibutuhkan.
