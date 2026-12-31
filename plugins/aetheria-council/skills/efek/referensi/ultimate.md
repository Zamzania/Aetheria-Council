# Anatomi ultimate, per frame, gambar dan suara

Kartu untuk `efek-ultimate`. Dibaca bersama `lembar-ketukan.md` dan `gaya-gim.md`. Angkanya dari tujuh ultimate gim yang dibedah (bagian 5) dan dipakai alat pratinjau di folder `alat/`.

## 1. Pembagian waktu

Panjang yang terukur 4,5 sampai 7 detik. **Sekitar tiga perempat waktunya terjadi sebelum puncak.** Yang dipakai tiap 40 detik sebaiknya 2,5 sampai 3,5 detik.

| Babak | Porsi | Yang terjadi |
| --- | --- | --- |
| 1. isyarat | 5 sampai 8% | satu benda kecil menyala di tangan atau senjata |
| 2. pindah | 5% | buram, gelap, atau benda menutup lensa. Sesudahnya panggungnya sudah lain |
| 3. sosok | 15 sampai 25% | wajah atau siluet, lalu kamera mundur sampai bendanya terlihat |
| 4. tumbuh | 25 sampai 35% | motif berkumpul, satu perubahan baru tiap 0,5 sampai 0,8 detik |
| 5. tahan | 5 sampai 8% | semuanya diam atau hampir hitam, 0,15 sampai 0,65 detik |
| 6. puncak | 6 sampai 10% | tinta lalu ledakan |
| 7. reda | 15 sampai 25% | gelombang kedua, warna mendingin, dunia kembali |

## 2. Puncak, per frame (30 fps)

| Frame | Gambar | Suara |
| --- | --- | --- |
| −6 sampai −2 | dunia turun ke 15 sampai 40% terang, tinggal satu garis atau titik di pusat | berhenti total. 80 ms terakhir harus kosong |
| 0 dan 1 | masih berwarna: kilau empat lengan, target memutih satu frame | serangan tajam 1 sampai 5 kHz, tanpa bas |
| 2 sampai 10 | tinta: tiap frame gambar baru, polaritas berganti paling banyak dua kali | goresan kering tiap dua frame, kiri dan kanan bergantian, **bas masih kosong** |
| 11 | warna kembali, buram pancar, warna di tepi terpecah, latar masih gelap | **badan dan bas jatuh di sini** |
| 12 sampai 16 | inti mengecil, cincin melebar cepat lalu melambat, retakan lantai muncul lengkap | desis lebar menutup dari atas ke bawah, unsurnya terdengar |
| 17 sampai 22 | tiang atau taji di tengah, serpih gelap lewat di depan cahaya | gelombang kedua, puncak bas yang sebenarnya |
| 23 sampai 30 | kilau kedua di luar pusat, asap dua nada, cincin habis | serpih makin jarang, akor motif |
| 30 ke atas | warna mendingin, kelopak atau bara, dunia pulih | bahan unsur meluruh, lalu satu nada sendirian |

**Bas datang belakangan.** Di dua ultimate yang diukur, bagian bas paling keras jatuh sekitar 0,6 sampai 0,7 detik sesudah ledakannya mulai terlihat, yaitu saat gelombangnya naik. Selama frame tinta, bas di bawah 80 Hz hampir tidak ada. Kalau basnya jatuh bersama frame tinta pertama, tintanya terasa seperti suara yang salah potong.

## 3. Dua susunan yang siap dijalankan

Goresan, di dunia yang sama, 5,2 detik:

```json
{"judul": "Susunan goresan", "sebab": "Tokoh menebas satu kali dan semua yang tertahan lepas", "kelas": "ultimate", "panggung": "dunia",
 "fps": 30, "durasi": 5.2, "ketukan": [
  {"t": 0.0,  "nama": "berhenti",  "jenis": "tenang", "kuat": 0.1},
  {"t": 0.3,  "nama": "isyarat",   "jenis": "pemicu", "kuat": 0.3},
  {"t": 0.8,  "nama": "tebas awal", "jenis": "hantam", "rupa": "tebas", "kuat": 0.45},
  {"t": 1.18, "nama": "balik",     "jenis": "hantam", "rupa": "tebas", "kuat": 0.55},
  {"t": 1.5,  "nama": "kumpul",    "jenis": "naik", "sampai": 2.55, "kuat": 0.6},
  {"t": 2.55, "nama": "tahan",     "jenis": "hening", "sampai": 2.8, "kuat": 0},
  {"t": 2.8,  "nama": "puncak",    "jenis": "hantam", "rupa": "tebas", "kuat": 1.0, "kilat": true, "tinta": 0.3},
  {"t": 3.2,  "nama": "reda",      "jenis": "akibat", "rupa": "kelopak", "sampai": 4.9, "kuat": 0.5},
  {"t": 4.4,  "nama": "sehelai",   "jenis": "sisa", "kuat": 0.15}]}
```

Panggung, di ruang lain, 6,8 detik:

```json
{"judul": "Susunan panggung", "sebab": "Tokoh membuka ruangnya sendiri dan menutupnya di atas musuh", "kelas": "ultimate", "panggung": "ruang",
 "fps": 30, "durasi": 6.8, "ketukan": [
  {"t": 0.0,  "nama": "berdiri",   "jenis": "tenang", "kuat": 0.1},
  {"t": 0.5,  "nama": "telapak",   "jenis": "pemicu", "kuat": 0.35},
  {"t": 1.2,  "nama": "ruang terbuka", "jenis": "naik", "sampai": 3.5, "kuat": 0.6},
  {"t": 1.9,  "nama": "bintang satu", "jenis": "detak", "kuat": 0.3},
  {"t": 2.5,  "nama": "bintang dua",  "jenis": "detak", "kuat": 0.35},
  {"t": 2.95, "nama": "bintang tiga", "jenis": "detak", "kuat": 0.4},
  {"t": 3.5,  "nama": "napas",     "jenis": "hening", "sampai": 3.95, "kuat": 0},
  {"t": 3.95, "nama": "runtuh",    "jenis": "hantam", "rupa": "pukul", "kuat": 1.0, "kilat": true, "tinta": 0.2},
  {"t": 4.3,  "nama": "mendingin", "jenis": "akibat", "rupa": "bara", "sampai": 6.2, "kuat": 0.55},
  {"t": 5.7,  "nama": "satu kilau", "jenis": "sisa", "kuat": 0.2}]}
```

Isi keduanya bentuk bawaan alat. Pekerjaanmu mengganti bentuk utama, motif, dan sebabnya lewat kolom `lapisan` dan `bunyi`, sampai jurusnya tidak bisa dipindah ke tokoh lain.

## 4. Cara dunia berganti

Delapan cara yang terlihat di klip, semuanya punya benda yang menyebabkannya: motif menyerbu lensa, panel lantai terkelupas, langit robek dari tepi, kaca pecah dari titik sentuh, layar menyempit jadi satu garis, celah tegak yang melebar, cahaya di telapak menelan layar, dan pita yang menyapu layar. Pilih yang cocok dengan bahan kekuatannya. Memudar biasa bukan pilihan.

## 5. Asal angkanya

Tiga ultimate Wuthering Waves (4,8 sampai 6,9 detik), empat Honkai: Star Rail (4,5 sampai 9,5 detik). Porsi puncak dan reda dihitung dari frame, jadi meleset satu sampai dua frame. Dua klip dibatasi musik, sehingga urutan basnya hanya dipakai dari dua klip yang suaranya bersih.
