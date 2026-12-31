# Panggung 3D: cara memakainya

Kartu untuk `efek-panggung-3d`. Panggungnya halaman web yang menggambar tokoh, kain, tempat, cahaya, dan efek di satu adegan. Semua gambar dihitung dari detiknya, jadi hasilnya sama di laptop pelan dan cepat. Alat ini untuk mencoba kamera, badan, dan cahaya sebelum dibangun di mesin gim. Kalau yang diuji hanya waktunya, `pratinjau_vfx.py` lebih cepat.

## 1. Menjalankan

```
python panggung_3d.py siapkan <folder>
python panggung_3d.py buka <folder> --adegan mulai
python panggung_3d.py lembar <folder> --adegan mulai --waktu "0.7,0.9,1.0,1.5" --out lembar.jpg
python panggung_3d.py lembar <folder> --adegan mulai --waktu "0.9,1.1" --acuan klip.mp4 --waktu-acuan "3.2,3.4" --out sanding.jpg
python panggung_3d.py rekam <folder> --adegan mulai --suara campur.wav --out jurus.mp4
```

- `siapkan` menyalin panggung ke folder kerja dan mengunduh dua tokoh contoh, 38 MB, berlisensi CC0. Itu unduhan, jadi tunggu "ya". `--tanpa-model` melewatinya, dan hanya adegan `studio` yang jalan. Berkas yang sudah kamu ubah tidak ditimpa.
- `lembar` dan `rekam` memakai Chrome atau Edge yang sudah ada, tanpa jendela, dengan profil sementara. Kartu grafis tidak wajib. Tanpa kartu grafis satu gambar 960 x 540 sekitar 0,5 sampai 5 detik, paling lama di adegan yang memakai efek besar.
- three.js dan three-vrm diambil peramban dari jsDelivr dengan versi yang dikunci. Tanpa internet: `--pustaka <folder node_modules>`.

Lima adegan jadi untuk dibaca dan disalin: `mulai` (satu tebasan, paling pendek, mulai dari sini), `kombo` (8 detik: terjang, tiga tebasan, tangkisan, balasan, hujan pedang cahaya, tanpa potongan kamera), `ultimate` (11,2 detik: gerbang di atas awan, tinta, ledakan, tiga tiang tumbang), `giliran` (9,6 detik: garis serangan, galaksi, sosok raksasa yang meremas planet, hujan meteor, kristal), `studio` (9,6 detik: boneka balok, kawanan sabit, jam raksasa dirakit lalu meledak). Keempat yang panjang memakai kisi 150 ketukan per menit, dan petanya dijelaskan di `adegan-megah.md`.

## 2. Badan: `Lakon`

Pose ditulis sebagai niat, dan siku serta lututnya dihitung sendiri. Tiap baris mewarisi baris sebelumnya, jadi tulis yang berubah saja. Meter dan derajat. Tokoh menghadap +Z, kirinya +X.

| Kunci | Isi |
| --- | --- |
| `t`, `e` | detik, dan cara bergerak **menuju** baris ini: `l` rata, `s` lembut, `io` lembut kuat, `i` `i2` makin cepat, `o` `o2` `o3` cepat lalu mengerem, `ob` sedikit kelewatan, `d` diam lalu lompat |
| `akar`, `hadap` | letak di dunia, dan arah badan |
| `h`, `p`, `s`, `k` | geser pinggul, lalu putaran pinggul, dada, kepala: `[tunduk, putar, miring]` |
| `tR`, `tL` | letak tangan dari tengah dada. `eR`, `eL` arah siku. `cR`, `cL` kepalan 0 sampai 1 |
| `b`, `bu` | arah bilah, dan arah sisi tajamnya. `dua: 1` memegang dengan dua tangan |
| `fR`, `fL` | letak kaki dari akar. `yR` `yL` arah ujung kaki, `nR` `nL` tumit terangkat, `lR` `lL` 1 kalau kakinya lepas dari lantai |
| `mata`, `marah` | kelopak tertutup dan alis, 0 sampai 1 |

Tebasan yang terasa berat paling sedikit lima baris: siap, ancang-ancang (`s`, 0,3 sampai 0,5 detik), kena (`i`, 2 sampai 4 frame), tertahan (`l`, 0,06 detik ke atas), lanjut (`l` atau `o2`). Kakinya diperiksa di lembar: kalau `fR` dan `fL` tidak ikut berubah, tokohnya meluncur.

## 3. Kamera

