# Asal-usul: hemat token

29 alat dan skill penghemat dibedah pada 29 Desember 2026. Angka di kolom "yang terbukti" berasal dari pembuatnya sendiri, kecuali disebut lain. Tidak ada program mereka yang dijalankan di sini.

## Yang ternyata menentukan

1. **Isi percakapan dikali jumlah langkah.** Setiap langkah membaca ulang seluruh percakapan. Itu sebabnya langkah yang digabung, bacaan yang dipotong, dan sesi baru untuk misi baru lebih berpengaruh daripada jawaban yang dipendekkan.
2. **Jumlah agent.** Di pengujian Claude-Orchestrator-Skill, tugas kecil yang dibagi ke agent memakai 172 ribu token, sedangkan tanpa agent 51 ribu, dengan hasil sama-sama lolos. Tiap agent mulai dari sekitar 10.600 token.
3. **Yang selalu terpasang.** Versi pertama plugin ini punya 42 agent, dan daftar larangan alat tiap agent ikut tercetak di setiap sesi. Totalnya sekitar 12 ribu token, padahal belum dipakai.
4. **Model dan tingkat berpikir.** Membaca berkas dan menjalankan tes tidak butuh model besar.

Yang ternyata kecil pengaruhnya: bicara dengan kalimat patah-patah. Catatan jujur milik caveman sendiri menyebut keluaran di tingkat bawaannya cuma 3% lebih pendek daripada instruksi "jawab ringkas", dan aturannya sendiri menambah token masuk. Karena itu gaya itu tidak dipakai, dan jawaban untuk pengguna tetap kalimat utuh.

## Dipakai

