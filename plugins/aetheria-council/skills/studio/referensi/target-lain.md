# Godot, Unity, Unreal, dan web

Baca bagian mesinmu saja. Isinya jebakan yang sering memakan waktu, dicocokkan dengan dokumentasi resmi 31 Desember 2026, dan bukan pengganti dokumentasinya. Cek versi proyek dulu, karena API antar versi berbeda.

## Untuk semua mesin

- Baca berkas proyek (`project.godot`, `ProjectVersion.txt`, `.uproject`, `package.json`) sebelum menulis satu baris pun, dan ikuti versinya.
- Jalankan dari baris perintah kalau bisa, supaya hasilnya bisa diulang dan dicatat.
- Berkas adegan yang dibuat editor diubah lewat editor atau API-nya, bukan disunting teksnya, kecuali formatnya memang dibuat untuk itu.
- Jangan menambah paket hanya untuk hal kecil.
- **Fisika punya jam sendiri.** Ia bisa jalan nol kali atau beberapa kali dalam satu gambar. Input sekali tekan dibaca di putaran gambar, disimpan, lalu dipakai di putaran fisika. Kalau dibaca di putaran fisika, sebagian tekanan hilang.
- **Banyak pemain: yang memutuskan server.** Klien mengirim niat ("aku menyerang ke arah ini"), bukan hasil ("aku kena 30"). Server memeriksa pengirim, jarak, jeda, dan jumlahnya, lalu membatasi seringnya.

## Godot 4

- Impor pertama `godot --headless --path . --import`. Cek satu skrip `--check-only --script res://a.gd`. Jalankan sebentar `--headless --quit-after 60` (hitungannya putaran, bukan detik).
- `move_and_slide()` sudah memakai `delta` sendiri, jadi `velocity` tidak dikalikan `delta`. Percepatan dan gravitasi yang ditambahkan ke `velocity` tetap dikalikan. Panggil hanya di `_physics_process`.
- Interpolasi fisika menghaluskan gerak di layar 120 Hz. Benda yang dipindah jauh sekaligus dipanggilkan `reset_physics_interpolation()`, kalau tidak ia tampak terbang ke tempat barunya.
- `queue_free()` menghapus di akhir frame, jadi simpulnya masih bisa tersentuh sebelum itu. Cek `is_queued_for_deletion()`.
- `@rpc` bawaannya hanya boleh dipanggil pemegang kuasa. Untuk input pemain pakai `@rpc("any_peer", "call_local", "reliable")`, lalu ambil pengirimnya dari `multiplayer.get_remote_sender_id()`, bukan dari isi pesannya.
- Semua fungsi `@rpc` dan jalur simpulnya harus sama di klien dan server, termasuk yang tidak terpakai. Pesan kesalahannya sering menunjuk fungsi lain.
- Simpanan pemain di `user://` sebagai JSON. Membaca objek dari berkas pemain (`get_var(true)`) bisa menjalankan kode orang.
- `.tscn` dan `.tres` berupa teks. Jaga id sumber dayanya.

## Unity

- Uji: `Unity -batchmode -projectPath . -runTests -testPlatform PlayMode -testResults hasil.xml`. Tanpa `-testPlatform` yang jalan hanya uji EditMode. Butuh lisensi aktif di komputer itu, dan proyeknya tidak sedang terbuka di editor.
- `FixedUpdate` untuk gaya dan fisika. Waktu gambar tersendat, ia dijalankan beberapa kali berturut untuk mengejar, jadi isinya harus ringan.
- Berkas `.meta` ikut disimpan di git. Kehilangannya memutus semua rujukan.
- Hindari `Find` dan alokasi memori di dalam `Update`. Lihat kolom GC Alloc di Profiler.
- Cek jalur gambar proyek (URP, HDRP, bawaan) sebelum membuat shader atau material.
- Netcode for GameObjects: `[Rpc(SendTo.Server)]` bawaannya boleh dipanggil **siapa saja** yang tersambung (dibaca di versi 2.7). Batasi dengan `InvokePermission = RpcInvokePermission.Owner`, atau cek `rpcParams.Receive.SenderClientId`. `NetworkVariable` bawaannya hanya ditulis pemegang kuasa, yaitu server.
- Pakai sistem jaringan yang sudah ada di proyek. Jangan mencampur dua.

## Unreal 5

- Uji: `-ExecCmds="Automation RunTest NamaKelompok;Quit" -ReportExportPath="hasil"`. Laporannya JSON dan HTML.
- Live Coding aman untuk mengubah isi fungsi. Fungsi baru, variabel baru, dan rombakan besar butuh Object Reinstancing menyala, dan penunjuk yang kamu simpan sendiri harus diperbarui. Nilai bawaan di konstruktor `.cpp` tidak sampai ke objek yang sudah ada. Ragu? Tutup editor, kompilasi penuh.
- Penunjuk ke UObject diberi `UPROPERTY`. Tanpa itu, mesin tidak tahu ada yang memakainya: objeknya bisa dibuang, dan penunjuknya tidak dikosongkan. Untuk rujukan yang boleh hilang pakai `TWeakObjectPtr`.
- RPC bawaannya boleh hilang di jalan. `Reliable` hanya untuk yang tidak boleh hilang, karena lebih mahal. RPC `Server` jalan hanya dari klien pemilik aktornya, jadi pintu atau peti dipanggil lewat karakter atau pengendali pemain.
- `WithValidation` yang gagal **memutus sambungan** pemain itu. Pakai untuk yang mustahil, bukan untuk "tidak cukup uang".
- Keadaan yang harus dilihat pemain yang datang belakangan disimpan di properti yang direplikasi. Multicast hanya sampai ke yang sedang tersambung.
- Blueprint tidak bisa disunting sebagai teks. Sebut langkahnya untuk pengguna, atau tulis di C++ kalau proyeknya C++.
- Gameplay Ability System kuat tapi berat. Pakai hanya kalau proyeknya memang butuh banyak kemampuan yang saling memengaruhi.

## Web (three.js, Phaser, Babylon.js)

- Satu putaran dengan langkah logika tetap, gambar disisipkan di antaranya. Batasi jarak waktu satu frame, misalnya paling banyak 0,1 detik: peramban berhenti memanggil `requestAnimationFrame` saat tab di belakang, dan waktu pemain kembali, jaraknya bisa beberapa menit.
- three.js: melepas mesh dari adegan tidak membebaskan memorinya. Panggil `dispose()` untuk geometri, material, tekstur, dan render target, kecuali yang dipakai bersama. Bocor atau tidak, lihat `renderer.info.memory` sebelum dan sesudah pindah adegan.
- Suara menunggu sentuhan pertama.
- Uji di HP sungguhan lewat jaringan rumah. Ukuran unduhan pertama di bawah 10 MB kalau bisa.
- Buka di peramban dan lihat gambarnya. Konsol bersih dari kesalahan.
- Skor yang dihitung di peramban selalu bisa dipalsukan. Papan skor berhadiah butuh server yang menghitung ulang.

## Yang belum tentu dipunyai agent

Editor bisa saja tidak terpasang, tidak berlisensi, atau tidak tersambung. Kalau begitu, tulis kode dan ujinya, tandai Dibuat, dan beri langkah persis untuk menjalankannya.
