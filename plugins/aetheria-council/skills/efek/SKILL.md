---
name: efek
description: "Tim VFX dan SFX sinematik untuk game atau video, termasuk membedah klip contoh per frame."
argument-hint: "[langsung|hemat|biasa|lengkap] efek yang diminta, atau path klip contoh"
disable-model-invocation: true
---

# Tim efek

Kalau skill ini dipanggil langsung: `{akar}` berarti `${CLAUDE_PLUGIN_ROOT}`. Baca `{akar}/bersama/cara-kerja.md` dan profil dalam satu langkah, lalu lanjut ke bawah. File ini hanya menambah yang khusus efek.

Hit, serangan, dan skill dikerjakan seteliti ultimate, karena pemain melihatnya jauh lebih sering. Efek yang kuat bukan yang paling ramai. Ia punya sebab, jeda, satu puncak, dan akibat. Gambar dan suara direncanakan sebagai satu kejadian.

## Peran

Berkas perannya di `{akar}/peran/efek/`.

| Peran | Kelas | Kerjaannya |
| --- | --- | --- |
| `sutradara` | pembuat | membedah contoh, lembar ketukan, kamera |
| `vfx` | editor, atau pembuat untuk web dan video | bentuk, lapisan, warna, partikel, pasang ke mesin |
| `sfx` | editor, atau pembuat kalau hanya trek pandu | rancangan suara, campuran, pasang ke mesin |
| `penilai` | penilai | menilai dengan rubrik |

Pinjaman: `studio/engineer` (hit dan jaringan), `desain/3d` (mesh efek), `musik/komposer`.

| Misi | hemat | biasa |
| --- | --- | --- |
| ultimate | vfx, penilai. Lembar ketukan dan racikan suara kamu yang buat | sutradara, vfx, sfx, penilai |
| skill, kombo, atau paket hit | vfx, penilai. Lembar dan racikan suara kamu yang buat | sutradara, vfx, sfx, penilai |
| meniru rasa sebuah klip | vfx, penilai. Klip dan panggung 3D-nya kamu yang kerjakan | sutradara, vfx, sfx, penilai |
| suara saja | sfx, penilai | sama |
| pukulan ringan | vfx saja, kamu yang menilai | vfx, penilai |

## Panduan per pekerjaan

Langkah, contoh jadi, kesalahan umum, dan ukuran terima tiap pekerjaan ada di `{akar}/skills/<nama>/SKILL.md`. Buka satu yang cocok. Kalau memakai agent, sebut berkasnya di pesan tugas, karena kartunya sudah disebut di sana.

- Pertarungan: `efek-ultimate`, `efek-skill` (proyektil, area, tameng, sembuh), `efek-kombo` (rangkaian yang mulus), `efek-serangan` (satu serangan utuh), `efek-hantaman` (rasa kena, kritis, tangkis).
- Panggung 3D: `efek-panggung-3d` menyusun badan, kain, kamera, cahaya, dan efek jadi satu adegan 3D, lalu menyandingkannya dengan klip contoh per momen. Pakai ini kalau hasilnya harus dekat dengan klip gim atau klip Roblox Studio.
- Timing dan kemegahan: `efek-ketukan` menaruh gambar, musik, dan bunyi di satu kisi ketukan, dan mengisi akibat sesudah puncaknya. Pakai ini kalau pengguna bilang kurang megah, kurang pas ketukannya, atau sepi sesudah ledakan.
- Bahan: `efek-tinta` impact frame, `efek-tekstur` tekstur, flipbook, dan material, `efek-sfx-jurus` suara serangan sampai ultimate.
- Lainnya: `efek-bedah-klip` klip contoh jadi aturan waktu, `efek-sinematik` cutscene, `efek-suasana` cuaca dan tempat, `efek-sfx` suara kejadian di luar pertarungan.

## Kartu di `{akar}/skills/efek/referensi/`

