# Asal-usul: VFX dan SFX

## Patokan

Tiga klip sinematik dari pengguna dibedah per frame. Gambarnya dilihat dari potongan diam. Suaranya hanya diukur (volume, pita, waktu), tidak didengar. Yang diambil adalah waktu dan urutannya, ditulis di `skills/efek/referensi/bahasa-klip.md`. Klip dan potongannya tidak ada di repo ini.

31 Desember 2026 ditambah dua klip komunitas, empat klip Wuthering Waves, dan empat klip Honkai: Star Rail, dengan cara yang sama. Hasilnya di `gaya-gim.md`, `ultimate.md`, `kena-dan-kombo.md`, dan `tinta.md`. Kedua gim itu milik pembuatnya. Yang dicatat waktu, urutan, dan perbandingan ukurannya. Tokoh, lambang, bentuk khas, dan suaranya tidak ditiru, dan tidak ada potongan gambarnya di repo ini. Gambar contoh di README seluruhnya dari alat plugin ini.

Pada hari yang sama ke-13 klip dibedah ulang untuk panggung 3D: jarak dan gerak kamera, garis badan, kain, cahaya, lapisan, dan sisanya. Hasilnya di `adegan-3d.md`. Gerak kamera diukur dari pergeseran titik gambar antarframe.

Temuan utama klip pertama: 70 sampai 130 ms sebelum hantaman besar selalu ada yang diambil dulu, entah volume, bass, atau cahaya, lalu semuanya kembali tepat di hantaman.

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

## Tambahan 31 Desember 2026

39 repo diunduh dan dibaca, sebagian penuh. Pengetahuannya ditulis ulang dalam kartu dan skill, dan tidak ada kode atau gambar yang disalin.

