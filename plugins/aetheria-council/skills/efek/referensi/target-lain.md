# Efek di Godot, Unity, Unreal, web, dan video

Baca bagian mesinmu saja. Urutan membangunnya sama: balok polos di tiap ketukan, bentuk utama, cahaya, lapisan lain, suara, versi ringan. Cara memasang lembar flipbook dan pita sabit di tiap mesin ada di bagian 7 `tekstur.md`.

**Rangkaian gambar tinta** dipasang dengan cara yang sama di semua mesin: satu bidang di atas dunia dan di bawah tombol, gambarnya sudah dimuat, diganti menurut jam. Di Godot `TextureRect` dalam `CanvasLayer`, di Unity `RawImage` di Canvas *Screen Space Overlay*, di Unreal `Image` dalam widget UMG, di web `<img>` atau bidang kedua di atas kanvas.

## Godot 4

Dicek ke berkas dokumentasi Godot, 31 Desember 2026.

- `GPUParticles3D` untuk banyak, `CPUParticles3D` untuk perangkat tanpa komputasi GPU. Ledakan memakai `one_shot` dan `explosiveness` 1.
- **Memutar ulang**: panggil `restart()`, bukan `emitting = true`. Sesudah sinyal `finished` ada jeda pendek yang membuat `emitting` tidak berpengaruh, dan `finished` hanya muncul untuk `one_shot`.
- **Mengurangi partikel**: mengubah `amount` memulai ulang seluruh sistem. `amount_ratio` tidak, tapi juga tidak meringankan GPU, karena jatahnya tetap dihitung dari `amount`. Untuk HP, siapkan versi dengan `amount` kecil.
- **`visibility_aabb`** harus memuat seluruh gerak partikel. Terlalu kecil, efeknya hilang mendadak di tepi layar. Buat lewat menu Particles → Generate AABB.
- **`fixed_fps`** rendah dengan `interpolate` menyala menghemat banyak, terutama kalau partikelnya bertabrakan.
- **`preprocess`** besar mahal di frame pertama. Jangan dipakai untuk efek yang muncul saat bertarung.
- **Jejak per partikel**: `trail_enabled`, mesh `RibbonTrailMesh` atau `TubeTrailMesh`, dan `use_particle_trails` di materialnya. Lupa yang terakhir berarti tidak terlihat apa-apa. Tidak jalan di renderer Compatibility.
- **Tebasan pedang**: di 4.8 ke atas ada node `Trail3D` yang jalan di semua renderer. Di versi sebelumnya, buat mesh sabit atau `ImmediateMesh`.
- **Partikel lanjutan** (percik yang pecah jadi asap): `sub_emitter`. Node yang ditunjuk berhenti memancar sendiri.
- **Beku saat kena**: `Engine.time_scale` turun, lalu dikembalikan lewat `get_tree().create_timer(0.06, true, false, true)`. Angka keempat membuat pewaktunya mengabaikan skala waktu. Tanpa itu, bekunya ikut memperlambat pewaktunya sendiri. Untuk game daring, beku hanya di animasi klien.
- Kunci waktu di `AnimationPlayer` lewat track pemanggil metode, atau `AnimationTree` untuk karakter. Impact frame lewat `CanvasLayer` dan shader layar.
- Suara: `AudioStreamPolyphonic` untuk hantaman beruntun (bawaannya 32 suara bersamaan), bus terpisah, dan kompresor dengan sidechain ke bus musik.

## Unity

- Shuriken (`ParticleSystem`) untuk kebanyakan game HP. **VFX Graph** butuh compute shader dan penyangga di vertex shader (`SystemInfo.supportsComputeShaders` benar dan `maxComputeBufferInputsVertex` di atas 0), dan tidak jalan di OpenGL ES. Cek dua nilai itu di perangkat terkecil sebelum memilihnya.
- **Pakai ulang lewat pool** (`UnityEngine.Pool.ObjectPool`). Atur *Stop Action* ke `Callback`, lalu kembalikan objeknya di `OnParticleSystemStopped`. `Destroy` cocok untuk purwarupa saja. `Instantiate` di frame hantaman membuat tersendat tepat di saat terpenting.
- `Timeline` untuk adegan, `AnimationEvent` atau penanda klip untuk serangan.
- Beku saat kena lewat `Animator.speed`, bukan `Time.timeScale`, supaya UI dan jaringan tetap jalan.
- Partikel yang mengikuti pedang memakai ruang simulasi *Local*, yang tertinggal di udara memakai *World*. Salah pilih membuat asapnya ikut berputar bersama karakternya.
- `MaterialPropertyBlock` membuat objeknya keluar dari SRP Batcher di URP, jadi panggilan gambarnya bertambah. Untuk ganti warna, pakai warna partikelnya atau data khusus per partikel.
- Suara: `AudioMixer` dengan snapshot untuk lubang sebelum hantaman.

## Unreal 5

- Niagara dengan emitter terpisah per lapisan, supaya umur dan urutannya bisa digeser.
- **CPU atau GPU**: GPU untuk banyak partikel. Untuk yang sedikit, CPU sering lebih murah, karena satu partikel di GPU bisa semahal 64. Di HP, ukur dulu.
- **Batas tetap** (*Fixed Bounds*) lebih murah daripada yang dihitung terus. Kecuali untuk yang terbang jauh, seperti jejak peluru, karena kotaknya jadi raksasa dan efeknya tetap aktif di luar layar.
- **Effect Type** untuk tiap golongan (serangan, suasana, UI). Di sana diatur batas jumlah, jarak buang, dan versi ringan per perangkat, jadi tidak diatur satu per satu.
- **Pooling Method** di `Spawn System at Location` atau `Attached` untuk efek yang sering muncul. Isi awal kolamnya diatur di properti sistemnya.
- Mesh statis yang dipakai Niagara: matikan tabrakan dan bayangannya.
- `AnimNotify` untuk sinkron, `Sequencer` untuk adegan, `CameraShake` dengan skala yang bisa dimatikan pemain.
- Kurangi pencahayaan bertumpuk dan `translucency` layar penuh di konsol dan HP.
- Suara: MetaSounds, `Sound Concurrency` untuk batas jumlah, submix untuk peredaman.

## Web

- three.js: partikel lewat `InstancedMesh` atau `Points` dengan shader, waktu dari satu jam pusat, bukan `setTimeout`.
- Bersihkan `geometry`, `material`, dan `texture` dengan `dispose()`.
- Web Audio: jadwalkan dengan `AudioContext.currentTime` dan `source.start(waktu)`. Audio baru boleh bunyi sesudah sentuhan pertama pengguna.
- Hormati `prefers-reduced-motion`.

## Video

- Kerjakan di alat yang bisa merender ulang frame yang sama: Blender, Remotion, canvas, After Effects.
- Suara dipasang di penyunting video memakai angka dari `pandu.json`.
- Ukur hasil akhirnya dengan `bedah_klip.py`, klipmu sendiri, dan bandingkan dengan `ketukan.json`.
