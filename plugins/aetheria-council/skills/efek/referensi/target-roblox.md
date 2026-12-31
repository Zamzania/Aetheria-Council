# Efek di Roblox

Dibaca 29 Desember 2026. Mesin dan batasnya berubah, jadi cek ulang di create.roblox.com sebelum mengandalkan angka.

## Pembagian kerja

- Server memutuskan kena, kerusakan, dan waktu mulai. Klien memainkan efek, suara, dan kamera. Kirim satu event kecil berisi jurus, posisi, arah, dan waktu server, bukan tiap partikelnya.
- `UnreliableRemoteEvent` cocok untuk efek yang boleh hilang. Muatan di atas 1.000 byte dibuang.
- Kunci ke `track:GetMarkerReachedSignal("nama")`. Jangan menaruh `task.wait()` di samping `track:Play()` sebagai penyetel waktu.
- Animasi yang didaftarkan lewat script hanya jalan di Studio. Untuk pemain lain, animasinya harus diunggah pengguna.

## Jebakan partikel dan beam

- `Beam.ZOffset` yang besar membuat beam tampak lebih besar. Pakai kecil saja untuk urutan tumpukan.
- Dua panggilan `Emit` dalam satu frame pada benda yang bergerak keluar di posisi akhir. Untuk jejak, beri jarak frame atau pakai `Trail`.
- `Drag` membuat kecepatan tinggal separuh tiap 1 ÷ `Drag` detik, jadi jarak tempuhnya kira-kira 1,44 × kecepatan ÷ `Drag`.
- `LightEmission` 0 untuk bentuk berwarna, supaya warnanya tidak jadi putih saat bertumpuk.
- `MeshPart.TextureID` mengabaikan alpha. Butuh tembus pandang berarti `SurfaceAppearance` atau `Decal`.
- `Neon` tidak menyala pada mesh bertekstur. `Highlight` melewati benda dengan `Transparency` di atas 0.
- `PointLight.Range` dibatasi mesin. Cahaya jauh dibuat lewat `Lighting` atau tekstur palsu.
- `EditableMesh` tidak ikut tersimpan di tempat. Bangun ulang saat jalan, atau ubah jadi aset.
- Benda yang melayang harus dianchor selama beku saat kena. Kalau tidak, ia jatuh.
- Jumlah partikel hidup: sekitar 400 di layar untuk komputer, 100 untuk HP. `ParticleEmitter` di HP rendah mutunya diturunkan mesin sendiri.
- Gambar baru bisa kosong 10 sampai 60 detik sesudah diunggah. Pakai id gambar, bukan id decal.

## Impact frame

`ColorCorrectionEffect` untuk nada, `Highlight` untuk siluet, `ScreenGui` dengan `IgnoreGuiInset` untuk garis arah. Simpan nilai lama, pasang di satu frame, pulihkan lewat fungsi yang sama untuk semua jalan keluar.

Rangkaian gambar dari `lukis_vfx.py tinta`: satu `ScreenGui` dengan `DisplayOrder` di bawah batang nyawa, satu `ImageLabel` per gambar, semuanya sudah ada dan sudah lewat `ContentProvider:PreloadAsync` sebelum pertarungan. Yang diganti hanya `Visible`, satu gambar per 1/30 detik, dihitung dari jam dan bukan dari jumlah frame.

## Flipbook

Dicek ke dokumentasi Roblox, 31 Desember 2026. `FlipbookLayout` menerima 2×2, 4×4, 8×8, dan ukuran bebas (`Custom`). `FlipbookFramerate` paling tinggi 30. Lembar 4×4 dari `lukis_vfx.py` langsung cocok.

- `FlipbookMode` `OneShot` untuk tebasan dan asap. Semua gambarnya dibagi ke umur partikel, dan `FlipbookFramerate` diabaikan: 16 gambar di umur 0,27 detik berganti tiap frame. Perilaku ini dicatat dua skill Roblox yang dipelajari, tapi tidak tertulis di halaman dokumentasi yang terbaca, jadi coba dulu di tempat uji.
- `Random` untuk serpih dan kelopak.

`Brightness` hanya berlaku kalau `LightInfluence` 0. `LightEmission` 1 untuk keluarga cahaya, 0 untuk keluarga benda.

`UserGameSettings` tidak memberi kunci tulis untuk "kurangi gerak". Baca `GuiService.ReducedMotionEnabled`, dan sediakan saklar sendiri di menu game.

## Kamera

Satu pemilik `FieldOfView` dan `CFrame` dalam satu waktu. Sinematik: simpan `CameraType`, ubah ke `Scriptable`, kembalikan di semua jalan keluar, termasuk saat pemain mati atau melewati. Guncangan memakai nilai trauma yang dikuadratkan dan punya saklar mati.

## Suara

- `Sound` lama masih jalan. Untuk ruang dan pemrosesan baru: `AudioPlayer` ke `Wire` ke `AudioEmitter`.
- Buat dan muat pemutar sebelum dipakai. `ContentProvider:PreloadAsync` untuk hantaman utama.
- `SoundGroup`: utama, efek, UI, musik, tempat. Peredaman lewat volume grup musik.
- Kumpulan dua sampai tiga pemutar untuk suara yang sering, dengan jeda 40 sampai 80 ms.
- Ukur letak puncak berkas, lalu isi `TimePosition` supaya puncaknya pas.

## Efek yang sudah ada

- Sebelum menambah, data dulu semua efek: nama, pemicu, siapa pemakainya, dan siluetnya. Cari dengan `script_grep`, lalu baca rentang barisnya saja. Aturan hemat bacaan Studio ada di kartu `target-roblox.md` milik tim studio, bagian 1.
- Uji tiap efek lewat pemicu aslinya di game, bukan dengan memanggil fungsinya langsung. Efek yang namanya salah ketik di pemicunya tetap terlihat bagus kalau dipanggil langsung.
- Satu keluarga efek (elemen, ras, senjata) mengikuti tabel pembeda di `{akar}/skills/studio/mutu.md`.

## Urutan membangun

1. Tempat uji kosong, bukan game yang jalan.
2. Balok polos di setiap ketukan, waktunya dicocokkan dulu.
3. Bentuk utama, lalu cahaya, lalu yang lain satu per satu.
4. Suara pandu, lalu suara asli.
5. Versi HP dan versi "kurangi gerak".
6. Bersihkan dan hitung sisa objek.

Skill yang bisa dipakai kalau terpasang: `roblox-vfx-forge`, `roblox-ai-vfx`, `roblox-animation-vfx`, `roblox-cinematic-animation`, `roblox-vfx-flipbook`, `roblox-audio`.

Sumber: https://create.roblox.com/docs/effects/particle-emitters , https://create.roblox.com/docs/audio , https://create.roblox.com/docs/reference/engine/classes/UnreliableRemoteEvent
