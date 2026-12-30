# Game yang dirancang orang

Untuk rancangan, cerita, dialog, UI dalam game, dan kode. Model dan level: `3d.md`. Baca `inti.md` dulu.

## 1. Rancangan

| Kebiasaan | Ganti dengan |
| --- | --- |
| daftar fitur genre: crafting, skill tree, hadiah harian, tiga mata uang | satu aksi inti yang enak diulang, dan fitur yang melayaninya saja |
| "pengalaman imersif", "dunia yang hidup" | apa yang pemain lakukan di menit pertama, kelima, dan ketiga puluh |
| angka bulat tanpa alasan: 100 HP, 10 damage, 10% | berapa pukulan sampai kalah, berapa menit sampai mampu beli |
| semua musuh sama, beda warna dan darah | tiap musuh memaksa satu keputusan berbeda |
| ide = game terkenal A dicampur B | satu aturan yang tidak ada di keduanya |

## 2. Nama, dialog, misi

- Nama fantasi yang bisa ada di game mana pun (Elara, Kael, Shadowfen, Hutan Berbisik). Tetapkan dulu dari bahasa atau kebiasaan apa nama di dunia ini lahir, lalu patuhi.
- "Pedang Epik", "Zona 1", "Dummy" yang sampai ke pemain.
- Semua tokoh sama fasih, sama sopan, dan menjawab lengkap. Orang menghindar, memotong, salah dengar, dan tidak menjawab.
- Tokoh menjelaskan hal yang lawan bicaranya sudah tahu, supaya pemain ikut tahu. Pindahkan ke benda, tempat, atau pertengkaran.
- "Ah, seorang petualang!" dan penutup yang memberi hikmah.
- Misi "kumpulkan 10 bulu" dengan alasan mulia. Misi mengubah satu hal yang terlihat sesudahnya.
- Tutup namanya, baca dialognya. Kalau tidak tahu siapa yang bicara, suaranya belum ada.
- Teriakan bertarung, papan nama, dan obrolan orang lewat ditulis satu per satu, karena di situ dunianya terasa punya orang.

## 3. UI dalam game

- Terasa seperti dasbor kantor: kartu putih, kalimat penjelas di bawah judul, "Status: Idle", "Submit".
- Teks yang menerangkan sistem dapur: nama server, antrean, id, "akan diproses pada tick berikutnya".
- Keadaan ditunjukkan di tombolnya sendiri: terkunci, menunggu, siap. Alasannya muncul saat disentuh.
- Kata kerja dari dunianya: "Nyatakan Perang", bukan "Konfirmasi".
- Panel kosong tidak menulis "Belum ada data". Tampilkan aksi untuk mengisinya, atau sembunyikan.
- Ikon campur dari beberapa paket, emoji sebagai ikon, huruf dan abu-abu bawaan mesin, gradien pelangi.

## 4. Bawaan mesin yang kelihatan pemain

Putuskan satu per satu, ganti atau sembunyikan: langit, cahaya siang, material plastik, partikel kilau, tekstur dasar, layar muat, daftar pemain, bilah nyawa, tombol interaksi, gelembung obrolan, suara langkah dan mati, papan lahir, nama di atas NPC, animasi jalan bawaan, dan `print` di konsol.

## 5. Kode

- Menulis ulang fungsi yang sudah ada di proyek. Cari dulu.
- `_v2`, `_new`, `Improved...` hidup bersama yang lama.
- Lapisan dan pengaturan untuk kebutuhan nanti, padahal pemakainya satu.
- `pcall` atau `try` yang menelan kesalahan tanpa catatan.
- Komentar yang membacakan baris di bawahnya. Komentar menerangkan alasan yang tidak terlihat dari kodenya.

Merapikan kode tidak mengubah perilakunya. Kesalahan yang ditemukan dilaporkan, tidak dibetulkan diam-diam.