| Sumber | Lisensi, commit | Yang diambil |
| --- | --- | --- |
| [MRRengi/rng-vfx](https://github.com/MRRengi/rng-vfx) | MIT, `5581e99` | bahan dan tenaga sebelum bentuk, terang terhadap ambang pendar, hambatan kuadrat, bentuk lahir besar, matinya dikikis |
| [KanzeroG/roblox-vfx-animation](https://github.com/KanzeroG/roblox-vfx-animation) | MIT, `7a9ef24` | tangga ukuran dalam tinggi badan, kembaran gelap, lahir bersama tapi mati bergantian, gelombang kedua |
| [DaxingVFX/UE-VFX-Skill](https://github.com/DaxingVFX/UE-VFX-Skill) | MIT, `176b3c4` | satu kartu dengan material yang bergerak, geser lalu berhenti, koordinat kutub, dua kontras, semua waktu dari umur partikel |
| [chaojijunquan/game-vfx-guide](https://github.com/chaojijunquan/game-vfx-guide) dan [game-hit-feel-guide](https://github.com/chaojijunquan/game-hit-feel-guide) | MIT, `4824b62` dan `46bbbf3` | gelapkan latar sebelum menaikkan terang, warna bahaya dikhususkan, batas bagian nyaris putih, kelas naik lewat lapisan |
| [Justin-sky/game-feel-skill](https://github.com/Justin-sky/game-feel-skill), [caTTo1in/godot-six-layer-hitfeel](https://github.com/caTTo1in/godot-six-layer-hitfeel), [ch3aly-jpg/juice](https://github.com/ch3aly-jpg/juice) | MIT, `8312c58`, `6da4d91`, `aa5ba9e` | rasa kena sebagai enam bagian yang jatuh di frame yang sama, beku yang punya batas |
| [francosae/maneki-vfx](https://github.com/francosae/maneki-vfx), [LucaBiada/vfxagent](https://github.com/LucaBiada/vfxagent) | MIT, `38e2a71`, `2deebca` | periksa gambar diam dulu, lalu deretan geraknya |
| [profesorshader/shader-impact-frames](https://github.com/profesorshader/shader-impact-frames) | MIT, `f5dcc47` | warna tinta mengganti bidang, tidak menimpanya |
| [alejandrocastellanos/godot-3d-vfx](https://github.com/alejandrocastellanos/godot-3d-vfx), [sanghuynhxuan/webgl-game-skills](https://github.com/sanghuynhxuan/webgl-game-skills), [HaJH/unreal-graph-skills](https://github.com/HaJH/unreal-graph-skills), [tavlei/tavlei-fx](https://github.com/tavlei/tavlei-fx), [reeboolabs/reeboo-stylized-vfx-free](https://github.com/reeboolabs/reeboo-stylized-vfx-free) | MIT, `784ef4e`, `e50a7e2`, `d0a5cd3`, `8aef046`, `fddedf6` | susunan efek per mesin, sebagai pembanding tabel pemasangan |
| [JLKunakorn/roblox-glow-vfx](https://github.com/JLKunakorn/roblox-glow-vfx), [SnowSable/Roblox-VFX-Skill](https://github.com/SnowSable/Roblox-VFX-Skill), [aqui6615-oss/roblox-vfx-skills-grokED](https://github.com/aqui6615-oss/roblox-vfx-skills-grokED), [lurkar/just-add-z](https://github.com/lurkar/just-add-z) | MIT, `79036ec`, `f929073`, `c71db22`, `d1e12a9` | jebakan partikel, pembanding saja |
| [atomcut/soundexpert](https://github.com/atomcut/soundexpert) | MIT, `f08dfeb` | tiga lapisan dan satu pemegang bas, serangan tidak boleh terlambat lebih dari 20 ms |
| [00vchannel/video-edit-sound-director](https://github.com/00vchannel/video-edit-sound-director) | MIT, `760a964` | tarikan berhenti sebelum kena, musik turun sebentar lalu kembali, periksa mono |
| [lelouchsvg/fx-beta](https://github.com/lelouchsvg/fx-beta), [zhuxu317/game-sfx-skill](https://github.com/zhuxu317/game-sfx-skill), [matthewjschultz/mjs-claude-skill-mjsfx](https://github.com/matthewjschultz/mjs-claude-skill-mjsfx) | MIT, `c991997`, `7da7706`, `f0c1025` | ragam untuk yang berulang, titik sinkron per berkas |
| [kunitoki/sonic-skills](https://github.com/kunitoki/sonic-skills) | Unlicense, `8b6dcfe` | cara memeriksa sintesis |

### Dicocokkan dengan analisis orang lain

Dibaca 31 Desember 2026. "Satu sumber" berarti belum ada yang menguatkan, jadi dipakai sebagai titik awal saja.

| Pokok | Ukuran sendiri | Kata sumber | Dipakai |
| --- | --- | --- | --- |
| putih penuh | 1,5 sampai 8% layar di enam ledakan, tengahnya 5% | ringkasan panduan efek League of Legends: badan efek di nilai tengah, nilai tertinggi hanya untuk kilat utama ([VFX Apprentice](https://www.vfxapprentice.com/blog/10-league-of-legends-vfx-design-tips)) | cocok |
| gelap di dalam terang | bongkah dan celah gelap di pusat ledakan | Laura Legras menambah partikel gelap di dalam bola cahaya dan asap yang tampak menyala dari dalam ([80.lv](https://80.lv/articles/creating-league-of-legends-inspired-explosion-vfx-with-ue5)) | cocok |
| hitam putih, lalu buram pancar dan pecah warna | urutan itu ada di sedikitnya 4 klip | bedahan ultimate Jing Yuan oleh Kurie, artis VFX gim ([Zenn](https://zenn.dev/kurie/articles/e585b57e3a730a)) | cocok |
| mata sebagai pintu pindah adegan | di 3 klip | sumber yang sama | cocok |
| skala dari tangan raksasa yang lewat di depan kamera | di klip bos raksasa | sumber yang sama | cocok |
| guncangan ultimate disetel per bidikan | tidak diukur terpisah | Solon Li, pemimpin Kuro Games: kuat dan frekuensinya bisa disetel halus ([Unreal Engine](https://www.unrealengine.com/en-US/developer-interviews/exploring-the-post-apocalyptic-charm-of-asg-open-worlds-in-wuthering-waves)) | satu sumber resmi, dipakai di panggung |
| jeda antara ledakan dan susulannya | susulan pertama 0,2 sampai 0,6 detik | Ben Golus: anggap dua efek berurutan dengan satu tarikan napas di antaranya, bunyikan dengan mulut ([Real Time VFX](https://realtimevfx.com/t/are-there-any-experienced-vfx-artists-here-who-excel-at-timing/28575)) | cocok |
| dentuman rendah digeser | 0,6 sampai 0,7 detik sesudah gambar mulai | wawancara tim audio Wuthering Waves: efek rendah di puncak pertunjukan sengaja digeser sedikit supaya refrainnya punya ruang ([Game Grapes](https://www.163.com/dy/article/KL9DSI5N05268BP2.html)) | arahnya cocok, alasannya beda: mereka memberi tempat untuk lagu |
| lama berhenti saat kena | 0,05 sampai 0,10 detik | contoh Capcom 8, 12, 16 frame pada 60 fps, berarti 0,13 sampai 0,27 ([Capcom](https://game.capcom.com/cfn/sfv/column/131545?lang=en)). Tulisan perancang muda di GCORES 0,05 sampai 0,08 ([GCORES](https://www.gcores.com/articles/202329)) | **tidak sama.** Gim laga satu lawan satu berhenti lebih lama. Untuk aksi cepat pakai angka pendek |
| siapa yang bergetar saat berhenti | tidak diukur | Sakurai: terutama korban, mendatar di tanah, tegak di udara, makin kecil. Di Smash penyerangnya ikut sedikit ([Source Gaming](https://sourcegaming.info/2015/11/11/thoughts-on-hitstop-sakurais-famitsu-column-vol-490-1/)) | satu sumber, penulisnya pembuat gimnya sendiri |
| pembagian ancang, ledak, surut | reda 15 sampai 25% dari ultimate | 0,5 sampai 2 detik, 0,1 sampai 0,3, lalu 1 sampai 3 (GCORES, penulis yang sama) | satu sumber |
| derau berlapis | terlihat tiga ukuran | tiga derau yang sama pada skala 0,5, 1, dan 2 dikalikan, dari cara Diablo 3 ([JangaFX](https://jangafx.com/insights/diablo-3-vfx-experiments)) | cocok |
| langit ikut jadi bagian jurus | langitnya berganti di 5 klip | Kurie: langit khusus berawan berlapis yang bergerak. Tim Wuthering Waves membuat matahari dan bulan tampil bersama untuk dua tokohnya ([wawancara di Sohu](https://m.sohu.com/a/946752053_120712893)) | cocok |
| suara diturunkan sebelum yang terbesar | turun 5 sampai 9 dB dalam 0,2 detik di dua klip | Will Dunn: hampir semua unsur campuran dipudarkan selama pengisian tenaga, lalu dilepas. Ekor ledakan dibiarkan jalan walau gambarnya berpindah ([A Sound Effect](https://www.asoundeffect.com/star-wars-galactic-racer-game-audio)) | searah. Alat kita menurunkannya 10 dB ke atas |
| bidang hitam pekat di latar kosmos | gelap 16 sampai 36% layar di lima dari enam ledakan | Kurie tentang jurus Phoebe: pola angkasa dengan bidang hitam pekat untuk kontras ([Zenn](https://zenn.dev/kurie/articles/62049e2d3808b4)) | cocok |

Yang dibaca tapi tidak dipakai sebagai patokan: catatan tanpa nama di CSDN (kecepatan diacak 15 persen), karena penulisnya tidak bisa diperiksa.

## Panggung 3D

Mesin panggung, pose, kain, tempat, dan semua efeknya di `skills/efek/panggung/` ditulis untuk plugin ini. Yang dipakai dari luar:

| Sumber | Lisensi, versi | Cara dipakai |
| --- | --- | --- |
| [three.js](https://github.com/mrdoob/three.js) | MIT, 0.188.0 | pustaka gambar 3D, diambil browser dari jsDelivr. Tidak disertakan di repo |
| [@pixiv/three-vrm](https://github.com/pixiv/three-vrm) | MIT, 3.7.0 | membaca tokoh VRM, diambil dengan cara yang sama |
| Dua tokoh contoh VRoid Studio, dari [madjin/vrm-samples](https://github.com/madjin/vrm-samples) | CC0 menurut data di dalam berkasnya, `e16eb18` | diunduh saat `siapkan`, sidik jarinya dicocokkan. Pakaian, warna, dan senjatanya diganti di `mesin/tokoh.js` |

Tanpa lisensi, jadi hanya dipelajari idenya dan tidak disalin: TheAstrayDev/rig-motion-skill, geamgoodgg-netizen/roblox-vfx-artist-skill, guiguiyan930-source/game-skill-vfx-production, jaatboy09030/create_skills-by-jaat, jifeng-2025/game-development-skills, ogomez92/genny, pixelruler/roblox-developer-skills, dan subhamde25/sound-designer-skill.

Sumber lain: WCAG 2.3.1 untuk batas kilat, dokumentasi Roblox tentang partikel dan flipbook, dan bahan umum tentang impact frame di animasi Jepang. `gamevfxdb.com` hanya disebut sebagai tempat melihat contoh.

## Ditinggalkan

- **1nird/roblox-vfx-v2** dan **SyphoDev-yt/roblox-ai-skills**: lisensinya buatan sendiri dan membatasi pemakaian ulang.
- **adnvli/roblox-cinematic-animation**: AGPL, tidak dicampur ke repo MIT.
- Semua langkah yang wajib menangkap layar, dan perintah pembuat tekstur dengan AI gambar.
- **6afe/claude-code-game-audio**, **gmtr244/cinematic-sound-skill**, **YakirLove/game-audio-free**, **dannyjpwilliams/ui-sound-design-skill** (semuanya MIT): hanya dilihat daftar isinya.

## Ditulis sendiri

- `bedah_klip.py`: potongan, kilat, gerak, pita suara, dan lubang sebelum hantaman dari satu video. Tidak ada kandidat yang mengukur gambar dan suara bersama.
- `lukis_vfx.py`: empat belas jenis bahan efek dari rumus, termasuk kosakata tinta dan lembar 4×4, dengan pemeriksaan petak dan kilat.
- `pratinjau_vfx.py`: video kasar dan lembar frame dari `ketukan.json`, dengan ukuran terang sebelum puncak dan kilat per detik.
- `racik_sfx.py`: suara jurus berlapis untuk delapan unsur, dengan basnya menunggu sampai gambar tintanya selesai.
- `racik_adegan.py`: musik orisinal, efek besar, dan campurannya di satu kisi ketukan. Semua alat musiknya bunyi dari rumus, tanpa rekaman atau contoh suara orang.
- `megah.js`, `kosmos.js`, dan `hiasan.js` di panggung: ledakan bervolume, tiang yang patah, gerbang, planet, meteor, kristal, dan sosok raksasa. Bentuknya buatan sendiri.
- `rakit_sfx.py`: trek pandu dari `ketukan.json`, supaya waktu suara dan gambar bisa dicoba sebelum mencari rekaman.
- Lembar ketukan sebagai kontrak antara VFX dan SFX, dan cara menilai efek tanpa merekam layar.
