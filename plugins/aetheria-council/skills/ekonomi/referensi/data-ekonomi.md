# Tempat data ekonomi

Dicek 30 Desember 2026. Angkanya diambil saat dibutuhkan. Yang disimpan di sini hanya tempatnya.

## 1. Urutan

1. Konektor data yang tersambung di sesi ini, untuk angka terkini.
2. Penerbit pertama: badan statistik, bank sentral, kementerian.
3. Lembaga internasional, untuk membandingkan negara.
4. Berita, hanya untuk tahu apa yang terjadi. Angkanya dicari lagi di nomor 2.

## 2. Indonesia

| Yang dicari | Penerbit |
| --- | --- |
| inflasi, PDB, ekspor impor, kemiskinan, ketenagakerjaan, Gini | BPS (bps.go.id). Inflasi terbit di hari kerja pertama tiap bulan |
| suku bunga acuan, kurs JISDOR, neraca pembayaran, utang luar negeri, uang beredar, survei konsumen | Bank Indonesia (bi.go.id), termasuk SEKI dan SULNI |
| penerimaan, belanja, defisit, utang pemerintah | Kementerian Keuangan (kemenkeu.go.id), APBN KiTa, dan DJPPR untuk utang |
| bank, asuransi, pasar modal, aset kripto | OJK (ojk.go.id) |
| perusahaan tercatat, perdagangan saham | BEI (idx.co.id) |
| investasi langsung yang terwujud | kementerian investasi |
| peraturan | peraturan.go.id dan JDIH tiap kementerian |

Yang perlu diingat saat membaca data Indonesia:

- Inflasi dipecah jadi inti, harga yang diatur pemerintah (BBM, listrik, tarif), dan harga bergejolak (pangan). Pecahannya lebih berguna daripada totalnya.
- Lebaran bergeser sekitar sebelas hari tiap tahun, jadi perbandingan bulan yang sama tahun lalu bisa menipu.
- Porsi pekerja informal besar. Baca bersama angka pengangguran.
- Target inflasi, batas defisit, dan nama kementerian bisa berubah. Cek aturan yang berlaku di tanggal yang dibahas.
- Sebagian situs resmi menolak pembaca otomatis. Buka lewat peramban, atau minta pengguna mengunduh berkasnya. Jangan mengganti dengan angka dari ingatan.

## 3. Dunia

| Yang dicari | Tempat |
| --- | --- |
| membandingkan negara, deret panjang | World Bank Open Data |
| perkiraan dan utang | IMF World Economic Outlook dan DataMapper |
| Amerika, termasuk imbal hasil dan aturan Sahm | FRED milik The Fed St. Louis, BLS, BEA |
| dagang per barang | UN Comtrade, WTO, ITC Trade Map |
| perbankan lintas negara, kurs efektif, properti | BIS |
| negara maju | OECD |
| pertanian dan pangan, energi | FAO, IEA, EIA |

Alamat tanpa kunci yang sudah dicoba:

- `https://api.worldbank.org/v2/country/IDN/indicator/FP.CPI.TOTL.ZG?format=json&per_page=10`. Kode lain: `NY.GDP.MKTP.KD.ZG` pertumbuhan, `NY.GDP.PCAP.PP.KD` per kapita PPP, `BN.CAB.XOKA.GD.ZS` transaksi berjalan per PDB, `SL.UEM.TOTL.ZS` pengangguran, `SI.POV.GINI` Gini.
- `https://www.imf.org/external/datamapper/api/v1/NGDP_RPCH/IDN?periods=2025,2026`. Kode lain: `PCPIPCH` inflasi, `GGXWDG_NGDP` utang pemerintah, `BCA_NGDPD` transaksi berjalan. Tahun yang belum lewat adalah perkiraan. Jawabannya kadang memuat semua negara, jadi ambil kode negaranya saja.
- `https://fred.stlouisfed.org/graph/fredgraph.csv?id=UNRATE&cosd=2024-01-01`. Kode lain: `CPIAUCSL`, `PCEPILFE`, `FEDFUNDS`, `GDPC1`, `T10Y3M`, `SAHMREALTIME`. Sel kosong berarti hari libur, bukan nol.

## 4. Mengutip

Penerbit, nama tabel atau deret, periode, tanggal terbit, tanggal dibuka, alamat. Contoh: "BPS, Indeks Harga Konsumen, November 2026, terbit 1 Desember 2026, dibuka 30 Desember 2026".

Angka dari dua lembaga sering berbeda karena definisi, bukan karena salah satunya berbohong. Pilih satu untuk satu analisis, dan sebut alasannya.

## 5. Deret yang sudah mati

LIBOR dan selisih TED sudah tidak terbit, jadi panduan lama yang memakainya harus diganti. Sebelum memakai satu deret, lihat tanggal data terakhirnya. Kalau terakhir diperbarui bertahun-tahun lalu, cari penggantinya.
