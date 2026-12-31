# Membuat adegan terasa megah, dan tepat di ketukannya

Kartu untuk `efek-ketukan`, `efek-ultimate`, dan `efek-panggung-3d`. Isinya hasil bedah lapis kedua atas 13 klip yang sama dengan `adegan-3d.md`, lalu dicocokkan dengan analisis orang lain (bagian 7). Angkanya dihitung dari gambar dan suaranya, kecuali yang disebut berasal dari adegan jadi di folder `panggung/`.

## 1. Empat beda yang masih tersisa sesudah kamera dan badannya benar

Enam ledakan besar dari klip gim, dibandingkan dengan adegan versi pertama di panggung yang sudah rapi tapi "kurang megah":

| Yang diukur | Klip gim | Versi pertama |
| --- | --- | --- |
| bagian layar yang silau, rata-rata 1 sampai 2 detik sesudah ledakan | 1,5 sampai 8%, tengahnya 5% | 10% |
| bagian layar yang gelap di waktu yang sama | 16 sampai 36% di lima dari enam | 3% |
| kejadian susulan yang tertangkap alat | 0,3 sampai 3,8 per detik | 2,3 di ultimate, 0 di gaya giliran |
| nada rendah di antara hantaman | naik turun 11 sampai 36 dB | hilang total, 58 sampai 85 dB |

Putihnya dua kali lipat, tapi beda terbesarnya **tidak ada gelap di sebelah putih itu**. Klip yang silaunya 8% punya 26% layar gelap di waktu yang sama. Menyusul sesudah itu: dunia yang tidak ikut rusak, dan suara yang kosong. Menambah cahaya tidak memperbaiki satu pun. Ukur punyamu dengan `bedah_klip.py`: laporannya memuat bagian "Sesudah puncak" dan "Denyut musik".

## 2. Kisi ketukan

Semua kejadian besar, gambar dan suara, ditaruh di satu kisi. Dengan begitu mata dan telinga menerima hal yang sama.

- **Pilih temponya dulu.** Musik di klip aksi yang diukur 152 sampai 169 ketukan per menit, klip komunitas 110. Pada 30 frame per detik, 150 ketukan per menit berarti satu ketukan tepat 12 frame, setengahnya 6, seperempatnya 3. Tempo lain yang pas: 120 (15 frame), 180 (10 frame). Tempo yang pecahannya bukan frame utuh membuat kena meleset satu frame bergantian.
- **Hantaman besar di ketukan penuh.** Susulannya di setengah ketukan. Tinta, percikan, dan puing di seperempat. Yang di luar kisi hanya gerakan yang memang melayang: kain, asap, kamera.
- **Hitung mundur.** Taruh puncaknya, lalu mundur: hening satu ketukan, tinta dua ketukan, tarikan empat. Adegan yang disusun maju hampir selalu kepanjangan di depan.
- **Kalau animasinya sudah jadi**, jangan geser posenya satu per satu. Buat daftar pasangan `[waktu di video, waktu gerak]` dan jalankan geraknya lewat daftar itu. Di `adegan/kombo.js` namanya `PETA`: 0,74 jadi 0,8, 1,14 jadi 1,2, dan seterusnya. Kecepatannya berubah beberapa persen dan tidak terlihat.
- **Yang sengaja tidak di ketukan: dentuman rendah.** Ia datang 0,1 sampai 0,6 detik sesudah gambarnya. Lihat `suara-adegan.md`.

Terus terang soal asalnya: di klip gim yang diukur, gambarnya **tidak** terkunci ke ketukan musiknya, karena pemain yang menekan tombolnya. Menguncinya pilihan untuk sinematik, trailer, dan ultimate yang waktunya tetap. Untuk pukulan biasa, yang dikunci hanya suara ke gambar.

### Peta ketukan yang dipakai adegan `ultimate` di panggung (11,2 detik, 28 ketukan)

| Ketukan | Detik | Kejadian | Dunia |
| --- | --- | --- | --- |
| 0 | 0,0 | cahaya kecil di tangan, latar gelap | halaman senja |
| 2 | 0,8 | badan bangkit, kubah tipis lewat | angin naik |
| 4 | 1,6 | mata terbuka | lampu sekitar padam |
| 5 | 2,0 | satu mata sepenuh layar, 12 frame | hening |
| 6 | 2,4 | di atas awan, gerbang cincin mulai dirakit, satu cincin tiap ketukan | langit lain |
| 8 | 3,2 | kamera lebih rapat, cincin terakhir mengunci | bertambah emas |
| 9 | 3,6 | menukik ke bawah | awan menyibak |
| 10 | 4,0 | tinta, komposisi baru tiap seperempat ketukan, 1 detik | hitam putih |
| 12½ | 5,0 | warna dibalik dan ditahan, 0,5 detik | abu-abu |
| **14** | **5,6** | **ledakan** | lantai terangkat, warnanya dicat ulang |
| 15, 15½, 16 | 6,0 sampai 6,4 | tiga ledakan susulan, letak dan warnanya berbeda | kubah robek |
| 17 | 6,8 | lawan menabrak tiang | tiang pertama patah |
| 18, 19 | 7,2 dan 7,6 | dua tiang lagi tumbang | debu bergulung |
| 20 | 8,0 | kamera jauh, senja | halaman yang rusak, tetap rusak |
| 23 | 9,2 | kibasan pedang, satu bunyi | tenang |