`new Kamera(pg, [bidikan, ...], [[detik, kuat, lama], ...])`. Bidikan baru berarti potongan. Di dalam satu bidikan kameranya bergerak dari kunci ke kunci.

- `o: [sudut, jarak, tinggi, geserX, geserY, geserZ]` mengitari `fokus(t)`. Untuk bertarung, `fokus` diisi titik tengah dua tokoh.
- `p` dan `l` letak kamera dan titik pandang. Keduanya boleh fungsi dari waktu, misalnya mengikuti tangan.
- `fov`, `r` (miring), `tangan` (goyang pegangan, 0,01 sampai 0,02). Angka di belakang itu guncangan. Guncangan yang meluruh kuadrat, jadi 0,6 untuk kena biasa dan 2 sampai 2,6 untuk ledakan.

Kalau ada potongan, daftarkan detiknya di `lompat` supaya kainnya disusun ulang dan tidak menyapu layar.

## 4. Efek

`E.buat(Kelas, { t, lama, ... })`. Semua punya `t`, `lama`, `warna`, `kuat`. Kolom lain ada di awal tiap kelas di `mesin/efek.js`.

| Kelas | Untuk | Kolom yang paling sering diubah |
| --- | --- | --- |
| `Tebasan` | sabit di ruang 3D yang terkikis dari ekor | `pusat`, `sumbu`, `awal`, `sapu` (derajat), `R`, `lebar`, `badan`, `ujung` |
| `Jejak` | pita dari gerak bilah yang sebenarnya | `t0`, `t1`, `sumber: (t) => A.bilahDi(lakonA, t)` |
| `Bintang` | titik kena, isyarat, kilau kedua | `besar`, `lengan: [4 angka]`, `runcing`, `pendar` |
| `Percikan` | percikan yang mengerem di udara | `n`, `arah`, `sebar`, `laju: [pelan, cepat]`, `berat` |
| `Pecahan` | batu atau kristal padat dengan bayangan | `n`, `kristal`, `besar`, `pijar` |
| `Asap` | asap tiga nada | `cincin`, `w1` `w2` `w3` dari terang ke gelap |
| `Cincin`, `Tanda` | gelombang, lambang di lantai atau di udara | `R`, `tebal`, `hadap` |
| `Tiang`, `Kilat` | pilar cahaya, petir bercabang | `R`, `tinggi`, atau `dari`, `ke`, `cabang` |
| `Sulur`, `Gerhana` | sulur melengkung, cakram gelap dengan mahkota | `n`, `pj`, `mekar`, atau `R`, `belah` |
| `BilahCahaya` | hujan pedang cahaya yang menancap | `n`, `R`, `jeda`, `jatuh` |
| `Lampu` | cahaya titik yang mengenai badan dan lantai | `pusat`, `kuat` 20 sampai 120 |

Efek besar seperti ledakan bervolume, tiang tumbang, planet, dan sosok raksasa ada di bagian 6 `adegan-megah.md`.

`Lampu` dipasangkan ke setiap kilat inti. Tanpa itu efeknya terasa ditempel.

## 5. Layar dan dunia

Di fungsi `tiap(t)`, `denyut(t, kena, lama)` memberi 1 lalu turun ke 0.

- `pg.atur({...})`: `bias` pendar (0,2 sampai 0,3), `redup` gelapkan dunia tanpa menggelapkan tokoh, `pusar` buram pancar (0,05 biasa, 0,4 puncak), `pisah` belang warna di tepi, `kilat` layar terang, `palang` palang film, `tinta: 1` dengan `ambang`, `benih`, `laju` untuk gambar tinta, `balik: 1` untuk membalik.
- `A.kilau(warna, tepi, isi)` menyalakan tepi badan. Di korban saat kena: `tepi` 4 sampai 5 selama 0,2 detik.
- `D.pilih('senja' | 'badai' | 'hampa')` dan `D.cahaya(...CAHAYA.senja)` mengganti langit dan lampunya. `D.uF.retakP` retakan lantai yang menyala.
- `ukiran(R0, R1, sudut, setengahLebar, warna)` di `mesin/hiasan.js` membuat logam gelap yang hanya tepi dan ukirannya menyala. Pasangannya `busur` dan `roda` untuk potongan cincin dan roda gigi. `D.uL.<atas|tengah|bawah|awanT|awanG|surya>` mengecat langit per babak.

