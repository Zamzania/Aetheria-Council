---
name: manusiawi
description: "Memeriksa atau merapikan hasil yang terasa dibuat AI: tulisan, riset, desain, aset 3D, VFX, SFX, musik, lirik, atau game."
argument-hint: "[cek|rapikan] berkas atau teksnya"
disable-model-invocation: true
---

# Manusiawi

Permintaan: $ARGUMENTS

Untuk hasil yang sudah ada. Kalau hasilnya belum ada, tim biasa sudah memakai aturan yang sama. `{akar}` berarti `${CLAUDE_PLUGIN_ROOT}`.

1. Baca `{akar}/skills/manusiawi/referensi/inti.md`, lalu satu kartu bidangnya di folder yang sama:

   | Hasil | Kartu |
   | --- | --- |
   | naskah, skripsi, proposal, caption, berita, analisis pasar | `tulisan.md` |
   | poster, logo, web, slide, gambar, video grafis | `visual.md` |
   | model, karakter, lingkungan | `3d.md` |
   | efek, kamera, suara game | `efek.md` |
   | lirik, melodi, aransemen, rekaman | `musik.md` |
   | rancangan game, dialog, misi, UI dalam game, kode | `game.md` |

2. Baca profil kalau ada. Contoh karya pengguna dan seleranya menang atas kartu mana pun.
3. **cek**: sebut paling banyak lima tempat, masing-masing dengan letak, kenapa terasa mesin, dan gantinya. Jangan mengubah berkas.
   **rapikan**, dan kalau tidak disebut: kerjakan di salinan. Isinya dijaga menurut bagian 5 `inti.md`.
4. Untuk teks, jalankan `periksa_gaya.py` sebelum mulai dan `jaga_isi.py` sesudah selesai. Perintahnya ada di `tulisan.md`.
5. Tutup dengan hasilnya, paling banyak tiga perubahan yang mengubah kesan, dan hal yang harus diisi pengguna sendiri. Kalau sudah bagus, bilang sudah bagus dan jangan diubah.
