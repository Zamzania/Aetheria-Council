# Uji dan perbaikan

## 1. Lingkar perbaikan

1. Bangun sesuai kriteria terima.
2. QA dan playtester memeriksa, masing-masing dari sudutnya.
3. Tiap kegagalan dikirim ke pemilik berkasnya dengan kesalahan persisnya: pesan, langkah, nilai.
4. Pemilik mengulangi bug-nya dulu, memperbaiki sebabnya, lalu menjalankan langkah yang sama.
5. QA menguji ulang yang berubah dan tetangganya.
6. Dua putaran, lalu berhenti dan bicara ke pengguna.

Pemeriksaan tidak pernah dilonggarkan supaya lolos.

## 2. Tabel bukti

| Kriteria | Label | Bukti | Belum terbukti |
| --- | --- | --- | --- |
| gerbang terbuka sekali | Diuji | log 14.02, tiga kali ulang | dengan dua pemain bersamaan |

## 3. Tingkat

- **P0** memblokir: kehilangan data, game berhenti, celah curang, tidak bisa maju.
- **P1** berat: fitur utama salah, terlihat oleh semua orang.
- **P2** ringan: mengganggu, ada jalan lain.

## 4. Kasus yang sering lupa

- dua pemain menekan bersamaan, menekan sepuluh kali, menekan sambil mati
- keluar di tengah transaksi, masuk lagi sebelum data lama selesai disimpan
- data dari versi lama, data kosong, data yang gagal dimuat
- koneksi lambat dan paket hilang: coba 45, 90, dan 180 ms sekali jalan
- tas penuh, uang pas, uang kurang satu
- layar terkecil, huruf terbesar, "kurangi gerak"
- meninggalkan game terbuka dua puluh menit
- tutorial dari akun baru yang kosong, bukan akun pemilik: tiap langkah bisa diselesaikan tanpa barang lama, hadiahnya tidak bisa diambil dua kali
- jual lalu batalkan, jual barang berbintang, tekan jual sepuluh kali
- alat dan ornamen di posisi pakainya: digenggam, duduk, lari, dan lompat

## 5. Uji curang untuk game daring

Dari sisi klien, kirim: seratus permintaan per detik, angka NaN dan tak hingga, tipe salah, jarak 500, barang yang tidak dipunyai, saat mati. Server harus menolak semuanya tanpa kesalahan dan tanpa memberi hasil.

## 6. Uji data pemain

Masuk ulang, matikan server mendadak, masuk dari dua tempat, penyimpanan gagal, data lama, data dari versi lebih baru, beli lalu keluar, tukar-menukar yang terputus. Pakai penyimpanan uji yang terpisah dari yang asli.

## 7. Sesi pemain sungguhan

Tiga sampai lima orang yang belum pernah melihat. Jangan menjelaskan. Catat di mana mereka berhenti, apa yang mereka kira, dan kapan mereka tersenyum. Tanya sesudahnya: "Ceritakan game ini ke temanmu dalam satu kalimat."

Agent playtester tidak menggantikan ini. Ia hanya membuat sesi ini tidak terbuang untuk masalah yang bisa ditemukan lebih dulu.
