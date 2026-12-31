---
name: musik-lagu
description: "Merancang satu lagu asli dari niat sampai sketsa: kerangka berwaktu, nada dasar, lirik, melodi, dan rencana rekam."
argument-hint: "[tentang apa, suasananya, kisaran suara, dan bahan yang sudah ada]"
disable-model-invocation: true
---

# Lagu utuh

Baca `{akar}/bersama/spesialis.md`, `{akar}/skills/musik/referensi/lirik.md`, `melodi.md`, dan `hak-cipta.md` di folder itu, lalu `{akar}/skills/manusiawi/referensi/musik.md`. `{akar}` berarti `${CLAUDE_PLUGIN_ROOT}`. Untuk satu bagian saja pakai `musik-lirik` atau `musik-melodi`.

Lagu ini milik pengguna. Bahan darinya, sekecil apa pun, lebih berharga daripada kalimat bagus buatanmu.

## Yang perlu jelas dulu

- Satu kejadian nyata di balik lagunya, atau tokoh karangan kalau ia tidak mau memakai ceritanya.
- Nada terendah dan tertinggi yang nyaman dinyanyikan. Kalau tidak tahu, minta ia menyanyi dua nada itu ke aplikasi penala.
- Baris, nada, atau rekaman suara yang sudah ada, dan yang tidak boleh diubah.

## Langkah

1. **Gerbang niat** di `lirik.md`, empat jawaban. Tunjukkan dan minta ia membetulkan sebelum lanjut.
2. **Pilih bentuk** yang cocok dengan ceritanya. Cerita dengan rahasia butuh bridge, suasana yang diam tidak.
3. **Kerangka berwaktu**: tempo, bar per bagian, detik mulai. Reff pertama sebelum detik ke-60.
4. **Reff dulu**: satu kalimat inti dan melodinya. Kalau reff belum kuat, bait tidak akan menolong.
5. **Bait 1, lalu bait 2 yang mengubah artinya.** Baru pra-reff dan bridge kalau memang diperlukan.
6. **Melodi per suku kata** dengan nada akor di ketukan kuat.
7. **Peta lapisan**: apa yang diambil sebelum reff, dan apa yang baru di reff akhir.
8. **Cek**: tiga belas titik lirik, kemiripan, kisaran suara.
9. **Serahkan** sketsa, tabel akor, MIDI kalau bisa menjalankan kode, dan dua tempat yang harus dicoba dengan suara.

## Contoh jadi

Lagu asli, judul kerja "Kunci Cadangan".

> **Niat:** aku sudah pindah, tapi kunci cadangan kontrakanmu masih kupegang. **Kepada:** teman serumah dulu. **Kapan:** Minggu pagi, waktu kuncinya jatuh ke mesin cuci di rumah baru. **Benda:** kunci itu. Di awal ia lupa mengembalikan, di akhir ia memilih tidak mengembalikan.
>
> **Dasar:** D mayor, 84 ketukan per menit, satu bar 2,857 detik.
>
> | Bagian | Bar | Mulai | Yang terjadi |
> | --- | --- | --- | --- |
> | pembuka | 2 | 0:00 | gitar satu senar dan bunyi kunci |
> | bait 1 | 8 | 0:06 | suara dan gitar saja |
> | reff 1 | 8 | 0:29 | bas masuk, tanpa drum |
> | sela | 2 | 0:51 | kembali kosong |
> | bait 2 | 8 | 0:57 | drum sapu, pelan |
> | reff 2 | 8 | 1:20 | penuh, suara kedua di dua baris terakhir |
> | bridge | 6 | 1:43 | semua berhenti, suara dekat mic |
> | reff akhir | 12 | 2:00 | mulai kosong, penuh di bar kelima |
> | penutup | 2 | 2:34 | bunyi kunci masuk saku |
>
> Selesai di 2:40.
>
> **Reff:**
> Kalau kau ganti gemboknya / jangan bilang-bilang aku / biar di gantungan ini / masih ada satu pintu
>
> **Kenapa tidak ada pra-reff:** baitnya sudah pendek-pendek, jadi ketegangannya datang dari jeda satu bar sebelum reff.
>
> **Coba dengan suara:** loncatan 5 ke 3 di "Kalau", dan nada tertinggi di "pintu" yang vokalnya sempit. Kalau terjepit, turunkan ke C.
>
> **Belum dicek:** kemiripan melodinya dengan lagu lain. Senandungkan ke pencari lagu sebelum direkam.

## Yang sering salah

- **Semua bagian ditulis sekaligus.** Hasilnya rata dan umum. Reff disetujui dulu.
- **Reff yang menjelaskan bait.** Reff mengatakan satu hal, bait memberi buktinya.
- **Nada dasar dipilih dari contoh lagunya**, bukan dari suara penyanyinya.
- **Bait 2 mengulang keadaan bait 1.** Pendengar berhenti menyimak di situ.
- **Mengganti baris pengguna diam-diam.** Usulkan, dengan alasan, dan biarkan ia memilih.
- **Meminjam frasa lagu terkenal "untuk contoh".** Tidak, juga tidak sebaris.

## Diterima kalau

- Niatnya masih bisa disebut dalam satu kalimat sesudah lagunya selesai.
- Waktu tiap bagian dihitung dari tempo, dan jumlahnya cocok.
- Nada tertinggi dan terendahnya di dalam kisaran pengguna.
- Reff masih diingat waktu dinyanyikan tanpa iringan. Yang menguji pengguna, bukan kamu.
- Yang belum didengar dan belum dicek disebut.
