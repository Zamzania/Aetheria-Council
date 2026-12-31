---
name: efek-kombo
description: "Merangkai serangan jadi kombo yang mulus: jarak antar kena, sambungan bentuk, dash, kamera, dan bunyi yang naik sampai penutup."
argument-hint: "[senjata, jumlah serangan, dan cara mainnya]"
disable-model-invocation: true
---

# Kombo yang mulus

Baca `{akar}/bersama/spesialis.md`, `{akar}/bersama/alat.md`, lalu `kena-dan-kombo.md`, `frame-demi-frame.md`, `gaya-gim.md`, dan `adegan-3d.md` di `{akar}/skills/efek/referensi/`, ditambah satu kartu mesin di folder itu. `{akar}` berarti `${CLAUDE_PLUGIN_ROOT}`.

Mulus datang dari serangan yang saling menyerahkan gerak. Efeknya mengikuti, jadi mulailah dari lintasan senjata, bukan dari partikel.

## Yang perlu jelas dulu

- Jumlah serangan dalam rangkaian, dan apa yang memutusnya: dash, lompat, kena pukul, tombol lain.
- Waktu animasi tiap serangan: ancang, aktif, pulih, dan **frame mulai boleh disela**.
- Kamera mengikuti pemain, mengunci target, atau tetap.
- Penutupnya memberi apa: kerusakan, dorongan, atau membuka skill.

## Langkah

1. **Peta lintasan.** Gambar jalur ujung senjata untuk seluruh rangkaian, dari samping dan dari atas. Akhir yang satu harus menjadi awal yang berikutnya. Kalau tangannya harus melompat, animasinya yang diubah.
2. **Irama.** Tulis detik tiap kena. Jarak 0,35 sampai 0,45 detik, satu jarak sengaja lebih panjang sebelum penutup.
3. **Tiap serangan satu bentuk**, dari kosakata yang sama: miring, balik, tusuk, putar.
4. **Umur sabit** paling lama sampai serangan berikutnya mulai. Yang tersisa saat itu tinggal garis tipis.
5. **Tangga.** Ukuran, beku, dan bunyi naik sedikit tiap serangan, 10 sampai 15%, lalu penutup melompat 60% ke atas.
6. **Sambungan dash.** Badan jadi siluet 2 sampai 4 frame, bayangan tertinggal, dan efek berikutnya lahir di titik mendaratnya.
7. **Kamera** mengitari pasangan, menyusul dengan jeda, tanpa potongan. Satu dorongan di penutup. Cobalah di `efek-panggung-3d`: adegan `kombo` di sana sudah menyambung terjang, tiga tebasan, tangkisan, dan skill.
8. **Bunyi.** Desirnya bergeser nada mengikuti arah ayun, kenanya memakai ragam yang berbeda, dan motif satu nada baru muncul di penutup.
9. **Coba putus di mana saja.** Tiap serangan yang disela harus menghabiskan efeknya sendiri tanpa menunggu.
10. **Ukur dari masukan pemain**: waktu dari tombol sampai gambar pertama berubah. Di atas 0,1 detik, tidak ada efek yang bisa menutupinya.

## Contoh jadi

Pendayung sungai, empat serangan dan satu selipan. Kombo 1,7 detik sampai penutup.

