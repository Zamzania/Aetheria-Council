# Ekonomi mikro

## 1. Cara berpikirnya

- **Biaya peluang**: harga sebenarnya dari sebuah pilihan adalah pilihan terbaik yang dilepas. Kuliah "gratis" tetap mahal kalau harus berhenti bekerja.
- **Marjinal**: keputusan dibuat untuk satu unit berikutnya. Teruskan selama tambahan manfaatnya masih melebihi tambahan biayanya. Uang yang sudah hangus tidak ikut dihitung.
- **Insentif**: aturan mengubah perilaku, termasuk perilaku menghindari aturannya.
- **Keseimbangan**: keadaan saat tidak ada pihak yang mau mengubah tindakannya sendirian. Seimbang tidak berarti adil atau terbaik.
- **Hal lain tetap**: analisis mengubah satu hal dulu. Di dunia nyata yang lain ikut bergerak, jadi sebut apa yang kamu anggap diam.

## 2. Permintaan dan penawaran

Kesalahan paling sering adalah mencampur dua gerakan ini:

| Gerakan | Sebabnya | Contoh |
| --- | --- | --- |
| **di sepanjang** kurva | harga barang itu sendiri berubah | harga kopi naik, orang membeli lebih sedikit |
| **kurvanya bergeser** | hal lain berubah | permintaan: pendapatan, selera, harga teh, harapan, jumlah pembeli. Penawaran: biaya, teknologi, cuaca, pajak, jumlah penjual |

Harga dan jumlah bersama-sama memberi tahu apa yang terjadi:

| Harga | Jumlah | Yang paling mungkin bergeser |
| --- | --- | --- |
| naik | naik | permintaan bertambah |
| naik | turun | penawaran berkurang |
| turun | naik | penawaran bertambah |
| turun | turun | permintaan berkurang |

"Harga naik, jadi permintaan turun, jadi harga turun lagi" adalah cerita yang keliru: yang turun jumlah yang diminta, dan harganya berhenti di keseimbangan baru.

## 3. Elastisitas

Berapa persen jumlah berubah kalau harga berubah satu persen. Pakai titik tengah supaya hasilnya sama dari dua arah:

E = ((Q2 − Q1) ÷ rata-rata Q) ÷ ((P2 − P1) ÷ rata-rata P)

Contoh: harga 10 ke 12, jumlah 100 ke 80. (−20 ÷ 90) ÷ (2 ÷ 11) = −1,22. Elastis, jadi pendapatan penjual turun dari 1.000 ke 960.

- Lebih elastis kalau ada pengganti, porsinya besar di anggaran, barangnya bisa ditunda, dan waktunya panjang.
- **Elastis** (di atas 1): menaikkan harga menurunkan pendapatan. **Tidak elastis** (di bawah 1): menaikkannya.
- **Silang**: positif berarti barang pengganti, negatif berarti pelengkap. **Pendapatan**: negatif berarti barang inferior.
- Garis lurus punya elastisitas yang berbeda di tiap titiknya.

## 4. Pajak, subsidi, dan batas harga

Surplus pembeli adalah selisih antara yang mau dibayar dan yang dibayar. Surplus penjual kebalikannya. Jumlahnya ukuran manfaat pasar itu, tanpa menilai siapa yang lebih pantas mendapatnya.

```
python {akar}/skills/ekonomi/alat/kurva.py pasar --permintaan 100 2 --penawaran 10 1 --pajak 6 --svg pajak.svg
```

Di contoh itu harga awal 30 dan jumlahnya 40. Pajak 6 membuat pembeli membayar 32, penjual menerima 26, dan 4 unit tidak jadi diperdagangkan.

