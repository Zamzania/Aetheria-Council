# Kerajinan VFX

Kartu untuk `efek/vfx`. Berlaku di mesin apa pun. Angka di sini titik awal, bukan hukum. Lanjutannya: `kena-dan-kombo.md` (sehari-hari), `ultimate.md`, `tinta.md`, `tekstur.md`, `unsur.md`, dan `gaya-gim.md`. Buka yang sedang dikerjakan saja.

## 1. Bentuk sebelum partikel

- Satu bentuk khas yang bisa digambar dengan satu warna di kertas kecil. Kalau siluetnya tidak bercerita, partikel tidak menolong.
- Bola, cincin membesar lalu memudar, dan percikan bulat adalah bentuk bawaan semua orang. Cincin hanya dipakai kalau punya tugas: menandai jangkauan, menggeser debu, atau menekan rumput.
- Bentuk berubah sepanjang hidupnya: melar searah gerak, pecah, menipis dari ekor. Yang hanya membesar dan memudar terasa seperti stiker.

## 2. Lapisan

| Lapisan | Tugas | Waktu |
| --- | --- | --- |
| bentuk utama | siapa dan apa | muncul paling dulu, paling jelas |
| cahaya | mengenai dunia dan karakter | satu sampai tiga frame, turun cepat |
| permukaan | bekas di lantai atau dinding | mulai 1 sampai 3 frame sesudahnya |
| serpihan | benda yang benar-benar pecah | terlempar menjauh dari sebabnya |
| udara | debu, asap, kabut | paling lambat, paling lama |
| sisa | satu hal kecil yang tertinggal | sesudah semuanya reda |

- Dua lapisan tidak mulai, memuncak, atau habis di frame yang sama. Jaraknya 1 sampai 3 frame, atau 3 sampai 8 untuk ultimate.
- Lapisan gelap hidup 10 sampai 25% lebih lama daripada yang terang.
- Sentuhan ke tanah dihitung dengan raycast ke permukaan sebenarnya. Batu yang mencuat mengikuti kemiringan.

## 3. Warna dan terang

Tangga lima langkah dari inti ke tepi, dalam bagian luas:

| Langkah | Bagian |
| --- | --- |
| putih panas | 5 sampai 13% |
| pucat | 10 sampai 15% |
| badan warna | 40 sampai 60% |
| dalam | 15 sampai 25% |
| hampir hitam | 10 sampai 25% |

- Satu warna utama dan satu aksen. Aksen dipakai di puncak saja.
- Warna mendingin sepanjang umur: putih, badan, nada tetangga, nada dalam.
- Yang membuat efek terasa terang adalah latar yang digelapkan 2 sampai 4 frame lebih dulu. Bagian nyaris putih tetap di bawah 10% layar di luar puncak.
- Bentuk terang punya kembaran gelap di belakangnya, sedikit lebih besar. Tanpa itu ia hilang di latar terang.
- Paling banyak dua lapisan yang menambah cahaya di piksel yang sama. Lebih dari itu jadi putih rata.
- Uji di tiga suasana: malam, senja, dan siang.

## 4. Kurva terang hantaman besar

Terhadap keadaan biasa (1,0):

| Tahap | Terang | Lama |
| --- | --- | --- |
| pengumpulan | denyut yang makin rapat, sampai 1,5 | sesuai adegan |
| lubang | 0,45 | 0,07 sampai 0,4 detik |
| puncak | 2,6 sampai 3 | satu frame |
| tahan | di atas 1,5 | 0,05 sampai 0,15 detik beku, lalu sampai 1 detik |
| pulih | turun ke bawah 1, lalu kembali | 1 sampai 2 detik |

## 5. Impact frame

Impact frame itu gambar baru dalam dua atau tiga nada datar, bukan layar putih.

- Dunia tetap terbaca. Pakai siluet, garis arah, retakan, atau potongan bidang.
- Gambar sentuhannya tampil berwarna dulu satu frame, baru tintanya.
- Panjang satu kejadian 0,07 sampai 0,12 detik untuk hantaman berat, 0,17 sampai 0,33 untuk ultimate.
- Yang bergerak tintanya, bukan bolak-balik hitam dan putih.
- Pergantian benda disembunyikan di balik frame ini.
- Sesudahnya masuk ke gambar gelap atau berwarna jenuh, tidak ke putih lagi.
- Paling banyak satu per rangkaian pukulan. Kalau tiap pukulan memakainya, tidak ada yang terasa penting.
- Bentuk, susunan, dan cara membuatnya ada di `tinta.md`.

**Aman untuk mata**: paling banyak dua kilat per kejadian dan tiga per detik di layar mana pun, jeda satu detik antar kejadian, tidak ada merah jenuh layar penuh, hanya untuk pemain yang terlibat, dan diganti versi lembut saat "kurangi gerak" aktif.

## 6. Bobot

| | ringan | berat | ultimate |
| --- | --- | --- | --- |
| beku saat kena | 0 sampai 0,03 | 0,05 sampai 0,08 | 0,10 sampai 0,15 detik |
| semua selesai sesudah kena | 0,4 | 1,1 | 3,5 detik |
| guncangan | tidak ada | pendek, satu arah | dua tahap |
| serpihan | sedikit | sedang | banyak, sebagian besar palsu di latar |

- Pukulan beruntun: 0,15 sampai 0,23 detik antar kena, masing-masing dengan siluet, putaran, ukuran, dan letak berbeda.
- Pukulan butuh tubuh di belakangnya: ancang-ancang, berhenti, pulih. Efek tidak bisa menolong animasi yang tidak punya ancang-ancang.
- Total waktu beku paling lama 0,25 detik dalam satu detik mana pun.

## 7. Gerak

- Animasikan bentuk utama per dua frame kalau gayanya gambar tangan. Udara dan cahaya tetap halus.
- Bentuk lahir hampir sebesar ukuran penuhnya di frame pertama, lalu tumbuh sedikit. Yang tumbuh dari nol terasa lembek.
- Matinya dikikis atau pecah, tidak memudar rata.
- Hitung dulu jarak tempuh serpihan yang melambat, supaya ia berhenti di tempat yang diinginkan. Rumusnya bergantung pada arti hambatan di mesinmu.
- Yang meledak mulai cepat dan melambat. Yang terkumpul mulai lambat dan makin cepat.

## 8. Gejala dan perbaikan

| Gejala | Sebab yang biasa | Perbaikan |
| --- | --- | --- |
| terasa lemah | tidak ada lubang sebelum puncak | tambah hening 0,1 detik, turunkan yang lain dulu |
| ramai tapi tidak jelas | semua lapisan memuncak bersamaan | geser, dan buang lapisan yang tugasnya sama |
| putih rata | terlalu banyak lapisan aditif | kurangi jadi dua, tambah kembaran gelap |
| seperti tempelan | tidak mengenai dunia | tambah cahaya ke lantai, debu, dan reaksi benda |
| terlalu lama | ekor semua lapisan sama panjang | pendekkan udara, sisakan satu sisa kecil |
| kecil di HP | detail di bawah 4 piksel | perbesar bentuk utama, buang detail halus |
