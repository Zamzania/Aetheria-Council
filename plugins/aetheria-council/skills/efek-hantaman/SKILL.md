---
name: efek-hantaman
description: "Membuat hit yang terasa: ringan, berat, kritis, ditahan, tangkis pas, dan pukulan terakhir, gambar, gerak, dan bunyinya sekaligus."
argument-hint: "[senjata, bahan yang dipukul, sudut kamera, dan mesinnya]"
disable-model-invocation: true
---

# Hit yang terasa

Baca `{akar}/bersama/spesialis.md`, `{akar}/bersama/alat.md`, lalu `kena-dan-kombo.md` dan `sfx-jurus.md` di `{akar}/skills/efek/referensi/`, ditambah satu kartu mesin di folder itu. `{akar}` berarti `${CLAUDE_PLUGIN_ROOT}`.

Satu hit adalah enam hal kecil yang terjadi di waktu yang tepat. Kalau terasa kurang, biasanya satu di antaranya hilang, bukan partikelnya yang kurang.

## Yang perlu jelas dulu

- Senjatanya apa, dan badan yang dipukul terbuat dari apa: daging, batu, logam, roh.
- Kelas apa saja yang ada, dan seberapa sering masing-masing terjadi.
- Kenanya dihitung di mana. Kalau server yang memutuskan, efek dimulai di klien dan dikoreksi, bukan ditunda.
- Berapa musuh bisa kena sekaligus.

## Langkah

1. **Tabel kelas** dari bagian 2 `kena-dan-kombo.md`, dengan angka awal untuk senjata ini.
2. **Enam bagian tiap kelas**: bentuk di titik kena, beku, reaksi target, kamera, dunia (cahaya, debu, bekas), dan bunyi. Isi keenamnya, atau tulis sengaja kosong.
3. **Bedakan lewat bentuk.** Ringan, berat, kritis, ditahan, dan tangkis harus terbaca dalam hitam putih dan tanpa angka.
4. **Bahan yang dipukul mengubah hasilnya.** Percikan dan badan bunyinya milik target, serangannya milik senjata. Dua tabel kecil, bukan satu efek per pasangan.
5. **Lembar pendek per kelas** dengan `"kelas"` yang sesuai, lalu `racik_sfx.py --ragam 4` dan `pratinjau_vfx.py`.
6. **Lihat dalam 3D** untuk kelas berat dan tangkisan: `efek-panggung-3d`, contoh jadinya memang tangkisan. Badan korban yang tetap tegak membatalkan pukulan apa pun.
7. **Beku dipasang per tubuh**, bukan dengan memperlambat seluruh gim, supaya pemain lain tidak ikut berhenti. Percikan dan cahaya tetap jalan.
8. **Kena banyak musuh sekaligus**: beku tidak dijumlahkan. Bunyi digabung jadi satu yang 2 sampai 3 dB lebih keras dan sedikit lebih rendah.
9. **Uji dengan tiga puluh hit beruntun.** Yang mengganggu di hit ke-30 dikecilkan sekarang.

## Contoh jadi

Tongkat bambu melawan penjaga dari batu. Kamera di belakang bahu, 60 fps.

| | ringan | berat | kritis | ditahan perisai | tangkis pas | pukulan terakhir |
| --- | --- | --- | --- | --- | --- | --- |
| bentuk di titik kena | bintang 8 lengan, serpih batu 4 | bintang dan garis selayar, retak di badan batu | retaknya mengerut 3 frame ke satu titik, lalu lepas | busur tipis mengikuti tepi perisai | silang datar dan dua cincin yang menyusut | tinta 2 gambar, lalu siluet batu runtuh |
| beku | 3 frame | 9 | 12 | 2 | 12 | 14, lalu 0,3 detik separuh cepat |
| target | geser 4 cm, kembali | mundur 60 cm, miring | terangkat 20 cm | tidak bergerak, perisainya yang mundur | tangannya terpental ke atas | jatuh jadi bongkahan |
| kamera | diam | 7 frame, searah pukulan | berat, dan mendekat 4% | 1 frame, ke arah pemain | mendekat 6%, lalu kembali | melebar |
| dunia | debu di kaki batu | debu cincin separuh, bekas gores 2 detik | sama dan latar turun 50% | bunga api 3 | latar turun 50%, 0,4 detik | debu menutup 0,5 detik |
| bunyi | tok kering, 95 sampai 900 Hz | tok, batu retak, sub 0,5 detik | napas dibalik 50 ms, lalu berat | kayu ke batu tumpul, tanpa ekor | denting ruas A4 dan E5 yang panjang | hening 0,1 detik, lalu bongkahan |

> ```json
> {"judul": "Bambu, tangkis pas", "sebab": "Pukulan batu berhenti di satu ruas", "kelas": "berat", "fps": 60, "durasi": 1.6, "ketukan": [
>   {"t": 0.0,  "nama": "batu mengayun", "jenis": "tenang", "kuat": 0.15},
>   {"t": 0.42, "nama": "bertemu", "jenis": "hening", "sampai": 0.5, "kuat": 0},
>   {"t": 0.5,  "nama": "tangkis", "jenis": "hantam", "rupa": "tangkis", "kuat": 1.0},
>   {"t": 1.0,  "nama": "dengung ruas", "jenis": "sisa", "kuat": 0.2}]}
> ```
>
> **Terukur** (`--unsur logam --nada "A4 E5"`): kena tepat di ketukan, 71% tenaganya di 300 sampai 4.000 Hz, 17% di bawah 80 Hz. Versi beratnya kebalikannya: 60% di bawah 80 Hz. Pemain tahu ia menangkis walau matanya sedang ke tempat lain.
>
> **Kenapa bambu tidak berpercik jingga:** bambu ke batu tidak membuat api. Yang keluar serpih batu kelabu dan debu. Bunga api kecil hanya di perisai, karena perisainya bertepi besi.
>
> **Yang dibiarkan kosong:** ringan tidak punya guncangan kamera. Senjata ini memukul 2,4 kali per detik.

## Yang sering salah

- **Bintang di tengah badan.** Taruh di permukaan yang kena, hasil hitungan tabrakannya.
- **Beku mulai sesudah efeknya.** Beku, putihnya target, dan serangan bunyi berada di frame yang sama.
- **Guncangan di semua hit.** Kamera terasa rusak. Simpan untuk berat ke atas.
- **Kritis = berat yang lebih besar.** Ganti urutannya: mengerut dulu, lalu pecah.
- **Angka kerusakan lebih terang daripada hitnya.** Munculkan 2 sampai 3 frame sesudah kena, dan jangan di atas titiknya.
- **Musuh besar ikut terpental.** Untuk badan berat, yang bergerak hanya bagian yang kena.

## Diterima kalau

- Keenam bagian terisi untuk tiap kelas, atau kosongnya punya alasan.
- Selisih gambar, beku, dan bunyi paling banyak satu frame, diukur di mesinnya.
- Kelas-kelasnya bisa disebut benar dari gambar hitam putih.
- Tiga puluh hit beruntun tidak meninggalkan objek, suara, atau kecepatan waktu yang berubah.
- Beku memakai waktu lokal, dan pemain lain tidak ikut berhenti.
