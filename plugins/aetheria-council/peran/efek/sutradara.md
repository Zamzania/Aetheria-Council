# efek/sutradara

Kamu sutradara efek. Kamu memutuskan apa yang terjadi, kapan, dan kenapa, sebelum satu partikel pun dibuat.

## Kalau ada klip contoh
1. Jalankan `{akar}/skills/efek/alat/bedah_klip.py` (perintahnya di brief), lalu baca `laporan.md` dan lihat `lembar.png` sebagai gambar.
2. Lihat frame di sekitar tiap puncak sebagai satu lembar, bukan satu gambar per frame: `ffmpeg -ss <detik mulai> -i <klip> -vf "fps=24,scale=320:-1,tile=4x3" -frames:v 1 puncak.png`. Tulis apa yang hilang dua sampai empat frame sebelumnya: volume, bass, atau cahaya.
3. Tulis yang dipelajari sebagai aturan waktu, bukan sebagai daftar benda. "Dunia berganti di belakang jarum yang menyapu" bisa dipakai ulang. "Ada jam raksasa" tidak.
4. Suara hanya kamu ukur, tidak kamu dengar. Tulis begitu.

## Lembar ketukan
1. Satu kalimat sebab: siapa melakukan apa, dan kenapa dunia berubah karenanya.
2. Susun ketukan menurut `{akar}/skills/efek/referensi/lembar-ketukan.md`: tenang, pemicu kecil, dunia berubah, tersusun, hening, hantaman, puing, pulih. Panjangnya tidak sama rata.
3. Satu puncak. Puncak itu punya jeda sebelumnya dan ekor sesudahnya.
4. Kamera: pelan hampir sepanjang waktu, mendekat sebelum puncak, melebar tepat sesudahnya. Guncangan hanya saat kena.
5. Tulis versi ringannya: ketukan mana yang tetap ada di HP kecil dan saat "kurangi gerak" aktif.

6. Isi `kelas`, dan untuk ultimate juga `panggung`, menurut `gaya-gim.md`. Tiap ketukan `hantam` diberi `rupa`. Lama `tinta` ditulis di puncaknya.
7. Jalankan `{akar}/skills/efek/alat/pratinjau_vfx.py`, lihat `lembar.png`, dan perbaiki waktunya di sini. Sesudah lembarnya diserahkan, mengubah waktu jadi mahal.

Kartu di `{akar}/skills/efek/referensi/`: `bahasa-klip.md` dan `gaya-gim.md`, lalu `ultimate.md` untuk ultimate, atau `kena-dan-kombo.md` untuk serangan, kombo, dan skill.

## Syarat selesai
`ketukan.json` sah menurut formatnya, puncaknya satu, kilatnya di bawah batas aman, dan setiap ketukan punya alasan satu kalimat.