Setengah dari waktunya jatuh **sesudah** ketukan 14. Itu beda terbesar dari versi sebelumnya, yang berhenti satu detik sesudah ledakan.

## 3. Ledakan yang berisi

Kilat putih yang membesar bukan ledakan. Yang membuatnya berisi adalah kulit yang sudah mendingin di atas isi yang masih menyala.

1. **Bentuknya bergumpal**, bukan bola licin: tiga ukuran derau yang dikalikan, skalanya kelipatan dua.
2. **Kulit gelap, celah terang.** Tonjolannya turun ke warna arang lebih dulu. Lekukannya bertahan terang.
3. **Mendingin menurut lima warna**, dari inti ke arang: putih, terang, badan, dalam, arang. Ronanya ikut bergeser selama mendingin. Di dua klip yang diukur, biru bergeser ke ungu, lalu ke merah atau merah muda.
4. **Putih penuh hanya 2 sampai 4 frame.** Sesudah itu, yang silau hanya inti dan celahnya.
5. **Sinar pancarnya berserat dan tidak sama panjang**, dengan celah gelap di antaranya dan pecah warna di ujungnya.
6. **Benda gelap lewat di depannya.** Puing, bongkah lantai, atau badan lawan. Tanpa ini mata tidak tahu seberapa besar ledakannya.
7. **Terkikis, bukan memudar.** Kulitnya berlubang dari tepi dan sisanya jadi asap berwarna.

## 4. Susulan

Sesudah ledakan utama, tiap 0,2 sampai 0,4 detik satu kejadian baru selama 1,5 detik, dan tidak ada dua yang sejenis berurutan:

- ledakan kedua yang lebih kecil, di luar pusat, warnanya warna lawan;
- garis tegak atau tebasan yang terlambat;
- kilau di depan kamera;
- petir sisa di udara;
- benda besar yang patah karena terkena, lalu jatuh.

Berapa lama? Di sinematik, sepertiga adegan atau lebih. Di ultimate yang langsung kembali ke permainan, puncaknya tetap di sekitar tiga perempat seperti di `ultimate.md`, dan akibatnya terus berjalan di dunia sementara pemain sudah bergerak lagi. Di klip aksi yang diukur, daun dan goresan menyala di lantai bertahan 5 sampai 10 detik.

Beri jarak satu tarikan napas antara ledakan utama dan yang pertama. Cara termurah mengujinya: bunyikan urutannya dengan mulut. Yang tidak sempat dibunyikan berarti terlalu rapat.

## 5. Dunia ikut hancur, dan dunia yang berganti

- **Lawan punya jalur.** Ledakan melemparnya, ia menabrak sesuatu, dan sesuatu itu patah. Satu tenaga, tiga akibat.
- **Tempatnya tetap rusak** sampai adegannya selesai. Halaman yang utuh kembali sesudah ledakan membatalkan ledakannya.
- **Lantai dicat ulang** di sekeliling pusat, bernoda, bukan gradasi rata. Warnanya mendingin bersama ledakannya.
- **Dunia lain butuh tiga jarak**: benda dekat (batu, tepi pijakan), pemeran utama, dan sesuatu yang tidak masuk akal besarnya di belakang.
- **Sosok raksasa** dibaca dari yang kecil di dekatnya. Taruh tokohnya di layar yang sama, biarkan kepala atau tangannya terpotong tepi layar, gerakannya lambat, dan yang menyala hanya mata, inti dada, dan garis ukirannya.
- **Benda dirakit di depan mata**, satu bagian tiap ketukan. Penonton menghitungnya, dan hantamannya jatuh saat hitungannya habis.
- **Langit berganti warna menuju hantaman**: dari warna dunia, ke warna bahaya, ke putih di cakrawala, dalam 1 sampai 1,5 detik.

## 6. Kelasnya di panggung

Berkas `mesin/megah.js`, `mesin/kosmos.js`, `mesin/hiasan.js`. Dipakai seperti kelas lain di `panggung-3d.md`: `E.buat(Kelas, { t, lama, pusat, ... })`.

