---
name: efek-ketukan
description: "Menata timing satu adegan: tiap ledakan, tebasan, potongan kamera, musik, dan bunyi jatuh di satu kisi ketukan, dengan akibat yang terus berlanjut sesudah puncaknya."
argument-hint: "[adegannya, panjangnya, dan klip contoh atau videomu kalau ada]"
disable-model-invocation: true
---

# Ketukan adegan

Baca `{akar}/bersama/spesialis.md` dan `{akar}/bersama/alat.md`, lalu `adegan-megah.md`, `frame-demi-frame.md`, `suara-adegan.md`, dan `lembar-ketukan.md` di `{akar}/skills/efek/referensi/`. `{akar}` berarti `${CLAUDE_PLUGIN_ROOT}`.

Adegan dengan efek bagus tetap terasa kecil kalau kejadiannya jatuh sembarangan, terangnya tidak punya gelap di sebelahnya, dan tidak ada apa-apa sesudahnya. Skill ini mengerjakan tiga hal itu: kapan, seberapa, dan apa akibatnya.

## Yang perlu jelas dulu

- Adegannya apa, dan **satu kejadian** yang harus diingat orang.
- Waktunya tetap (sinematik, trailer, ultimate) atau mengikuti tombol pemain. Kisi musik hanya untuk yang tetap.
- Musiknya sudah ada atau belum. Kalau ada, temponya ikut musik itu.
- Klip contoh, dan versi lama kalau ini perbaikan. Versi lama disimpan, tidak ditimpa.
- Frame per detik hasil akhirnya.

## Langkah

1. **Ukur** contohnya dan versi lamanya dengan `bedah_klip.py`. Catat lima angka: denyut musik, silau, gelap, susulan per detik, kilat per detik. Kalau puncaknya salah tebak, ulangi dengan `--puncak`.
2. **Pilih tempo** yang satu ketukannya frame utuh. 150 ketukan per menit pada 30 fps adalah pilihan bawaan.
3. **Taruh puncaknya, lalu hitung mundur**: hening satu ketukan, tinta dua, tarikan empat. Sisanya di depan untuk memperkenalkan.
4. **Tulis akibatnya**: 4 sampai 8 kejadian sesudah puncak, berjarak setengah sampai satu ketukan, tidak ada dua yang sejenis berurutan. Paling sedikit satu benda rusak dan tetap rusak.
5. **Buat peta ketukan** seperti di bagian 2 `adegan-megah.md`: nomor ketukan, detik, kejadian, keadaan dunia. Peta ini satu-satunya sumber waktu untuk gambar dan suara.
6. **Pasang ke gambar.** Di panggung 3D, geser gerak yang sudah jadi lewat daftar `PETA`. Di mesin gim, jadikan nomor ketukannya penanda di timeline.
7. **Pasang ke suara.** Tulis `naskah.json` dengan nomor yang sama, jalankan `racik_adegan.py`, dan bereskan peringatannya.
8. **Lihat geraknya, bukan hanya lembarnya.** Rekam ukuran kecil dan periksa frame berurutan di sekitar tiap puncak. Frame yang bagus sendirian bisa jadi kedip waktu dijalankan.
9. **Ukur hasilnya** dan bandingkan tiga arah: contoh, versi lama, versi baru. Kalau versi barunya kalah di satu angka, katakan.

## Contoh jadi

Perbaikan sinematik 9,2 detik: pendekar melompat, tinta, ledakan, selesai. Pemiliknya bilang "sudah bagus tapi kurang megah". Ini adegan `ultimate` di panggung, versi lama dan barunya.

> **Hasil ukur versi lama:** silau 10% layar, gelap 3%, susulan 2,3 per detik. Nada rendahnya hilang total di antara hantaman. Dua klip contohnya: silau 3 dan 5%, yang satu gelapnya 22%, dan musik keduanya jalan terus.
>
> **Putusan:** masalahnya bukan kurang efek. Terangnya tidak punya gelap di sebelahnya, tidak ada yang rusak, dan tidak ada musik.
>
> **Tempo:** 150 ketukan per menit, 12 frame per ketukan. Panjangnya jadi 28 ketukan.
>
> **Peta sesudah puncak**, yang di versi lama kosong:
>
> | Ketukan | Gambar | Suara |
> | --- | --- | --- |
> | 13 | dunia abu-abu, ditahan | hening, ekor ruang tipis |
> | **14** | ledakan bervolume, lantai terangkat dan dicat biru tua | badan, retak, akor pertama penuh |
> | 14 + 0,03 detik | | dentuman rendah |
> | 15 | ledakan merah kecil di kiri atas | susulan, kiri |
> | 15½, 16 | dua lagi, kanan lalu tengah | susulan, makin pelan |
> | 17 | lawan menabrak tiang | benturan batu |
> | 18, 19 | dua tiang tumbang | gesekan batu, potongan jatuh satu per satu |
> | 20 | kamera jauh, senja, debu | musik turun ke bagian lega |
> | 23 | kibasan pedang | satu bunyi logam |
>
> **Yang dibuang:** kilat putih kedua, dan gema di detik tinta.
>
> **Periksa gerak:** hitungan kilat pertama 4 per detik, melewati batas. Sebabnya lampu yang padam lalu menyala lagi tepat sebelum tinta. Terangnya dibuat turun sekali saja, dan hitungannya jadi 3.
>
> **Hasil ukur versi baru:** silau 8%, gelap 26%, susulan 4 per detik. Nada rendahnya tidak pernah putus lagi kecuali di detik hening, tapi masih 7 dB lebih tipis dari klip contoh. Denyut musiknya terbaca tepat di 150. Yang belum membaik: silaunya masih di ujung atas rentang contoh, dan gerak badannya sama kakunya dengan versi lama.

Yang belum bisa dipastikan di contoh ini: suaranya hanya diukur, belum didengar orang, dan musiknya bunyi buatan rumus.

## Yang sering salah

- **Menambah cahaya supaya megah.** Yang membuat besar adalah gelap di sebelahnya dan benda yang ikut kena.
- **Berhenti di puncak.** Sepertiga adegan atau lebih adalah akibatnya.
- **Semua di ketukan yang sama.** Sepuluh kejadian di satu frame terbaca sebagai satu kilat. Sebar di setengah dan seperempat ketukan.
- **Tempo yang tidak pas dengan frame.** Tiap kena bergeser satu frame bergantian dan terasa goyah tanpa ketahuan sebabnya.
- **Mengunci pukulan biasa ke musik.** Pemain merasa tombolnya terlambat.
- **Menilai dari lembar gambar saja.** Kilat dan kecepatan tidak kelihatan di sana.
- **Mengeraskan ledakan.** Pelankan yang sebelumnya, dan biarkan musik menepi.

## Diterima kalau

- Peta ketukannya ada, dan nomor di gambar sama dengan nomor di naskah suara.
- `racik_adegan.py` tidak memberi peringatan, dan bagian paling kerasnya jatuh di puncak gambar.
- Hasil ukur versi baru memenuhi bagian 9 `adegan-megah.md`, atau yang tidak terpenuhi disebut.
- Ada perbandingan dengan versi lama, termasuk yang tidak membaik.
- Disebut apa yang belum didengar dan belum dilihat orang.
