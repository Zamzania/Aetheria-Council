# Asal-usul: meja analisis

## Dipakai

[hugoguerrap/crypto-claude-desk](https://github.com/hugoguerrap/crypto-claude-desk), MIT, commit `298cfd5`. Dibaca penuh.

| Diambil | Diubah dan kenapa |
| --- | --- |
| buku prediksi dan belajar dari hasilnya | penilaiannya dilakukan skrip dari data harga, bukan oleh agent yang menulis prediksinya. Hasil tidak bisa ditulis ulang, dan persen ditahan di bawah sepuluh contoh |
| naik dari analisis cepat ke dalam | jadi enam ambang yang jelas |
| cek laporan ada sebelum lanjut | jadi aturan bersama semua tim |
| pasar prediksi dan DefiLlama sebagai pembanding | hanya baca, dan disertai cara salah bacanya |
| "menambah di harga lebih murah adalah tesis baru" | tetap |

Ditambah 30 Desember 2026:

| Sumber | Lisensi, commit | Diambil | Diubah dan kenapa |
| --- | --- | --- | --- |
| [yennanliu/InvestSkill](https://github.com/yennanliu/InvestSkill) | MIT, `b21b83d` | mutu laba dan pemeriksaan forensik, menghitung ulang tiap angka turunan, kasus melawan | rumus Beneish dan Altman dicek ke sumber lain, lalu ditulis sebagai `nilai_saham.py`. Bagian selisih TED dibuang karena datanya sudah mati |
| [niexia/investment-skills](https://github.com/niexia/investment-skills) | MIT, `fc40216` | cara valuasi menurut jenis usaha, label fakta, perkiraan, dan tebakan, DCF terbalik, tiang tesis, daftar periksa ETF | diterjemahkan ke konteks umum, tanpa target harga |
| [elfenomenokim/investor-lenses](https://github.com/elfenomenokim/investor-lenses) | MIT, `b16182e` | dari cerita ke angka, mata uang arus kas dan diskonto harus sama | tokohnya tidak ditirukan, hanya cara berpikirnya |
| [aperiodic-io/quant-skills](https://github.com/aperiodic-io/quant-skills) dan [tradermonty/claude-trading-skills](https://github.com/tradermonty/claude-trading-skills) | MIT, `38c54aa`, `bb99b25` | kebocoran uji, biaya impas, menghitung semua percobaan, putusan "bukti belum cukup" | jadi dua belas kebocoran dan `uji_strategi.py`, dengan pembanding masuk acak |
| [Balance0014/crypto-research-skills](https://github.com/Balance0014/crypto-research-skills) | MIT, `6dd7aac` | memeriksa alamat kontrak dan bukan nama, gagal diperiksa bukan berarti aman, siklus dibaca dengan jumlah contohnya | ambang angkanya yang tanpa sumber tidak dipakai |
| [zubair-trabzada/ai-crypto-claude](https://github.com/zubair-trabzada/ai-crypto-claude) dan [brainbytes-dev/everything-claude-trading](https://github.com/brainbytes-dev/everything-claude-trading) | MIT, `2f82b76`, `9a8fcfc` | daftar isi tokenomics | skor gabungannya dibuang |

Rujukan yang dibaca: Beneish (1999) dan Altman lewat ringkasan rumusnya, Bailey dan Lopez de Prado (2014) untuk Sharpe yang dikempiskan, Bessembinder (2018), Chague dkk. (2019), laporan SPIVA pertengahan 2026, serta dua uji terbuka Smart Money Concept: [FibAlgo](https://github.com/FibAlgo/smart-money-concepts-backtest) dan [StatOasis](https://statoasis.com/overfit/research/ict-backtest-what-survives).

## Ditinggalkan

Manajer portofolio, perdagangan simulasi, pencatatan jumlah aset, pemantau stop loss otomatis, jadwal otomatis, sembilan server MCP, dasbor, tabel leverage, dan saran "beli saat takut". Tim ini membaca pasar, tidak bertransaksi, dan tidak menyimpan isi dompet.

Skor beli dan jual, target harga tunggal, ramalan puncak siklus, dan persona investor terkenal dari sumber tambahan juga tidak dibawa. RizkyKurniaAntasari/councilSaham, JustStanie/crypto-ai-skills, dan ternary-ai/skills tidak punya lisensi, jadi tidak ada yang diambil.

## Ditulis sendiri

`catatan_prediksi.py` dan tabel angka yang sering salah baca. Skill pasar yang terpasang (`coinpaprika`, `coinlobster`, `cryptoetf`, `tradingcalc`, dan lain-lain) dipakai kalau ada, tidak disalin.