- **Siapa yang menanggung pajak tidak ditentukan undang-undang**, tapi oleh siapa yang lebih sulit menghindar. Porsi pembeli = Es ÷ (Es + |Ed|). Pajak rokok kebanyakan ditanggung perokok. Pajak barang mewah yang mudah diganti sering ditanggung pembuat dan pekerjanya.
- **Kerugian bobot mati** (transaksi menguntungkan yang batal) tumbuh kira-kira sebesar kuadrat tarifnya. Pajak dua kali lipat merugikan sekitar empat kali lipat. Karena itu banyak pajak kecil biasanya lebih ringan daripada satu pajak besar.
- **Harga tertinggi** di bawah keseimbangan membuat barangnya langka. Yang mendapatnya ditentukan antrean, kenalan, atau pasar gelap, dan mutunya cenderung turun. Pembeli yang kebagian untung, yang tidak kebagian rugi.
- **Harga terendah** di atas keseimbangan membuat kelebihan barang. Upah minimum mengikuti pola ini di pasar kerja yang bersaing. Kalau sedikit perusahaan menguasai lowongan (monopsoni), upah minimum yang sedang bisa menaikkan upah *dan* jumlah pekerja. Hasil penelitiannya beragam, jadi sebut pasar dan besarannya.
- **Subsidi** menambah transaksi sampai melewati titik efisien, dan sebagian manfaatnya jatuh ke penjual. Subsidi harga dinikmati lebih banyak oleh yang membeli lebih banyak, yang sering bukan yang paling miskin.

## 5. Perusahaan

- Produksi diteruskan sampai pendapatan marginal sama dengan biaya marginal.
- Jangka pendek: tetap buka selama harga menutup biaya variabel rata-rata, walaupun rugi. Jangka panjang: keluar kalau harga di bawah biaya total rata-rata.
- Laba ekonomi = pendapatan − semua biaya, termasuk biaya peluang modal dan waktu pemiliknya. Laba ekonomi nol tetap berarti usaha yang wajar.
- Skala ekonomi: biaya rata-rata turun saat produksi membesar. Kalau turunnya tidak pernah berhenti (jaringan listrik, rel), satu perusahaan lebih murah daripada dua, dan itulah alasan pengaturannya.

## 6. Struktur pasar

| | Bersaing sempurna | Persaingan monopolistik | Oligopoli | Monopoli |
| --- | --- | --- | --- | --- |
| penjual | sangat banyak | banyak | beberapa | satu |
| barang | sama | berbeda sedikit | sama atau berbeda | tanpa pengganti dekat |
| menentukan harga | tidak | sedikit | ya, sambil mengawasi lawan | ya, sebatas permintaan |
| laba jangka panjang | nol | nol | bisa ada | bisa ada |
| contoh yang mendekati | sebagian hasil tani | warung kopi | operator seluler | jaringan listrik |

- **Monopoli** menjual di mana pendapatan marginal sama dengan biaya marginal, lalu memasang harga setinggi yang mau dibayar. Ia tidak bisa memasang harga berapa pun, karena pembelinya bisa berhenti membeli.
- **Indeks Lerner** = (harga − biaya marginal) ÷ harga = 1 ÷ |Ed|. Makin tidak elastis pembelinya, makin besar kuasanya.
- **HHI** = jumlah kuadrat pangsa pasar dalam persen. Lima perusahaan sama besar: 5 × 20² = 2.000. Pedoman merger Amerika 2023 menyebut di atas 1.800 sangat terkonsentrasi, dan kenaikan lebih dari 100 poin sebagai kenaikan yang berarti. Tiap negara punya pedomannya sendiri.
- **Batas pasarnya dulu.** Uji SSNIP: kalau satu perusahaan menguasai barang ini dan menaikkan harga sekitar 5%, apakah pembeli pindah sampai kenaikannya merugikan? Kalau ya, pasarnya digambar terlalu sempit.
- Pangsa besar bukan bukti penyalahgunaan. Cari juga hambatan masuk, kemampuan pembeli berpindah, dan apa yang dilakukan perusahaannya.

## 7. Teori permainan

Dipakai kalau hasilmu bergantung pada pilihan orang lain. Tulis pemainnya, pilihannya, urutannya, yang diketahui masing-masing, dan hasil untuk tiap gabungan.

Contoh dua pedagang, angka = laba (A, B):

| | B: harga tinggi | B: harga murah |
| --- | --- | --- |
| **A: harga tinggi** | 10, 10 | 2, 14 |
| **A: harga murah** | 14, 2 | 5, 5 |

Apa pun pilihan B, A lebih untung dengan harga murah, begitu juga sebaliknya. Keduanya berakhir di 5, 5, walaupun 10, 10 lebih baik untuk mereka. Itu **keseimbangan Nash**: tidak ada yang mau berubah sendirian.

