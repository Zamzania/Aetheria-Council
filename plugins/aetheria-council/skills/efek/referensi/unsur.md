# Delapan unsur: gerak, bentuk, dan bunyinya

Kartu untuk `efek/vfx`, `efek/sfx`, dan skill `efek-*`. Mengganti warna tidak mengganti unsur. Yang membedakan unsur adalah **cara ia bergerak, cara ia mati, dan bunyi benda aslinya**.

| Unsur | Gerak | Bentuk | Mati dengan cara | Bunyi: bahan nyata yang dicari | Di alat |
| --- | --- | --- | --- | --- | --- |
| cahaya | muncul seketika, lurus, lalu menggantung | kilau empat lengan, pita tipis, lambang | mengecil jadi titik | bibir gelas digosok, lonceng kecil, garpu tala, dibalik | `--unsur cahaya` |
| gelap | menghisap ke dalam, menyeret | lubang bertepi sobek, asap berat, benang | menutup ke satu titik | gesekan kontrabas, napas dibalik, batu digeser di gua | `gelap` |
| api | menjilat ke atas, robek jadi lidah | tetesan terbalik, bara, asap | jadi asap lalu bara | kain dikibaskan, kompor gas dinyalakan, ranting dibakar | `api` |
| es | diam lalu tumbuh menyudut | taji, serpih, bunga beku | retak lalu jatuh | es dipecah, kaca tipis, salju diinjak | `es` |
| petir | melompat, jalurnya berganti tiap 1 sampai 2 frame | garis patah bercabang | putus-putus dari ujung | plastik keras diremas dekat mikrofon, dengung trafo, cambuk | `petir` |
| air | mengikuti lengkung, berat, punya ujung | pita tebal, cipratan mahkota | jadi tetes yang jatuh | kain basah dibanting, gelembung lewat sedotan, ember | `air` |
| angin | berputar, terlihat dari benda yang dibawanya | garis lengkung tipis, daun, debu | melebar sampai hilang | bambu diayun, kain layar, siulan botol | `angin` |
| logam | kaku, cepat, berhenti mendadak | garis lurus, sudut, percik jingga | percik padam satu-satu | penggaris besi, rantai, pisau digesek | `logam` |

## Aturan

1. **Satu gerak khas per unsur**, dan semua jurus tokoh itu memakainya, dari serangan ringan sampai ultimate.
2. **Unsur gabungan** punya satu yang memimpin. Api dan angin: geraknya angin, bahannya api. Bukan dua efek ditumpuk.
3. **Bekasnya khas**: api meninggalkan hangus yang masih merah di celahnya, es meninggalkan embun, petir meninggalkan retak bercabang yang padam dari ujung, air meninggalkan lantai yang lebih gelap.
4. **Warna boleh dibalik** kalau geraknya sudah jelas. Api biru tetap api. Ini cara termurah untuk membuat tokohnya berbeda.
5. **Bahan khas mengalahkan daftar ini.** Tokoh pembuat kertas punya unsur kertas, dan itu lebih kuat daripada "angin". Ambil baris yang geraknya paling dekat, lalu ganti bentuk dan bunyinya.

## Bunyi unsur di alat

`racik_sfx.py --unsur nama` membuat bahan unsurnya dari rumus: api dari deru dan letup, es dari kepingan bernada tinggi, petir dari dengung yang diputus-putus, air dari arus dan gelembung, logam dari derau yang lewat nada batang. Cukup untuk mencoba waktu dan untuk purwarupa. Untuk rilis, unsur yang bendanya nyata (api, es, air, logam) dilapisi rekaman lewat kolom `bunyi`, dan bahan alatnya diturunkan 6 sampai 10 dB sebagai perekat.
