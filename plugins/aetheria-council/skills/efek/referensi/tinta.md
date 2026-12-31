# Gambar tinta (impact frame)

Kartu untuk `efek-tinta`, `efek-ultimate`, dan `efek/vfx`. Dari tujuh rangkaian tinta di klip yang dibedah, ditambah bahan animasi Jepang yang tercatat di `asal-usul/efek.md`.

## 1. Fungsinya

Tinta menghentikan cerita selama sepersekian detik supaya satu saat terasa lebih panjang dari waktunya. Ia **gambar**, jadi punya komposisi: pusat, arah, dan siluet. Layar yang dibalik warnanya bukan gambar tinta.

## 2. Kosakata

| Nama di alat | Bentuk | Artinya |
| --- | --- | --- |
| `pancar` | goresan runcing dari titik kena, lebih rapat searah pukulan | tenaga keluar |
| `baji` | garis tebal dari tepi layar, tengahnya kosong | mata ditarik ke tengah |
| `serpih` | pecahan jarum terlempar searah, bintang kecil di pusat | benda pecah |
| `sabit` | satu sabit raksasa, ekornya diarsir, beberapa garis lurus | satu tebasan |
| `busur` | sapuan kuas melingkari pusat | putaran, tekanan |
| `bercak` | percikan gelap di sekeliling pusat yang terang | sesudah ledakan |

Tiga aturan yang berlaku untuk semuanya: panjang garis tidak rata, tepinya berserat seperti kuas, dan tokohnya satu nada penuh yang berlawanan dengan sekitarnya.

## 3. Menyusun rangkaian

- **Panjang**: 2 sampai 3 frame untuk hantaman berat, 5 sampai 10 frame (0,17 sampai 0,33 detik) untuk ultimate. Klip contoh ada yang sampai 0,5 detik, dan satu ultimate memakai adegan hitam putih yang bergerak selama satu detik.
- **Tiap gambar beda bentuk.** Bentuk yang sama dengan warna dibalik hanya boleh sekali.
- **Satu atau dua frame per gambar** di 30 fps. Yang paling bagus ditahan paling lama.
- **Polaritas** (latar hitam atau putih) berganti paling banyak dua kali. Dua sampai empat gambar pertama di polaritas yang sama, lalu dibalik.
- **Warna**: hitam, putih, dan satu warna efek di satu atau dua gambar. Warna itu mengganti bidang, tidak menimpa sebagai lapisan.
- **Sebelumnya** satu frame berwarna yang memperlihatkan kena. **Sesudahnya** gambar gelap atau jenuh, tidak putih.
- **Perspektif**: di lantai yang terlihat miring, garis dan elipsnya ikut miring.
- Paling banyak satu rangkaian per 10 detik permainan. Kalau setiap pukulan bertinta, tidak ada yang terasa penting.

## 4. Aman untuk mata

WCAG 2.3.1 menghitung satu kilat sebagai sepasang perubahan terang yang berlawanan, sebesar 10% atau lebih, dengan sisi gelapnya di bawah 0,80. Batasnya tiga per detik, kecuali luasnya di bawah seperempat dari bidang pandang 10 derajat. Merah jenuh (R dibagi R+G+B, 0,8 ke atas) punya batas sendiri.

- `lukis_vfx.py tinta` menghitungnya dan menolak lebih dari tiga. Hitungannya rata-rata layar, jadi kilat di satu sudut tidak terlihat olehnya.
- Beberapa klip contoh mencapai 3,5 sampai 5,5 per detik. Versi kita tidak mengikuti itu.
- **Versi lembut** untuk "kurangi gerak": satu gambar saja, ditahan 0,2 detik, latar gelap, garis putihnya diturunkan ke 60%.
- **Versi setempat** untuk pukulan yang sering: tintanya hanya di lingkaran 15% lebar layar di titik kena, sisanya kehilangan warna.

## 5. Membuatnya

```text
lukis_vfx.py tinta --out folder --jumlah 8 --warna "#5fc8ff" --aksen "#ff5a92" --siluet tokohmu.png
```

`--siluet` menerima PNG tembus pandang dari tokohmu, supaya siluetnya ikut di tiap gambar. Ganti `--benih` sampai komposisinya cocok, lalu pilih sendiri urutannya. Menggambar ulang satu atau dua gambar dengan tangan di atas hasilnya biasanya mengangkat semuanya.

Di mesin: satu bidang menutup layar, satu gambar per langkah, dimatikan lewat fungsi yang sama dengan jalan keluar lain. Tiap gambar 1280×720 cukup, karena tampilnya sepersekian detik.

## 6. Yang sering salah

| Terlihat | Sebab | Ubah |
| --- | --- | --- |
| seperti layar rusak | hanya membalik warna | ganti dengan gambar yang punya pusat |
| seperti komik murahan | garisnya rata dan simetris | acak panjangnya, rapatkan searah pukulan |
| sakit di mata | bolak-balik hitam putih tiap frame | kunci polaritas, ganti bentuknya |
| tidak terasa | bas jatuh bersama gambar pertama | simpan bas sampai warnanya kembali |
| tokohnya hilang | siluet senada dengan latar | satu nada berlawanan dan garis tepi |
