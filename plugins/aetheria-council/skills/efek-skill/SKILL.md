---
name: efek-skill
description: "Merancang efek skill dan satu paket kemampuan: proyektil, area, tameng, sembuh, penguat, dash, dan panggilan yang serasi."
argument-hint: "[tokoh, daftar skill dan fungsinya, dan mesinnya]"
disable-model-invocation: true
---

# Efek skill dan paket kemampuan

Baca `{akar}/bersama/spesialis.md`, `{akar}/bersama/alat.md`, lalu `kena-dan-kombo.md`, `unsur.md`, dan `vfx.md` di `{akar}/skills/efek/referensi/`, ditambah satu kartu mesin di folder itu. `{akar}` berarti `${CLAUDE_PLUGIN_ROOT}`.

Skill berada di antara pukulan dan ultimate. Tugasnya menjawab tiga pertanyaan dalam setengah detik: siapa yang memakainya, apa gunanya, dan daerah mana yang berbahaya.

## Yang perlu jelas dulu

- Fungsi tiap skill dalam satu kata: melukai, menahan, menyembuhkan, menguatkan, memindahkan, memanggil.
- Bentuk dan ukuran daerah kenanya, dari kode atau dari pengguna. Efeknya digambar di atas bentuk itu.
- Pemakainya pemain, musuh, atau keduanya.
- Ultimate tokohnya, kalau sudah ada. Skill memakai bahasa yang sama dengan ukuran lebih kecil.

## Langkah

1. **Tabel paket.** Tiap skill satu baris: fungsi, bentuk dasar, arah gerak, lama, tempat di layar. Dua skill dengan bentuk dan arah yang sama harus diubah salah satunya.
2. **Bahasa fungsi.** Yang melukai bertepi tajam dan bergerak keluar. Yang menolong bertepi lengkung dan bergerak naik atau masuk. Yang menahan punya permukaan. Yang memindahkan punya garis dari sini ke sana.
3. **Pakai baris di bagian 4 `kena-dan-kombo.md`** untuk urutan awal, tengah, dan akhir tiap jenis.
4. **Tanda bahaya lebih dulu daripada keindahan.** Tepi daerah kena tampil paling sedikit 0,5 detik sebelumnya kalau orang perlu menghindar, dengan warna yang hanya dipakai untuk bahaya.
5. **Kepala, badan, ekor** untuk yang terbang: kepala menentukan arah, badan menentukan bahan, ekor menentukan cepatnya.
6. **Yang bertahan lama harus tenang.** Tameng dan aura menyala penuh 0,3 detik, lalu turun ke 25% sampai kena sesuatu.
7. **Akhir yang jujur.** Efek padam pada saat fungsinya padam, bukan setengah detik sesudahnya.
8. **Lembar dan pratinjau per skill** dengan `"kelas": "skill"`, lalu satu lembar kontak berisi puncak semua skill berdampingan.
9. **Di badan tokohnya.** Untuk skill andalan, susun sekali di `efek-panggung-3d`: tangan yang menyebabkannya, cahaya yang mengenai muka dan lantai, dan kamera yang tidak memotong.
10. **Hitung bersama**: semua skill tokoh ini menyala sekaligus, dikali jumlah pemain.

## Contoh jadi

Penjaga lentera. Bahannya nyala api, kertas, dan minyak. Empat skill.

| Skill | Fungsi | Bentuk | Arah | Lama | Tempat di layar |
| --- | --- | --- | --- | --- | --- |
| Lempar lentera | melukai, satu titik | bulat, kertasnya terkelupas saat terbang | lurus ke depan | 0,45 terbang, 0,9 sisa | setinggi dada |
| Lantai minyak | melukai, daerah 4 meter | genangan yang tepinya menyala dulu | tepi ke tengah, lalu ke atas | 0,8 tanda, 1,2 api | lantai |
| Sangkar kertas | menahan | lipatan kertas setengah bola, rusuk bambu | menutup dari atas | 4 detik | sekeliling badan |
| Nyala kecil | menyembuhkan | tiga api kecil yang naik melengkung | naik, lalu masuk ke dada | 1,6 | badan |

