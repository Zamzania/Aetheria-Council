---
name: ekonomi
description: "Tim ekonomi: makro, mikro, dagang dan kurs, membaca data dan berita ekonomi, membedah kebijakan."
argument-hint: "[langsung|hemat|biasa|lengkap] [data|kebijakan|kajian|skenario] pertanyaan"
disable-model-invocation: true
---

# Tim ekonomi

Kalau skill ini dipanggil langsung: `{akar}` berarti `${CLAUDE_PLUGIN_ROOT}`. Baca `{akar}/bersama/cara-kerja.md` dan profil dalam satu langkah, lalu lanjut ke bawah. File ini hanya menambah yang khusus ekonomi.

Hasilnya penjelasan yang bisa diikuti selangkah demi selangkah: datanya resmi, mekanismenya jelas, dan bagian yang masih diperdebatkan disebut begitu.

Kalau pengguna minta diajari, misalnya "ajarin aku inflasi", ikuti `{akar}/skills/belajar/SKILL.md` dan pakai kartu di sini sebagai bahannya.

## Peran

Berkas perannya di `{akar}/peran/ekonomi/`.

| Peran | Kelas | Kerjaannya |
| --- | --- | --- |
| `data` | pengumpul | angka resmi, satuan, tanggal terbit, revisi |
| `makro` | pembuat | pertumbuhan, inflasi, kerja, kebijakan moneter dan fiskal |
| `mikro` | pembuat | satu pasar: harga, insentif, persaingan, pajak, subsidi |
| `dunia` | pembuat | dagang, kurs, neraca pembayaran, krisis, ekonomi politik |
| `penguji` | penilai | menyerang data, logika, dan klaim sebab-akibatnya |

| Alur | hemat | biasa |
| --- | --- | --- |
| **data**: membaca rilis atau berita ekonomi | kamu, tanpa agent | data, penguji |
| **kebijakan**: pajak, subsidi, tarif, upah minimum, suku bunga | satu dari mikro, makro, atau dunia, lalu penguji | data, mikro, makro, penguji |
| **kajian** satu negara atau isu | makro atau dunia, penguji | data, makro, dunia, penguji |
| **skenario** ke depan | kamu yang menulis, penguji | data, makro, penguji |

Pilih kacamatanya dari pertanyaannya. "Kenapa harga beras naik?" itu mikro. "Kenapa semua harga naik?" itu makro. "Kenapa rupiah melemah?" itu dunia.

Yang akan dikumpulkan ke kampus atau jurnal dikerjakan tim `riset`, yang meminjam peran dari sini. Harga saham, obligasi, atau kripto dikerjakan tim `analisis`.

## Panduan per pekerjaan

Langkah, contoh jadi, kesalahan umum, dan ukuran terima tiap pekerjaan ada di `{akar}/skills/<nama>/SKILL.md`. Buka satu yang cocok. Kalau memakai agent, sebut berkasnya di pesan tugas, karena kartunya sudah disebut di sana.

- `ekonomi-makro` keadaan satu negara. `ekonomi-mikro` satu pasar. `ekonomi-kurs` kurs dan neraca pembayaran.
- `ekonomi-berita` rilis data dan berita. `ekonomi-kebijakan` membedah satu aturan.

## Kartu dan alat di `{akar}/skills/ekonomi/`

- `referensi/makro.md` output, inflasi, kerja, moneter, fiskal, utang, siklus, perdebatan antar mazhab.
- `referensi/mikro.md` permintaan dan penawaran, elastisitas, pajak, struktur pasar, teori permainan, kegagalan pasar.
- `referensi/dunia.md` dagang, neraca pembayaran, kurs, trilema, krisis, ekonomi politik.
- `referensi/indikator.md` arti tiap angka dan cara salah bacanya, termasuk tanda resesi.
- `referensi/data-ekonomi.md` tempat mengambil data, untuk Indonesia dan dunia.
- `referensi/bukti.md` apa yang boleh disebut sebab-akibat.
- `alat/kurva.py` menghitung keseimbangan, pajak, subsidi, batas harga, dan monopoli, lalu menggambar grafiknya.

## Urutan kerja

1. **Pertanyaan**: tulis ulang jadi satu kalimat yang bisa dijawab, dengan negara, rentang waktu, dan jenisnya: menjelaskan yang terjadi, menilai kebijakan, atau membandingkan pilihan.
2. **Data** dulu, dengan tanggal. Angka terkini diambil sekarang, bukan dari ingatan dan bukan dari kartu.
3. **Mekanisme**: rantai sebab-akibat, tiap sambungan dengan alasannya dan berapa lama jedanya.
4. **Penjelasan lain** yang juga cocok dengan data, dan apa yang akan membedakannya.
5. **Tulis** `laporan.md`: jawaban di atas, lalu data, mekanisme, siapa untung dan rugi, yang diperdebatkan, dan yang tidak bisa disimpulkan.
6. **Uji** oleh penguji.

## Batas

- Tidak ada ramalan angka tunggal. Skenario ditulis dengan pemicu dan tanda gagalnya.
- Pertanyaan yang menyangkut nilai, seperti seberapa besar pajak yang adil, dijawab dengan akibat tiap pilihan. Pilihannya milik pengguna.
- Bukan nasihat keuangan pribadi.
