# Perubahan

## 31 Desember 2026, semua frame

- Ketiga belas klip acuan dilihat utuh: 12.621 frame berurutan, tidak ada yang dilompati, dan tiap frame masuk ke catatan. Bedah sebelumnya mengukur tiap frame dengan alat, tetapi gambarnya hanya dilihat di sekitar momen penting. Dari pembacaan penuh ini 170 catatan lama ditambah atau dibetulkan.
- Kartu baru `frame-demi-frame.md`: berapa frame siapan, pukulan, tahanan, susulan, dan padam di tiga gaya. Isinya juga cara menyambung serangan, jeda kena yang direm, lapis tebasan, 30 frame tinta, ledakan dua napas, dan cara merakit benda raksasa.
- `bedah_klip.py --semua` membuat lembar berisi setiap frame klip, bernomor. `--periksa` mengecek catatanmu sampai tidak ada frame yang bolong. `efek-bedah-klip` sekarang memakai keduanya kalau klipnya jadi acuan utama.
- Panggung 3D versi ketiga. Jubah enam lembar dengan kerah, sabuk, sulaman, dan logam; gerak ikutan untuk badan dan kain; lantai batu berpelat tak beraturan dengan celah, retak, dan kilau basah; bangunan yang lebih berukir.
- Kombo mengalir tanpa kembali ke pose siap. Tinta ultimate berganti gambar hampir tiap frame, dan ledakannya tujuh lapis dengan dua napas. Kristalnya bertengah gelap dan bertepi terang, dan paruh pertama adegan `studio` dibuat ulang.
- Alat baru `redam_kilat.py` meredam kilat yang lewat batas aman di video yang sudah jadi, hanya di petak dan frame yang bermasalah. Kombo dan ledakan di panggung sekarang lebih padat, jadi `panggung_3d.py rekam` memakainya sendiri kalau perlu.
- `racik_adegan.py`: orkes lebih tebal dan lebih terang, nada dasarnya dipegang kontrabas dan trombon bas.


## 31 Desember 2026, ketukan dan kemegahan

- Skill baru `efek-ketukan`, jadi 87 skill. Gambar, musik, dan bunyi ditaruh di satu kisi ketukan, puncaknya dihitung mundur, dan bagian sesudah puncaknya diisi akibat, bukan dibiarkan kosong.
- Alat baru `racik_adegan.py` membuat suara satu adegan utuh dari satu naskah: musik orisinal dengan sembilan gaya, 17 jenis efek besar, dan campurannya. Ia memeriksa sendiri apakah tiap kena tepat di ketukannya, heningnya cukup dalam, dan nada rendahnya tidak bolong.
- Panggung 3D punya tiga berkas efek besar baru: ledakan bervolume dengan kulit gelap dan celah menyala, sinar berserat, kubah yang robek, lantai yang terangkat, tiang yang patah, gerbang yang dirakit, planet, galaksi, meteor, kristal, dan sosok raksasa.
- Keempat adegan panjang di panggung ditulis ulang di kisi 150 ketukan per menit. `ultimate` jadi 11,2 detik dengan separuhnya sesudah ledakan, `giliran` jadi 9,6 detik dengan sosok raksasa, hujan meteor, dan kristal. Halamannya punya reruntuhan jauh, pulau melayang, dan panji.
- Kain tokoh tidak lagi terlihat tembus badan atau tembus kain lain.
- Dua kartu baru, `adegan-megah.md` dan `suara-adegan.md`, dari bedah lapis kedua atas 13 klip. Ukurannya dicocokkan dengan 13 tulisan dan wawancara luar. Tabelnya, termasuk yang tidak cocok dan yang baru satu sumber, ada di `asal-usul/efek.md`.
- `bedah_klip.py` sekarang juga mengukur denyut musik, dan isi layar sesudah puncak: bagian silau, bagian gelap, dan kejadian susulan.
- Gambar contoh di halaman plugin diganti dengan dua belas frame dari adegan yang baru.
- Beban diam tetap 1.310 token. Misi ultimate naik sekitar 2 persen.

## 31 Desember 2026, panggung 3D