> ```json
> {"judul": "Lentera dilempar", "sebab": "Nyala di dalam kertas lepas dan mengejar gelap", "kelas": "skill", "fps": 60, "durasi": 2.4, "ketukan": [
>   {"t": 0.0,  "nama": "diangkat", "jenis": "tenang", "kuat": 0.1},
>   {"t": 0.25, "nama": "disulut", "jenis": "pemicu", "rupa": "kilau", "kuat": 0.35},
>   {"t": 0.93, "nama": "menyentuh", "jenis": "hening", "sampai": 1.0, "kuat": 0},
>   {"t": 1.0,  "nama": "pecah", "jenis": "hantam", "rupa": "panah", "kuat": 1.0},
>   {"t": 1.12, "nama": "abu kertas", "jenis": "akibat", "rupa": "bara", "sampai": 2.0, "kuat": 0.4}]}
> ```
>
> ```json
> {"judul": "Lantai menyala", "sebab": "Minyak yang tumpah menyala dari tepi ke tengah", "kelas": "skill", "fps": 60, "durasi": 3.0, "ketukan": [
>   {"t": 0.0,  "nama": "minyak menyebar", "jenis": "tenang", "kuat": 0.1},
>   {"t": 0.3,  "nama": "tepinya tersulut", "jenis": "naik", "sampai": 1.1, "kuat": 0.5},
>   {"t": 1.1,  "nama": "padam sekejap", "jenis": "hening", "sampai": 1.2, "kuat": 0},
>   {"t": 1.2,  "nama": "menyembur", "jenis": "hantam", "rupa": "tanah", "kuat": 1.0},
>   {"t": 1.4,  "nama": "bara", "jenis": "akibat", "rupa": "bara", "sampai": 2.6, "kuat": 0.4}]}
> ```
>
> **Apinya sama, bedanya di gerak.** Lentera bergerak lurus, lantai menutup ke tengah, sangkar turun, nyala kecil naik. Dalam hitam putih keempatnya tetap terbaca.
>
> **Penyembuhnya juga api**, tapi tidak punya sudut tajam, tidak punya kilat, dan nadanya naik. Warnanya kuning pucat, bukan jingga, supaya tidak terbaca sebagai kena bakar.
>
> **Sangkar kertas** hampir kosong di tengah: pemain di dalamnya masih melihat musuh. Saat kena, satu lipatan penyok di titik itu. Tinggal seperempat, kertasnya berlubang di tempat yang sudah kena, jadi sisa kekuatannya terlihat tanpa batang nyawa.
>
> **Terukur** (`--unsur api --nada "G4 D5"`): kena lentera dan semburan meleset 0 dan 2 ms, kilat 1 per detik, bagian nyaris putih 3,5% dan 3,6% layar.
>
> **Dibuang:** naga api, lingkaran sihir, dan hujan lentera. Yang terakhir disimpan sebagai calon ultimate.

## Yang sering salah

- **Satu paket, satu bentuk, empat warna.** Ubah geraknya dulu, warnanya terakhir.
- **Lingkaran sihir di bawah semua skill.** Pemain berhenti melihatnya, dan tanda bahaya ikut hilang.
- **Gambar lebih besar daripada daerah kena.** Orang yang mati merasa ditipu, dan orang yang selamat tidak tahu kenapa.
- **Tameng yang menyilaukan pemakainya.** Lihat dari kamera pemain, bukan dari luar.
- **Proyektil hilang sebelum ledakannya muncul.** Ganti di frame yang sama.
- **Efek penguat berupa bola besar.** Aura tipis di tepi badan sudah cukup.

## Diterima kalau

- Tabel paketnya ada, dan tidak ada dua baris dengan bentuk dan arah yang sama.
- Tepi gambar sama dengan tepi kena, diuji dengan menampilkan keduanya bersamaan.
- Orang yang belum pernah melihatnya bisa menebak fungsi tiap skill dari lembar hitam putih.
- Semua skill lolos kedua alat, dan jumlah benda hidupnya dihitung untuk pemain terbanyak.
- Batal, mati, dan habis waktu sama-sama membersihkan efeknya.
