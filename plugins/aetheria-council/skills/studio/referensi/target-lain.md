# Godot, Unity, Unreal, dan web

Baca bagian mesinmu saja. Kartu ini hanya jebakan yang sering memakan waktu, bukan pengganti dokumentasi. Cek versi proyek dulu, karena API antar versi berbeda.

## Untuk semua mesin

- Baca berkas proyek (`project.godot`, `ProjectVersion.txt`, `.uproject`, `package.json`) sebelum menulis satu baris pun, dan ikuti versinya.
- Jalankan dari baris perintah kalau bisa, supaya hasilnya bisa diulang dan dicatat.
- Berkas adegan yang dibuat editor diubah lewat editor atau API-nya, bukan disunting teksnya, kecuali formatnya memang dibuat untuk itu.
- Jangan menambah paket hanya untuk hal kecil.

## Godot 4

- Uji tanpa jendela: `godot --headless --path . --quit-after 60`, dan impor pertama dengan `--import`.
- Gerak karakter di `_physics_process` dengan `move_and_slide()`. Kecepatan tidak dikalikan `delta` lagi.
- Sinyal dilepas saat simpul dihapus. `queue_free()` tidak langsung.
- `.tscn` dan `.tres` berupa teks. Jaga id sumber dayanya.
- Tipe statis di GDScript menangkap banyak salah ketik.
- Banyak pemain: `MultiplayerSpawner` dan `MultiplayerSynchronizer`, dengan server sebagai pemegang kebenaran.

## Unity

- Kompilasi dan uji: `Unity -batchmode -projectPath . -runTests -testResults hasil.xml`. Butuh lisensi aktif di komputer itu, dan editor yang sama tidak boleh sedang terbuka.
- Fisika di `FixedUpdate`, input dibaca di `Update`.
- Berkas `.meta` ikut disimpan di git. Kehilangannya memutus semua rujukan.
- Hindari `Find` dan alokasi memori di dalam `Update`.
- Cek jalur gambar proyek (URP, HDRP, bawaan) sebelum membuat shader atau material.
- Banyak pemain: Netcode for GameObjects atau yang sudah dipakai proyek. Jangan mencampur dua.

## Unreal 5

- Kompilasi lewat UnrealBuildTool, uji lewat Automation. Hot reload untuk perubahan header sering merusak keadaan.
- Blueprint tidak bisa disunting sebagai teks. Sebut langkahnya untuk pengguna, atau tulis di C++ kalau proyeknya C++.
- `UPROPERTY` untuk semua penunjuk ke UObject, supaya tidak dibersihkan mesin.
- Gameplay Ability System kuat tapi berat. Pakai hanya kalau proyeknya memang butuh banyak kemampuan yang saling memengaruhi.

## Web (three.js, Phaser, Babylon.js)

- Satu putaran dengan langkah logika tetap, gambar disisipkan di antaranya.
- Bersihkan tekstur, geometri, dan pendengar kejadian saat pindah adegan.
- Suara menunggu sentuhan pertama.
- Uji di HP sungguhan lewat jaringan rumah. Ukuran unduhan pertama di bawah 10 MB kalau bisa.
- Buka di peramban dan lihat gambarnya. Konsol bersih dari kesalahan.

## Yang belum tentu dipunyai agent

Editor bisa saja tidak terpasang, tidak berlisensi, atau tidak tersambung. Kalau begitu, tulis kode dan ujinya, tandai Dibuat, dan beri langkah persis untuk menjalankannya.
