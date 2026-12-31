---
name: efek-serangan
description: "Membuat efek serangan sehari-hari: tebasan, tembakan, ledakan, kena, dan aura, yang terbaca dan tidak menutupi pertarungan."
argument-hint: "[serangannya, senjatanya, elemennya, dan mesinnya]"
disable-model-invocation: true
---

# Efek serangan biasa

Baca `{akar}/bersama/spesialis.md`, `{akar}/skills/efek/referensi/vfx.md`, `frame-demi-frame.md`, dan satu kartu mesin di folder itu (`target-roblox.md` atau `target-lain.md`). `{akar}` berarti `${CLAUDE_PLUGIN_ROOT}`. Skill VFX mesin yang terpasang dimuat untuk cara membuatnya.

Efek yang dilihat ratusan kali per jam harus cepat, jelas, dan pergi. Yang megah disimpan untuk `efek-ultimate`. Kalau yang dikerjakan hanya rasa kenanya, buka `efek-hantaman`. Kalau serangannya dirangkai, `efek-kombo`.

## Yang perlu jelas dulu

- Waktu ancang, aktif, dan pulih serangannya. Efek mengikuti gerak, tidak sebaliknya.
- Seberapa sering dipakai, dan berapa pemain bisa memakainya bersamaan.
- Efek lain di game itu, supaya bentuknya tidak kembar.

## Langkah

1. **Satu kata bahan.** Terbuat dari apa: arang, air garam, kawat, daun kering. "Energi" belum jawaban.
2. **Bentuk dari gerak.** Tebasan berbentuk sabit yang mengikuti lintasan bilah, tusukan garis, hantaman retakan atau cipratan searah pukulan.
3. **Bagi tiga saat.** Lintasan (2 sampai 5 frame), kena (1 sampai 3 frame), sesudah (di bawah 0,4 detik untuk serangan ringan).
4. **Kena lebih penting daripada lintasan.** Dua pertiga usaha ditaruh di sana: kilat kecil, bentuk pecah searah pukulan, reaksi lawan, bunyi.
5. **Tangga nilai.** Selalu ada lapisan gelap di bawah yang terang, dan intinya putih hanya 1 sampai 3 frame.
6. **Tidak menutupi.** Lawan, tanda bahaya, dan badan pemain tetap terlihat di puncaknya. Asap rendah dan di belakang.
7. **Sentuh dunia.** Cahaya sekejap ke lantai, debu searah pukulan, bekas yang hilang dalam 1 sampai 2 detik.
8. **Kelas berat.** Ringan, berat, kritis harus beda bentuk, bukan beda ukuran.
9. **Lihat di badan yang bergerak.** Adegan `mulai` di `efek-panggung-3d` memang satu tebasan utuh: ganti posenya, warnanya, dan bahannya, lalu lihat per frame.
10. **Biaya.** Kalikan dengan jumlah pemain. Efek pemain lain memakai versi separuh.

## Contoh jadi

Palu tukang garam. Bahan: kristal garam dan air asin. Serangan ringan, 0,40 detik.

| Lapisan | Mulai | Lama | Ukuran | Nilai | Jumlah |
| --- | --- | --- | --- | --- | --- |
| lintasan: pita air tipis mengikuti kepala palu | 0,10 | 0,08 | lebar 0,6, panjang lintasan | badan, tembus separuh | 1 |
| gelap di bawah pita | 0,10 | 0,10 | lebar 0,9 | hampir hitam | 1 |
| kena: bintang kristal bersudut tajam, 5 cabang tidak sama panjang | 0,18 | 0,05 | 2,4 | putih lalu pucat | 1 |
| serpih kristal, terlempar searah ayunan dalam kerucut 40 derajat | 0,20 | 0,25 | 0,1 sampai 0,3 | badan, tepinya gelap | 9 |
| cahaya ke lantai | 0,18 | 0,07 | jangkau 8 | netral | 1 |
| butir garam yang memantul sekali di lantai | 0,24 | 0,30 | 0,05 | pucat | 6 |

> **Berat (0,9 detik):** bintangnya diganti bidang garam retak di lantai, dan lawan sedikit terangkat. **Kritis:** kristalnya tumbuh **ke dalam** dulu selama 3 frame, lalu pecah. Bentuknya beda, jadi pemain tahu tanpa membaca angka.
>
> **Pemain lain:** hanya bintang, 3 serpih, dan cahaya.
>
> **Di puncak:** 18 benda hidup. Empat pemain penuh versi ringan 18 + 3 × 5 = 33. Batas HP di kartu 100, jadi masih ada tempat untuk efek musuh.
>
> **Kenapa bukan cincin:** palunya menyamping, jadi tenaganya punya arah. Cincin akan bilang tenaganya menyebar rata.

## Yang sering salah

- **Lintasan lebih terang daripada kena.** Mata melihat ayunannya dan melewatkan hasilnya.
- **Semua lapisan mulai di frame yang sama.** Geser 1 sampai 3 frame, bentuk dulu, udara terakhir.
- **Ekor 1,5 detik di serangan yang bisa diulang tiap 0,4 detik.** Layar penuh sisa.
- **Percikan ke segala arah.** Serpihan pergi menjauh dari pukulannya.
- **Elemen baru = ganti warna.** Api menjilat ke atas, es tumbuh menyudut, listrik melompat. Ubah geraknya.
- **Memanggil efek langsung saat menguji.** Uji lewat tombol aslinya, supaya salah nama di pemicunya ketahuan.

## Diterima kalau

- Orang yang menonton sekali bisa menyebut bahannya.
- Ringan, berat, dan kritis bisa dibedakan dalam hitam putih.
- Semua lapisan habis dalam waktu di bagian 6 `vfx.md`, dan sisa objek nol.
- Jumlah benda hidup dihitung untuk pemain terbanyak, dan di bawah jatah perangkat kecil.
- Waktu kena efeknya sama dengan waktu kena yang dihitung server atau penanda animasi.
