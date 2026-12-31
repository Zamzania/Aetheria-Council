# Menilai efek tanpa merekam layar

Bawaan tim ini: agent tidak pernah merekam layar. Sebagian orang melarangnya karena privasi atau limit, dan data sering lebih teliti daripada gambar.

## Yang bisa dibuktikan lewat data

| Pertanyaan | Cara |
| --- | --- |
| waktunya tepat? | catat waktu saat tiap penanda dan tiap efek mulai, lalu bandingkan dengan `ketukan.json` dalam ms |
| puncaknya satu? | catat tiap frame: jumlah partikel hidup, terang cahaya, jarak guncang kamera, volume grup. Gambar grafiknya |
| ada lubang sebelum puncak? | nilai grafik di 2 sampai 8 frame sebelum puncak turun jelas |
| kilat aman? | hitung perubahan terang layar penuh dari nilai koreksi warna dan frame tinta, per detik |
| ukurannya terbaca? | tinggi benda di layar dalam piksel ≈ tinggi layar × ukuran ÷ (1,4 × jarak) untuk bidang pandang sekitar 70 derajat. Di bawah 4 piksel hilang |
| pas di tanah? | jarak tiap benda ke hasil raycast di bawahnya |
| bersih? | hitung objek, koneksi, dan suara sebelum dan sesudah. Selisihnya harus nol, juga saat dibatalkan di tengah |
| suara pas? | `racik.json` menyebut selisih serangan tiap kena dari ketukannya, kosongnya sebelum puncak, dan kerugian di speaker HP |
| dunia pulih? | bandingkan semua nilai cahaya, kamera, dan volume sebelum dan sesudah |

## Yang bisa dilihat tanpa layar game

- Render bentuk utama di Blender atau di peramban, dalam satu warna, lalu dengan tangga warnanya. Lihat gambarnya.
- Lembar kontak: tiap ketukan satu gambar rancangan dari HTML canvas atau SVG, dengan angka frame.
- Pratinjau tekstur dan flipbook sebagai berkas gambar.
- **Video pratinjau dari lembar ketukan**: `pratinjau_vfx.py` menggambar arena polos, dua siluet, dan efeknya, tanpa gim dan tanpa merekam apa pun. `lembar.png` berisi satu frame tiap ketukan dan 24 frame beruntun di sekitar puncak. `ukuran.json` berisi kilat per detik, terang sebelum puncak, dan luas bagian nyaris putih.

Pratinjau itu membuktikan waktu, urutan, warna, dan susunan. Ia tidak membuktikan tampilan di mesinnya, karena cahaya, pendar, dan kameranya lain.

## Yang tetap butuh mata

Tulis untuk pengguna: buka apa, kamera diarahkan ke mana, tekan apa, lalu tiga hal yang harus dilihat. Contoh: "Berdiri di gerbang utara, tekan Q, perhatikan apakah gerbangnya gelap sebentar sebelum terbelah."

## Kalau profil mengizinkan rekam layar

Izin itu berlaku untuk sesi utama saja, bukan agent. Rekam sependek mungkin, hanya jendela game, simpan di folder kerja, lalu minta penilai membandingkan lembar framenya. Jangan merekam kalau di layar ada percakapan, akun, atau jendela lain.