| Kelas | Untuk | Kolom yang paling sering diubah |
| --- | --- | --- |
| `Gumpal` | ledakan bervolume dengan kulit gelap | `R`, `palet`, `bentuk` (`bola`, `cincin`, `jamur`), `mekar`, `dingin`, `mulaiKikis`, `tonjol`, `terang` |
| `Semburat` | sinar berserat ke segala arah | `besar`, `rusuk`, `gelap`, `dingin`, `maju` (meter ke arah kamera) |
| `Kubah` | kulit bola yang robek saat membesar | `R0`, `R`, `terang` |
| `Kawah` | petak lantai terangkat lalu jatuh | `R`, `lewati(x, z)` supaya jalur kamera kosong |
| `Runtuh` | tiang yang patah di satu titik | `arah`, `tinggi`, `patah`, `getar`. `kapan(i)` dan `di(i)` memberi waktu dan letak tiap potong jatuh, untuk debu dan suaranya |
| `Planet`, `Cakram` | planet yang bisa retak, galaksi dari serpih | `retak(um)`, `cincin`, atau `n`, `miring` |
| `Gerbang` | cincin yang dirakit potong demi potong | `jadwal` satu waktu per cincin, `panas(um)` |
| `Meteor` | hujan benda jatuh | `n`, `dari`, `ke`, `sebar`, `tempuh` |
| `KristalBesar` | kristal yang menembus lantai | `n`, `pj`, `depan` (arah yang dikosongkan), `pijar(um)` |
| `Raksasa` | sosok raksasa buatan sendiri | `pose(um, t)`: kepala, dua tangan, `panas`, `nyala` |

Warna dipilih dari `PALET` (`biru`, `senja`, `api`, `emas`, `ungu`, `mawar`, `merah`, `debu`) atau ditulis sendiri: lima warna dari arang ke inti. `D.uF.cat` mengecat lantai, `D.uP.tiup` meniup panji.

`Gumpal` dan `Raksasa` berat. Tanpa kartu grafis satu gambar 1920 x 1080 bisa 5 sampai 10 detik, jadi periksa dulu lewat `lembar` ukuran 480. Di mesin gim, `Gumpal` diganti flipbook yang direkam dari sini, dan `Raksasa` diganti model sungguhan.

## 7. Yang tidak disepakati sumber lain

Ukuran di kartu ini dicocokkan dengan tulisan dan wawancara luar, dan hampir semuanya searah. Daftar lengkap dan tautannya di `{akar}/asal-usul/efek.md`. Tiga yang perlu diketahui waktu memakai angkanya:

- **Lama berhenti saat kena.** Ukuran dari klip aksi 0,05 sampai 0,10 detik. Capcom mencontohkan 0,13 sampai 0,27 detik untuk gim laga satu lawan satu. Pakai yang pendek untuk aksi cepat dan banyak musuh, yang panjang untuk duel.
- **Dentuman rendah yang mundur.** Tim audio Wuthering Waves juga menggesernya, tapi alasannya memberi tempat untuk lagunya. Kalau adeganmu tanpa lagu, geseran 0,1 sampai 0,3 detik cukup.
- **Pembagian ancang, ledak, surut** 0,5 sampai 2, 0,1 sampai 0,3, dan 1 sampai 3 detik hanya datang dari satu penulis. Pakai sebagai titik awal.

## 8. Kilat tetap paling banyak tiga per detik

Adegan yang lebih ramai lebih mudah melanggar. Yang ternyata ikut dihitung waktu adegan ini dibuat, dan cara menurunkannya:

- **Kena beruntun tiap ketukan.** Tiga kena per 1,2 detik sudah memakai seluruh jatah. Kecilkan cahaya titik dua kena pertama, simpan yang ketiga.
- **Kamera yang mengitar cepat.** Tiang gelap di depan langit terang yang lewat dihitung sebagai kedip. Pelankan orbitnya dari 24 jadi 12 derajat per ketukan.
- **Tinta putih sesudah benda terang.** Kalau layarnya baru saja terang, mulai tintanya dari kertas hitam.
- **Lampu yang padam sebelum tinta.** Turunkan terang sekali, jangan naik turun.
- **Kertas tinta berwarna.** Biru sedang sesudah hitam sudah dihitung naik. Pakai biru yang hampir hitam, dan bedanya tetap terbaca.

## 9. Diterima kalau

- Tiap kejadian besar punya nomor ketukan, dan suara dan gambarnya memakai nomor yang sama.
- Laporan `bedah_klip.py`: gelap 15% ke atas, silau di bawah 8% kecuali gelapnya di atas 20%, ada susulan sampai sedikitnya satu detik sesudah puncak, kilat paling banyak 3.
- Ada paling sedikit satu benda di tempat itu yang tetap rusak di gambar terakhir.
- Akibat sesudah puncaknya cukup panjang menurut bagian 4.
- Disandingkan tiga arah: contoh, versi lama, versi baru, di fungsi yang sama.
