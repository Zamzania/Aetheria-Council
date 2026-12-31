# Kena, kombo, dan skill sehari-hari

Kartu untuk `efek-hantaman`, `efek-kombo`, dan `efek-skill`. Pemain melihat ini ratusan kali per jam, ultimate hanya beberapa kali. Jadi usahanya paling sedikit sama.

## 1. Satu kena, per frame (60 fps)

| Frame | Gambar | Tubuh dan kamera | Suara |
| --- | --- | --- | --- |
| −8 sampai −2 | sabit gemuk muncul dari sisi datangnya | ayunan paling cepat, satu pose yang terlewat | desir memuncak 30 ms sebelum kena |
| 0 | bintang di titik kena, 8 sampai 12 lengan yang panjangnya tidak rata. Target memutih | keduanya beku | serangan di bawah 20 ms, 1 sampai 5 kHz |
| 1 sampai 2 | latar turun 30%, garis lurus selebar layar untuk yang berat | target bergetar searah pukulan | badan 95 sampai 900 Hz |
| 3 sampai 8 | sabit jadi garis tipis yang dimakan dari ekornya, percikan melesat lalu melambat | gerak lanjut lebih cepat dari biasa selama 3 frame | unsurnya, 0,1 detik |
| 9 sampai 18 | tinggal garis setipis rambut dan 3 sampai 5 percikan | pulih, sudah boleh disambung | ekor pendek |

Bintangnya ditaruh di permukaan yang kena, bukan di tengah badan. Percikannya pergi searah pukulan dalam kerucut 40 sampai 70 derajat.

## 2. Kelas berat

| | ringan | sedang | berat | kritis | tangkis pas |
| --- | --- | --- | --- | --- | --- |
| beku (60 fps) | 2 sampai 3 frame | 4 sampai 6 | 8 sampai 12 | berat + 3 | 10 sampai 14 |
| bentuk | satu sabit | sabit dan bintang | bintang, garis selayar, retak lantai | mengerut 3 frame lalu pecah | silang datar, dua cincin emas |
| latar digelapkan | tidak | 20%, 0,1 detik | 30%, 0,3 detik | 50%, 0,4 detik | 50%, 0,4 detik |
| guncangan | tidak ada | 1 sampai 2 frame, searah | 6 sampai 10 frame | sama | satu dorongan |
| sub di bawah 80 Hz | tidak ada | tidak ada | 0,4 sampai 0,7 detik | sama | tidak ada |
| semua habis | 0,3 detik | 0,5 | 1,1 | 1,3 | 0,6 |

- Beku tumbuh bersama kerusakan lalu berhenti tumbuh. Jumlah beku dalam satu detik paling lama 0,25 detik.
- Yang beku tubuh dan bentuk utamanya. Percikan, debu, dan cahaya boleh tetap jalan. Itu yang membuat beku terasa seperti tenaga, bukan macet.
- Kritis dibedakan lewat **bentuk dan urutan**, supaya terbaca tanpa angka dan dalam hitam putih.

## 3. Kenapa kombo terasa mulus

Butir 1 sampai 6 terlihat di klip gameplay yang dibedah. Butir 7 aturan umum gim aksi, dan butir 8 terlihat di klip lagi:

1. **Jaraknya rapat dan tidak rata.** Kena tiap 0,4 sampai 0,45 detik. Ketukan ketiga atau keempat sengaja lebih lama, dan itu yang terasa sebagai penutup.
2. **Sisa serangan pertama masih ada saat yang kedua mulai**, tapi tinggal garis tipis. Dua sabit penuh sekaligus terasa bertabrakan.
3. **Ujung sabit yang satu jadi pangkal yang berikutnya.** Letak dan putarannya mengikuti posisi akhir senjata.
4. **Tiap kena beda bentuk**: miring, balik, tusuk, putar. Kalau empat-empatnya sabit yang diputar, mata membacanya sebagai satu animasi yang diulang.
5. **Tokoh menghilang di dash.** Badannya jadi siluet menyala 2 sampai 4 frame, meninggalkan 2 sampai 4 bayangan yang mendingin selama 0,2 sampai 0,3 detik.
6. **Kamera tidak memotong.** Ia menyusul dengan jeda. Titik awal kalau mau menambah rasa cepat: medan pandang melebar 3 sampai 6 derajat saat dash, lalu kembali.
7. **Pulihnya bisa disela.** Serangan berikutnya boleh mulai sesudah kira-kira separuh waktu pulih. Tanpa itu, efek sehalus apa pun terasa berat. Ini diatur di kode serangan, bukan di efek.
8. **Satu diam.** Sekali per rangkaian, 0,4 sampai 0,65 detik, tokoh dan kamera diam, cahaya terus mengalir.

## 4. Skill menurut tugasnya

| Tugas | Awal | Tengah | Akhir | Yang membuatnya jujur |
| --- | --- | --- | --- | --- |
| proyektil | kumpul 0,1 sampai 0,3 di titik lepas | kepala padat, ekor tertinggal dan mendingin, cahaya ikut lewat di lantai | kepalanya diganti ledakan di frame yang sama | ukuran kepala = ukuran kena |
| area di lantai | tepi daerahnya tampil dulu, 0,5 detik atau lebih | isinya naik dari tepi ke tengah | taji atau ledakan serentak, lalu retak yang mendingin | tepi gambar = tepi kena |
| tameng | muncul dari satu titik dalam 0,2 detik | tepi terang, isinya hampir kosong, berdenyut pelan | retak saat hampir habis, pecah ke luar | pemain di dalamnya tetap terlihat jelas |
| sembuh | serangannya lunak, tanpa kilat | naik dari lantai, lengkung, kecil-kecil | berhenti satu per satu | tidak memakai bentuk tajam sama sekali |
| penguat | satu kilau di badan atau senjata | aura tipis di tepi badan, bukan bola | padam mendadak saat habis | terlihat dari jauh siapa yang memakainya |
| pelemah | mengerut ke badan target | benda kecil melayang di dekat kepala | jatuh | warnanya tidak sama dengan penguat |
| panggil | lubang atau lambang di lantai | benda keluar dari siluet gelap lalu berwarna | menyatu ke dunia, bayangannya muncul | muncul di tempat ia akan menyerang |
| pindah tempat | badan menyempit ke satu garis | garis di jalur yang dilewati | badan muncul 1 frame sebelum cahayanya habis | titik mendarat terbaca musuh |

Nama `rupa` yang sudah ada di alat: `tebas`, `tusuk`, `pukul`, `panah`, `petir`, `tanah`, `tangkis` untuk kena, dan `dash`, `tameng`, `sembuh` untuk pemicu.

## 5. Ukuran terhadap tinggi badan

Titik awal untuk ukuran terbesar tiap efek, dalam kelipatan tinggi tokoh: percikan 0,3 sampai 1, sabit 1 sampai 2,5, aura 1,2 sampai 1,6, bintang kena 2 sampai 2,5, hantaman lantai 4 sampai 8, penutup 8 sampai 20, ultimate 20 sampai 60. Sebagai pembanding, bagian terangnya sendiri di serangan biasa tetap di bawah 5% layar.
