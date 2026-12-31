# SFX jurus: dari kena ringan sampai ultimate

Kartu untuk `efek-sfx-jurus` dan `efek/sfx`, lanjutan dari `sfx.md`. Agent tidak bisa mendengar. Yang bisa dibuktikan: kapan bunyinya jatuh, isinya di pita mana, dan seberapa keras. Rasanya tetap dinilai telinga orang.

## 1. Lapisan menurut kelas

| Lapisan | ringan | berat | skill | ultimate |
| --- | --- | --- | --- | --- |
| desir sebelum kena | 0,26 detik, memuncak 30 ms sebelum kena | 0,35 | 0,3, atau bunyi terbang | sesudah ledakan, sebagai angin |
| serangan 1 sampai 5 kHz | ya, tiga benturan dalam 25 ms | ya | ya | dua kali: tajam di tinta, tebal di ledakan |
| badan 95 sampai 900 Hz | 0,1 detik | 0,25 | 0,2 | 0,4 |
| bas di bawah 80 Hz | **tidak ada** | 0,7 detik | 1,1 | 1,5, lalu gelombang kedua 2,1 |
| unsur | 0,1 detik | 0,15 | 0,3 sampai 0,65 | 1,5, lalu meluruh |
| motif nada | satu nada pelan | satu nada | akor | akor, dan nada terakhir sendirian |
| ruang | hampir kering | hampir kering | aula pendek | ekor panjang, dipotong mati saat hening |

Bas disimpan untuk yang berat. Kalau pukulan ringan sudah berisi bas, ultimate tidak punya tempat untuk naik.

## 2. Motif

Dua sampai lima nada milik tokoh itu. Nada pertama berbunyi di isyarat, seluruhnya dipercepat di tarikan, jadi akor di ledakan, dan nada pertama kembali sendirian di akhir. Pemain mengenali jurusnya tanpa melihat. Motifnya dibuat sendiri, bukan potongan lagu. Kalau gimnya punya musik, ambil tangga nada yang sama dengan musik pertarungannya.

## 3. Urutan ultimate

1. **Isyarat**: nada pertama, didahului versi terbaliknya 0,3 detik.
2. **Tarikan**: bahan unsur makin terang, desir naik, denyut rendah makin rapat, motif dari jarak 0,30 ke 0,06 detik. Volumenya naik sekitar 9 dB.
3. **Hening**: semuanya dipotong dalam 10 ms, termasuk gemanya. Boleh ada satu nada sangat tipis, tapi 80 ms terakhir kosong.
4. **Tinta**: tajam dan kering. Satu goresan tiap dua frame, kiri dan kanan bergantian. Bas ditahan.
5. **Ledakan** saat warna kembali: badan, bas, serangan kedua, desis lebar, unsur, akor.
6. **Gelombang kedua** 0,3 detik sesudahnya, serangannya lunak (0,1 detik). Di gim yang diukur, di sinilah bagian paling keras.
7. **Reda**: serpih makin jarang, gemuruh rendah, unsur meluruh.
8. **Sisa**: satu nada.

## 4. Menjalankan alatnya

```text
racik_sfx.py ketukan.json --out folder --unsur es --nada "F#4 C#5 G#5" --ragam 4
```

| Hasil | Dipakai untuk |
| --- | --- |
| `campur.wav` | video, dan pembanding |
| `batang/` gerak, hantaman, unsur, nada | menyetel keras pelan per kelompok di penyunting |
| `satuan/` | dipasang di gim. Kolom `titik_sinkron` di `racik.json` menyebut detik kena di dalam berkas |
| `racik.png` | spektrogram. Lubang sebelum puncak dan bas yang datang belakangan harus terlihat |

`--ragam 4` membuat empat versi tiap kena, supaya serangan beruntun tidak terdengar seperti mesin. Di gim ditambah geseran nada 3 sampai 6%.

Yang diperiksa alatnya: selisih serangan dari ketukan (batas 20 ms), kosongnya 80 ms sebelum puncak (12 dB atau lebih), bas selama tinta (12 dB di bawah ledakan), kerugian di speaker HP, kerugian kalau diputar mono, dan letak bagian paling keras.

## 5. Melapisi rekaman

Tambah di ketukannya, WAV 16 sampai 32 bit, letaknya terhadap berkas ketukan:

```json
{"t": 2.8, "nama": "puncak", "jenis": "hantam", "rupa": "pukul", "kuat": 1.0,
 "bunyi": [{"berkas": "rekaman/es-pecah.wav", "t": 0.3, "db": -4, "nada": -5, "lapis": "hantaman"},
           {"berkas": "rekaman/napas.wav", "sinkron": "awal", "balik": true, "db": -14, "lapis": "gerak"}]}
```

`sinkron` `puncak` menaruh bagian paling keras rekamannya tepat di waktunya. `nada` dalam setengah nada, dan panjangnya ikut berubah. `rendah` dan `tinggi` memotong pita dalam Hz.

- **Ganti dulu yang bendanya nyata**: serangan, badan, serpih, unsur. Yang paling terakhir diganti: bas, tarikan, dan motif, karena sintesis memang bagus di sana.
- Paling banyak empat lapis per kejadian, dan hanya satu yang memegang bas.
- Rekaman yang puncaknya sesudah 20 ms cocok untuk badan, tidak untuk serangan.
- Catat sumber dan lisensi tiap berkas menurut bagian 8 `sfx.md`.

## 6. Yang perlu didengar orang

Serahkan paling banyak lima titik, masing-masing satu pertanyaan. Yang paling berguna:

1. 0,2 detik sebelum puncak: terasa menahan napas, atau seperti suaranya putus?
2. Frame tinta: tajam, atau berisik?
3. Ledakan di speaker HP: masih terasa besar?
4. Kena ringan diputar sepuluh kali: kapan mulai mengganggu?
5. Nada terakhir: terasa selesai, atau menggantung?

## 7. Yang sering salah

- **Bas turun nada seperti "dum"**: terdengar sebagai drum. Pakai derau rendah yang bergoyang, bukan sinus yang meluncur.
- **Gema terang di luar ruangan**: langsung terasa sintetis.
- **Semua lapisan penuh dari awal**: tidak ada yang tumbuh.
- **Suara manusia dari sintesis**: jangan. Rekam, atau tinggalkan.
- **Menaikkan volume supaya terasa besar**: turunkan yang sebelumnya.