- Skill baru `efek-panggung-3d`, jadi 86 skill. Jurus disusun sebagai adegan 3D: pose tokoh yang ditulis dari letak tangan dan kaki, kain yang bergerak sendiri, kamera, cahaya yang mengenai badan dan lantai, 14 jenis efek, gambar tinta, dan dunia yang dibalik warnanya.
- Alat baru `panggung_3d.py`: menyiapkan panggung, membukanya di browser, menggambar lembar frame, menyandingkannya dengan klip contoh, dan merekam video. Lima adegan jadi ikut terpasang, dari satu tebasan sampai ultimate 9 detik.
- Dua kartu baru. `adegan-3d.md` memuat hasil bedah ulang 13 klip: jarak kamera, garis badan, kain, cahaya, tujuh lapisan ledakan, dan cara menyandingkan per momen. `panggung-3d.md` cara memakai panggungnya dan memindahkannya ke Roblox, Godot, Unity, atau Unreal.
- Delapan skill efek lama dan ketiga peran efek sekarang mulai dari kamera dan badan, dan hasilnya disandingkan dengan klip contoh paling sedikit dua putaran. Penilai mengembalikan hasil kalau ada momen yang nilainya nol.
- `bedah_klip.py` menghitung kilat per petak layar, bukan rata-rata seluruh layar. Cara lama melewatkan latar yang berganti pola tanpa mengubah rata-rata terangnya.
- Gambar contoh di halaman plugin diganti dengan frame dari panggung 3D.
- Beban diam tetap 1.310 token. Misi ultimate naik sekitar 1 sampai 2 persen, di luar gambar sandingan yang dilihat.

## 31 Desember 2026, efek sekelas gim besar

- Tujuh skill efek baru, jadi 85 skill: `efek-ultimate`, `efek-skill`, `efek-kombo`, `efek-hantaman`, `efek-tinta`, `efek-tekstur`, dan `efek-sfx-jurus`. Hit, kombo, dan skill dikerjakan seteliti ultimate, dan rubriknya sekarang menilainya begitu.
- Tiga alat baru. `lukis_vfx.py` melukis bahan efek (impact frame bergaya tinta, sabit, kilau, cincin, segel, retak, petir, asap dua nada, serpih, derau). `pratinjau_vfx.py` mengubah lembar ketukan jadi video dan lembar frame. `racik_sfx.py` meracik suara berlapis untuk delapan unsur, dengan motif nada, ragam, dan berkas satuan yang titik sinkronnya tercatat.
- Tujuh kartu baru: `gaya-gim.md`, `ultimate.md`, `kena-dan-kombo.md`, `tinta.md`, `tekstur.md`, `unsur.md`, `sfx-jurus.md`. Angkanya dari 13 klip yang diukur per frame dan dari 39 repo yang dibaca.
- Lembar ketukan punya kolom baru yang boleh kosong: `kelas`, `panggung`, `rupa`, `tinta`, `lapisan`, `bunyi`. Lembar lama tetap jalan.
- Batas kilat dihitung menurut WCAG 2.3.1, termasuk peringatan untuk merah jenuh.
- `efek-sinematik` sekarang khusus cutscene. Ultimate pindah ke `efek-ultimate`.
- Gambar contoh di halaman plugin, seluruhnya keluaran alatnya sendiri.
- `rakit_sfx.py` tidak lagi menolak hening yang persis 0,07 detik.
- Beban diam tetap 1.310 token. Misi ultimate naik sekitar 4 persen karena kartunya lebih lengkap, misi lain tidak berubah.

## 31 Desember 2026, 66 skill satu pekerjaan

- Dari 12 skill jadi 78. Keahlian yang dulu hanya ada di dalam tim sekarang bisa dipanggil sendiri: 15 untuk game, 5 efek, 11 desain, 7 musik, 5 komunitas, 10 riset, 5 ekonomi, 6 pasar, dan 2 belajar. Contohnya `studio-bos`, `efek-sinematik`, `desain-logo`, `musik-lirik`, `riset-sidang`, dan `ekonomi-kurs`.
- Tiap skill memuat yang harus jelas dulu, langkah, contoh jadi dengan angka yang dihitung, yang sering salah, dan ukuran lulus. Aturan bersamanya di `bersama/spesialis.md`.
- `council` memilihkan skill atau tim. Kedua belas perintah lama tetap jalan seperti biasa, dan mode `langsung` memakai skill yang cocok kalau ada.
- Halaman plugin: README di folder plugin yang memuat semua skill beserta contoh permintaannya, nama tampil "Aetheria Council", ikon, dan peta timnya.
- Kartu Godot, Unity, dan Unreal untuk studio dan efek ditulis ulang dan dicocokkan dengan dokumentasi resminya. Kartu hak cipta musik memuat undang-undang, putusan Mahkamah Konstitusi 17 Desember 2025, dan aturan cover di YouTube.
- Uji baru: tiap skill harus lengkap, dan daftarnya harus sama di tim, `council`, dan README.
- Beban diam naik 1 token, jadi sekitar 1.310. Misi contoh naik 0,2 sampai 0,5 persen.

## 30 Desember 2026, ekonomi dan belajar