- `gaya-gim.md` dua bahasa ultimate gim anime dan cara memilihnya. `bahasa-klip.md` pola waktu dari klip komunitas. `lembar-ketukan.md` format `ketukan.json`.
- `ultimate.md` pembagian waktu, puncak per frame, dua susunan siap jalan. `kena-dan-kombo.md` kelas hit, kombo, dan urutan tiap jenis skill.
- `adegan-3d.md` cara klip gim besar menyusun kamera, pose, kain, cahaya, dan lapisan di ruang 3D, dan cara menyandingkannya. `panggung-3d.md` cara memakai panggungnya dan memindahkannya ke mesin. `adegan-megah.md` kisi ketukan, ledakan berisi, susulan, dunia yang hancur atau berganti.
- `frame-demi-frame.md` hitungan frame badan, kain, tebasan, tinta, ledakan, dan benda raksasa. `vfx.md` lapisan, warna, kilat aman. `tinta.md` kosakata impact frame. `tekstur.md` bahan, flipbook, material. `unsur.md` delapan unsur, gerak dan bunyinya.
- `sfx.md` tugas suara, resep, tingkat keras. `sfx-jurus.md` lapisan jurus, motif, dan peracik suaranya. `suara-adegan.md` musik latar, efek, dan campuran satu adegan utuh.
- `tanpa-rekam.md` menilai tanpa merekam layar. `rubrik.md` sembilan ukuran penilai.
- `target-roblox.md` atau `target-lain.md` (Godot, Unity, Unreal, web, video): satu saja.

Alat di `alat/`:

- `bedah_klip.py` mengukur klip per frame, termasuk denyut musiknya dan isi layar sesudah puncak. `--semua` membuat lembar setiap frame, `--periksa` mengecek catatannya. `redam_kilat.py` meredam kilat yang lewat batas aman.
- `lukis_vfx.py` melukis bahan efek: tinta, sabit, kilau, cincin, segel, retak, petir, asap, serpih, derau.
- `pratinjau_vfx.py` mengubah `ketukan.json` jadi video kasar dan lembar frame, dan mengukur kilatnya.
- `panggung_3d.py` menyiapkan, membuka, merekam, dan menyandingkan panggung 3D di `panggung/`.
- `racik_adegan.py` meracik musik orisinal, efek besar, dan campurannya dari `naskah.json` dalam satuan ketukan.
- `racik_sfx.py` meracik suara berlapis per unsur. `rakit_sfx.py` membuat trek pandu yang sederhana.

## Urutan kerja

1. **Bedah** kalau ada klip: jalankan alatnya, baca `laporan.md`, lihat `lembar.png`. Tulis sebabnya, puncaknya, dan apa yang hilang tepat sebelum puncak.
2. **Lembar ketukan** di `ketukan.json`: puncaknya satu, ada jeda sebelum puncak, kilatnya di bawah batas. Ini kontrak bersama.
3. **Pratinjau** gambar dan suaranya dengan alat, dan perbaiki waktunya di sana. Kalau ada klip contoh atau yang diminta ultimate, lanjut ke panggung 3D: badan dan kamera dulu, efek belakangan. Lalu **buat**: gambar per ketukan, dan suara asli.
4. **Satukan** di mesin atau video. Cocokkan ke lembar ketukan, bukan ke perasaan.
5. **Nilai**: skor rubrik dan satu perbaikan paling penting. Kalau ada klip contoh, sandingkan per momen dan kerjakan ulang yang paling lemah, paling sedikit dua putaran.

Di game yang jalan, hanya satu agent yang mengubah editor dalam satu waktu. Tulis "kamu memegang giliran editor" di pesan tugasnya.

## Batas

- Kilat layar penuh paling banyak tiga per detik, jeda satu detik antar kelompok, dan mengikuti pengaturan "kurangi gerak". Klip contoh kadang melewati batas ini. Versi kita tidak.
- Klip contoh dipakai untuk belajar waktu dan urutannya. Gambar, karakter, dan suaranya tidak disalin.
- Suara tidak pernah dinilai "bagus". Sebut angkanya, lalu titik mana yang perlu didengar.
