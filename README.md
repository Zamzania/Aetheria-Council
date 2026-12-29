# Aetheria Council

Tujuh tim agent untuk [Claude Code](https://claude.com/claude-code). Satu agent satu pekerjaan, lalu ada penilai yang meluluskan atau mengembalikan revisi. Sesi yang kamu ajak bicara jadi produsernya.

*Seven agent teams for Claude Code: game studio, cinematic VFX and SFX, design (graphic, UI, motion, engine-neutral 3D for games), music, events and community, academic research, and market analysis. Everything is written in Indonesian. The teams answer in whatever language you use.*

| Tim | Perintah | Untuk apa | Agent |
| --- | --- | --- | --- |
| Studio game | `/aetheria-council:studio` | ide, sistem, level, UI, uji, rilis. Roblox, Godot, Unity, Unreal, web | 9 |
| Efek | `/aetheria-council:efek` | VFX dan SFX sinematik, membedah klip contoh | 4 |
| Desain | `/aetheria-council:desain` | logo, poster, feed, slide, web, video grafis, aset dan karakter 3D untuk game | 7 |
| Musik | `/aetheria-council:musik` | lirik, melodi, ciri vokal, mix, map osu! | 5 |
| Komunitas | `/aetheria-council:komunitas` | proposal acara, sponsor, konten, server Discord | 4 |
| Riset | `/aetheria-council:riset` | skripsi, artikel, audit sumber dan catatan kaki, latihan sidang | 7 |
| Analisis | `/aetheria-council:analisis` | kripto dan saham dari beberapa sudut, buku prediksi | 6 |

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

Buka sesi baru, ketik `/aetheria`. Delapan perintah akan muncul.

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

Lalu buka sesi baru atau jalankan `/reload-plugins`. Pembaruan otomatis bisa dinyalakan di `/plugin`, bagian Marketplaces.

## Pakai

```text
/aetheria-council:efek ultimate pedang bulan, contohnya klip.mp4
/aetheria-council:desain hemat poster diskusi publik ukuran A3
/aetheria-council:desain 3d lentera besi tua, untuk game di Godot
/aetheria-council:musik vokal cari ciri suaraku dari tiga rekaman ini
/aetheria-council:riset audit catatan kaki skripsi versi terbaru
/aetheria-council:studio ide game tentang penjaga mercusuar
```

Tidak harus pakai perintah. "Pakai tim musik buat perbaiki lirik ini" juga jalan. Kalau berhenti di tengah, tulis "lanjut council".

### Mode

Semua agent memakai limit paket yang sama dengan sesi utama.

- **hemat**: paling banyak 3 agent. Mulai dari sini.
- **biasa**: bawaan, hanya peran yang dibutuhkan.
- **lengkap**: semua peran, untuk misi besar.

Terpasang tetapi tidak dipakai, plugin ini menambah sekitar 1.700 token ke tiap sesi. Kartu referensi baru dibaca saat tugasnya butuh.

## Profil

`/aetheria-council:profil` membuat `Documents/Aetheria_Council/profil.md` di komputermu: panggilan, nada bahasa, folder aturan proyek, selera, izin alat. Berkas ini tidak ikut ke repo. Isinya kesukaan, bukan izin. Upload, belanja, mengirim pesan, menghapus, dan memasang program tetap ditanyakan.

Bawaannya, tim tidak merekam layar dan tidak membuat mesh atau gambar dengan AI. Keduanya bisa dinyalakan di profil. Untuk alat Roblox Studio, hapus juga nama alatnya dari baris `disallowedTools` di `agents/`.

## Yang jalan di komputermu

- Tidak ada hook, server MCP, atau program latar.
- Agent menjalankan skrip Python di `skills/*/alat/`. Skripnya membaca berkas yang kamu tunjuk, menulis ke folder kerja, dan tidak menghapus apa pun.
- Hanya `verify_references.py` dan `check_retractions.py` yang memakai internet, ke `api.crossref.org` dan `api.openalex.org`. Yang dikirim teks entri daftar pustaka dan DOI-nya. Isi naskahmu tidak.
- Alat video dan audio butuh [ffmpeg](https://ffmpeg.org) (`winget install Gyan.FFmpeg`). Alat efek dan musik butuh numpy. Kalau ada [uv](https://docs.astral.sh/uv/), numpy tidak perlu dipasang ke komputer.

### Kunci tambahan

Agent game dan efek tidak diberi alat rekam layar, pembuat mesh, upload, dan simpan proyek dari MCP Roblox Studio (`roblox-studio` atau `Roblox_Studio`). Agent analisis tidak diberi perintah berbayar CoinMarketCap dan konektor CoinDesk. Supaya kuncinya berlaku juga di sesi utama, tambahkan ke `~/.claude/settings.json`:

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

Sekitar 70 skill dan plugin publik dilihat, yang terbaik dibaca, lalu pengetahuannya digabung dan ditulis ulang. Catatan per tim ada di [asal-usul](plugins/aetheria-council/asal-usul/README.md): apa yang diambil, diubah, ditinggalkan, dan kenapa. Terima kasih untuk semua pembuatnya.

Yang dibuat khusus di sini karena tidak ada kandidatnya: pembedah klip yang mengukur gambar dan suara sekaligus, trek pandu suara dari lembar ketukan, pemeriksa GLB per mesin game, pengukur mix dan vokal, pencocok catatan kaki Chicago dengan daftar pustaka, dan buku prediksi yang dinilai dari data.

### Tambahan yang bisa dipasang sendiri

Tidak disertakan dan belum dicoba di sini: [la-sfx-skill](https://github.com/latentastronaut/la-sfx-skill) untuk sintesis suara, [skills-for-makers](https://github.com/Babinci/skills-for-makers) untuk cek mix, dan `ui_device_check` dari [roblox-skills](https://github.com/RoDesignerAI/roblox-skills) untuk layar HP di Studio.

## Belum diuji

Ditulis jujur supaya kamu tahu bagian mana yang masih perlu mata dan telinga:

- Skripnya diuji di Linux, belum di Windows.
- Belum ada tim yang dijalankan sampai selesai di Claude Code. Yang sudah dicek: plugin terpasang, semua agent dan skill terbaca, dan semua rujukan berkas ada.
- Kartu Roblox, Godot, Unity, dan Unreal ditulis dari bacaan. `cek_glb.py` diuji dengan ekspor Blender 5.3 dan berkas rusak buatan sendiri, belum dengan impor di mesin game.
- Kartu suara dan `ukur_audio.py` bersandar pada pengukuran. Tidak ada yang mendengar hasilnya.
- Audit naskah diuji dengan berkas Word dari Pandoc dan LibreOffice, belum dengan skripsi sungguhan dari Microsoft Word.
- Pencarian ke Crossref dan OpenAlex diuji dengan jawaban tiruan.

Ketemu yang salah? Buka [issue](https://github.com/Zamzania/Aetheria-Council/issues).

## Mengubah dan menguji

Setiap agent satu berkas teks di `plugins/aetheria-council/agents/`. Sesudah mengubah:

```text
uv run --no-project --with numpy --with pillow python -m unittest discover tests
claude plugin validate plugins/aetheria-council
```

Uji di `tests/test_susunan.py` menjaga supaya aturan bersama tetap sama di semua agent dan tidak ada rujukan yang putus.

## Lisensi

[MIT](LICENSE). Bagian yang diadaptasi dari proyek lain tetap memakai lisensinya masing-masing: [LISENSI-PIHAK-KETIGA.md](plugins/aetheria-council/LISENSI-PIHAK-KETIGA.md).

Analisis pasar di sini informasi, bukan nasihat keuangan. Untuk karya akademik, aturan kampusmu soal bantuan AI yang berlaku.
