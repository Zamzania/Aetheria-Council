# Warna dan huruf

## 1. Warna

- **Terang dan gelap dulu, rona belakangan.** Palet yang enak punya satu sangat terang, satu sangat gelap, dan tangga yang teratur di antaranya. Lihat dalam abu-abu untuk memeriksanya.
- Dua sampai tiga rona. Satu ciri, satu aksen, dan netral yang sedikit condong ke rona cirinya. Warna paling menyala mengambil bidang paling kecil.
- Susun tangga warna di OKLCH supaya langkah terangnya rata. `cek_warna.py tangga` membuatnya.
- Kuning, limau, dan toska hanya cerah saat terang, jadi butuh pasangan gelap. Biru dan ungu hanya pekat saat gelap. Merah di tengah sulit membawa teks putih maupun hitam.
- Dua warna jenuh dengan terang yang sama akan bergetar di mata. Bedakan terangnya.
- Merah dan hijau tidak pernah jadi satu-satunya pembeda.
- Mode gelap bukan kebalikan: latar hampir hitam yang berona, isi warna dinaikkan sepanjang tangganya, bidang menyala diperkecil.
- Arti warna itu kebiasaan budaya, bukan hukum. Jangan menjual keputusan dengan "biru menaikkan kepercayaan 80%".

## 2. Kontras

| Isi | Paling sedikit |
| --- | --- |
| teks biasa | 4,5:1 |
| teks besar (24 piksel, atau 19 piksel tebal) | 3:1 |
| ikon dan batas isian | 3:1 |

Huruf tipis terbaca lebih pudar daripada warnanya, jadi beri 4,5:1 walaupun besar. Cek juga keadaan arahkan, fokus, dan nonaktif, serta teks di atas foto pada bagian paling terang fotonya.

```
python cek_warna.py kontras "#1b3a2f" "#f4efe3"
python cek_warna.py tangga "#1b3a2f"
```

## 3. Huruf

- Judul membawa suara, teks isi membawa bacaan. Mulai dari batasnya: bahasa, ukuran terkecil, ketebalan, lisensi, berat berkas.
- Coba dengan nama merek dan kalimat aslinya, bukan Lorem.
- Huruf kedua hanya kalau yang pertama tidak bisa mengerjakannya. Satu keluarga dengan beberapa ketebalan sering cukup.
- Pasangan yang jalan: satu keluarga, satu keluarga super (serif dan sans bertulang sama), atau judul berwatak dengan isi yang netral.
- Skala: loncatan antar tingkat paling sedikit 1,25 kali, dan untuk poster jauh lebih besar. Sedikit lebih besar terlihat seperti salah.
- Tinggi baris 1,4 sampai 1,6 untuk isi, 1,0 sampai 1,15 untuk judul besar. Judul besar dirapatkan sedikit, kapital kecil direnggangkan.
- Angka tabel memakai angka selebar sama (`font-variant-numeric: tabular-nums`).
- Tanda petik, tanda pisah, dan elipsis yang benar. Tidak ada kata tunggal sendirian di baris terakhir judul.

## 4. Lisensi

Google Fonts umumnya bebas, juga untuk logo, dan huruf berlisensi OFL tidak boleh dijual sebagai berkas huruf. Fontshare melarang mengubah dan membagikan berkasnya. Huruf komersial punya lisensi terpisah untuk desktop, web, dan aplikasi. Catat sumbernya di berkas serah.