| Sumber | Lisensi, commit | Diambil | Diubah dan kenapa |
| --- | --- | --- | --- |
| [kele-dev/Claude-Orchestrator-Skill](https://github.com/kele-dev/Claude-Orchestrator-Skill) | MIT, `c720a4a` | kapan membagi kerja malah rugi, melanjutkan agent yang sama, catatan lanjutan yang pendek | jadi mode `langsung` dan batas sekitar dua belas langkah. Batas itu dihitung sendiri, lihat bawah |
| [egorfedorov/claude-context-optimizer](https://github.com/egorfedorov/claude-context-optimizer) | MIT, `921e431` | agent kecil khusus membaca dan menjalankan perintah, daftar alat yang pendek, tanpa CLAUDE.md, wajib menyebut yang tidak ketemu | digabung jadi satu kelas, `pembaca`. Aturan keras proyek dikutip persis, bukan diringkas |
| [taejunk79/unwritten-token-saver](https://github.com/taejunk79/unwritten-token-saver) | MIT, `c72cafb` | semua kesalahan ditulis lengkap, pekerjaan penting tidak diturunkan modelnya, jalan pintas yang harus diulang lebih mahal | jadi aturan "yang dihemat bacaan dan cerita, bukan pemeriksaan", dan riset dikunci di tingkat tertinggi |
| [russelleNVy/three-man-team](https://github.com/russelleNVy/three-man-team) | MIT, `fd9ab86` | tiap peran hanya memuat bahannya, cari dulu sebelum membaca | peran pindah ke `peran/`, dimuat hanya oleh agent yang memegangnya |
| [jueyi6/empstack](https://github.com/jueyi6/empstack) | MIT, `d38afce` | skill yang jarang dipakai disembunyikan dari daftar otomatis | satu pintu, `council`, dan tujuh tim di belakangnya. Semua perintah tetap bisa dipanggil langsung |
| [JuliusBrussee/caveman](https://github.com/JuliusBrussee/caveman) | Apache-2.0, `95227c7` | kata "tidak", angka, syarat, dan peringatan tidak boleh dipotong | gaya bicaranya tidak dipakai, hanya batas amannya |
| [drona23/claude-token-efficient](https://github.com/drona23/claude-token-efficient) | MIT, `20a86d7` | jawaban di depan, tanpa pembukaan dan pengulangan | ditambah contoh sebelum dan sesudah dalam bahasa Indonesia |
| [Kir93/scrooge-mode](https://github.com/Kir93/scrooge-mode) | MIT, `1d20fda` | memendekkan gaya, bukan bahasanya | sama |
| [dlepold/caveman-distillate](https://github.com/dlepold/caveman-distillate) | MIT, `f2820c7` | ringkasan dokumen yang dipakai berkali-kali | jadi `ringkasan/<proyek>.md` dengan daftar berkas sumber dan tanggalnya |

Yang ditulis sendiri: tujuh kelas agent untuk 42 peran, `sumber.md` dan `verifikasi.csv` supaya satu sumber riset cukup dibuka sekali per pihak, dan `tests/ukur_token.py`.

## Skill satu pekerjaan

Sejak 31 Desember 2026 ada 66 skill yang mengerjakan satu hal tanpa agent. Deskripsinya ditandai supaya tidak ikut terbaca di sesi, jadi dari 12 skill ke 78 skill beban diamnya naik dari 1.309 jadi 1.310 token. Isi satu skill 1.300 sampai 2.200 token, dan dibaca hanya saat dipanggil. Yang bertambah sedikit adalah petunjuk `council` dan tim, karena memuat daftar namanya: misi contoh naik 0,2 sampai 0,5 persen.

Dicek juga di Claude Code 2.1.358, 31 Desember 2026: `/context` di sesi kosong menunjukkan total yang sama, 37,2 ribu token, untuk versi 12 skill dan versi 78 skill. Yang tercatat dari plugin ini hanya `council` (sekitar 210 token) dan tujuh agent (268 token). Hitungan 1.310 di sini lebih besar karena ikut menghitung daftar alat tiap agent. `claude plugin details` menulis sekitar 3.088 token, karena menjumlah semua deskripsi. Dua plugin kecil yang sama persis, dengan dan tanpa `disable-model-invocation`, mendapat angka yang sama di sana.

Hari yang sama ditambah tujuh skill efek, jadi 85. Beban diamnya tetap 1.310 token, dan `/context` di sesi kosong tetap 37,2 ribu. `claude plugin details` naik jadi sekitar 3.351 karena menjumlah tujuh deskripsi lagi. Tim efek sekarang membaca lebih banyak kartu untuk ultimate, jadi misi contohnya naik dari 603 jadi 625 (hemat) dan dari 971 jadi 1.012 ribu token setara (biasa). Itu disengaja. Skill terpanjang, `efek-ultimate`, sekitar 2.800 token.

Masih di hari yang sama ditambah `efek-panggung-3d`, jadi 86. Beban diamnya tetap 1.310 token. Misi ultimate naik jadi 632 (hemat) dan 1.028 ribu token setara (biasa), karena sutradara dan penilainya sekarang membaca satu kartu lagi. Yang belum masuk taksiran: kalau panggung 3D-nya benar-benar dipakai, tiap putaran sandingan menambah satu atau dua gambar yang harus dilihat. Itu disengaja, karena tanpa melihat gambarnya hasilnya tidak bisa didekatkan ke contoh.

Lalu ditambah `efek-ketukan`, jadi 87. Beban diamnya masih 1.310 token. Misi ultimate naik jadi 644 (hemat) dan 1.051 ribu token setara (biasa), karena `sutradara` dan `vfx` membaca `adegan-megah.md`. Tabel pencocokan sumbernya sengaja ditaruh di `asal-usul/efek.md`, bukan di kartu, supaya tidak ikut terbaca tiap kali.

## Ditinggalkan

- **Perantara dan server** (token-optimizer-mcp, context-mode, proxy caveman): semua percakapan lewat program tambahan. Pengujian context-mode sendiri belum menunjukkan penghematan di sesi nyata.
- **Penerjemah otomatis** (cjk-token-reducer): mengirim isi pesan ke layanan terjemahan luar.
- **Hook yang selalu menyala**: aturannya ikut dibaca di setiap sesi, juga saat tidak dibutuhkan.
- **Mengalihkan kerja ke model perusahaan lain** (fable-harness dan sejenisnya): isi proyek ikut terkirim ke sana.
- **claude-alapcsomag**: lisensinya melarang pemakaian komersial, jadi tidak ada yang diambil.
- Dilihat, tidak ada yang diambil: claude-lean, snip, caveman-micro, token-saver, token-saviour, claude-token-optimizer (dua proyek dengan nama sama), claude-code-saver, Kibbles, awesome-llm-token-reduction.

## Kalau sudah punya penghemat lain

Tidak ada yang wajib, dan tidak ada yang dikerjakan dua kali:

- **graphify**: kalau proyeknya punya `graphify-out/`, council bertanya ke sana dulu.
- **ponytail**: aturannya tentang menulis kode, dan ikut disuntikkan ke setiap agent. Untuk agent yang tidak menulis kode itu mubazir. Cara membatasinya ada di README.
- **prompt-master** dan **agent-skills**: tidak bertabrakan. Pesan tugas council sudah punya bentuknya sendiri, jadi keduanya tidak dipanggil di dalam council.

## Cara mengukur

`python tests/ukur_token.py <folder versi lama>` menghitung dua hal. Folder versi lamanya bisa dibuat dengan `git worktree add ../versi-lama c6444c9`.

- **Biaya diam**: teks yang selalu ada di sesi, yaitu daftar skill dan daftar agent beserta alatnya. Dihitung dari berkasnya, 2,6 huruf per token untuk teks Indonesia. Model baru bisa menghitung sekitar 30% lebih banyak, tapi perbandingannya sama.
- **Biaya misi**: taksiran, bukan hasil menjalankan. Petunjuk yang dibaca dihitung dari berkasnya. Langkah kerja tiap peran diandaikan sama di kedua versi (25 untuk membuat, 12 untuk menilai, 15 untuk mengumpulkan data, 6 untuk peran yang dirangkap sesi utama). Harganya memakai perbandingan resmi: tulis simpanan 1,25, baca simpanan 0,05, keluaran 5, Sonnet setengah Opus.

Belum dihitung karena tidak bisa ditaksir jujur: tingkat berpikir yang sekarang `medium` untuk pembuat, langkah yang digabung, dan laporan yang lebih pendek. Ketiganya mengarah ke lebih hemat.

Batas dua belas langkah berasal dari hitungan yang sama: agent baru mulai impas sesudah 16 langkah kalau percakapan utama berisi 30 ribu token, 12 langkah di 45 ribu, dan 8 langkah di 80 ribu.
