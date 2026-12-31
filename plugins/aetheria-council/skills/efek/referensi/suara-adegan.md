# Suara satu adegan utuh: musik, efek, dan campurannya

Kartu untuk `efek-ketukan` dan `efek-sfx-jurus`. `sfx-jurus.md` membahas satu jurus. Kartu ini membahas adegan 5 sampai 60 detik yang punya musik latar sendiri dan puluhan bunyi. Agent tidak bisa mendengar, jadi yang dibuktikan hanya waktu, isi, dan keras pelannya.

## 1. Yang membedakan suara adegan gim dari kumpulan efek

Dari sembilan klip yang suaranya diukur:

1. **Tidak pernah benar-benar kosong.** Selalu ada musik atau nada rendah yang jalan terus. Pita di bawah 160 Hz naik turun 11 sampai 36 dB sepanjang adegan. Efek yang berdiri sendiri naik turun 58 sampai 85 dB, dan itu yang membuatnya terdengar seperti tempelan.
2. **Satu denyut.** Musiknya bertempo jelas, dan efek besar diletakkan di ketukannya.
3. **Hening dipakai sekali dua kali, tepat sebelum yang terbesar.** Yang dihentikan bunyi baru dan alas rendahnya. Ekor ruangnya dibiarkan tipis, jadi terasa ditahan, bukan putus.
4. **Musik menepi saat ada yang kena**, 3 sampai 6 dB selama 0,07 detik, lalu kembali dalam 0,16 detik. Hantamannya terasa lebih besar tanpa dikeraskan.
5. **Dentuman rendah datang belakangan**, 0,03 sampai 0,1 detik untuk ledakan, dan gelombang keduanya 0,33 detik sesudah itu.

## 2. Naskah

Satuannya ketukan, bukan detik, dan nomornya sama dengan peta ketukan gambarnya.

```json
{"bpm": 150, "panjang": 16, "ekor": 1.6,
 "musik": [
  {"b": 0,  "akor": "Dm",   "gaya": "tegang", "tenaga": 0.5},
  {"b": 4,  "akor": "Bb",   "gaya": "lari",   "tenaga": 0.8},
  {"b": 7,  "akor": "A",    "gaya": "hening", "tenaga": 0},
  {"b": 8,  "akor": "Dm",   "gaya": "megah",  "tenaga": 1.0},
  {"b": 12, "akor": "Bb",   "gaya": "lega",   "tenaga": 0.5}],
 "lagu": [
  {"b": 8,    "nada": "D4", "lama": 1.5, "alat": "tembaga", "kuat": 0.9},
  {"b": 9.5,  "nada": "F4", "lama": 0.5, "alat": "tembaga", "kuat": 0.8},
  {"b": 10,   "nada": "A4", "lama": 2,   "alat": "paduan",  "kuat": 0.8}],
 "efek": [
  {"b": 4,  "jenis": "tebas",   "kuat": 0.6, "unsur": "es"},
  {"b": 5,  "jenis": "naik",    "kuat": 0.8, "lama": 2, "unsur": "es"},
  {"b": 8,  "jenis": "ledakan", "kuat": 1.0, "unsur": "es"},
  {"b": 9,  "jenis": "susulan", "kuat": 0.7, "unsur": "api", "pan": -0.4},
  {"b": 10, "jenis": "runtuh",  "kuat": 0.7, "pan": 0.4}]}
```

```text
racik_adegan.py naskah.json --out folder
```

| Hasil | Isi |
| --- | --- |
| `campur.wav` | siap dipasang ke video |
| `batang/musik.wav`, `batang/efek.wav` | untuk disetel ulang di penyunting |
| `adegan.json` | selisih tiap kena dari ketukannya, dalamnya hening, letak bagian paling keras, dan peringatan |

**Gaya musik**

