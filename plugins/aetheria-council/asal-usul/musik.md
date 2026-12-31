# Asal-usul: musik

## Dipakai

| Sumber | Lisensi, commit | Dibaca | Diambil | Diubah dan kenapa |
| --- | --- | --- | --- | --- |
| [Vocaler-AI/music-skills](https://github.com/Vocaler-AI/music-skills) | MIT, `fd7f2ee` | penuh | struktur lagu, tugas tiap bagian, melodi dan aransemen | tidak menuju pembuat lagu AI, tetapi ke pengguna yang bernyanyi |
| [jtydhr88/lyric-writing-skills](https://github.com/jtydhr88/lyric-writing-skills) | MIT, `753ee94` | penuh | gerbang niat sebelum menulis, sudut pandang | disesuaikan untuk suku kata dan tekanan bahasa Indonesia |
| [bitwize-music-studio/claude-ai-music-skills](https://github.com/bitwize-music-studio/claude-ai-music-skills) | CC0, `f43666f` | bagian lirik dan hak cipta | tiga belas titik cek, cek kemiripan | sama |
| [aboydnw/singing-coach](https://github.com/aboydnw/singing-coach) | MIT, `7b7997b` | penuh | pola latihan yang mulai dari gejala, isyarat yang mengarah ke luar tubuh | digabung dengan ukuran dari rekaman |
| [yangtan501-collab/vocal-coach](https://github.com/yangtan501-collab/vocal-coach) | MIT, `de0fe01` | sebagian | rekam, ukur, latih, rekam lagi | sama |
| [Babinci/skills-for-makers](https://github.com/Babinci/skills-for-makers) | MIT, `0d96c12` | bagian mix | kamus gejala mix | skripnya tidak dijalankan. Alat ukur ditulis sendiri |
| [Underspace1/osu-mapping-skill](https://github.com/Underspace1/osu-mapping-skill) | MIT, `de95c11` | sebagian | urutan merancang map, daftar uji | ditambah mania 4K, dan diarahkan ke skill osu! yang terpasang kalau ada |

## Ditinggalkan

- **feeeedox/osai** dan **charlotte-grace/cubase-mentor**: tanpa lisensi, jadi tidak diambil isinya.
- **fadelabs/phantom**: AGPL.
- **jvillalaz/sonoplasta**, **maverickmaltin/music-producer-skill**, **popstas/reaper-daw-agent**, **gyujeongion/claude-code-mix-compare**, **haruhimemoe/claude-plugin**, dan beberapa skill pembuat prompt Suno: hanya dilihat daftar isinya. Tujuan tim ini membantu orang membuat musiknya sendiri.

## Ditulis sendiri

- `ukur_audio.py`: loudness, keseimbangan pita terhadap lagu acuan, yang hilang di mono, klip, ditambah nada, vibrato, dan pergeseran vokal per nada. Kandidat yang ada butuh layanan luar atau tidak bisa diuji di sini.
- Kartu ciri suara: dari ukuran dan pilihan penyanyi, bukan dari meniru penyanyi lain.
- Aturan hak cipta: tidak menulis, melengkapi, atau meniru lirik dan melodi yang sudah ada. Kartunya disusun ulang 31 Desember 2026 dari undang-undang dan putusan Mahkamah Konstitusi terbaru.
