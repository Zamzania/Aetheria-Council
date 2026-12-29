# Karakter dan makhluk

## 1. Kontrak

- **Proporsi** dalam satuan tinggi kepala: realistis 7,5 sampai 8, gagah 8,5, bergaya 3 sampai 6. Pergelangan jatuh di tengah paha, selangkangan sekitar separuh tinggi.
- **Skala** kalau tidak disebut: laki-laki dewasa 1,75 sampai 1,85 m, perempuan dewasa 1,62 sampai 1,72 m, kuda 1,6 m di bahu, anjing besar 0,6 m.
- **Lapisan pakaian** dari dalam ke luar, dan mana yang satu permukaan dan mana yang terpisah. Tudung yang lancip itu lipatan kain yang sama, bukan kerucut tempelan.
- **Peta gerak**: yang kaku, yang berayun utuh, yang berantai, yang menggantung, yang dipegang.
- **Satu gerak khas** yang membuatnya dikenali dari jauh.

## 2. Banyak proses sesuai perannya

| Karakter | Proses |
| --- | --- |
| orang lewat | kontrak pendek, tubuh dasar bersama, varian pakaian |
| musuh biasa | kontrak, balok kasar, satu putaran penilai |
| tokoh utama atau bos | semua tahap, balok kasar bergerak ditunjukkan ke pengguna |

## 3. Topologi

- Loop melingkar di mata, mulut, bahu, siku, pergelangan, pinggul, lutut, pergelangan kaki. Paling sedikit tiga ruas di tiap sisi sendi yang menekuk.
- Titik temu lebih dari lima sisi tidak diletakkan di lipatan.
- Bahu punya geometri tulang selangka supaya lengan bisa naik tanpa meremukkan dada.
- Segi empat di berkas induk, segitiga di berkas serah, dan pembelahan segitiganya dikunci sebelum dipanggang.
- Tubuh utuh disimpan di bawah pakaian. Bagian yang tertutup dipotong hanya di salinan serah, dan tiap gabungan pakaian dicek lubangnya.

## 4. Rig

Rig pengendali (untuk menggerakkan) dipisah dari rig pengubah bentuk (yang diserahkan).

- Satu akar di lantai. Skala diterapkan sebelum mengikat. Tidak ada skala negatif.
- Bobot dinormalkan, empat pengaruh per titik, tidak ada titik tanpa bobot. Akar tidak punya bobot.
- Zirah mengikuti satu tulang. Daging di bahu dan pinggul butuh peralihan halus dan tulang puntir.
- Perbaiki dengan urutan ini: letak sendi, topologi, bobot. Bentuk koreksi untuk satu pose dipakai terakhir.
- Nama dan sumbu tulang mengikuti mesin tujuan (`3d-target.md`), dan disepakati sebelum animasi pertama.

Makhluk berkaki empat: "lutut terbalik" di kaki belakang itu tumit, lutut aslinya lebih tinggi di dekat badan. Tulang belikat meluncur di atas rusuk. Sayap yang masuk akal untuk terbang selebar 2 sampai 2,5 kali panjang badan, dan harus bisa dilipat.

## 5. Lembar pose ekstrem

Dua kaki: lengan ke atas, ke depan, silang; siku dan lutut penuh; langkah lebar; jongkok; puntir badan; genggam dua tangan; jatuh.
Empat kaki: lari penuh, siap menerkam, berdiri di kaki belakang, menoleh, mulut terbuka.
Bersayap: lipat penuh, rentang penuh, kepak turun.

Lolos kalau: tidak ada volume yang ambruk, tidak ada pakaian yang tertembus, kaki tetap di lantai, senjata tetap di tangan.

## 6. Animasi

- Pose kunci dulu, dinilai dari siluetnya. Lalu lengkung dan jarak antar frame, terakhir detail.
- Serangan punya tiga bagian: ancang-ancang yang terbaca, saat kena yang sangat pendek, pulih. Bobot datang dari ancang-ancang dan pulihnya.
- Kaki yang menapak tidak meluncur. Kecepatan jalan animasi dicatat dalam meter per detik.
- Putaran: frame pertama dan terakhir bertemu tanpa loncatan, termasuk kecepatannya.

Pustaka awal pemain: diam, jalan, lari, berhenti, belok, lompat, jatuh, mendarat, serang, hindar, kena, tumbang, bangkit.
Musuh: diam, jalan, ancang-ancang, serang, pulih, kena, goyah, tumbang.

`animasi.json` per klip: nama, fps, panjang detik, berputar atau tidak, kecepatan, dan penanda (`serang_mulai`, `kena`, `serang_akhir`, `boleh_batal`, `langkah_kiri`) dalam detik. Efek, suara, dan kode membaca waktu dari sini.

## 7. Gerak ikutan

Pilih cara termurah yang terbaca:

| Bagian | Cara |
| --- | --- |
| tudung, topi, rok utuh | pegas pada kemiringan dan putaran |
| ujung rambut, ekor, telinga, kepang | rantai dua sampai empat tulang dengan pegas dan batas |
| liontin, kantong | bandul dengan batas kerucut |
| jubah | rantai tulang atau tekuk di shader |
| kacamata, gesper, zirah | kaku di tulangnya |

Uji pada 30, 60, dan 120 FPS, sesudah tersendat 0,2 detik, dan sesudah pindah tempat mendadak. Tidak ada yang meledak, dan semuanya tenang dalam satu detik. Perubahan arah satu bagian lebih dari 8 derajat per frame pada 60 FPS mulai terlihat menyentak.

## 8. Menerjemahkan keluhan

| Kata pengguna | Yang diukur |
| --- | --- |
| kaku | rentang gerak dan berapa sering kena batas |
| menyentak | perubahan arah antar frame |
| melayang | jarak telapak ke lantai, kecepatan geser saat menapak |
| tidak mirip | siluet di sudut yang sama dengan acuan |
| tidak bertenaga | panjang ancang-ancang, jarak tempuh pinggul |
