---
name: efek-suasana
description: "Menghidupkan tempat: hujan, kabut, api, air, salju, angin, cahaya, dan suara latarnya, dengan jatah yang aman untuk HP."
argument-hint: "[tempatnya, jam dan cuacanya, mesinnya, dan perasaan yang dicari]"
disable-model-invocation: true
---

# Efek suasana dan cuaca

Baca `{akar}/bersama/spesialis.md`, bagian 4 di `{akar}/skills/studio/referensi/dunia.md`, bagian 3 dan 5 di `{akar}/skills/efek/referensi/sfx.md`, dan satu kartu mesin efek (`target-roblox.md` atau `target-lain.md` di folder yang sama dengan `sfx.md`). `{akar}` berarti `${CLAUDE_PLUGIN_ROOT}`.

Suasana terasa hidup kalau benda-benda di sana **bereaksi** pada cuacanya. Hujan yang jatuh di lantai kering terasa seperti tirai di depan kamera.

## Yang perlu jelas dulu

- Satu kata untuk perasaannya, dan apa yang dilakukan pemain di sana. Tempat bertarung harus lebih bersih dari tempat berjalan.
- Jam, arah angin, dan sumber cahaya utama. Satu tempat satu arah angin.
- Perangkat kecilnya, dan apa yang sudah memakan jatah di tempat itu.

## Langkah

1. **Tiga lapis jarak.** Jauh (kabut, siluet, awan), tengah (tirai hujan, asap cerobong), dekat (tetes di pagar, daun yang lewat). Lapis dekat jarang dan disengaja.
2. **Penyebab dan akibat.** Untuk tiap cuaca tulis tiga akibat: apa yang basah, apa yang bergerak, siapa yang berteduh.
3. **Cahaya dan warna dulu.** Sebagian besar suasana selesai di sini: jam, warna bayangan, tebal kabut. Partikel menyusul.
4. **Ikuti pemain, bukan peta.** Hujan dan salju hanya ada di kotak sekitar kamera, dan berhenti di bawah atap.
5. **Putaran yang tidak ketahuan.** Dua atau tiga lapis dengan panjang ulang berbeda dan tidak habis dibagi satu sama lain, misalnya 7, 11, dan 17 detik.
6. **Kejadian kecil.** Tiap 20 sampai 60 detik satu hal: petir jauh, burung terbang, lampu berkedip sekali. Jaraknya acak.
7. **Suara latar** tiga lapis: hamparan (angin, hujan), titik (tetes di seng, dahan), kejadian (guntur). Hamparan 12 sampai 20 dB di bawah suara main.
8. **Perpindahan** 10 sampai 40 detik: angin dulu, lalu cahaya, lalu tetes pertama, baru deras.
9. **Jatah.** Suasana paling banyak sepertiga jatah partikel. Turunkan jumlah sebelum menurunkan ukuran.

## Bahan jadi

| Cuaca | Yang membuatnya percaya | Yang sering terlupa |
| --- | --- | --- |
| hujan | garis miring searah angin, percik di permukaan datar, permukaan jadi lebih gelap dan mengilap | tetes dari tepi atap masih jatuh sesudah hujan berhenti |
| kabut | tebal di tempat rendah, menipis oleh angin, warnanya mengikuti langit | kabut tidak setebal itu di dalam ruangan |
| api | lidah api dari bawah ke atas, cahaya bergoyang tidak teratur, asap di atasnya | bagian terang api kecil, sisanya jingga gelap |
| salju | jatuh pelan dan berayun, menumpuk di sisi yang kena angin | langkah dan suara jadi teredam |
| air mengalir | tekstur bergerak lebih cepat di tempat sempit, buih di balik batu | air membasahi tepinya |
| panas | udara bergetar di dekat tanah, debu halus, bayangan keras | orang dan hewan pindah ke teduh |

## Contoh jadi

Pasar ikan sebelum subuh, hujan baru reda. Perasaan: "sebentar lagi ramai."

> **Cahaya:** jam 05.10, langit biru tua di timur, bayangan biru keabuan. Tiga lampu petromaks jingga di sepanjang lorong. Lantai semen basah memantulkan ketiganya.
>
> **Angin:** dari laut, kiri ke kanan. Terpal, asap rokok, dan bendera kecil semuanya bergerak ke kanan.
>
> | Lapis | Isi | Jumlah hidup |
> | --- | --- | --- |
> | jauh | kabut tipis di atas air, dua lampu perahu bergoyang | 0 partikel, bidang bergambar |
> | tengah | uap dari ember es, asap satu kompor | 14 |
> | dekat | tetes dari tepi terpal di empat titik, percik kecil di genangan | 12 |
> | sesekali | seekor kucing lewat, terpal menumpahkan air sekali | 0 sampai 8 |
>
> **Suara:** ombak pelan (hamparan), tetes di ember seng tiap 1,7 dan 2,3 detik (titik), mesin perahu mendekat sekali tiap 40 sampai 70 detik (kejadian).
>
> **Kalau pemain datang jam 06.00:** petromaks mati satu per satu, uapnya hilang, dan tetes terpal berhenti.
>
> **HP:** kabut laut dan percik dibuang, uap 14 jadi 5, pantulan lantai diganti gambar yang diam. Yang tetap: tiga lampu, arah angin, tetes seng.

Total di puncak 34 partikel. Suasananya datang dari lantai basah dan bunyi seng, dan keduanya hampir gratis.

## Yang sering salah

- Kabut dipakai menutupi peta yang belum jadi. Pemain merasakannya sebagai batas.
- Semua ujung bercahaya, daun berkilau, debu emas di mana-mana. Sisakan satu.
- Hujan menembus atap, atau berbunyi sama di dalam dan di luar.
- Api berkedip dengan irama tetap. Pakai jumlah dua gelombang yang panjangnya beda.
- Cuaca yang menutupi musuh di arena. Tipiskan di dekat pertarungan.

## Diterima kalau

- Tiap cuaca punya tiga akibat yang terlihat atau terdengar.
- Semua benda bergerak ke arah angin yang sama.
- Pengulangan tidak ketahuan dalam dua menit, dihitung dari kelipatan panjang ulangnya.
- Jumlah partikel dan cahaya ditulis, untuk komputer dan HP.
- Musuh dan tanda bahaya tetap terbaca, dicek di cuaca terburuk.
