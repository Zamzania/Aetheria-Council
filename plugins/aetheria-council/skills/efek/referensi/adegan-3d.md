# Cara efek gim besar disusun di ruang 3D

Kartu untuk `efek-panggung-3d`, `efek-ultimate`, `efek-kombo`, dan `efek-skill`. Isinya dari 13 klip yang dibedah ulang 31 Desember 2026: empat klip Wuthering Waves, empat klip Honkai: Star Rail, dan lima klip komunitas, sebagian besar dibuat di Roblox Studio. Gambarnya dilihat per frame, gerak kameranya diukur dari pergeseran titik gambar, dan suaranya hanya diukur. Yang diambil cara menyusunnya. Tokoh, lambang, dan bentuk khas gim itu tidak ditiru.

## 1. Kenapa efek yang rapi masih terasa jauh dari contohnya

Partikelnya jarang jadi sebab. Urutan sebab yang paling sering, dari yang paling besar pengaruhnya:

| Yang kurang | Tandanya | Yang dilakukan klip contoh |
| --- | --- | --- |
| jarak kamera | satu jarak dari awal sampai akhir | ultimate memakai 5 sampai 9 jarak: tangan, mata, setengah badan, jauh sekali, belakang bahu |
| badan | tokohnya berdiri, efeknya yang bekerja | badan menulis garisnya dulu, efek mengikuti garis itu |
| cahaya | efeknya terang, tapi lantai dan mukanya tidak berubah | lantai, kaki, muka, dan asap berganti warna di frame yang sama |
| kain dan rambut | semuanya berhenti bersama badan | kain tertinggal 4 sampai 8 frame, dan terus bergerak saat badan ditahan |
| gelap di sebelah terang | layarnya putih merata | batu, puing, atau isi biru tua tepat di sebelah bagian paling putih |
| akhir | efeknya memudar serentak | bentuknya terkikis dari ekor, dan bekasnya tinggal di lantai 1 sampai 2 detik |
| depan lensa | semua benda di jarak yang sama | daun, percikan, atau pita buram lewat di depan kamera |

Kalau waktunya hanya cukup untuk dua perbaikan, ambil kamera dan badan.

## 2. Kamera

**Saat bertarung.** Tinggi tokoh 20 sampai 30% layar, kamera menunduk 15 sampai 25 derajat, lensa 45 sampai 55 derajat. Sisanya ruang untuk efek. Kameranya mengitari pasangan, bukan mengikuti satu orang, dan tidak memotong. Saat menyerang ia maju 0,2 sampai 1,7% per frame. Saat tokoh menerjang ia bergeser 2 sampai 5% lebar layar per frame, lalu mengerem dalam 0,3 detik.

**Tangkisan pas.** Kameranya mendekat dalam beberapa frame, dunianya digelapkan, waktunya melambat hampir satu detik, lalu cepat lagi. Itu hadiah untuk pemain, jadi hanya dipakai di sini. Di adegan `kombo`, jaraknya turun dari 3,9 ke 2,55 meter dalam 0,16 detik.

**Ultimate.** Tulis jaraknya sebagai daftar sebelum memikirkan efek. Tiap pergantian disembunyikan oleh benda yang lewat, putih, atau gelap.

| Bidikan | Lama | Tugasnya |
| --- | --- | --- |
| tangan atau senjata | 0,3 sampai 0,6 detik | memperkenalkan motif dalam ukuran kecil |
| setengah badan dari bawah | 0,8 sampai 1,1 | siapa tokohnya, langit di belakangnya sudah lain |
| satu mata | 2 sampai 6 frame | menahan napas |
| jauh sekali, tokoh sekitar 12% tinggi layar | 0,8 sampai 1,2 | motif yang sama sebesar gedung |
| tinta | 0,3 sampai 1 | kamera tetap bergerak di dalamnya |
| belakang bahu, warna dibalik | 0,5 | melihat garis serangannya sampai titik hilang |
| rendah menghadap ledakan | 0,8 sampai 1 | akibatnya ke tempat |
| jarak main semula | 1 sampai 2 | tenang, bekasnya masih menyala |

