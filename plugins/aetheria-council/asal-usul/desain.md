# Asal-usul: desain

## Grafis, UI, gerak

| Sumber | Lisensi, commit | Dibaca | Diambil | Diubah dan kenapa |
| --- | --- | --- | --- | --- |
| [alchaincyf/huashu-design](https://github.com/alchaincyf/huashu-design) | MIT, `186aea4` | sebagian | tiga arah yang benar-benar berbeda, menahan kebiasaan mesin | arah digali dari dunia pokoknya, bukan dari katalog gaya |
| [fatihaydost/brand-identity-skill](https://github.com/fatihaydost/brand-identity-skill) | MIT, `4639362` | penuh | proses identitas, uji logo, berkas serah | uji ditulis sebagai angka yang bisa dicek |
| [kaankiziltug/logo-design-skill](https://github.com/kaankiziltug/logo-design-skill) | MIT, `9e92d67` | sebagian | memilih jenis logo sebelum menggambar | digabung ke proses di atas |
| [Folio](https://github.com/stanesjenson11-lgtm/Folio---Claude-Design-Skill-For-Poster-Brochure-Magazine) | Apache-2.0, `db7e1ee` | sebagian | tiga jarak baca, tata letak poster dan majalah | ditulis ulang, ukuran dicek terhadap jarak pandang |
| [trhlow/design-poster](https://github.com/trhlow/design-poster) | MIT, `547a0a9` | sebagian | ukuran cetak dan bleed | satu tabel |
| [meodai/skill.color-expert](https://github.com/meodai/skill.color-expert) | CC BY 4.0, `5bf7c77` | sebagian | OKLCH untuk tangga warna, warna menurut tugas | diringkas, dan jadi alat `cek_warna.py` |
| [Gabberflast/academic-pptx-skill](https://github.com/Gabberflast/academic-pptx-skill) | berkas LICENSE MIT, tetapi kepala skillnya menulis "Proprietary", `9f2b703` | sebagian | hanya gagasan judul slide berupa kesimpulan | tidak ada teksnya yang dipakai karena lisensinya tidak jelas |
| [echris6/motion-video-kit](https://github.com/echris6/motion-video-kit) | MIT, `e4b1c00` | sebagian | aturan gerak, tempo, hubungan gerak dan suara | sama |

## 3D untuk game

| Sumber | Lisensi, commit | Dibaca | Diambil | Diubah dan kenapa |
| --- | --- | --- | --- | --- |
| [majidmanzarpour/blender-game-skills](https://github.com/majidmanzarpour/blender-game-skills) | MIT, `f5a1a73` | penuh | alur blokir, bentuk, detail, periksa, dan teknik Blender per jenis aset | tidak memakai render wajib di tiap langkah |
| [EL4CTEO/blender-skills](https://github.com/EL4CTEO/blender-skills) | MIT, `d26a132` | bagian anggaran, kit, periksa, ekspor, rig, retopo | anggaran segitiga dan tekstur, kit modular, ekspor per mesin | angka antarsumber dibandingkan, dan ditulis sebagai titik awal |
| [droppedoutofcontext/claude-3d-character-skill](https://github.com/droppedoutofcontext/claude-3d-character-skill) | MIT, `0de56d1` | bagian kontrak, penilai, gerak ikutan | kontrak karakter, lembar pose ekstrem, menerjemahkan keluhan | digabung dengan rig dari EL4CTEO |
| [RoDesignerAI/roblox-skills](https://github.com/RoDesignerAI/roblox-skills) | MIT, `93eac88` | bagian 3D | batas MeshPart, pivot, tabrakan | hanya di kartu target Roblox |

3D dibuat netral mesin. Roblox, Godot, Unity, Unreal, dan web masing-masing satu bagian di `3d-target.md`.

## Ditinggalkan

- **Superfuture/design-review**: tanpa lisensi.
- **Owl-Listener/designer-skills** (MIT, 111 skill kecil), **arnabbagxd/Brand-building-skills** (MIT), **howardz27/poster-generator-skill** (MIT), **cloveric/claude-drawing-skill** (MIT), **arjun988/blender-skills** (MIT), **achimala/dream-loop** (MIT), **gokayfem/image-to-sculpt** (MIT): hanya dilihat daftar isinya. Menambahkannya akan membuat pemicu yang saling berebut.
- Pembuat gambar dan mesh AI, kecuali profil pengguna mengizinkan.

## Ditulis sendiri

`cek_glb.py` (memeriksa GLB terhadap anggaran mesin tanpa membuka Blender), kartu presentasi untuk sidang, dan rubrik satu halaman untuk semua jenis desain.