> **Lintasan:** kanan atas ke kiri bawah, lalu bilahnya sudah di kiri, jadi naik kembali ke kanan. Menyelinap ke samping dengan gagang di depan, sehingga serangan ketiga gagangnya yang menyodok. Dayungnya berputar di telapak, dan penutupnya satu kayuhan penuh dari belakang.
>
> ```json
> {"judul": "Empat kayuhan", "sebab": "Pendayung mengayuh lawan seperti mengayuh arus", "kelas": "ringan", "fps": 60, "durasi": 3.0, "ketukan": [
>   {"t": 0.0,  "nama": "kuda-kuda", "jenis": "tenang", "kuat": 0.1},
>   {"t": 0.3,  "nama": "kayuh kanan", "jenis": "hantam", "rupa": "tebas", "kuat": 0.45},
>   {"t": 0.68, "nama": "kayuh kiri", "jenis": "hantam", "rupa": "tebas", "kuat": 0.5},
>   {"t": 0.92, "nama": "menyelinap", "jenis": "pemicu", "rupa": "dash", "kuat": 0.4},
>   {"t": 1.1,  "nama": "sodok gagang", "jenis": "hantam", "rupa": "tusuk", "kuat": 0.6},
>   {"t": 1.55, "nama": "bilah terangkat", "jenis": "hening", "sampai": 1.7, "kuat": 0},
>   {"t": 1.7,  "nama": "kayuh penuh", "jenis": "hantam", "rupa": "tebas", "kuat": 1.0},
>   {"t": 1.85, "nama": "air jatuh", "jenis": "akibat", "rupa": "serpih", "sampai": 2.5, "kuat": 0.35}]}
> ```
>
> | Serangan | Jarak dari sebelumnya | Bentuk | Beku | Boleh disela mulai |
> | --- | --- | --- | --- | --- |
> | kayuh kanan | | pita air yang tebal di ujung bilah | 2 frame | 0,48 |
> | kayuh kiri | 0,38 | pita yang sama, menyambung dari ujung yang tadi, lebih terbuka | 2 | 0,86 |
> | sodok gagang | 0,42 | garis lurus dan satu cincin cipratan | 3 | 1,28 |
> | kayuh penuh | **0,60** | sabit penuh, tepinya robek jadi tetes | 7 | 2,05 |
>
> **Yang membuatnya milik pendayung:** airnya punya berat. Pita di serangan pertama jatuh ke lantai sebagai tetes tepat saat serangan ketiga, jadi layar tidak pernah kosong dan tidak pernah penuh.
>
> **Terukur** (`--unsur air --nada "D4 F4"`): keempat kena meleset paling jauh 1 ms dari ketukannya, bas di bawah 80 Hz hanya 7%, kilat 1 per detik, dan bagian nyaris putih paling besar 4,7% layar.
>
> **Kamera:** menyusul dengan jeda 0,12 detik. Medan pandang +4 derajat selama menyelinap, kembali dalam 0,2 detik. Penutup mendorong 3% searah kayuhan.

Jarak keempatnya: 0,68 − 0,30 = 0,38, 1,10 − 0,68 = 0,42, dan 1,70 − 1,10 = 0,60.

## Yang sering salah

- **Semua jarak sama.** Terdengar seperti metronom, dan penutupnya tidak terasa sebagai penutup.
- **Beku yang dijumlahkan.** Empat serangan masing-masing 8 frame membuat kombonya kehilangan setengah detik. Yang ringan 2 sampai 3 frame.
- **Efek menempel di tangan saat menyelinap.** Sabitnya ikut terbang. Efek yang sudah lahir tinggal di dunia.
- **Pulih yang tidak bisa disela.** Ini penyebab paling sering kombo terasa kaku, dan memperbaikinya di kode serangan.
- **Tekanan tombol hilang.** Simpan masukan 0,15 sampai 0,25 detik supaya serangan berikutnya tidak ditelan.
- **Bunyi yang persis sama empat kali.** Pakai `--ragam 4`, dan jangan ulang berkas yang sama berturut-turut.

## Diterima kalau

- Peta lintasannya bersambung, dan bisa digambar tanpa mengangkat pensil.
- Jarak antar kena ditulis dan tidak rata, dengan yang terpanjang sebelum penutup.
- Dalam hitam putih, keempat bentuk bisa dibedakan.
- Kombo diputus di tiap titik, dan tidak ada efek, suara, atau kecepatan yang tertinggal.
- Waktu dari tombol ke gambar diukur, dan ditulis angkanya.
