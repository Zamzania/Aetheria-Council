---
name: studio-playtest
description: "Menyiapkan, menjalankan, dan membaca uji main dengan orang sungguhan, sampai jadi daftar perbaikan yang berurutan."
argument-hint: "[game-nya dan yang ingin diketahui, atau catatan sesi yang sudah ada]"
disable-model-invocation: true
---

# Uji main dengan orang

Baca `{akar}/bersama/spesialis.md` dan bagian 4 dan 7 di `{akar}/skills/studio/referensi/uji.md`. `{akar}` berarti `${CLAUDE_PLUGIN_ROOT}`.

Pembuat game tidak bisa lagi melihat game-nya untuk pertama kali. Uji main meminjam mata orang yang masih bisa.

## Yang perlu jelas dulu

- Satu pertanyaan yang mau dijawab. "Seru nggak?" terlalu besar. "Apakah mereka mencoba malam ketiga tanpa disuruh?" bisa dijawab.
- Siapa pemain yang dituju. Lima teman pembuat game bukan pemain.
- Bagian yang belum jadi, supaya tidak membuang waktu di sana.

## Langkah

1. **Bersihkan dulu** yang bisa ditemukan sendiri: jalankan 15 menit dari akun kosong. Sesi orang terlalu mahal untuk menemukan tombol yang mati.
2. **Cari tiga sampai lima orang** yang belum pernah melihatnya. Lima orang per putaran, lalu perbaiki, lalu lima orang lain.
3. **Pembuka yang sama** untuk semua: "Aku mau lihat game-nya, bukan kamu. Bilang apa yang kamu pikirkan. Aku nggak akan jawab pertanyaan sampai selesai."
4. **Diam.** Kalau ditanya "ini tombol apa?", jawab "menurutmu?". Bantu hanya kalau ia berhenti lebih dari dua menit, dan catat bahwa kamu membantu.
5. **Catat kejadian, bukan pendapat**: menit, apa yang dilakukan, apa yang ia kira. Tanda khusus untuk tawa, desah, dan mengulang tanpa disuruh.
6. **Lima pertanyaan penutup**: Ceritakan game ini ke temanmu. Kapan kamu paling bingung? Kapan paling asyik? Apa yang kamu kira akan terjadi tapi tidak? Kapan kamu hampir berhenti?
7. **Terjemahkan.** Simpan masalahnya, abaikan usul perbaikannya. "Kasih peta dong" berarti ia tersesat. Obatnya belum tentu peta.
8. **Hitung lintas orang.** Satu orang cerita, tiga dari lima pola. Urutkan menurut berapa orang yang kena dan seberapa awal terjadinya.
9. **Ubah besar, satu-satu.** Gandakan atau belah dua angkanya. Perubahan 10% tidak akan terlihat di lima orang.

Izin: kalau merekam layar atau suara, minta izinnya sebelum mulai. Untuk anak-anak, izinnya dari orang tua. Nama tidak masuk catatan.

## Contoh jadi

Pertanyaan: "Apakah orang paham air tidak bisa turun lagi?" Lima orang, 15 menit, level bendungan.

> | Menit | P1 | P2 | P3 | P4 | P5 |
> | --- | --- | --- | --- | --- | --- |
> | tuas pertama | ditarik, tertawa | ditarik | ditarik dua kali | ditarik | mencari tombol lain dulu |
> | lorong pipa | lancar | jatuh 3 kali | menunggu air turun **4 menit** | lancar | menunggu air turun **2 menit** |
> | ruang turbin | salah urutan, lanjut | berhenti sebentar | dibantu | salah urutan, mengulang | lancar |
>
> **Jawabannya: belum.** Dua dari lima orang menunggu air surut. Keduanya bilang hal yang sama: "biasanya kan turun lagi."
>
> 1. **Air dikira bisa surut** (2 dari 5, menit ke-3). Coba: sesudah tuas ditarik, tuasnya patah dan jatuh. Tidak ada teks.
> 2. **Salah urutan dikira gagal** (1 dari 5). Jalan kedua sudah ada tapi gelap. Coba: cahaya di ujungnya.
> 3. **Lompatan pertama** (1 dari 5). Belum pola. Catat, lihat di putaran berikutnya.
>
> **Dibiarkan:** usul P4 menambah peluit. Masalahnya, ia tidak tahu temannya di mana, dan itu belum ada di versi ini.
>
> **Yang mengejutkan:** tiga orang kembali ke jendela besar untuk melihat lembah sekali lagi. Jangan diubah.

## Yang sering salah

- **Menjelaskan sebelum mulai.** Sesinya sudah tidak menjawab apa pun.
- **Membela game.** Pemain berhenti jujur.
- **Bertanya "kamu suka nggak?"** Semua orang bilang suka.
- **Memperbaiki sesuatu di antara pemain satu dan dua.** Hasilnya tidak bisa dibandingkan, kecuali game-nya memang macet total.
- **Menyuruh agent bermain lalu menyebutnya uji main.** Agent menemukan yang rusak, bukan yang membosankan.

## Diterima kalau

- Pertanyaannya terjawab ya, tidak, atau belum cukup orang.
- Tiap temuan menyebut berapa orang, menit ke berapa, dan apa yang mereka kira.
- Perbaikannya paling banyak tiga, berurutan, dan masing-masing bisa diuji lagi.
- Ada satu hal yang sengaja tidak diubah karena berhasil.
- Kalau sesinya belum dijalankan, yang diserahkan naskah sesi, lembar catat, dan daftar orang yang dicari, dan disebut belum dijalankan.
