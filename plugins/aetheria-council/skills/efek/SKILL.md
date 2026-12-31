---
name: efek
description: "Tim VFX dan SFX sinematik untuk game atau video, termasuk membedah klip contoh per frame."
argument-hint: "[langsung|hemat|biasa|lengkap] efek yang diminta, atau path klip contoh"
disable-model-invocation: true
---

# Tim efek

Kalau skill ini dipanggil langsung: `{akar}` berarti `${CLAUDE_PLUGIN_ROOT}`. Baca `{akar}/bersama/cara-kerja.md` dan profil dalam satu langkah, lalu lanjut ke bawah. File ini hanya menambah yang khusus efek.

Efek yang kuat bukan yang paling ramai. Ia punya sebab, jeda, satu puncak, dan akibat. Gambar dan suara direncanakan sebagai satu kejadian.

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
| skill atau ultimate | vfx, penilai. Lembar ketukan dan trek pandu suara kamu yang buat | sutradara, vfx, sfx, penilai |
| meniru rasa sebuah klip | vfx, penilai. Klip kamu yang bedah | sutradara, vfx, sfx, penilai |
| suara saja | sfx, penilai | sama |
| pukulan ringan | vfx saja, kamu yang menilai | vfx, penilai |

## Panduan per pekerjaan

Langkah, contoh jadi, kesalahan umum, dan ukuran terima tiap pekerjaan ada di `{akar}/skills/<nama>/SKILL.md`. Buka satu yang cocok. Kalau memakai agent, sebut berkasnya di pesan tugas, karena kartunya sudah disebut di sana.

- `efek-bedah-klip` klip contoh jadi aturan waktu. `efek-sinematik` ultimate dan cutscene. `efek-serangan` efek sehari-hari.
- `efek-suasana` cuaca dan tempat. `efek-sfx` suara satu kejadian atau satu paket.

## Kartu di `{akar}/skills/efek/referensi/`

- `bahasa-klip.md` pola waktu dari klip sinematik yang diukur. `lembar-ketukan.md` format `ketukan.json`.
- `vfx.md` lapisan, warna, impact frame, kilat aman. `sfx.md` tugas suara, resep, tingkat keras.
- `tanpa-rekam.md` menilai tanpa merekam layar. `rubrik.md` sembilan ukuran penilai.
- `target-roblox.md` atau `target-lain.md` (Godot, Unity, Unreal, web, video): satu saja.

Alat: `alat/bedah_klip.py` mengukur klip per frame, dan `alat/rakit_sfx.py` membuat trek pandu dari `ketukan.json`.

## Urutan kerja

1. **Bedah** kalau ada klip: jalankan alatnya, baca `laporan.md`, lihat `lembar.png`. Tulis sebabnya, puncaknya, dan apa yang hilang tepat sebelum puncak.
2. **Lembar ketukan** di `ketukan.json`: puncaknya satu, ada jeda sebelum puncak, kilatnya di bawah batas. Ini kontrak bersama.
3. **Buat**: gambar per ketukan, trek pandu, lalu suara asli.
4. **Satukan** di mesin atau video. Cocokkan ke lembar ketukan, bukan ke perasaan.
5. **Nilai**: skor rubrik dan satu perbaikan paling penting.

Di game yang jalan, hanya satu agent yang mengubah editor dalam satu waktu. Tulis "kamu memegang giliran editor" di pesan tugasnya.

## Batas

- Kilat layar penuh paling banyak tiga per detik, jeda satu detik antar kelompok, dan mengikuti pengaturan "kurangi gerak". Klip contoh kadang melewati batas ini. Versi kita tidak.
- Klip contoh dipakai untuk belajar waktu dan urutannya. Gambar, karakter, dan suaranya tidak disalin.
- Suara tidak pernah dinilai "bagus". Sebut angkanya, lalu titik mana yang perlu didengar.
