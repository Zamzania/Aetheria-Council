---
name: studio-level
description: "Merancang satu level atau wilayah: satu gagasan yang dikembangkan, alur, landmark, ukuran lompatan, dan rencana balok polos."
argument-hint: "[wilayah atau level yang mau dibuat atau dibenahi]"
disable-model-invocation: true
---

# Level dan wilayah

Baca `{akar}/bersama/spesialis.md` dan `{akar}/skills/studio/referensi/dunia.md`. Untuk membangunnya, tambah kartu mesinnya (`target-roblox.md` atau `target-lain.md`, folder yang sama). `{akar}` berarti `${CLAUDE_PLUGIN_ROOT}`.

Satu level satu gagasan. Pemain belajar gagasan itu, melihatnya berubah, lalu keluar dengan perasaan sudah menguasainya.

## Yang perlu jelas dulu

- Apa yang sudah bisa dilakukan pemain saat masuk, dan apa yang harus bisa saat keluar.
- Kecepatan lari, tinggi dan jauh lompat, tinggi kamera. Ukur di game-nya, jangan dari dokumentasi saja.
- Benda dan tempat yang tidak boleh dipindah.

## Langkah

1. **Satu kalimat gagasan.** "Air naik setiap kali pemain menarik tuas." Kalau butuh dua kalimat, itu dua level.
2. **Empat babak.** Kenalkan di tempat yang aman kalau gagal. Kembangkan tanpa pengaman. Belokkan dengan satu hal yang mengubah cara pakainya. Tutup dengan ujian singkat atau pemandangan.
3. **Daftar variasi.** Tulis sepuluh cara gagasan itu muncul: lebih cepat, terbalik, bersama musuh, dipakai lawan, dipakai untuk rahasia. Pilih empat atau lima yang paling beda.
4. **Ukuran dari tubuh pemain.** Hitung lompat terjauh, lalu celah biasa 60 sampai 70 persen darinya dan celah menantang paling banyak 85 persen. Lorong utama muat tiga orang.
5. **Denah alur.** Lingkaran dan garis: titik masuk, landmark, pilihan jalan, tempat istirahat, kejutan, jalan pulang yang lebih pendek. Tiap simpul punya alasan.
6. **Pandangan.** Dari tiap titik berhenti, tulis apa yang terlihat. Tujuan berikutnya harus termasuk di dalamnya, atau ada cahaya dan garis yang menuju ke sana.
7. **Irama.** Beri nilai tegang 0 sampai 5 per ruangan. Garisnya harus naik turun. Tiga ruangan berturut-turut di atas 4 melelahkan, tiga di bawah 2 membosankan.
8. **Balok polos.** Bangun dari kotak dengan tinggi dan jarak yang benar, jalani dari depan dan dari belakang, baru dihias.

## Contoh jadi

Wilayah "bendungan retak". Gagasan: air naik setiap kali tuas ditarik, dan tidak bisa diturunkan lagi.

> Ukuran di Roblox bawaan: tinggi lompat 7,2 stud, 0,54 detik di udara, lari 16 stud per detik, jadi jauh lompat datar sekitar 8,7 stud. Celah biasa 5,5 stud, celah menantang 7 stud.
>
> | Ruang | Babak | Isinya | Tegang |
> | --- | --- | --- | --- |
> | 1. Kamar jaga | kenalkan | tuas pertama, air naik selutut, sebuah peti kayu ikut mengapung ke depan pemain | 1 |
> | 2. Lorong pipa | kembangkan | peti jadi pijakan. Celah 5,5 stud, jatuh cuma membuat basah | 2 |
> | 3. Ruang turbin | kembangkan | dua tuas, urutannya menentukan jalan. Salah urutan masih bisa lanjut, lewat jalan yang lebih panjang | 4 |
> | 4. Jendela besar | istirahat | seluruh lembah kering terlihat di bawah, beserta desa yang harus diselamatkan | 1 |
> | 5. Dinding dalam | belokkan | tuasnya dipegang lawan. Air naik saat pemain belum siap | 5 |
> | 6. Pintu air | tutup | pemain menarik tuas terakhir. Air yang tadi mengancam sekarang keluar ke lembah | 3 |
>
> **Landmark:** menara katrol merah, terlihat dari ruang 1, 4, dan 6. **Jalan pulang:** saluran pembuangan yang terbuka di ruang 6, delapan detik ke titik awal. **Rahasia:** rak di ruang 2 yang hanya tercapai kalau pemain kembali sesudah air di ruang 3 naik.
>
> **Bekas cerita:** garis lumut di dinding ruang 1 lebih tinggi dari kepala pemain. Air pernah setinggi itu.

Kenapa berhasil: ancaman dan alatnya benda yang sama, jadi tidak ada penjelasan yang dibutuhkan. Ruang 4 sengaja kosong, karena puncak di ruang 5 butuh lembah sebelumnya.

## Yang sering salah

| Tanda | Sebab | Perbaikan |
| --- | --- | --- |
| pemain memutar kamera mencari jalan | tujuan tidak terlihat dari tempat ia berhenti | geser landmark atau buka dinding, baru pikirkan penanda |
| mekanik baru muncul di atas jurang | orang tidak belajar saat panik | pindahkan pertemuan pertamanya ke tempat aman |
| ruangan besar terasa kosong | tidak ada alasan berhenti | perkecil, atau beri satu kejadian |
| semua celah sama sulitnya | jaraknya ditebak | pakai tabel ukuran, naikkan bertahap |
| indah di gambar, bingung saat dimainkan | dihias sebelum balok polosnya beres | kembali ke kotak abu-abu |

## Diterima kalau

- Gagasannya satu kalimat, dan tiap ruangan memakai atau menguji gagasan itu.
- Tabel ukurannya dihitung dari karakter yang diukur di game itu.
- Garis tegangnya naik turun dan puncaknya satu.
- Jalur utama dijalani dua arah tanpa tersangkut, dan audit di bagian 7 `dunia.md` ditulis dengan angka.
- Orang yang belum pernah melihatnya sampai ke tujuan tanpa diberi tahu, atau ditulis belum dicoba orang.
