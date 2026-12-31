---
name: desain-karakter-3d
description: "Merancang karakter atau makhluk 3D untuk game: proporsi, siluet, topologi, rig, daftar animasi, dan uji pose."
argument-hint: "[tokohnya siapa, gambar acuan, mesin game, dan jumlahnya di layar]"
disable-model-invocation: true
---

# Karakter 3D

Baca `{akar}/bersama/spesialis.md`, `{akar}/skills/desain/referensi/3d-karakter.md`, bagian 1 dan 2 `3d-anggaran.md`, dan bagian mesinmu di `3d-target.md` (folder yang sama). `{akar}` berarti `${CLAUDE_PLUGIN_ROOT}`. Kalau membuat di Blender atau Studio lewat MCP, kerjakan di berkas atau tempat uji sendiri.

Karakter dikenali dari jauh lebih dulu, baru dari dekat. Jadi urutannya siluet, gerak, baru detail.

## Yang perlu jelas dulu

- Perannya: orang lewat, musuh biasa, atau tokoh yang dilihat berjam-jam. Ini yang menentukan banyaknya proses.
- Acuan yang ada, dan bagian mana yang boleh ditafsirkan.
- Mesin, jarak kamera, dan jumlah yang tampil bersamaan.

## Langkah

1. **Tiga kalimat**: ia kerja apa, apa yang rusak atau berat di badannya karena kerja itu, dan satu gerak yang hanya ia punya.
2. **Kontrak ukuran** dalam tinggi kepala dan meter. Yang ditebak diberi tanda.
3. **Siluet hitam** dari depan, samping, dan jarak main. Coba tiga perbandingan yang beda jauh, pilih satu.
4. **Balok kasar yang bisa bergerak**: 15 sampai 25 bentuk dasar, dua pose. Untuk tokoh utama, tunjukkan ke pengguna di sini.
5. **Bentuk dan topologi**: loop di sendi, paling sedikit tiga ruas di sisi yang menekuk, segitiga dibagi menurut yang sering dilihat.
6. **UV, bahan, dan aus** di tempat yang masuk akal menurut kalimat nomor 1.
7. **Rig**: nama tulang mengikuti mesin, bobot dinormalkan, soket untuk yang dipegang.
8. **Lembar pose ekstrem**, lalu perbaiki dengan urutan sendi, topologi, bobot.
9. **Klip dan penandanya** di `animasi.json`, lalu ekspor dan impor ulang. Jalankan `cek_glb.py`.

## Contoh jadi

Penjaga mercusuar, tokoh yang ditemui pemain di tiap pulau. Bergaya, untuk HP.

> **Tiga kalimat:** ia menaiki 200 anak tangga tiap malam selama tiga puluh tahun. Lutut kanannya kaku dan bahu kirinya turun karena membawa lentera. Kalau diam, ia menoleh ke laut, bukan ke lawan bicaranya.
>
> **Ukuran:** 1,62 m, 4,5 kepala, jadi kepala 0,36 m. Kaki 0,73 m. Tangan 1,4 kali ukuran wajar supaya terbaca waktu memegang lentera. (Tinggi kaki dugaan, acuannya hanya tampak depan.)
>
> **Siluet:** jas hujan melebar ke bawah seperti lonceng, topi pendek, lentera menggantung di kiri. Terbaca sebagai segitiga dengan satu titik di samping, beda dari pemain yang ramping.
>
> | Bagian | Segitiga | Alasan |
> | --- | --- | --- |
> | kepala dan janggut | 2.800 | dilihat dekat waktu bicara |
> | badan dan jas | 3.600 | siluet, kelim bawah butuh ruas untuk berayun |
> | dua tangan | 1.800 | ibu jari dan satu kelompok jari |
> | kaki dan sepatu | 2.000 | setengahnya tertutup jas, jadi di bawah jas dipotong |
> | topi | 700 | |
> | lentera | 900 | mesh sendiri di soket tangan kiri |
> | **Jumlah** | **11.800** | batas rencana HP 15.000 |
>
> **Rig:** 35 tulang. Jas memakai dua rantai dua tulang dengan pegas, lentera satu bandul berbatas 35 derajat.
>
> **Klip:** diam melihat laut (4 detik, berputar), jalan (1,0 detik, 1,1 m per detik, dua langkah 0,55 m, langkah kanan 0,06 detik lebih lama karena lututnya), menoleh, mengangkat lentera, menunjuk, duduk.
>
> **Yang rusak di lembar pose:** jas tembus lutut waktu duduk. Perbaikannya ruas kelim ditambah dan rantainya diberi batas tabrakan ke paha, bukan mengecilkan kakinya.

## Yang sering salah

- **Detail dulu.** Pori dan jahitan di badan yang siluetnya sama dengan tokoh lain.
- **Simetris sempurna.** Orang punya tangan yang lebih kuat dan barang di satu sisi.
- **Segitiga dibagi rata.** Sol sepatu dan wajah mendapat jatah sama.
- **Animasi jalan yang sama untuk semua orang.** Umur, beban, dan suasana hati ada di panggul dan bahu.
- **Rig otomatis dianggap selesai.** Angkat lengannya penuh dan jongkokkan sebelum bilang jadi.
- **Hasil pembuat 3D otomatis langsung masuk game.** Cek wajah ganda, lubang, isi tersembunyi, dan topologi sendi. Biasanya perlu dibangun ulang di sendinya.

## Diterima kalau

- Dikenali dari siluet hitam setinggi 60 piksel di antara tokoh lain di game itu.
- Ukurannya dalam 2% dari kontrak, dan dugaannya ditulis.
- Lembar pose bersih: tidak ambruk, tidak tembus, kaki menapak.
- `cek_glb.py` lolos untuk targetnya, impor ulang cocok, dan disebut kalau belum dicoba di mesin.
- `animasi.json` punya waktu dan penanda yang bisa dipakai efek, suara, dan kode.
