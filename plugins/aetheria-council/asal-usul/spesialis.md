# Asal-usul: 66 skill satu pekerjaan

Ditulis 30 dan 31 Desember 2026, sesudah pemakai bertanya kenapa plugin ini terlihat hanya punya sembilan skill. Isinya memang ada, tetapi tersembunyi di kartu yang hanya dibuka agent.

## Cara menyusunnya

1. **Satu skill untuk satu hal yang benar-benar diminta orang.** Ukurannya kalimat permintaan: "bikin boss", "cek catatan kaki", "kenapa rupiah melemah". Yang tidak punya kalimat seperti itu tetap jadi kartu.
2. **Pembanding panjang dan isi** diambil dari plugin lain yang ramai dipakai. README mereka umumnya 350 sampai 700 kata, dan skillnya 500 sampai 2.400 kata. Yang membuat sebuah skill berguna ternyata contoh jadi dan ukuran lulus, bukan panjangnya.
3. **Lima bagian yang sama di semua skill:** yang harus jelas dulu, langkah, contoh jadi, yang sering salah, dan diterima kalau. Uji otomatis menolak skill yang kehilangan salah satunya.
4. **Contohnya karangan, hitungannya sungguhan.** Kontras warna dari `cek_warna.py`, pasar beras dari `kurva.py`, nilai saham dari `nilai_saham.py`, uji strategi dari `uji_strategi.py` pada data acak, dan sisanya dihitung ulang dengan skrip kecil.
5. **Tidak menambah beban diam.** Semuanya hanya bisa dipanggil lewat namanya atau dipilihkan `council`, jadi deskripsinya tidak ikut terbaca di tiap sesi.

## Dipakai

Ilmunya sebagian besar dari kartu plugin ini sendiri, yang sumbernya ada di catatan tiap tim. Yang ditambah di putaran ini:

| Sumber | Lisensi, commit | Dibaca | Diambil | Diubah dan kenapa |
| --- | --- | --- | --- | --- |
| [cjdum/claude-gamedev-skills](https://github.com/cjdum/claude-gamedev-skills) | MIT, `fcf1449` | boss, musuh, gelombang, level, tulisan, pembukaan pemain baru | fase boss yang mengubah aturan dan bukan hanya angka, jatah menyerang, jeda antar gelombang, satu pelajaran satu ruangan | dibuat netral mesin, dan tiap contoh diberi hitungan nyawa dan waktunya |
| [kaankiziltug/logo-design-skill](https://github.com/kaankiziltug/logo-design-skill) | MIT, `9e92d67` | sebagian | mencoba logo di ukuran kecil dan di antara pesaing | contohnya digambar dan dilihat di 512, 32, dan 16 piksel |
| [trhlow/design-poster](https://github.com/trhlow/design-poster) | MIT, `547a0a9` | sebagian | ukuran huruf menurut jarak baca | dihitung dalam milimeter untuk kertas yang dipakai |
| [EL4CTEO/blender-skills](https://github.com/EL4CTEO/blender-skills), [arjun988/blender-skills](https://github.com/arjun988/blender-skills), [droppedoutofcontext/claude-3d-character-skill](https://github.com/droppedoutofcontext/claude-3d-character-skill) | MIT, `d26a132`, `7738b6a`, `0de56d1` | sebagian | anggaran segitiga per bagian, lembar pose ekstrem | anggarannya dijumlahkan di contoh supaya kelihatan habis di mana |

Dokumentasi resmi yang dibuka 31 Desember 2026 untuk mencocokkan kartu mesin:

- [Godot](https://docs.godotengine.org): fisika, interpolasi, jaringan, partikel, baris perintah.
- [Unity](https://docs.unity3d.com): waktu fisika, uji dari baris perintah, Netcode for GameObjects 2.7, VFX Graph.
- [Unreal Engine](https://dev.epicgames.com/documentation): Niagara, Live Coding, RPC, pengelolaan objek, uji otomatis.
- [three.js](https://threejs.org/manual) dan [Chrome](https://developer.chrome.com/blog/background_tabs): memori dan tab di belakang.

Untuk hak cipta musik: UU Nomor 28 Tahun 2014, putusan [Mahkamah Konstitusi](https://www.mkri.id) Nomor 28/PUU-XXIII/2025, dan [bantuan YouTube](https://support.google.com/youtube/answer/3301938) tentang bagi hasil cover.

## Ditinggalkan

- Paket pengembang Roblox dari **Foster1-1** tidak punya lisensi, jadi teks dan kodenya tidak dipakai.
- Skill web dari **UXKIN** dibaca untuk membandingkan susunan, dan tidak ada teksnya yang dipakai.
- Satu skill untuk tiap mesin game. Isinya akan sama kecuali beberapa jebakan, jadi jebakannya disimpan di kartu target.
- Pemicu otomatis untuk 66 skill. Deskripsinya akan ikut terbaca di setiap sesi, dan nama yang mirip berebut dipanggil.

## Yang belum terbukti

Belum ada skill di sini yang dicoba sampai selesai di proyek sungguhan. Kalau hasil sebuah skill kalah dari timnya, laporannya sangat membantu.
