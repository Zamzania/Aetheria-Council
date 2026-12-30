# Perubahan

## 30 Desember 2026, manusiawi

- Hasil yang terasa dibuat AI sekarang ditolak di semua tim. Aturannya satu berkas inti dan enam kartu bidang: tulisan, visual, 3D, efek, musik, dan game. Tiap agent hanya membaca inti dan kartu bidangnya.
- Semua penilai punya gerbang yang sama: kena satu larangan, tiga kebiasaan mesin tanpa alasan, atau gagal uji tukar nama berarti revisi.
- Perintah baru `/aetheria-council:manusiawi` untuk memeriksa atau merapikan hasil yang sudah ada.
- `periksa_gaya.py` disusun ulang dari pengukuran pada 1.954 teks Indonesia. Kata seperti "krusial" dan "komprehensif" tidak lagi dituduh, karena orang memakainya sama sering. Aturan bahan ajar pindah ke `--ajar`.
- `jaga_isi.py` baru: membandingkan sebelum dan sesudah, dan gagal kalau angka, kutipan, sitasi, atau tautan berubah.
- `cek_glb.py` memberi peringatan untuk mesh yang segitiganya sama besar di mana-mana.
- Daftar ciri mesin yang dulu tersebar di kartu desain, 3D, riset, dan lirik disatukan.
- Beban diam naik 13 token, dan misi contoh naik 1 sampai 3 persen.

## 29 Desember 2026, versi hemat

- 42 agent jadi tujuh kelas agent. Ke-42 keahliannya tetap ada sebagai berkas peran di `peran/`, dan dimuat hanya saat dipakai. Beban plugin di sesi yang tidak memakainya turun dari sekitar 12.200 jadi 1.300 token.
- Skill baru `council` memilih tim. Ketujuh tim tetap bisa dipanggil langsung lewat perintahnya.
- Mode `langsung` ditambahkan. `hemat` jadi bawaan: satu pembuat dan satu penilai. `biasa` paling banyak empat agent.
- Agent `pembaca` memakai model kecil untuk membaca berkas panjang dan menjalankan tes.
- Riset tetap memakai model sesi utama dan usaha berpikir tertinggi. Hematnya dari `sumber.md` dan `verifikasi.csv`, supaya sumber yang sama tidak dibuka berulang kali.
- Aturan bicara ke pengguna: kalimat utuh, istilah dalam diterjemahkan, dan angka serta peringatan tidak dipotong.
- `tests/ukur_token.py` membandingkan pemakaian dua versi.
- Nama agent berubah, misalnya `game-engineer` jadi peran `studio/engineer`. Kalau kamu menyebut nama lama di profil atau CLAUDE.md, sesuaikan.

## 29 Desember 2026, versi pertama

Versi publik pertama.

- Tujuh tim, 42 agent, delapan perintah.
- Tim baru: efek (VFX dan SFX), desain, musik, komunitas. Tim game jadi netral mesin. Tim riset membaca catatan kaki Word. Tim analisis punya buku prediksi.
- Aturan pribadi pindah ke profil lokal yang tidak ikut repo.
- Asal-usul dan lisensi tiap sumber dicatat.

Plugin ini memakai nomor commit sebagai versinya, jadi setiap pembaruan di `main` bisa langsung diambil.
