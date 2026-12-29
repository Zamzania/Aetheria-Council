# Buku prediksi

Gunanya mengetahui pola mana yang memang tepat, bukan membuktikan kita pintar. Karena itu prediksi ditulis sebelum kejadian, dan dinilai skrip dari data harga.

## 1. Prediksi yang bisa diuji

Lima bagian: arah, target, pembatal, batas waktu, nama pola. Ditambah satu kalimat alasan.

| Bisa diuji | Tidak bisa |
| --- | --- |
| naik ke 110 sebelum 14 hari, batal kalau menyentuh 95 | masih bullish jangka menengah |
| tetap di 95 sampai 105 selama 7 hari | bisa naik, bisa turun |

Nama pola dibuat sedikit dan tetap, misalnya `retest support`, `breakout harian`, `rentang`. Kalau tiap prediksi punya nama sendiri, tidak ada yang bisa dipelajari.

```
python alat/catatan_prediksi.py tambah --aset BTC --arah naik --harga 100 --target 110 --batal 95 --tempo "14 hari" --pola "retest support" --alasan "..."
```

Yang dicatat hanya bacaan pasar. Jumlah aset dan harga beli tidak masuk buku.

## 2. Menilai

`tempo` menampilkan yang sudah jatuh tempo. Ambil OHLC untuk rentangnya sebagai CSV berkolom waktu, high, low, close, lalu:

```
python alat/catatan_prediksi.py nilai P-0001 ohlc.csv --catatan "..."
```

| Hasil | Artinya |
| --- | --- |
| benar | target tersentuh sebelum pembatal, atau tetap di dalam rentang |
| salah | pembatal tersentuh dulu, keluar rentang, atau belum separuh jalan sampai batas waktu |
| sebagian | tidak menyentuh keduanya, tapi sudah lebih dari separuh jalan |

Kalau target dan pembatal tersentuh di lilin yang sama, skrip menolak dan meminta lilin yang lebih kecil. Hasil yang sudah ditulis tidak bisa diganti.

## 3. Catatan sesudahnya

Tiga kalimat: kenapa hasilnya begitu, apakah alasannya terbukti, apa yang tidak dilihat. Benar karena alasan yang salah ditulis "beruntung". Itu bukan bukti polanya bekerja.

## 4. Belajar

`ringkas` memberi ketepatan per pola dan per rentang 7, 30, 90 hari. Persen baru muncul sesudah sepuluh contoh. Di bawah itu kebetulan masih terlalu besar, dan di atasnya pun masih perlu hati-hati.

Ketepatan tinggi belum tentu berguna: target dekat dengan pembatal jauh akan sering benar dan tetap merugikan. Baca bersama jarak target dan pembatalnya.

Tutup evaluasi dengan satu kebiasaan yang diubah, bukan lima.
