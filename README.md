# Aetheria Council

![Peta delapan tim mengelilingi satu meja: studio game, efek, desain, musik, pasar, komunitas, riset, dan ekonomi](plugins/aetheria-council/assets/peta.png)

87 skill dan delapan tim ahli untuk [Claude Code](https://claude.com/claude-code), dibuat supaya irit limit, ditambah mode belajar.

- **Satu pekerjaan, satu skill.** 75 skill seperti `studio-bos`, `desain-poster`, atau `riset-sidang` mengerjakan satu hal sampai selesai, dengan langkah, contoh jadi yang angkanya dihitung, kesalahan yang sering, dan ukuran lulusnya. [Lihat semua skill](plugins/aetheria-council/README.md#semua-skill).
- **Pekerjaan besar, satu tim.** 49 peran di delapan tim. Satu agent satu pekerjaan, lalu ada penilai yang meluluskan atau mengembalikan revisi. Sesi yang kamu ajak bicara jadi produsernya.

*87 skills and eight agent teams for Claude Code: game studio, cinematic VFX and SFX, design (graphic, web, motion, engine-neutral 3D for games), music, events and community, academic research, economics, and market analysis, plus a tutor mode for all of them. Everything is written in Indonesian. The answers come in whatever language you use.*

| Tim | Perintah | Untuk apa | Peran |
| --- | --- | --- | --- |
| Studio game | `/aetheria-council:studio` | ide, sistem, level, UI, uji, rilis. Roblox, Godot, Unity, Unreal, web | 9 |
| Efek | `/aetheria-council:efek` | VFX dan SFX dari hit, kombo, dan skill sampai ultimate, panggung 3D, membedah dan menyandingkan klip contoh | 4 |
| Desain | `/aetheria-council:desain` | logo, poster, feed, slide, web, video grafis, aset dan karakter 3D untuk game | 7 |
| Musik | `/aetheria-council:musik` | lirik, melodi, ciri vokal, mix, map osu! | 5 |
| Komunitas | `/aetheria-council:komunitas` | proposal acara, sponsor, konten, server Discord | 4 |
| Riset | `/aetheria-council:riset` | skripsi, artikel, audit sumber dan catatan kaki, latihan sidang | 7 |
| Ekonomi | `/aetheria-council:ekonomi` | makro, mikro, dagang dan kurs, membaca data dan berita, membedah kebijakan | 5 |
| Analisis | `/aetheria-council:analisis` | kripto, saham, valuasi, investasi, grafik, uji strategi, buku prediksi | 8 |

Mau diajari sampai bisa sendiri? Pakai [`/aetheria-council:belajar`](#belajar). Semua tim memakai aturan [anti kesan AI](#tidak-boleh-terasa-buatan-ai) yang sama.

## Pasang

Di terminal (Windows: PowerShell):

```text
claude plugin marketplace add Zamzania/Aetheria-Council
claude plugin install aetheria-council@aetheria
```

Atau di dalam Claude Code:

```text
/plugin marketplace add Zamzania/Aetheria-Council
/plugin install aetheria-council@aetheria
```

Di Claude Code 2.1.275 ke atas, satu baris juga cukup: `/plugin install aetheria-council --marketplace Zamzania/Aetheria-Council`.

Buka sesi baru, ketik `/aetheria`. Semua skillnya muncul di daftar, dan mengetik `/aetheria-council:riset` menyaringnya ke satu tim.

### Kalau dulu memasang versi zip

Pindahkan folder lamanya supaya tidak ada dua salinan. Di PowerShell:

```powershell
Move-Item "$HOME\.claude\skills\aetheria-council" "$HOME\Documents\aetheria-council-lama"
```

### Memperbarui

```text
claude plugin marketplace update aetheria
claude plugin update aetheria-council@aetheria
```

Lalu buka sesi baru.

**Supaya memperbarui sendiri:** buka Claude Code di terminal, ketik `/plugin`, pindah ke tab **Marketplaces** dengan tombol Tab, pilih `aetheria`, lalu nyalakan auto-update. Marketplace buatan sendiri memang mati dari bawaannya. Sesudah itu versi baru diambil setiap sesi dimulai, dan dipakai paling lambat di sesi berikutnya. Terminal, aplikasi desktop, dan VS Code di komputer yang sama membaca pengaturan yang sama. Langkah ini dibaca dari [dokumentasi Claude Code](https://code.claude.com/docs/en/discover-plugins), 30 Desember 2026.

## Pakai

Satu pekerjaan:

```text
/aetheria-council:studio-bos boss kapal hantu untuk 4 pemain
/aetheria-council:efek-ultimate peniup kaca, 6 detik, untuk gim aksi
/aetheria-council:efek-panggung-3d tangkisan pedang, kameranya kayak di klip.mp4
/aetheria-council:efek-ketukan sinematikku sudah bagus tapi kurang megah
/aetheria-council:desain-logo bengkel sepeda di kolong jembatan
/aetheria-council:musik-lirik bait dua-ku cuma mengulang bait satu
/aetheria-council:riset-sidang sidang Kamis, aku takut soal metode
/aetheria-council:ekonomi-kurs kenapa rupiah melemah enam bulan ini?
/aetheria-council:analisis-valuasi jaringan klinik ini, harga 28 ribu
```

Satu tim, atau biar dipilihkan:

```text
/aetheria-council:council buatkan boss kedua untuk game-ku
/aetheria-council:efek ultimate pedang bulan, contohnya klip.mp4
/aetheria-council:desain langsung poster diskusi publik ukuran A3
/aetheria-council:desain 3d lentera besi tua, untuk game di Godot
/aetheria-council:musik vokal cari ciri suaraku dari tiga rekaman ini
/aetheria-council:riset audit catatan kaki skripsi versi terbaru
/aetheria-council:studio ide game tentang penjaga mercusuar
/aetheria-council:manusiawi rapikan proposal.md, jangan ubah angkanya
/aetheria-council:ekonomi kebijakan kenapa harga beras naik padahal panen bagus?
/aetheria-council:analisis perusahaan bedah laporan keuangan ini, labanya sungguhan atau tidak
/aetheria-council:analisis strategi uji aturan ini, hasilnya ada di hasil.csv
/aetheria-council:belajar ajarin aku ekonomi mikro dari nol
```

Perintah `council` memilih tim atau skillnya sendiri. Tidak harus pakai perintah: "pakai tim musik buat perbaiki lirik ini" juga jalan. Kalau berhenti di tengah, buka sesi baru dan tulis "lanjut council".

### Mode

Semua agent memakai limit paket yang sama dengan sesi utama.

- **langsung**: tanpa agent, untuk kerja kecil.
- **hemat**: bawaan. Satu pembuat dan satu penilai.
- **biasa**: paling banyak 4 agent, untuk hasil yang sulit dibatalkan seperti rilis atau naskah yang diserahkan.
- **lengkap**: semua peran, hanya kalau kamu minta.

## Belajar

`/aetheria-council:belajar`, atau cukup bilang "ajarin aku ..." lewat `council`. Bisa untuk topik tim mana pun, dan untuk topik lain dengan sumber yang dicari saat itu.

| Kamu bilang | Yang terjadi |
| --- | --- |
| "apa itu inflasi inti?" | dijelaskan langsung sampai jelas, tanpa diuji dulu |
| "ajarin aku baca laporan keuangan dari nol" | satu soal kecil untuk tahu mulai dari mana, lalu selangkah demi selangkah, dengan bantuan yang makin sedikit |
| "kasih soal kurs, ujianku Jumat" | soal, dinilai, dan yang salah gambaran dibereskan dulu |
| "lanjut belajar" | mengulang yang jatuh tempo, lalu materi berikutnya |

Caranya mengikuti penelitian: mengingat dan mengulang berjeda, petunjuk bertahap dan bukan jawaban jadi, dan tidak ada "gaya belajar". Kalau kamu mau jawabannya langsung, bilang saja. Kemajuannya disimpan di `Documents/Aetheria_Council/belajar/`, di komputermu.

## Ekonomi dan pasar

- Kartunya menyimpan cara berpikir, rumus, dan tempat mengambil data. Angka yang berubah, seperti suku bunga, tarif pajak, dan aturan bursa, dibuka saat dipakai.
- Hal yang diperdebatkan ditulis sebagai perdebatan. Smart Money Concept, misalnya, dijelaskan beserta hasil uji yang sejauh ini lemah.
- Tiga alat hitung baru: `kurva.py` (permintaan, penawaran, pajak, batas harga, monopoli, beserta grafiknya), `nilai_saham.py` (DCF, DCF terbalik, mutu laba), dan `uji_strategi.py` (harapan sesudah biaya, Sharpe yang dikoreksi menurut banyaknya percobaan, banding dengan masuk acak).
- Tidak ada ajakan beli atau jual, tidak ada order, dan tidak ada pertanyaan soal jumlah asetmu.

## Tidak boleh terasa buatan AI

Hasil terasa "AI generated" kalau ia bisa dibuat untuk siapa saja. Jadi yang dituntut keputusan yang hanya cocok untuk proyekmu, bukan bumbu supaya terlihat manusia.

| Bidang | Contoh yang ditolak |
| --- | --- |
| Tulisan dan riset | "bukan sekadar X, melainkan Y", sumber tanpa nama, klaim penting tanpa fakta, irama kalimat yang rata |
| Desain | gradien ungu dengan tiga kartu sama besar, dan pelariannya: krem dengan serif dan terakota |
| 3D | segitiga rapat merata, cahaya tergambar di tekstur, jari menyatu, sisi belakang kosong |
| VFX dan SFX | bola membesar lalu memudar, semuanya menyala, "whoosh" dan "boom" di setiap gerak |
| Musik dan lirik | tumpukan kata abstrak, bait yang sembuh dengan rapi, reff yang bisa pindah ke lagu lain |
| Game | daftar fitur genre, tokoh yang semuanya fasih, UI seperti dasbor kantor |

- **Larangan** tidak bisa ditawar: fakta atau kutipan karangan, sisa obrolan, bagian yang rusak, dan kemanusiaan palsu seperti salah ketik yang disengaja.
- **Kebiasaan** boleh kalau alasannya datang dari brief atau seleramu. Tiga tanpa alasan berarti dikerjakan ulang.
- Penilai tim bisa mengembalikan hasil hanya karena ini.
- Saat merapikan teks, angka, kutipan, sitasi, dan tingkat kepastian dijaga, dan `jaga_isi.py` mengeceknya.

Untuk hasil yang sudah ada: `/aetheria-council:manusiawi cek poster.png` atau `rapikan caption.md`. Supaya nadanya nadamu, sebut folder contoh karyamu di profil.

Aturan ini tidak menjanjikan lolos alat pendeteksi AI, dan tidak dipakai untuk menyembunyikan pemakaian AI di tempat yang mewajibkan pengakuan. Sumber dan pengukurannya ada di [asal-usul/manusiawi.md](plugins/aetheria-council/asal-usul/manusiawi.md).

## Hemat

Yang diirit kerja di belakang layar. Jawaban untukmu tetap kalimat utuh.

| | Versi pertama | Sekarang |
| --- | --- | --- |
| Beban di sesi yang tidak memakainya | 12.200 token | 1.300 token |
| Sistem baru di game | 1.171 | 614 (turun 48%) |
| Skill ultimate, gambar dan suara | 968 | 632 (turun 35%) |
| Revisi bab skripsi | 1.083 | 708 (turun 35%) |
| Laporan pasar lengkap | 731 | 510 (turun 30%) |
| Poster | 487 | 482 (turun 1%) |

Baris misi adalah **taksiran** dalam ribu token setara, dengan mode bawaan masing-masing versi, dan bukan hasil menjalankannya. Sebagian besar turunnya datang dari tim yang lebih kecil. Dengan mode yang sama persis, turunnya 0% sampai 27%. Naskah yang akan diserahkan memakai mode `biasa`, jadi turunnya hanya sekitar 6%, karena di sana mutu yang diutamakan. Cara hitungnya ada di [asal-usul/hemat.md](plugins/aetheria-council/asal-usul/hemat.md).

Yang membuatnya irit:

- Dari 87 skill, hanya satu yang deskripsinya terbaca di setiap sesi. Sisanya dibaca waktu dipanggil, sekitar 1.300 sampai 2.800 token per skill.
- `claude plugin details aetheria-council` menulis sekitar 3.350 token, karena ia menjumlah semua deskripsi, termasuk yang tidak dimuat. Yang benar-benar masuk sesi kelihatan lewat `/context`.
- Skill satu pekerjaan berjalan tanpa agent sama sekali.
- Agent dipakai hanya kalau perlu mata kedua atau kerjanya panjang. Agent baru selalu mulai dari sekitar 10 ribu token.
- Berkas panjang dibaca model kecil, dan aturan pentingnya dikutip persis.
- Aturan proyekmu diringkas sekali, lalu dipakai lagi di misi berikutnya.
- Revisi dikirim ke agent yang sama, dan penilai hanya memeriksa yang berubah.
- Riset pengecualian: modelnya mengikuti sesi utama dan berpikirnya selalu maksimal. Yang diirit cuma bacaan berulang.

Yang bisa kamu lakukan sendiri:

- Satu misi satu sesi. Percakapan lama dibaca ulang di setiap langkah.
- Matikan plugin dan konektor yang jarang dipakai. Lihat isinya lewat `/context`, dan pemakaiannya lewat `/usage`.
- Kalau memakai [ponytail](https://github.com/DietrichGebert/ponytail), aturannya ikut masuk ke tiap agent. Batasi ke agent yang menulis kode, di `~/.claude/settings.json`:

  ```json
  {
    "env": {
      "PONYTAIL_SUBAGENT_MATCHER": "^(?!aetheria-council:(pembaca|pengumpul|penilai|peneliti|pemeriksa)$)"
    }
  }
  ```

## Profil

`/aetheria-council:profil` membuat `Documents/Aetheria_Council/profil.md` di komputermu: panggilan, nada bahasa, folder aturan proyek, selera, izin alat. Di sebelahnya, tim menulis `pelajaran.md`, paling panjang 30 baris, berisi yang pernah kamu tolak dan jebakan yang sudah ketemu, supaya tidak terulang. Boleh kamu ubah atau hapus. Keduanya tidak ikut ke repo. Isinya kesukaan, bukan izin. Upload, belanja, mengirim pesan, menghapus, dan memasang program tetap ditanyakan.

Bawaannya, tim tidak merekam layar dan tidak membuat mesh atau gambar dengan AI. Keduanya bisa dinyalakan di profil. Untuk alat Roblox Studio, hapus juga nama alatnya dari baris `disallowedTools` di `agents/editor.md`.

## Yang jalan di komputermu

- Tidak ada hook, server MCP, atau program latar.
- Agent menjalankan skrip Python di `skills/*/alat/`. Skripnya membaca berkas yang kamu tunjuk, menulis ke folder kerja, dan tidak menghapus apa pun.
- `verify_references.py` dan `check_retractions.py` memakai internet, ke `api.crossref.org` dan `api.openalex.org`. Yang dikirim teks entri daftar pustaka dan DOI-nya. Isi naskahmu tidak.
- `panggung_3d.py siapkan` mengunduh dua tokoh contoh dari `raw.githubusercontent.com` dan mencocokkan sidik jarinya. Halaman panggungnya mengambil three.js dan three-vrm dari `cdn.jsdelivr.net` dengan versi yang dikunci. Tidak ada yang dikirim ke luar. Halamannya hanya dilayani untuk komputermu sendiri.
- Alat video dan audio butuh [ffmpeg](https://ffmpeg.org) (`winget install Gyan.FFmpeg`). Alat efek dan musik butuh numpy, dan yang menggambar butuh Pillow. Kalau ada [uv](https://docs.astral.sh/uv/), numpy tidak perlu dipasang ke komputer.

### Kunci tambahan

Agent `editor` tidak diberi alat rekam layar, pembuat mesh, upload, dan simpan proyek dari MCP Roblox Studio (`roblox-studio` atau `Roblox_Studio`). Agent `pengumpul` tidak diberi perintah berbayar CoinMarketCap dan konektor CoinDesk. Lima kelas lainnya tidak diberi alat MCP sama sekali, dan semua yang menilai tidak bisa menyunting. Supaya kuncinya berlaku juga di sesi utama, tambahkan ke `~/.claude/settings.json`:

```json
{
  "permissions": {
    "deny": [
      "mcp__roblox-studio__screen_capture",
      "mcp__roblox-studio__video_capture",
      "mcp__roblox-studio__generate_mesh"
    ]
  }
}
```

## Dari mana ilmunya

Lebih dari 200 skill dan plugin publik dilihat, yang terbaik dibaca, lalu pengetahuannya digabung dan ditulis ulang. Catatan per tim ada di [asal-usul](plugins/aetheria-council/asal-usul/README.md): apa yang diambil, diubah, ditinggalkan, dan kenapa. Terima kasih untuk semua pembuatnya.

Yang dibuat khusus di sini karena tidak ada kandidatnya: pembedah klip yang mengukur gambar dan suara sekaligus, panggung 3D yang bisa disandingkan dengan klip contoh, pelukis bahan efek, video pratinjau dan peracik suara jurus dari satu lembar ketukan, pemeriksa GLB per mesin game, pengukur mix dan vokal, pencocok catatan kaki Chicago dengan daftar pustaka, penjaga isi saat teks dirapikan, buku prediksi yang dinilai dari data, dan pembanding aturan trading dengan masuk acak.

### Tambahan yang bisa dipasang sendiri

Tidak disertakan dan belum dicoba di sini: [rtk](https://github.com/rtk-ai/rtk) (`winget install rtk-ai.rtk`) untuk memendekkan keluaran terminal, [claude-context-optimizer](https://github.com/egorfedorov/claude-context-optimizer) untuk melihat ke mana token pergi, [la-sfx-skill](https://github.com/latentastronaut/la-sfx-skill) untuk sintesis suara, [skills-for-makers](https://github.com/Babinci/skills-for-makers) untuk cek mix, dan `ui_device_check` dari [roblox-skills](https://github.com/RoDesignerAI/roblox-skills) untuk layar HP di Studio.

## Belum diuji

Ditulis jujur supaya kamu tahu bagian mana yang masih perlu mata dan telinga:

- Skripnya diuji di Linux, belum di Windows.
- Belum ada tim atau skill satu pekerjaan yang dijalankan sampai selesai di Claude Code. Yang sudah dicek: plugin terpasang, semua agent dan skill terbaca, dan semua rujukan berkas ada. Karena itu angka hemat per misi di atas masih taksiran.
- Di mode hemat, sebagian peran dirangkap sesi utama. Mutunya terhadap tim besar belum dibandingkan. Kalau hasilnya kurang, minta mode `biasa`.
- Contoh jadi di 75 skill satu pekerjaan memakai cerita dan data karangan, kecuali disebut sumbernya. Angkanya dihitung ulang, tetapi belum dibandingkan dengan hasil proyek sungguhan.
- Kartu Roblox, Godot, Unity, dan Unreal ditulis dari bacaan, dan tiga yang terakhir dicocokkan dengan dokumentasi resminya. `cek_glb.py` diuji dengan ekspor Blender 5.3 dan berkas rusak buatan sendiri, belum dengan impor di mesin game.
- Kartu suara, `racik_sfx.py`, `racik_adegan.py`, dan `ukur_audio.py` bersandar pada pengukuran. Tidak ada yang mendengar hasilnya.
- Panggung 3D dijalankan di Chromium di Linux tanpa kartu grafis, dengan pustaka dari folder lokal. Belum dibuka di Windows, dan pengambilan pustaka dari jsDelivr belum dicoba dari sini. Belum ada jurus yang dibangun sampai jadi di mesin game lalu dibandingkan dengan panggungnya, dan belum ada yang memainkannya.
- Audit naskah diuji dengan berkas Word dari Pandoc dan LibreOffice, belum dengan skripsi sungguhan dari Microsoft Word.
- Pencarian ke Crossref dan OpenAlex diuji dengan jawaban tiruan.
- Pola bahasa diukur pada teks dua model Claude dan tulisan orang yang bukan akademik. Salah tuduh di naskah skripsi belum terukur.
- Kartu 3D, efek, musik, dan game untuk kesan mesin ditulis dari bacaan dan belum dinilai mata atau telinga orang.
- Kartu ekonomi dan pasar ditulis dari bacaan, dan contoh hitungnya dijalankan. Belum diperiksa ekonom, akuntan, atau analis berizin. Halaman Bank Indonesia, BEI, dan Direktorat Jenderal Pajak menolak dibuka dari sini, jadi kartunya menunjuk ke sana tanpa menyalin angkanya.
- Mode belajar belum dicoba oleh pelajar sungguhan.

Ketemu yang salah? Buka [issue](https://github.com/Zamzania/Aetheria-Council/issues).

## Mengubah dan menguji

Tiap skill satu berkas `SKILL.md` di `plugins/aetheria-council/skills/`, tiap peran satu berkas teks di `peran/`, dan kelas agentnya di `agents/`. Skill baru untuk satu pekerjaan diberi nama `<tim>-<nama>`, memuat lima bagian yang sama, lalu didaftarkan di skill timnya, di `council`, dan di README plugin. Sesudah mengubah:

```text
uv run --no-project --with numpy --with pillow python -m unittest discover tests
claude plugin validate plugins/aetheria-council
```

`tests/test_susunan.py` menjaga aturan bersama, kunci alat, isi tiap skill, daftar skill di semua tempat, dan rujukan berkas, dan menolak perubahan yang membuat beban diamnya lewat 1.500 token. `tests/ukur_token.py` membandingkan pemakaian dengan versi lain.

## Lisensi

[MIT](LICENSE). Bagian yang diadaptasi dari proyek lain tetap memakai lisensinya masing-masing: [LISENSI-PIHAK-KETIGA.md](plugins/aetheria-council/LISENSI-PIHAK-KETIGA.md).

Analisis ekonomi dan pasar di sini informasi, bukan nasihat keuangan. Untuk karya akademik, aturan kampusmu soal bantuan AI yang berlaku.
