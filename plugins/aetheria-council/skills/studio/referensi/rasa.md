# Rasa main

## 1. Peta umpan balik

Untuk tiap aksi inti, isi tabel ini. Kolom kosong adalah pekerjaan berikutnya.

| Aksi | Sebelum | Saat | Sesudah | Suara | Kamera | Keadaan |
| --- | --- | --- | --- | --- | --- | --- |

Balasan pertama muncul dalam 100 ms, juga saat server belum menjawab. Kalau server menolak, kembalikan dengan halus.

## 2. Nilai cepat

0 sampai 3 untuk tiap baris, dengan bukti: ancang-ancang terbaca, saat kena jelas, ada berat, ada reaksi lawan, suara menempel, kamera menolong, pulih memberi kesempatan, terasa beda antara lemah dan kuat. Baris terendah dikerjakan dulu.

## 3. Bobot

Angka beku, guncangan, dan ekor efek ada di kartu `vfx.md` bagian Bobot milik tim efek, supaya hanya ada satu tempat. Ringkasnya: ringan hampir tanpa beku, berat 0,05 sampai 0,08 detik, ultimate 0,10 sampai 0,15, dan jumlahnya paling lama 0,25 dalam satu detik.

Kesan berat datang dari urutan ini: ancang-ancang, cepat, kena, diam, pulih. Menambah guncangan tidak menggantikan ancang-ancang yang hilang.

## 4. Kamera

- Satu pemilik kamera dalam satu waktu.
- Guncangan dari nilai trauma 0 sampai 1 yang dikuadratkan dan turun sendiri, dengan saklar mati di pengaturan.
- Bidang pandang melebar saat cepat, menyempit saat membidik, perubahannya di bawah 15 derajat.
- Kamera mendahului arah gerak sedikit, dan tidak menembus dinding.

## 5. Gerak

- Input yang datang sedikit terlalu awal tetap dihitung (0,1 sampai 0,15 detik).
- Masih boleh melompat sebentar sesudah keluar tepi (0,08 sampai 0,12 detik).
- Percepatan pendek, pengereman lebih pendek.
- Jatuh sedikit lebih cepat daripada naik.

## 6. Tangga hadiah

Tujuh tingkat dari yang terkecil: bunyi, angka, cahaya, benda, perubahan karakter, perubahan dunia, cerita yang bisa dibagikan. Hadiah kecil memakai tingkat rendah supaya yang besar masih punya tempat naik.

Pembukaan hadiah: hening, isyarat, jeda, muncul, nama, lalu apa gunanya. Hasil undian ditentukan server sebelum animasi mulai.

## 7. Cutscene

Pembuka 10 sampai 20 detik, bos 4 sampai 8, buka kunci 3 sampai 6. Selalu bisa dilewati, dan semua keadaan pulih di setiap jalan keluar.

## 8. Mengukur keseruan

Yang bisa dihitung: berapa kali pemain mengulang tanpa disuruh, di mana ia berhenti, berapa lama sampai tertawa atau bicara. Yang tidak bisa: apakah ini seru. Untuk itu, butuh orang.