| Gaya | Isinya | Dipakai untuk |
| --- | --- | --- |
| `lari` | gesek pendek 1/16 dengan aksen 3 3 2, gendang besar | bertarung |
| `tegang` | sama, makin rapat menuju ketukan berikutnya | tarikan |
| `tahan` | bantalan gesek dan paduan suara | pose ditahan |
| `gaib` | paduan suara dan petikan | dunia lain |
| `mesin` | detak kayu dan gesek kaku | benda dirakit |
| `tinta` | gendang saja, tanpa alas rendah | gambar hitam putih |
| `hening` | bunyi baru berhenti | satu ketukan sebelum puncak |
| `megah` | semua: tembaga, paduan, gendang, simbal | puncak, 4 sampai 6 ketukan |
| `lega` | bantalan dan petikan pelan | sesudahnya |

**Efek**: `tebas`, `tangkis`, `kena`, `ledakan`, `susulan`, `runtuh`, `guruh`, `kristal`, `pecah`, `raksasa`, `meteor`, `cincin`, `bilah`, `desir`, `naik`, `denyut`, `kilau`. `unsur` sama dengan `unsur.md`. `pan` dari -1 kiri sampai 1 kanan, disamakan dengan letak bendanya di layar.

## 3. Menulis musiknya

- **Akornya sedikit**, satu tiap 2 sampai 4 ketukan. Puncaknya kembali ke akor pertama.
- **Satu lagu pendek 3 sampai 5 nada** untuk seluruh adegan. Sekali pelan di awal, sekali tertahan sebelum hening, sekali penuh di puncak.
- **Tenaga naik bertahap.** Hanya satu bagian yang boleh 1,0. Sebelum puncak kedua, turunkan dulu ke 0,3.
- **Melodinya buatan sendiri.** Jangan menulis ulang melodi gim atau lagu orang, walau satu baris.
- Punya musik dari komponis? Pakai batang efeknya saja, dan samakan `bpm` dengan musik itu.

## 4. Imbangannya

- Di klip yang diukur, enam pita dari rendah ke tinggi hampir sejajar sampai 2 kHz, lalu turun pelan. Kalau pita tertingginya paling keras, hasilnya mendesis.
- Keras rata-rata -14 LUFS dan puncak paling tinggi -1 dBFS, sama dengan sasaran di `sfx.md`.
- **Cincin, tarikan, dan raungan tidak boleh lebih keras dari ledakannya.** Bunyi panjang mudah menang karena energinya terkumpul. Turunkan 6 dB lebih dulu, baru dengarkan.
- Paling banyak satu bunyi yang memegang bas dalam satu saat.
- Orkes buatan rumus cenderung gelap dan terdengar seperti satu pemain. Alatnya mengatasinya dengan empat badan alat yang harmoniknya berbeda di tiap seksi, terang yang ikut kuatnya gesekan, susunan nada lebar dari selo sampai biola, serta kontrabas dan trombon bas yang memegang nada dasar. Untuk musik yang benar-benar terdengar direkam, ganti batangnya dengan rekaman yang izinnya jelas.
- Paling banyak dua `runtuh` bertumpuk. Bunyi batu yang banyak berubah jadi derau.

## 5. Yang diperiksa alatnya

| Ukuran | Batas |
| --- | --- |
| kena meleset dari ketukan | 20 milidetik |
| hening sebelum puncak | turun 10 dB atau lebih |
| nada rendah di antara hantaman | tidak bolong lebih dari 16 dB di bawah nilai tengahnya |
| bagian paling keras | detiknya ditulis. Cocokkan dengan puncak di gambarnya |

Dua kena yang berjarak kurang dari 0,3 detik tidak diukur terpisah, karena serangannya menyatu.

## 6. Yang perlu didengar orang

1. Musiknya terasa menemani, atau berebut dengan ledakannya?
2. Di detik hening: terasa ditahan, atau seperti videonya macet?
3. Batu, kristal, dan logamnya bisa dibedakan tanpa melihat gambar?
4. Di pengeras suara HP: puncaknya masih paling besar?
5. Orkesnya bunyi dari rumus. Cukup untuk contoh, atau perlu direkam ulang dengan alat sungguhan?

Jawaban nomor 5 untuk karya yang dirilis hampir selalu perlu. Alat ini memberi waktu, akor, dan imbangannya, dan itu yang diserahkan ke komponis.