**Gaya giliran.** Kamera diam total saat pemain memilih, jadi satu gerakan kecil di dalam jurus sudah terasa. Tokoh besar di satu sisi (sekitar 75% tinggi layar), musuh di seberang, dan garis miring di antara keduanya dipakai oleh semua efek.

## 3. Badan

1. **Ancang-ancang berlawanan arah.** Pinggul, dada, lalu tangan, berurutan. Tanpa ini tebasan paling terang pun terasa ringan.
2. **Satu garis aksi.** Dari ujung kaki belakang sampai ujung senjata satu garis miring. Sinar dan sabitnya sejajar dengan garis itu.
3. **Lewat cepat, berhenti lama.** Ayunannya 2 sampai 4 frame. Pose akhirnya ditahan 0,06 sampai 0,1 detik untuk kena biasa, 0,45 detik untuk yang berat, 0,8 sampai 1,1 detik di puncak.
4. **Yang diam hanya badan.** Kain, rambut, debu, dan warna terus berjalan selama pose ditahan.
5. **Akhir satu ayunan jadi awal ayunan berikutnya.** Tokoh tidak kembali ke pose siap di tengah kombo.
6. **Korban ikut berakting.** Badannya melengkung searah pukulan, lalu seluruh tepinya menyala. Musuh yang berdiri tegak membatalkan pukulannya.

## 4. Tujuh lapisan satu ledakan

Urut dari yang paling cepat hilang. Umur bentuk utama dan bekas di lantai diukur dari klip, sisanya angka yang dipakai adegan jadi di panggungnya:

| Lapisan | Umur | Catatan |
| --- | --- | --- |
| kilat inti | 1 sampai 3 frame | kecil, nyaris putih |
| bentuk utama (sabit, tiang, lambang) | penuh dalam 1 sampai 2 frame, terang 3 frame, terkikis 6 sampai 8 frame | ini yang diingat orang |
| garis tajam | 0,2 sampai 0,4 detik | lebih panjang dari bentuk utamanya |
| percikan | 0,3 sampai 0,6 | cepat keluar, langsung melambat |
| puing padat gelap | 0,8 sampai 1,5 | jatuh karena berat, menutup sebagian cahaya |
| asap dua atau tiga nada | 1 sampai 1,6 | sisi yang dekat cahaya hangat, sisi lain dingin |
| bekas di lantai | 1 sampai 2 detik, kadang lebih | retak yang mendingin dari putih ke warna badan |

Cahaya titik menyala di frame yang sama dengan kilat inti dan hilang lebih lambat darinya. Kalau efeknya dimatikan dan hanya lampunya yang tersisa, tempatnya harus tetap terasa kena sesuatu.

## 5. Tinta dan dunia terbalik

- **Tintanya dari adegan yang sama.** Adegan 3D-nya dipaksa jadi dua warna, lalu garis kertas dan garis cepat ditambahkan di belakang siluet. Kameranya tetap bergerak. Gambar tinta yang ditempel dari luar selalu terasa seperti sisipan.
- Dua gambar untuk kena besar, 5 sampai 16 gambar untuk ultimate, dan tiap gambar komposisinya lain.
- **Balik warna sesudah tinta**, ditahan sekitar 0,5 detik dengan kamera yang bergeser 0,3% per frame. Mata sempat membaca posenya.
- Ganti hitam dan putihnya paling banyak tiga kali per detik. Beberapa klip contoh melewati batas ini. Kita tidak.

## 6. Tiga gaya

