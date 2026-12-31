---
name: analisis-kripto
description: "Membedah satu koin atau token: ini benda apa, pasokan dan jadwal pembukaannya, kewenangan kontraknya, pemakaian nyata, dan risikonya."
argument-hint: "[nama koin atau alamat kontraknya, jaringan, dan yang ingin kamu tahu]"
disable-model-invocation: true
---

# Satu aset kripto

Baca `{akar}/bersama/spesialis.md`, `{akar}/skills/analisis/referensi/kripto.md`, dan `{akar}/skills/analisis/referensi/sumber-data.md`. `{akar}` berarti `${CLAUDE_PLUGIN_ROOT}`. Kalau pengguna punya skill metode kripto sendiri, metode itu yang dipakai. Grafiknya dikerjakan `analisis-teknikal`.

Mulai dari pertanyaan yang jarang ditanya: kalau proyeknya berhasil, kenapa tokennya ikut naik?

## Yang perlu jelas dulu

- Koin yang mana persisnya. Untuk token kecil, alamat kontraknya dari situs resmi.
- Yang ingin diketahui: aman tidaknya, nilai jangka panjang, atau kejadian minggu ini.
- Jangan tanya jumlah yang dipegang. Jangan minta frasa pemulihan, dan jangan menyambungkan dompet.

## Langkah

1. **Ini benda apa**, dalam dua kalimat dan satu baris tabel jenisnya.
2. **Cek berhenti dulu** untuk token yang belum dikenal: kontrak, kewenangan, bisa dijual atau tidak, likuiditas. Satu merah, tulis dan berhenti.
3. **Pasokan**: beredar, total, maksimum, dari dua sumber.
4. **Pembukaan** enam bulan ke depan dibanding volume harian yang sungguhan.
5. **Pemakaian**: siapa membayar, berapa setahun, dan naik atau turun dalam satuan token.
6. **Nilai kembali ke mana**: ke pemegang token, ke yayasan, atau tidak ke mana-mana.
7. **Kendali**: siapa bisa mengubah aturan sendirian.
8. **Pembanding** dengan ukuran yang sama.
9. **Risiko dari yang bisa membuatnya nol**, lalu yang harus terjadi supaya harganya masuk akal.

## Contoh jadi

Token "KLR", jaringan penyimpanan berkas (karangan).

> **Benda apa:** token aplikasi. Pengguna menyewa ruang simpan dan membayar dengan KLR, penyedia ruang dibayar dengan KLR juga.
>
> | | Angka | Artinya |
> | --- | --- | --- |
> | harga, beredar | $0,80, 180 juta | nilai pasar $144 juta |
> | pasokan maksimum | 1 miliar | nilai penuh $800 juta |
> | pembukaan bulan depan | 25 juta token, $20 juta | 14% dari yang beredar |
> | volume harian yang masuk akal | $6 juta | pembukaannya setara 3,3 hari seluruh volume |
> | biaya dibayar pengguna setahun | $4,8 juta | nilai penuhnya 167 kali biaya |
> | hasil staking, pasokan baru | 14%, 11% | yang ikut +2,7%, yang tidak -9,9% setahun |
>
> **Siapa yang menerima pembukaannya:** investor awal yang membeli di $0,04. Mereka masih untung 20 kali walaupun menjual di harga sekarang.
>
> **Pemakaiannya nyata?** Ruang tersewa naik 60% setahun, tapi 70% di antaranya disubsidi hadiah token. Sesudah subsidi dihitung, biaya yang benar-benar dibayar turun 5%.
>
> **Kendali:** kontraknya bisa diganti lewat tanda tangan 3 dari 5 orang. Tiga orang di antaranya pegawai yayasan.
>
> **Kenapa tokennya naik kalau proyeknya berhasil?** Penyedia ruang langsung menjual KLR untuk membayar listrik. Jadi tokennya cuma lewat. Itu kelemahan terbesarnya, dan dokumennya tidak membahas itu.
>
> **Supaya harganya masuk akal:** biaya tanpa subsidi harus naik sekitar 10 kali, atau sebagian biayanya kembali ke pemegang.
>
> **Gagal diperiksa:** pemindai kontrak tidak menjawab. Itu bukan berarti aman.

## Yang sering salah

- **Harga murah per koin dianggap murah.** Lihat nilai penuhnya.
- **"Hasil 40% setahun"** tanpa bertanya siapa yang membayar.
- **Nilai terkunci naik** padahal harga tokennya yang naik. Lihat dalam satuan token.
- **Sudah diaudit = aman.** Diaudit siapa, versi mana, temuannya sudah diperbaiki?
- **Siklus empat tahunan dipakai sebagai jadwal.** Contohnya cuma beberapa.
- **Membuka tautan "klaim hadiah"** waktu memeriksa. Jangan.

## Diterima kalau

- Pasokan dari dua sumber, dengan tanggal dan jam.
- Pembukaan dibandingkan dengan volume, dan penerimanya disebut.
- Pertanyaan "kenapa tokennya ikut naik" dijawab.
- Pemeriksaan yang gagal ditulis gagal.
- Tidak ada ajakan, tidak ada tanggal puncak, dan tidak ada order yang dipasang.
