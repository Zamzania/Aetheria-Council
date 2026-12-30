# Ekspor ke mesin tujuan

Baca bagian mesinmu saja. Ditulis 29 Desember 2026, jadi batas dan nama tombol dicek ulang di dokumentasi resmi kalau hasilnya bergantung padanya.

Untuk semua: ekspor hanya mesh serah, tulang pengubah bentuk, soket, tabrakan, dan klip yang dipilih. Lampu, kamera, pahatan, dan rig pengendali tinggal. Sesudah ekspor, impor ulang ke Blender kosong dan bandingkan ukuran, segitiga, material, dan pose.

**Cek di posisi pakainya**, sesudah masuk mesin, satu per satu:

- Alat dan senjata digenggam karakter: yang dipegang gagangnya, bilahnya menghadap ke luar, dan semua bagian menyatu saat tangan bergerak.
- Ornamen badan (tanduk, sayap, ekor, jubah) diukur terhadap tinggi karakter waktu berdiri, duduk, lari, dan lompat. Tidak menembus tanah, badan, atau kamera.
- Benda kecil dilihat juga di ikon atau tasnya.

## Roblox

- FBX atau GLB. Skala FBX "FBX Units Scale", `add_leaf_bones=False`, tekstur ikut tertanam. Satu klip animasi per berkas.
- Batas keras per mesh: 20.000 segitiga, tertutup rapat, tidak ada tebal nol, satu set UV di dalam 0 sampai 1, paling banyak empat pengaruh tulang, tidak ada bobot di Root.
- `SurfaceAppearance`: peta terpisah untuk warna, normal (OpenGL), kekasaran, logam. Tidak ada kemasan ORM. 1024 biasanya cukup, 512 untuk benda kecil.
- Satu stud sekitar 0,28 m kalau memakai skala dunia nyata, tapi banyak game memakai skala sendiri. Tanya proyeknya, lalu cek terhadap karakter setinggi kira-kira 5 stud.
- LOD dibuat Roblox lewat `RenderFidelity`. Pilih `CollisionFidelity` paling sederhana yang cukup.
- Tubuh avatar R15 punya aturan sendiri: 15 bagian bernama tetap, sangkar luar, titik pasang. Ikuti templat resminya.
- Hasil impor GLB bisa terputar 180 derajat. Bandingkan letak titik mesh asli dengan yang di game: ujung bilah, gagang, dan muka depan harus di sisi yang benar. Membandingkan dua berkas dari sumber yang sama tidak membuktikan apa pun, karena keduanya bisa sama-sama terbalik.
- Logam tampak hitam di `ViewportFrame` kalau tidak ada pantulan. Beri `Sky` sebagai anak `ViewportFrame` itu, dan atur `Ambient` serta `LightDirection`-nya.
- Mengunggah itu permanen dan menunggu "ya" pengguna.

## Godot 4

- GLB. Akhiran nama yang dibaca saat impor: `-col`, `-colonly`, `-convcolonly`, `-navmesh`, `-noimp`, dan `-loop` pada nama animasi.
- LOD dibuat otomatis saat impor. UV2 untuk lightmap bisa dibuat saat impor.
- Humanoid dipetakan lewat Bone Map ke `SkeletonProfileHumanoid`.

## Unity

- FBX. Benda diam: "FBX All" dengan Apply Transform menghilangkan putaran -90 derajat. Jangan dipakai pada rig. Untuk rig, nyalakan Bake Axis Conversion di Unity kalau akarnya berputar.
- Humanoid butuh paling sedikit 15 tulang dengan pose T: pinggul, tulang belakang, kepala, lengan atas dan bawah, tangan, paha, betis, kaki.
- URP Lit: logam di R dan kehalusan di A (kehalusan = 1 dikurangi kekasaran). HDRP: logam R, penutupan G, detail B, kehalusan A.
- `_LOD0`, `_LOD1` membuat LOD Group sendiri.

## Unreal 5

- FBX "FBX Units Scale", supaya tulang akar tidak berskala 100. Deform bones saja, tanpa leaf bones.
- Normal DirectX, atau centang Flip Green Channel. ORM: penutupan R, kekasaran G, logam B, sRGB dimatikan.
- Tabrakan bernama `UCX_<Mesh>_00`, `UBX_`, `USP_`, `UCP_` di berkas yang sama. Soket `SOCKET_<Mesh>_00`.
- Benda diam yang rapat bisa memakai Nanite tanpa LOD. Tembus pandang tidak didukung di sana.
- Kerangka mengikuti nama Mannequin supaya animasi bisa dipindahkan.

## Web (three.js, Babylon.js)

- GLB dengan kompresi meshopt atau Draco dan tekstur WebP atau KTX2. Pastikan pembacanya punya dekoder.
- Tokoh utama 2 sampai 5 MB, seluruh adegan 10 sampai 20 MB, panggilan gambar 50 sampai 100 di HP.
- `outputColorSpace` sRGB dan tone mapping yang sama dengan pratinjau Blender.

## Tanpa mesin yang jelas

GLB, meter, sumbu Y ke atas, pivot tengah bawah untuk prop, normal OpenGL, peta terpisah. Tulis anggaran `hp` dan `pc` sekaligus supaya pemakainya bisa memilih.