- **Aksi langsung.** Pita tipis di ruang 3D, panjangnya 2 sampai 3 kali tinggi tokoh, tebalnya 1 sampai 2% layar. Badan berubah jadi siluet cahaya saat berpindah. Pita yang lewat dekat lensa dibiarkan sangat besar.
- **Giliran.** Satu pose ditahan hampir satu detik sambil celah dan sinarnya mendingin: putih, merah muda, ungu, biru tua. Terang selalu berisi gelap di dalamnya. Dunia boleh tetap berubah sesudah ultimate.
- **Klip Roblox Studio.** Lapangannya kosong dan bersih supaya perubahan dunianya terlihat. Kawanan benda kecil menutup layar saat langit diganti. Benda utamanya dirakit potong demi potong, satu bagian baru tiap 0,45 detik di klip yang diukur, lalu hitam 0,9 detik sebelum hantaman. Tenaga ditumpuk lewat jumlah petir, dan lantai pecah menurut petaknya sendiri.
  Tiga hal yang paling mengubah hasil waktu adegan `studio` dikerjakan ulang. Pertama, benda besar yang bercahaya dibuat dari logam gelap, dan yang menyala hanya garis tepi, takik, dan ukirannya. Kalau seluruh badannya diberi warna terang, hasilnya seperti mainan plastik. Kedua, langit dan lampu dicat ulang tiap babak: biru gelap saat kawanan lewat, hampir hitam dengan sisa jingga di cakrawala saat jam dirakit, lalu ungu kelabu saat langit robek. Langitnya harus cukup gelap supaya emasnya terlihat menyala. Ketiga, jarak dibuat dari benda di depan dan di samping: batu gelap yang melayang, roda gigi kecil di sekeliling, dan pita besar yang lewat dekat kamera.

## 7. Satu pelajaran dari tiap klip

| Klip | Yang diambil |
| --- | --- |
| aksi, taman malam | lantai basah memantulkan jurusnya, tepi badan korban menyala, dan keadaan tokohnya berubah sesudah ultimate |
| aksi, kota terbalik | lompatan skala dari telapak tangan ke satu kota, ledakan dipotong puing gelap |
| aksi, permainan mulus | tanpa potongan, kamera mengitari pasangan |
| aksi, halaman batu | satu motif dari skill sampai ultimate, tinta dari adegan aslinya |
| giliran, bos raksasa | benda di dalam benda untuk memberi skala, retak di layar |
| giliran, ruang bintang | cakram dari ribuan serpih, pose simetris sebagai puncak |
| giliran, sabit | pose ditahan 0,8 detik sementara kain dan warna berjalan |
| giliran, kristal | dunia berganti di sekeliling benda yang dikejar kamera |
| komunitas, kawanan sayap | kawanan sebagai topeng pergantian dunia |
| komunitas, kartu tinta | tiap gambar tinta punya komposisi sendiri |
| komunitas, langit robek | jumlah petir menghitung tenaga, lantai pecah dari polanya |
| komunitas, mesin raksasa | benda utama dirakit, lalu 0,9 detik hitam |
| komunitas, langit terbelah | terang dan gelapnya disusun dulu, detailnya belakangan |

## 8. Menyandingkan dengan contohnya

1. Pilih 6 sampai 10 momen di klip contoh, yang fungsinya jelas: isyarat, jarak jauh, sebelum puncak, puncak, akibat, tenang.
2. Pasangkan dengan momen yang sama **fungsinya** di buatanmu, bukan yang detiknya sama.
3. Jalankan `panggung_3d.py lembar --acuan`, lalu lihat lembarnya sebagai satu gambar, dari jauh.
4. Nilai 0 sampai 3 untuk tiap pasangan: jarak kamera, garis badan, terang dan gelap, cahaya di dunia, bentuk utama, kepadatan, depan lensa, sisa.
5. Kerjakan ulang **satu momen dengan nilai paling rendah**, lalu sandingkan lagi. Tiga putaran biasanya cukup untuk menghabiskan yang mudah.
6. Tulis terus terang yang tidak akan terkejar dengan bahan yang ada, seperti detail model, animasi kunci tangan, atau tempat sebesar kota. Itu keputusan pengguna, bukan alasan.
