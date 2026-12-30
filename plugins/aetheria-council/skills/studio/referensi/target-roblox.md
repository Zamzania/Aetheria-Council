# Roblox

Dibaca dari dokumentasi dan plugin yang tercatat di `asal-usul/`, 29 Desember 2026. Roblox sering berubah, jadi angka batas dicek ulang di create.roblox.com sebelum keputusan besar.

## 1. Studio lewat MCP

- Server resminya bisa bernama `Roblox_Studio` atau nama yang dipilih pengguna. Id Studio berubah tiap dibuka, jadi ambil dari daftar Studio setiap sesi.
- Satu panggilan Studio dalam satu waktu. `execute_luau` yang lama akan putus: mulai kerjanya di satu panggilan, baca hasilnya di panggilan berikut.
- `require` di `execute_luau` memberi salinan baru dari modul, bukan yang sedang dipakai game.
- Konsol kosong bukan berarti bersih. Baca `LogService:GetLogHistory()`.
- `execute_luau` bisa mengembalikan `CameraType` ke bawaan.
- Script dibatasi 200.000 huruf.
- **Hemat bacaan.** Isi Studio adalah pemakan token terbesar. Cari letaknya dulu (`script_grep`, `script_search`, `search_game_tree`), lalu `script_read` di rentang barisnya saja. `execute_luau` mengembalikan jumlah dan paling banyak lima contoh terburuk, bukan daftar lengkap: "412 benda, 37 melayang, terburuk: ...".
- Survei peta dikerjakan sekali, lalu ditulis ke `~/Documents/Aetheria_Council/ringkasan/<proyek>.md`: lapisan, script pembuatnya, jumlah bagian, batas area, tanggal. Misi berikutnya membaca itu dan mengecek satu dua titik, bukan menyurvei dari nol.
- "User is not authorized" biasanya berarti Studio keluar dari akun. Pengguna yang masuk lagi.
- Model gratis masuk karantina dulu. Cari `require(` dengan angka, `getfenv`, `loadstring`, `HttpService`, `TeleportService`, `MarketplaceService`, dan script tersembunyi sebelum dipakai.

## 2. Server dan event

Urutan pemeriksaan tiap permintaan klien: keadaan pemain (hidup, di tempat yang benar), tipe, nilai (tolak NaN, tak hingga, angka terlalu besar, teks lewat `utf8.len`), kepemilikan dan jarak, lalu laju (ember token per pemain).

- `ProximityPrompt` bisa dipicu dari jarak berapa pun oleh klien curang. Server mengukur jaraknya sendiri.
- `UnreliableRemoteEvent` membuang muatan di atas 1.000 byte. Dipakai untuk hiasan, bukan keputusan.
- Buat semua event sebelum membangun peta yang lama, supaya klien tidak menunggu selamanya.
- Teks bebas dari pemain selalu lewat penyaring teks sebelum dilihat orang lain.
- Pembersihan boleh dipanggil dua kali. `CharacterRemoving` bisa datang sebelum `PlayerRemoving`.
- `task.*`, `--!strict` di modul, id tetap di satu tabel.
- Pustaka yang sudah tidak dirawat (Knit, Roact, TestEZ, Aftman, ProfileService, DataStore2) tidak dipasang di proyek baru. Yang sudah ada dibiarkan sampai ada alasan.

## 3. Pertarungan

- Klien mengirim niat dan waktunya. Server menghitung dari posisi akar menurut server.
- Jarak sah = jangkauan senjata + 4 sampai 8 stud + kecepatan × ping, ping dibatasi 0,3 detik.
- Jeda diberi kelonggaran 15% supaya pemain jujur dengan koneksi goyang tidak dihukum.
- Garis pandang diperiksa. Pemberi kerusakan hanya satu modul.
- Tanda bahaya bentuknya persis daerah kena di server, paling sedikit 0,8 detik, diangkat sekitar 0,3 stud dari lantai.
- Poin pembunuhan diberikan ke penyerang terakhir dalam 10 detik.

## 4. Data pemain

- Satu kunci per pengguna (`User_<id>`), nomor versi sejak awal, kunci sesi supaya tidak dibuka dua server.
- Gagal memuat berarti pemain dikeluarkan dengan pesan, bukan diberi data kosong yang lalu tersimpan.
- Data dari versi lebih baru tidak disentuh. Keluarkan penjaga ini satu rilis lebih dulu daripada perubahan bentuknya.
- Langkah migrasi berurutan dan aman diulang. Ambil potret penyimpanan data sebelum rilisnya.
- `ProcessReceipt` memberi barang, menyimpan id pembelian bersama barangnya, dan baru menjawab `PurchaseGranted` sesudah tersimpan.
- Tukar-menukar mengubah kedua data dalam satu blok saat kedua sesi masih aktif, lalu menyimpan keduanya.
- Masa coba pass ada sejak akhir 2026, jadi bedakan pemilik dari peminjam saat memberi hadiah permanen. Cek nama fungsi terbarunya di dokumentasi.
- Studio memakai nama penyimpanan sendiri.

## 5. Ronde dan musuh

- Satu mesin keadaan di server, dengan batas waktu dari `workspace:GetServerTimeNow()`.
- Pengisi dari bot muncul sesudah 15 sampai 20 detik dan ditandai sebagai bot.
- Musuh: sedikit keadaan, berpikir tiap 0,2 sampai 0,5 detik kalau jauh, `SetNetworkOwner(nil)` supaya tidak dikendalikan klien.

## 6. Karakter

- Lompatan bawaan sekitar 7,2 stud dan sekitar 0,55 detik di udara. Ukur di gamemu, karena tinggi lompat dan gravitasi bisa diubah.
- R15 mulai memakai `AnimationConstraint`. Kode yang mencari `Motor6D` harus mencari keduanya.
- `BodyColors` menimpa warna kepala.
- Kamera menembus benda yang `CanCollide`-nya mati.

## 7. Gambar

- `SurfaceAppearance` mengunggah paket tekstur. Selama mengembangkan, `TextureID` lebih murah untuk dicoba.
- Unggah 1024 daripada 2048. Mesh dan tekstur yang sama persis digambar sekaligus.
- Batas 20.000 segitiga per mesh dan mesh tertutup rapat. Rinciannya di kartu `3d-target.md` milik tim desain.
- Efek dan suara: kartu `target-roblox.md` milik tim efek.

## 8. Layar

- Patokan HP kecil 800 × 360. Bilah atas 58 piksel, tongkat gerak kiri bawah, tombol lompat kanan bawah.
- `UserInputService.PreferredInput` menentukan petunjuk tombol.
- Tekstur UI yang bertumpuk butuh `ZIndex` yang jelas.

## 9. Uji jaringan

`NetworkSettings.IncomingReplicationLag` dalam detik: 0,03 untuk Wi-Fi baik, 0,055 untuk 4G, 0,15 sampai 0,18 untuk buruk. Cek nilainya nol lagi sesudah uji.

Skill yang bisa dipakai kalau terpasang: `roblox-luau`, `roblox-datastores`, `roblox-networking`, `roblox-ui`, `roblox-characters`, `roblox-physics`, `roblox-studio-workflow`. Satu per kebutuhan.

Sumber: https://create.roblox.com/docs/scripting/security/security-tactics , https://create.roblox.com/docs/cloud-services/data-stores , https://create.roblox.com/docs/performance-optimization/improve , https://create.roblox.com/docs/production/monetization/developer-products
