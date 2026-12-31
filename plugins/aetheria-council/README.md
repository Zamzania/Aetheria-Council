# Aetheria Council

![Peta delapan tim mengelilingi satu meja: studio game, efek, desain, musik, pasar, komunitas, riset, dan ekonomi](assets/peta.png)

87 skill untuk game, VFX dan SFX, desain, musik, acara, riset, ekonomi, dan pasar, ditambah mode belajar. Bahasanya Indonesia, dan jawabannya mengikuti bahasa yang kamu pakai.

Ada dua cara memakainya:

- **Satu pekerjaan, satu skill.** 75 skill seperti `studio-bos` atau `riset-sidang` mengerjakan satu hal sampai selesai. Tiap skill berisi yang harus jelas dulu, langkah, contoh jadi dengan angka yang dihitung, kesalahan yang sering, dan ukuran kapan hasilnya boleh diserahkan.
- **Pekerjaan besar, satu tim.** Delapan tim dengan 49 peran. Ada yang membuat, dan ada penilai yang tidak ikut membuat dan boleh mengembalikan hasilnya.

*A council of 87 skills and eight agent teams for Claude: game design and code, cinematic VFX and SFX, design and 3D, music, events, academic research, economics, markets, and tutoring. Written in Indonesian. It answers in whatever language you use.*

## Memasang

```text
/plugin install aetheria-council --marketplace Zamzania/Aetheria-Council
```