- Tim baru `/aetheria-council:ekonomi`: makro, mikro, dagang dan kurs, membaca data, membedah kebijakan. Lima peran, enam kartu, dan `kurva.py` yang menghitung sekaligus menggambar permintaan, penawaran, pajak, batas harga, dan monopoli.
- Tim analisis diperdalam: peran `fundamental` dan `token`, serta kartu laporan keuangan, valuasi, investasi, kripto, grafik (termasuk Smart Money Concept dengan hasil ujinya), dan uji strategi. Alat baru `nilai_saham.py` dan `uji_strategi.py`.
- Mode baru `/aetheria-council:belajar`: menjelaskan, membimbing, melatih, dan melanjutkan, untuk topik semua tim. Bilang "ajarin aku ..." juga jalan.
- Dari pemakaian nyata: satu keluhan diperiksa sampai ke sumber dan saudaranya, temuan penilai dicek di tempat aslinya, `pelajaran.md` di komputermu supaya kesalahan tidak terulang, dan panduan klik satu layar sekali jalan.
- Game dan 3D: hemat bacaan di Roblox Studio, cek aset di posisi pakainya, pohon di lereng, cara merombak peta lama, tutorial pemain baru, sistem jual, dan tabel pembeda untuk satu keluarga aset.
- Musik: map osu! mengikuti drum dengan angka yang diukur, dan EQ vokal per wilayah nada.
- Riset: catatan kaki Chicago edisi 18, uji aturan pengodean dan penjelasan tandingan, memeriksa audit dari AI lain, alur revisi naskah, dan kartu baru dari kegiatan ke artikel. `periksa_gaya.py` menghitung frasa sambung yang keseringan.
- Desain dan komunitas: papan arah kasar sebelum membangun penuh, kartu dokumen berseri, slide untuk pendengar awam, dan bot Discord yang menyambung ke yang sudah ada.
- README: cara menyalakan pembaruan otomatis.
- Beban diam naik 36 token, dan misi contoh naik 0,3 sampai 1,5 persen.

## 30 Desember 2026, manusiawi

- Hasil yang terasa dibuat AI sekarang ditolak di semua tim. Aturannya satu berkas inti dan enam kartu bidang: tulisan, visual, 3D, efek, musik, dan game. Tiap agent hanya membaca inti dan kartu bidangnya.
- Semua penilai punya gerbang yang sama: kena satu larangan, tiga kebiasaan mesin tanpa alasan, atau gagal uji tukar nama berarti revisi.
- Perintah baru `/aetheria-council:manusiawi` untuk memeriksa atau merapikan hasil yang sudah ada.
- `periksa_gaya.py` disusun ulang dari pengukuran pada 1.954 teks Indonesia. Kata seperti "krusial" dan "komprehensif" tidak lagi dituduh, karena orang memakainya sama sering. Aturan bahan ajar pindah ke `--ajar`.
- `jaga_isi.py` baru: membandingkan sebelum dan sesudah, dan gagal kalau angka, kutipan, sitasi, atau tautan berubah.
- `cek_glb.py` memberi peringatan untuk mesh yang segitiganya sama besar di mana-mana.
- Daftar ciri mesin yang dulu tersebar di kartu desain, 3D, riset, dan lirik disatukan.
- Beban diam naik 13 token, dan misi contoh naik 1 sampai 3 persen.

## 29 Desember 2026, versi hemat

- 42 agent jadi tujuh kelas agent. Ke-42 keahliannya tetap ada sebagai berkas peran di `peran/`, dan dimuat hanya saat dipakai. Beban plugin di sesi yang tidak memakainya turun dari sekitar 12.200 jadi 1.300 token.
- Skill baru `council` memilih tim. Ketujuh tim tetap bisa dipanggil langsung lewat perintahnya.
- Mode `langsung` ditambahkan. `hemat` jadi bawaan: satu pembuat dan satu penilai. `biasa` paling banyak empat agent.
- Agent `pembaca` memakai model kecil untuk membaca berkas panjang dan menjalankan tes.
- Riset tetap memakai model sesi utama dan usaha berpikir tertinggi. Hematnya dari `sumber.md` dan `verifikasi.csv`, supaya sumber yang sama tidak dibuka berulang kali.
- Aturan bicara ke pengguna: kalimat utuh, istilah dalam diterjemahkan, dan angka serta peringatan tidak dipotong.
- `tests/ukur_token.py` membandingkan pemakaian dua versi.
- Nama agent berubah, misalnya `game-engineer` jadi peran `studio/engineer`. Kalau kamu menyebut nama lama di profil atau CLAUDE.md, sesuaikan.

## 29 Desember 2026, versi pertama

Versi publik pertama.

- Tujuh tim, 42 agent, delapan perintah.
- Tim baru: efek (VFX dan SFX), desain, musik, komunitas. Tim game jadi netral mesin. Tim riset membaca catatan kaki Word. Tim analisis punya buku prediksi.
- Aturan pribadi pindah ke profil lokal yang tidak ikut repo.
- Asal-usul dan lisensi tiap sumber dicatat.

Plugin ini memakai nomor commit sebagai versinya, jadi setiap pembaruan di `main` bisa langsung diambil.
