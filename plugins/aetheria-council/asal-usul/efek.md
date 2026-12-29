# Asal-usul: VFX dan SFX

## Patokan

Tiga klip sinematik dari pengguna dibedah per frame. Gambarnya dilihat dari potongan diam. Suaranya hanya diukur (volume, pita, waktu), tidak didengar. Yang diambil adalah waktu dan urutannya, ditulis di `skills/efek/referensi/bahasa-klip.md`. Klip dan potongannya tidak ada di repo ini.

Temuan utamanya: 70 sampai 130 ms sebelum hantaman besar selalu ada yang diambil dulu, entah volume, bass, atau cahaya, lalu semuanya kembali tepat di hantaman.

## VFX yang dipakai

| Sumber | Lisensi, commit | Dibaca | Diambil | Diubah dan kenapa |
| --- | --- | --- | --- | --- |
| [TwitchFizzyyyz/roblox-vfx-skill](https://github.com/TwitchFizzyyyz/roblox-vfx-skill) | MIT, `d38aeb1` | penuh | tangga warna, tabel jeda antarlapisan, gaya impact frame, kurva, keamanan kilat | dipisah dari Roblox supaya berlaku di semua mesin |
| [lazyboy1234/roblox-vfx](https://github.com/lazyboy1234/roblox-vfx) | MIT, `f2803f2` | penuh | kurva terang hantaman, batas terang | dipakai sebagai pemeriksaan data, bukan tangkapan layar |
| [kanaworksai-hue/effekseer-vfx-skill](https://github.com/kanaworksai-hue/effekseer-vfx-skill) | MIT, `ffed40b` | penuh | rubrik sembilan butir | ditambah waktu, bobot, suara, dan lubang sebelum hantaman |
| [patch-gg/pixelfx](https://github.com/patch-gg/pixelfx) | MIT, `5294518` | sebagian | tubuh ikut berakting, bukan hanya efeknya | jadi butir di rubrik |
| [KanzeroG/roblox-vfx-animation](https://github.com/KanzeroG/roblox-vfx-animation) dan turunannya [adnvli/vfxskill](https://github.com/adnvli/vfxskill) | MIT, turunannya `f17b9a6` | sebagian | urutan membangun per ketukan | tidak disalin. Kalau skill aslinya terpasang, agent memakainya |
| [zriptic/roclicks-skills](https://github.com/zriptic/roclicks-skills) | MIT, `a8b66c1` | sebagian | jebakan partikel dan beam di Roblox | jadi satu tabel di kartu target |

## SFX yang dipakai

| Sumber | Lisensi, commit | Dibaca | Diambil | Diubah dan kenapa |
| --- | --- | --- | --- | --- |
| [latentastronaut/la-sfx-skill](https://github.com/latentastronaut/la-sfx-skill) | MIT, `e62c3e9` | penuh | titik sinkron, lapisan hantaman, kesalahan yang membuat sintesis terdengar palsu | ilmunya ditulis ulang. Skripnya tidak dijalankan dan tidak disertakan |
| [owoevan-dev/sfx-skill](https://github.com/owoevan-dev/sfx-skill) | MIT, `cad4ea3` | penuh | rekaman nyata dulu, sintesis belakangan | ditambah pertanyaan "adakah benda di dunia ini yang membuat suara itu?" |
| [cjdum/claude-gamedev-skills](https://github.com/cjdum/claude-gamedev-skills) | MIT, `fcf1449` | sebagian | hantaman 4 sampai 8 dB di atas ayunan, tanda bahaya berakhir tepat di serangan | digabung ke anatomi hantaman |
| [Serion89/gamedev](https://github.com/Serion89/gamedev) | MIT, `659f968` | sebagian | lapisan mulai dalam 5 ms, variasi, uji speaker HP | sama |

## Ditinggalkan

- **1nird/roblox-vfx-v2** dan **SyphoDev-yt/roblox-ai-skills**: lisensinya buatan sendiri dan membatasi pemakaian ulang.
- **adnvli/roblox-cinematic-animation**: AGPL, tidak dicampur ke repo MIT.
- Semua langkah yang wajib menangkap layar, dan perintah pembuat tekstur dengan AI gambar.
- **DaxingVFX/UE-VFX-Skill**, **6afe/claude-code-game-audio**, **lelouchsvg/fx-beta**, **gmtr244/cinematic-sound-skill**, **YakirLove/game-audio-free**, **dannyjpwilliams/ui-sound-design-skill** (semuanya MIT): hanya dilihat daftar isinya.

## Ditulis sendiri

- `bedah_klip.py`: potongan, kilat, gerak, pita suara, dan lubang sebelum hantaman dari satu video. Tidak ada kandidat yang mengukur gambar dan suara bersama.
- `rakit_sfx.py`: trek pandu dari `ketukan.json`, supaya waktu suara dan gambar bisa dicoba sebelum mencari rekaman.
- Lembar ketukan sebagai kontrak antara VFX dan SFX, dan cara menilai efek tanpa merekam layar.
