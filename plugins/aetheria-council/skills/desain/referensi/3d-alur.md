# Alur 3D untuk game

Berlaku untuk mesin apa pun. Prop kecil boleh melewati tahap yang ditandai (–), tapi tidak boleh melewati buktinya.

| Tahap | Dikerjakan | Bukti sebelum lanjut |
| --- | --- | --- |
| 1. Lembar aset | fungsi, ukuran meter, jarak lihat, jumlah di layar, mesin, anggaran, bagian bergerak, yang tidak terlihat di acuan | `aset.json` awal, dugaan ditandai |
| 2. Kalibrasi (–) | kamera dicocokkan ke acuan, benda pembanding setinggi manusia | tumpang tindih acuan dan benda pembanding |
| 3. Balok kasar | massa besar saja, 15 sampai 60 bentuk dasar | siluet hitam dari sudut acuan dan di ukuran main |
| 4. Bentuk kedua | ketebalan, sambungan, bidang yang menangkap cahaya | render tanah liat empat sudut |
| 5. Topologi | loop di sendi, tepi dan bevel di siluet, segitiga dalam anggaran | gambar kawat dan jumlah segitiga |
| 6. UV dan panggang | kerapatan tekstur seragam, sambungan di tempat tersembunyi | papan kotak-kotak dan normal di bawah cahaya yang bergerak |
| 7. Bahan | warna, normal, kekasaran, logam, aus yang masuk akal | render di cahaya netral, terang, dan gelap |
| 8. Rig atau bagian gerak (–) | sendi, soket, engsel | lembar pose atau engsel di dua ujungnya |
| 9. LOD dan tabrakan | turunan jarak jauh, bentuk tabrakan sederhana | siluet tiap LOD pada jaraknya |
| 10. Serah | ekspor, impor ulang, manifes | `cek_glb.py` lolos, impor ulang cocok, `aset.json` lengkap |

Balok kasar ditunjukkan ke pengguna untuk karya besar. Itu saat paling murah untuk salah.

## Cara menilai kemiripan

- Bandingkan dari kamera yang sama. Tulis selisihnya: lebar bahu 4% lebih besar, sudut atap 3 derajat lebih landai.
- Sasaran: ukuran utama dalam 2%, siluet bertumpuk 85% ke atas dengan acuan ortografis.
- Gambar konsep tiga perempat jarang metrik. Pakai untuk rasa, bukan untuk ukuran.
- Kalau dua atau tiga putaran siluetnya tidak mendekat, yang salah caranya, bukan angkanya. Ganti teknik atau baca ulang acuannya.

## Memilih teknik di Blender

| Bentuk | Teknik |
| --- | --- |
| badan, anggota gerak, ekor | modifier Skin pada rantai sendi, lalu Subdivision |
| badan mobil, lambung, pelindung dada | penampang di beberapa titik, lalu disambung |
| roda, tiang, vas, baut | putar satu profil |
| lengkung, lis, balok, bilah | dorong satu garis profil |
| kabel, tanduk, akar, tali | kurva dengan tebal dan lancip |
| genteng, papan, kain, zirah | bidang ditambah Solidify |
| jendela, lubang, celah | Boolean dengan pemotong tersembunyi, lalu Bevel |
| jeruji, paku, anak tangga | Array |
| batu, tebing | kotak dibagi, didorong, Remesh, lalu Decimate |

## Aturan skrip

- Skrip bernomor per tahap (`01_balok.py`, `02_bentuk.py`) dan bisa dijalankan ulang dari nol.
- Angka dalam meter, dengan komentar dari acuan mana. Yang ditebak diberi `# dugaan`.
- Simpan induknya tanpa menerapkan modifier. Modifier diterapkan pada salinan serah.
- Bekerja di berkas sendiri. Jangan menghapus isi berkas pengguna.

## Yang membuat aset terasa buatan tangan

Ada satu ketidaksempurnaan yang punya sebab: sudut yang gompal di jalur orang lewat, gagang yang mengilap di tempat dipegang, papan yang diganti dengan kayu yang lebih muda. Aus yang merata di mana-mana terasa seperti saringan. Detail berkumpul di titik pandang, dan sebagian bidang dibiarkan tenang.

## Yang membuatnya terasa buatan mesin

Semua tepi sama tajam. Kekasaran seragam. Hiasan ditempel tanpa sambungan. Tebal nol. Simetri sempurna di benda yang dipakai orang. Bagian melayang beberapa milimeter dari tempatnya. Cahaya sudah tergambar di warna dasarnya.