Untuk Claude Code 2.1.275 ke atas. Versi yang lebih lama memakai dua langkah di [halaman GitHub](https://github.com/Zamzania/Aetheria-Council#pasang).

## Cara memakai

1. Buka sesi baru, ketik `/aetheria`, lalu pilih skillnya.
2. Tulis permintaannya dengan bahasa biasa: `/aetheria-council:studio-bos boss kapal hantu untuk 4 pemain`.
3. Tidak tahu pilih yang mana? `/aetheria-council:council` memilihkan. Bilang "pakai council" juga cukup.
4. Jalankan `/aetheria-council:profil` sekali, supaya ia tahu panggilan, nada, dan aturan proyekmu.

Berhenti di tengah? Buka sesi baru dan tulis "lanjut council".

## Semua skill

Tulis `/aetheria-council:` di depan nama skillnya.

### Mulai dari sini

| Skill | Yang kamu dapat | Contoh permintaan |
| --- | --- | --- |
| `council` | memilih tim atau panduannya untukmu | buatkan boss kedua untuk game-ku |
| `profil` | panggilan, nada, dan aturan proyekmu, di komputermu saja | panggil aku Raka, bahasanya santai |
| `manusiawi` | hasil yang tidak terasa buatan AI | rapikan proposal.md, jangan ubah angkanya |

### Studio game

| Skill | Yang kamu dapat | Contoh permintaan |
| --- | --- | --- |
| `studio` | tim lengkap: produser, penilai, sampai sembilan peran | buatkan sistem crafting untuk game-ku di Roblox |
| `studio-ide` | nilai ide, risiko terbesarnya, dan purwarupa pertama | game tentang penjaga mercusuar, main 10 menit sekali |
| `studio-loop` | aksi inti, putaran main, dan penutup strategi malas | pemainku bosan di menit ke-8, ini aturannya ... |
| `studio-ekonomi` | tabel harga dan hadiah hasil simulasi | upgrade alat 15 tingkat, pemain main 20 menit sehari |
| `studio-pertarungan` | waktu tiap serangan, rangkaian, dan rasa pukulannya | palu dua tangan terasa ringan, benahi |
| `studio-musuh` | jenis musuh, jatah menyerang, dan gelombang satu ruangan | tiga musuh untuk rawa, pemain punya perisai |
| `studio-bos` | fase, pola serangan, celah membalas, dan nyawa yang dihitung | boss kapal hantu untuk 4 pemain |
| `studio-level` | denah, alur, ukuran lompatan, dan rencana balok polos | menara jam dengan mekanik angin |
| `studio-cerita` | pembuka, suara tiap tokoh, misi, dan dialog pendek | desa yang semua orangnya lupa satu hari yang sama |
| `studio-tutorial` | sepuluh menit pertama, detik demi detik | 60% pemain keluar sebelum menit ke-3 |
| `studio-ui` | letak HUD, ukuran sentuh, dan semua keadaannya | tas dan peta untuk HP mendatar |
| `studio-jaringan` | kode server yang tidak percaya klien, data, dan pembelian | sistem tukar barang antar pemain |
| `studio-bug` | akar bug yang terbukti dan ujinya | damage kadang dobel, ini scriptnya |
| `studio-performa` | angka awal, biang terbesar, dan angka sesudahnya | FPS jatuh ke 20 waktu boss keluar |
| `studio-playtest` | naskah uji, lembar catat, dan daftar perbaikan berurutan | besok ada lima teman yang mau mencoba |
| `studio-rilis` | halaman toko, pemeriksaan akhir, dan rencana hari rilis | mau publish Sabtu malam, cek dulu |

### Efek VFX dan SFX

![Lima belas frame dari panggung 3D: tebasan, tangkisan, hujan bilah cahaya dan ledakannya, ultimate gerhana dari cahaya di tangan, berkas merah, gambar tinta, sampai ledakannya, penjaga langit raksasa yang memegang planet, kristal, gelembung kaca di reruntuhan malam, jam raksasa berkelopak, dan pilar setengah cahaya setengah api](assets/contoh-efek.jpg)

Semua frame di atas keluar dari panggung 3D di plugin ini, dan kelima adegannya ikut terpasang untuk dibuka, digeser per frame, dan diubah. Tokoh dasarnya contoh VRoid berlisensi CC0, pakaian dan semua efeknya dibuat di sini. Panggung ini untuk mencoba kamera, pose, cahaya, dan waktu sebelum jurusnya dibangun di mesin game, bukan pengganti mesinnya.

| Skill | Yang kamu dapat | Contoh permintaan |
| --- | --- | --- |
| `efek` | tim lengkap untuk satu efek besar | ultimate pedang bulan, contohnya klip.mp4 |
| `efek-ultimate` | puncak per frame, video pratinjau, dan suaranya | ultimate peniup kaca, 6 detik, untuk gim aksi |
| `efek-panggung-3d` | jurus dalam adegan 3D, videonya, dan lembar sandingan dengan klip contohmu | tangkisan pedang, kameranya kayak di klip.mp4 |
| `efek-ketukan` | peta ketukan untuk gambar, musik, dan bunyi, plus akibat sesudah puncaknya | sinematikku sudah bagus tapi kurang megah |
| `efek-skill` | satu paket kemampuan yang bentuknya tidak kembar | penjaga lentera: proyektil, api lantai, tameng, sembuh |
| `efek-kombo` | peta lintasan, irama kena, sambungan, dan penutup | kombo empat serangan dayung, biar mulus |
| `efek-hantaman` | enam bagian rasa kena untuk tiap kelas hit | tongkatku kena batu, tangkisannya kurang terasa |
| `efek-tinta` | rangkaian impact frame yang digambar dan aman | palu kena lonceng, tenaganya dari kiri |
| `efek-tekstur` | tekstur, flipbook, dan materialnya di mesinmu | bahan efek kipas kertas, gaya datar |
| `efek-sfx-jurus` | suara berlapis tepat di frame-nya, siap pasang | ultimate gong, unsurnya logam |
| `efek-bedah-klip` | ukuran waktu per frame, gambar dan suara | klip.mp4, aku suka jedanya |
| `efek-sinematik` | cutscene: ketukan, kamera, puncak, dan pulihnya | naga keluar dari sumur, 7 detik |
| `efek-serangan` | lapisan, waktu, dan jumlah benda yang aman untuk HP | tebasan air garam, serangan ringan dan berat |
| `efek-suasana` | cuaca, cahaya, dan suara tempat, dengan jatahnya | hutan bakau waktu subuh |
| `efek-sfx` | suara benda dan kejadian, titik sinkron, dan lisensi | peti harta dibuka, langkah di papan kayu |

### Desain grafis, layar, gerak, dan 3D

| Skill | Yang kamu dapat | Contoh permintaan |
| --- | --- | --- |
| `desain` | tim lengkap, dari tiga arah sampai berkas serah | identitas kedai kopi, dari logo sampai menu |
| `desain-logo` | gagasan, SVG, versi kecil, dan uji di antara pesaing | bengkel sepeda di kolong jembatan |
| `desain-poster` | teks, tata letak, ukuran huruf menurut jarak, berkas cetak | pasar benih RW 05, A2, ditempel di gang |
| `desain-slide` | judul yang bercerita, bukti, dan hitungan menit | laporan panitia ke warga, 8 menit |
| `desain-dokumen` | gaya, kisi, dan dokumen yang konsisten | buku saku relawan A5, hitam putih |
| `desain-web` | halaman jadi, semua keadaannya, dicek di peramban | jadwal lapangan, orang bisa pesan sendiri |
| `desain-warna` | palet berperan, kontras yang dihitung, dan huruf | papan tinggi air sungai, dibuka malam hari |
| `desain-gerak` | tabel waktu per frame dan animasinya | logo tukang kaca, 1,6 detik |
| `desain-karakter-3d` | ukuran, topologi, rig, daftar animasi, dan uji pose | penjaga mercusuar bergaya, untuk HP |
| `desain-aset-3d` | prop siap game dengan pivot, LOD, dan tabrakan | pompa air tangan, bisa dipakai pemain |
| `desain-dunia-3d` | kit modular, titik pandang, cahaya, dan anggaran adegan | dermaga nelayan 20 meter |
| `desain-kritik` | putusan dan tiga perbaikan berukuran | ini posternya, jujur saja |

### Musik

| Skill | Yang kamu dapat | Contoh permintaan |
| --- | --- | --- |
| `musik` | tim lengkap untuk lagu, vokal, dan map | cari ciri suaraku dari tiga rekaman ini |
| `musik-lagu` | kerangka berwaktu, lirik, melodi, dan rencana rekam | lagu tentang kunci yang tidak dikembalikan |
| `musik-lirik` | lirik asli atau tiga usulan perbaikan | bait dua-ku cuma mengulang bait satu |
| `musik-melodi` | nada per suku kata, akor, dan MIDI | ini reffnya, suaraku dari A3 sampai A4 |
| `musik-vokal` | peta lagu, dua latihan, dan ciri suara | reff-nya terdengar teriak, rekam lusa |
| `musik-mix` | sebab, ukuran perbaikan, dan angka serah | suaraku tenggelam di lagu.wav |
| `musik-osu` | rencana map atau penilaian per detik | Insane, 174 BPM, ikut drum |
| `musik-latar` | lapisan musik yang ikut keadaan dan titik putarnya | gudang malam, pemain mengendap |

### Acara dan komunitas

| Skill | Yang kamu dapat | Contoh permintaan |
| --- | --- | --- |
| `komunitas` | tim lengkap untuk satu acara atau program | rencana konser kampus, termasuk posternya |
| `komunitas-acara` | konsep, rundown, kapasitas, dan cadangan | betulkan barang bareng, 60 tamu, 15 relawan |
| `komunitas-proposal` | proposal, TOR, surat, atau LPJ yang angkanya cocok | proposal pinjam balai RW |
| `komunitas-sponsor` | titik impas, paket, dan email pertama | kurang 1,7 juta, ada toko listrik di ujung gang |
| `komunitas-konten` | pengait, naskah, caption, dan kalender | umumkan acara perbaikan gratis |
| `komunitas-discord` | kanal, izin, aturan, dan kegiatan mingguan | 85 anggota, 32 kanal, sepi |

### Riset dan skripsi

| Skill | Yang kamu dapat | Contoh permintaan |
| --- | --- | --- |
| `riset` | lab lengkap dengan pemeriksa yang tidak ikut menulis | audit catatan kaki skripsi versi terbaru |
| `riset-topik` | pertanyaan yang bisa dijawab dengan data yang ada | minatku sampah kota, waktuku 20 minggu |
| `riset-pustaka` | catatan pencarian, peta perdebatan, dan celahnya | kenapa bank sampah tutup |
| `riset-metode` | indikator, aturan pengodean, dan batasnya | empat kasus, dua bertahan dua tutup |
| `riset-bab` | kerangka klaim, bukti, dan paragrafnya | Bab IV bagian aturan warga |
| `riset-revisi` | tabel catatan, usul, dan surat jawaban | ini catatan tiga penguji |
| `riset-audit` | temuan berurutan menurut beratnya | skripsi.docx, sidang sembilan hari lagi |
| `riset-kutipan` | tiap sitasi dikelompokkan A sampai D | cek 58 catatan kaki ini |
| `riset-sidang` | tanya jawab satu per satu dari kelemahan naskahmu | sidang Kamis, aku takut soal metode |
| `riset-jurnal` | target, cek indeks, naskah baru, surat pengantar | skripsiku mau jadi artikel |
| `riset-laporan` | kegiatan lapangan jadi laporan atau berita | pelatihan di pasar ikan, ada rekaman |

### Ekonomi

| Skill | Yang kamu dapat | Contoh permintaan |
| --- | --- | --- |
| `ekonomi` | tim lengkap dengan penguji | kenapa harga beras naik padahal panen bagus? |
| `ekonomi-makro` | guncangan, jalur kebijakan, dan arah utang | kenapa bunga naik waktu ekonomi melambat? |
| `ekonomi-mikro` | satu pasar dihitung, siapa untung dan menanggung | harga tertinggi atau subsidi untuk beras? |
| `ekonomi-kurs` | sebab, pembanding, cadangan, dan dampaknya | kenapa rupiah melemah enam bulan ini? |
| `ekonomi-berita` | arti angkanya dan judul yang lebih jujur | bedah berita ini: ... |
| `ekonomi-kebijakan` | cara orang menghindar, besarnya, dan pilihan lain | cukai minuman manis |

### Pasar dan investasi

| Skill | Yang kamu dapat | Contoh permintaan |
| --- | --- | --- |
| `analisis` | meja lengkap: data, pembaca, dan risiko | laporan pasar kripto pagi ini |
| `analisis-saham` | lima kalimat usahanya, lima tahun angkanya, mutu labanya | labanya sungguhan atau tidak? |
| `analisis-valuasi` | rentang nilai dan yang harus benar supaya harganya wajar | jaringan klinik ini, harga 28 ribu |
| `analisis-kripto` | pasokan, pembukaan, kewenangan, dan pemakaian nyata | token ini aman tidak? |
| `analisis-teknikal` | struktur, zona, dan harga yang membatalkan bacaan | ini grafik hariannya |
| `analisis-strategi` | uji lawan masuk acak, sesudah biaya | aturanku menang 60%, benar tidak? |
| `analisis-portofolio` | penyebab rugi yang sama dan uji guncangan, dalam persen | 40% saham, 25% kripto, sisanya obligasi |

### Belajar

| Skill | Yang kamu dapat | Contoh permintaan |
| --- | --- | --- |
| `belajar` | penjelasan, bimbingan, atau latihan sampai bisa sendiri | ajarin aku ekonomi mikro dari nol |
| `belajar-soal` | paket soal dan salah paham yang ketemu | ujian elastisitas Jumat, pilihan ganda |
| `belajar-peta` | urutan belajar, bukti bisa, dan jadwalnya | mau bisa baca laporan keuangan, 3 jam seminggu |

## Isinya apa saja

| Bagian | Isi |
| --- | --- |
| 87 skill | 75 untuk satu pekerjaan, 9 pintu tim dan belajar, 3 pembantu |
| 49 peran, 7 kelas agent | dipakai tim, dengan alat yang dibatasi menurut tugasnya. Yang menilai tidak bisa menyunting |
| 88 kartu pengetahuan | ukuran, rumus, batas mesin, dan jebakan, dibuka hanya waktu dipakai |
| 23 alat Python | menyusun jurus di panggung 3D dan menyandingkannya dengan klip contoh, melukis bahan efek, membuat video pratinjau, meracik suara jurus dan musik satu adegan, mengukur klip dan audio, memeriksa GLB dan kontras, mencocokkan sitasi, menghitung valuasi, menguji strategi |
| aturan anti kesan AI | hasil yang bisa dibuat untuk siapa saja dikembalikan |

Tidak ada hook, server MCP, atau program latar. Yang memakai internet hanya dua alat sitasi (Crossref dan OpenAlex) dan panggung 3D (mengunduh dua tokoh contoh dari GitHub, dan pustaka three.js dari jsDelivr).

## Kenapa tidak boros

- Deskripsi 86 dari 87 skill baru dibaca waktu kamu memanggilnya. Sesi yang tidak memakai plugin ini hanya menanggung sekitar 1.300 token.
- `claude plugin details aetheria-council` menulis sekitar 3.350 token, karena ia menjumlah semua deskripsi. Yang benar-benar masuk sesi kelihatan lewat `/context`: hanya `council` dan tujuh agent.
- Skill satu pekerjaan berjalan tanpa agent, karena agent baru selalu mulai dari sekitar 10 ribu token.
- Tim bawaannya mode hemat: satu pembuat dan satu penilai. Tambah `langsung`, `biasa`, atau `lengkap` sesudah nama tim untuk menggantinya.
- Yang diirit kerja di belakang layar. Jawaban untukmu tetap kalimat utuh.

## Yang selalu ditanyakan dulu

Upload, publish, mengirim pesan, belanja, menghapus, menimpa berkas lama, dan memasang program. Rekam layar dan mesh buatan AI mati dari bawaannya, dan dinyalakan lewat profil.

## Memperbarui

```text
claude plugin marketplace update aetheria
claude plugin update aetheria-council@aetheria
```

Lalu buka sesi baru. Tanda versi ini sudah masuk: ketik `/aetheria-council:efek` lalu tanya "apa isi kartu frame demi frame?". Kalau dijawab dengan hitungan siapan dan tahanannya, versinya sudah baru. Halaman pluginnya memuat 87 skill, dan daftar perubahannya ada di [CHANGELOG](https://github.com/Zamzania/Aetheria-Council/blob/main/CHANGELOG.md).

## Batasnya

- Contoh jadi di tiap skill memakai cerita dan data karangan, kecuali disebut sumbernya. Angkanya dihitung ulang, tapi ceritanya bukan bukti.
- Skill satu pekerjaan ini baru, dan belum ada yang dicoba sampai selesai di proyek sungguhan. Kalau hasilnya kurang, minta timnya.
- Alat Python diuji di Linux, belum di Windows.
- Kartu mesin game ditulis dari dokumentasi dan bacaan, belum dari proyek yang dirilis.
- Tidak bisa mendengar. Untuk musik dan suara, kamu yang memutuskan dengan telinga.
- Panggung 3D memberi susunan yang dekat dengan gim besar, tapi detail model, tempat, dan animasinya masih di bawah gim yang digarap tim penuh. Efek yang sudah dipasang di Roblox, Godot, Unity, atau Unreal belum dibandingkan dengan panggungnya.
- Ekonomi dan pasar di sini untuk memahami, bukan nasihat keuangan. Untuk skripsi, aturan kampusmu soal bantuan AI yang berlaku.

Daftar lengkap yang belum diuji, sumber ilmunya, dan cara mengubahnya ada di [halaman GitHub](https://github.com/Zamzania/Aetheria-Council). Ketemu yang salah? Buka [issue](https://github.com/Zamzania/Aetheria-Council/issues).

Lisensi [MIT](LICENSE), dengan [lisensi pihak ketiga](LISENSI-PIHAK-KETIGA.md) untuk bagian yang diadaptasi.
