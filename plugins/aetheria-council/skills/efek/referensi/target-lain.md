# Efek di Godot, Unity, Unreal, web, dan video

Baca bagian mesinmu saja. Urutan membangunnya sama: balok polos di tiap ketukan, bentuk utama, cahaya, lapisan lain, suara, versi ringan.

## Godot 4

- `GPUParticles3D` untuk banyak, `CPUParticles3D` untuk perangkat tanpa komputasi GPU. `one_shot` dan `explosiveness` 1 untuk ledakan.
- Kunci waktu di `AnimationPlayer` lewat track pemanggil metode, atau `AnimationTree` untuk karakter.
- Beku saat kena: turunkan `Engine.time_scale` sebentar, dan pakai pewaktu yang mengabaikan skala waktu untuk mengembalikannya. Untuk game daring, beku hanya di animasi klien.
- Impact frame lewat `CanvasLayer` dan shader layar.
- Suara: `AudioStreamPolyphonic` untuk hantaman beruntun, bus terpisah, efek kompresor dengan sidechain ke bus musik.

## Unity

- Shuriken untuk kebanyakan game HP. VFX Graph butuh compute shader, jadi cek perangkat tujuan dulu.
- `Timeline` untuk adegan, `AnimationEvent` atau penanda klip untuk serangan.
- Beku saat kena lewat `Animator.speed`, bukan `Time.timeScale`, supaya UI dan jaringan tetap jalan.
- Pakai ulang lewat pool. `Instantiate` di frame hantaman membuat tersendat tepat di saat terpenting.
- Suara: `AudioMixer` dengan snapshot untuk lubang sebelum hantaman.

## Unreal 5

- Niagara dengan emitter terpisah per lapisan, supaya umur dan urutannya bisa digeser.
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