- **Diulang terus**, kerja sama bisa bertahan kalau masa depan cukup berharga: δ ≥ (14 − 10) ÷ (14 − 5) = 0,44, dengan δ bobot untuk laba periode berikutnya. Karena itu kartel lebih awet kalau pemainnya sedikit, harganya mudah diawasi, dan hubungannya panjang.
- **Bergiliran**: pikirkan dari langkah terakhir ke belakang. Ancaman yang merugikan pengancamnya sendiri tidak dipercaya, kecuali ia sudah mengikat dirinya.
- **Koordinasi**: ada beberapa keseimbangan, dan yang terpilih bergantung kebiasaan atau harapan. Contohnya standar colokan, mata uang, dan penarikan dana besar-besaran dari bank.

## 8. Informasi yang tidak seimbang

| Masalah | Kapan | Contoh | Penawarnya |
| --- | --- | --- | --- |
| seleksi merugikan | sebelum transaksi, satu pihak tahu mutunya | mobil bekas, asuransi kesehatan | garansi, pemeriksaan, kewajiban ikut |
| bahaya moral | sesudah transaksi, perilaku tidak terlihat | bank yang yakin akan diselamatkan | risiko ditanggung sebagian, pengawasan |
| prinsipal dan agen | orang yang disuruh punya kepentingan lain | manajer dan pemilik | upah yang terkait hasil, dengan risiko angkanya dimainkan |

**Sinyal** hanya dipercaya kalau mahal untuk dipalsukan oleh yang mutunya buruk.

## 9. Pasar yang gagal

- **Eksternalitas**: biaya atau manfaat jatuh ke orang yang tidak ikut transaksi. Obatnya pajak sebesar kerugiannya, kuota yang bisa diperdagangkan, atau aturan. Tawar-menawar langsung hanya jalan kalau haknya jelas, orangnya sedikit, dan biaya bernegosiasinya kecil.
- **Barang publik**: tidak habis dipakai dan tidak bisa melarang orang ikut menikmati. Orang menunggu orang lain membayar.
- **Milik bersama**: habis dipakai dan sulit dibatasi, seperti ikan di laut. Bisa dijaga negara, kepemilikan, atau aturan komunitas yang diawasi anggotanya sendiri.

Pasar gagal belum berarti campur tangan pasti lebih baik. Negara juga punya informasi yang terbatas dan kepentingan. Bandingkan dua-duanya dalam keadaan nyata.

## 10. Perilaku manusia

Orang menunda, takut rugi lebih daripada senang untung, terpaku pada angka pertama, dan mengikuti pilihan bawaan. Temuan ini berguna, tapi tidak semuanya bertahan saat diulang, dan besarnya sering menyusut. Sebut penelitiannya, dan jangan dipakai sebagai penjelasan untuk semua hal.

## 11. Membedah satu kebijakan

1. Masalah apa yang mau diselesaikan? Kegagalan pasar yang mana, atau tujuan pemerataan?
2. Siapa pihaknya, dan apa insentifnya sekarang?
3. Apa yang berubah bagi masing-masing, dan bagaimana mereka bisa menghindar?
4. Gambar pasarnya. Siapa yang akhirnya menanggung?
5. Berapa besar? Pakai elastisitas dari penelitian, coba nilai rendah dan tinggi.
6. Apa akibat di pasar sebelahnya, dan sesudah lima tahun?
7. Bisakah dijalankan dan diawasi dengan aparat yang ada?
8. Pilihan lain apa yang mencapai tujuan yang sama dengan biaya lebih kecil?

## 12. Kesalahan yang sering

- Menganggap harga ditentukan biaya saja, atau keserakahan saja. Penjual selalu ingin harga tinggi, jadi keserakahan tidak menjelaskan kenapa harga naik *sekarang*.
- Lupa bahwa kebijakan yang menguntungkan sebagian orang dibayar oleh orang lain yang lebih sulit terlihat.
- "Rata-rata orang" dipakai untuk semua orang.
- Memakai model bersaing sempurna di pasar yang penjualnya tiga.
- Menyimpulkan "efisien" sama dengan "adil".

Bacaan gratis untuk mendalami: CORE Econ, *The Economy 2.0: Microeconomics* (books.core-econ.org) dan OpenStax, *Principles of Microeconomics 3e* (openstax.org).