**Yang sering merusak gambar.** Daun, serpih, atau batu yang lewat persis di depan lensa: kecilkan menurut jaraknya ke kamera, seperti daun di `mesin/dunia.js`. Kain yang tembus badan atau kain lain: jarak dorongnya ada di `langkah` di `mesin/tokoh.js`, dan kain luar sudah digambar 3 sampai 8 cm lebih dekat ke kamera supaya tembusan kecil tidak terlihat. Lapisan dalam jubahnya justru digambar 12 cm lebih jauh, sebab lipatan yang cepat membuatnya muncul sebagai belang di sisi luar. Kalau masih tembus, pelankan `angin` di detik itu.

**Kilat.** Ukur videonya dengan `bedah_klip.py`, paling banyak tiga per detik. Kalau lewat sedikit, `redam_kilat.py masuk.mp4 keluar.mp4` menggelapkan puncaknya setempat tanpa menyentuh bagian lain. Kalau jauh lewat, ubah adegannya. Yang paling sering melanggar bukan `kilat`, tapi `tinta`: `benih` yang melompat mengganti seluruh garis latarnya, dan itu dihitung. Dalam satu babak tinta, geser `benih` 0,012 saja per gambar supaya garisnya mengalir, kunci `pusat`, dan lompatkan `benih` hanya saat `balik` berganti.

## 6. Tokoh dan tempat sendiri

- Tokohnya berkas VRM, misalnya dari VRoid Studio. Taruh di `model/`, lalu ganti namanya di `adegan/dasar.js`. Periksa izin di dalam berkasnya sebelum dipakai atau dibagikan. Tokoh milik gim orang tidak dipakai.
- Pakaian, warna, jubah, selendang, dan pedangnya dibuat di `mesin/tokoh.js`, jadi satu model dasar bisa jadi beberapa tokoh. Jubahnya enam lembar runcing dengan berat dan jeda sendiri di atas lapisan satin, bukan satu kain. Jahitan, sulaman, lipatan gelap, dan kilau logamnya digambar shader, jadi tetap tajam dari dekat.
- Pose yang kamu tulis otomatis diberi gerak ikutan di `mesin/gerak.js`: dada dan kepala mendahului, pinggul dan tangan bebas menyusul, badan lewat sedikit lalu kembali, dan tetap bernapas saat ditahan.
- Halaman batu, tiang, lentera, daun, dan langitnya di `mesin/dunia.js`, seluruhnya dari rumus tanpa berkas gambar. `D.hembus(t0, pos, kuat)` mengangkat daun dan debu di sekitar hantaman. `D.mPuing` memberi puing `Kawah` bahan yang sama dengan lantainya. `D.lensa.visible = false` mematikan daun buram yang sesekali lewat di depan lensa.

## 7. Memindahkan ke mesin gim

Yang dipindah angkanya, bukan kodenya. Buka juga `target-roblox.md` atau `target-lain.md`.

| Di panggung | Roblox | Unity, Unreal, Godot |
| --- | --- | --- |
| baris `Lakon` | pose kunci di Moon Animator atau editor animasi, detik yang sama | klip animasi. Letak tangan dan kaki jadi target IK |
| `Kamera` | `Camera.CFrame` per frame, `FieldOfView` | Cinemachine, Sequencer, atau `Camera3D` |
| `Tebasan` | MeshPart sabit Neon, transparansi dan skalanya di-tween, atau flipbook | mesh sabit dengan shader kikis |
| `Jejak` | `Trail` di dua Attachment pada bilah | trail renderer atau ribbon |
| `redup`, `jenuh`, `kilat` | `ColorCorrectionEffect` | volume post-process |
| `tinta`, `balik` | siluet dengan `Highlight`, latar dari bidang di depan kamera | pass layar penuh dengan stensil tokoh |
| `Lampu` | `PointLight` dengan `Brightness` yang di-tween | point light tanpa bayangan |
| `kilau` | `Highlight` atau `ForceField` | warna tepi di material tokoh |
| pantulan lantai | bahan licin dengan kilau palsu. Pantulan cermin tidak ada | reflection probe atau SSR |

Di HP, jumlah `Percikan` dan `Asap` dipotong jadi sepertiga dan lampunya paling banyak dua. Kamera, badan, dan bentuk utamanya tidak dikurangi, karena itu yang membawa rasanya.

## 8. Yang tidak dikerjakan panggung ini

Bukan mesin gim: tidak ada kontrol pemain, tabrakan, atau jaringan. Kualitas model, animasi, dan tempatnya di bawah gim besar yang dikerjakan tim penuh. Gerakannya ditulis tangan lewat pose kunci, jadi gerak yang rumit seperti koreografi panjang lebih baik memakai rekaman gerak atau animator.
