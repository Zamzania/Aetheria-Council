# Audit naskah

## 1. Menyiapkan

```
python alat/prepare_audit.py naskah.docx --level skripsi --out <folder kerja>/audit-1
```

Menerima `.docx`, `.md`, `.txt`. PDF diubah dulu ke Word. Folder tujuan harus kosong, dan tiap putaran memakai folder baru.

Yang dihasilkan: naskah bernomor baris, daftar bagian, rantai rumusan sampai simpulan, dan temuan mekanis. Naskah penulis-tahun dan naskah catatan kaki sama-sama terbaca. Peta tiap catatan kaki ke daftar pustakanya:

```
python alat/catatan_kaki.py <folder audit>/manuscript.md --out peta.md
```

Baca seluruh naskah sekali sebelum menilai modul pertama.

## 2. Empat belas modul

| ID | Pertanyaannya |
| --- | --- |
| M01 | Bagian yang diwajibkan pedoman ada semua, termasuk lampiran yang dijanjikan metode? |
| M02 | Tiap rumusan punya tujuan dan simpulan yang menjawabnya, dengan istilah yang sama? |
| M03 | Masalahnya dibuktikan ada, atau hanya dinyatakan? Celahnya punya catatan pencarian? |
| M04 | Pustaka dibandingkan atau dijejer? Teorinya dipakai lagi di Bab IV? |
| M05 | Cara penelitian ini bisa menjawab pertanyaan itu? |
| M06 | Tiap konsep didefinisikan sekali dan punya indikator yang bisa diamati? |
| M07 | Jumlah, tanggal, dan total sama di teks, tabel, dan lampiran? |
| M08 | Analisisnya mengikuti cara yang dijanjikan, dan tafsirannya datang dari data? |
| M09 | Ada kalimat yang lebih kuat dari buktinya? |
| M10 | Nama, angka, cakupan, dan istilah sama dari Bab I sampai V? |
| M11 | Sumber mendukung kalimat yang menunjuknya? Gaya sitasi seragam? |
| M12 | Ada risiko integritas yang punya bukti? |
| M13 | Sumbangannya bisa diucapkan dalam satu kalimat, dan itu yang disimpulkan? |
| M14 | Khusus disertasi: benang merah antarstudi dan publikasinya |

Untuk S1 ukurannya pekerjaan yang benar dan utuh pada masalah nyata. Kebaruan tidak dituntut.

## 3. Status tiap modul

| Status | Kapan |
| --- | --- |
| `found` | ada masalah nyata, dikutip dari naskah |
| `not_found` | pertanyaannya bisa dijawab dari naskah dan tidak ada masalah |
| `not_assessable` | bahannya tidak ada, sebutkan apa yang kurang |
| `not_applicable` | tidak berlaku untuk jenis penelitian ini, sebutkan alasannya |

## 4. Beratnya temuan

| `severity` | Akibatnya | Syarat |
| --- | --- | --- |
| `critical` | simpulan utama bisa salah | `status` `confirmed` dan `confidence` `high` |
| `major` | penguji pasti meminta diperbaiki | `confirmed` atau `likely` |
| `minor` | memperbaiki naskah | boleh `potential` |

Sebelum menulis `critical` atau `major`, cari penjelasan yang tidak bersalah lebih dulu: mungkin dijelaskan di catatan kaki atau lampiran. Selera bukan temuan. Jangan menuduh plagiat atau tulisan AI dari gaya bahasa. Kalau penting, sebut bukti apa yang bisa memastikannya dan beri status `not_assessable`.

## 5. Hasil audit dari AI lain

Yang dibawa pengguna dari mesin pencari ber-AI, chatbot lain, atau pemeriksa otomatis adalah kumpulan klaim, bukan temuan. Pecah jadi tabel, lalu buka sumbernya satu per satu:

| No | Klaimnya | Letak di naskah | Putusan: benar, salah, tidak bisa dipastikan | Sumber yang dibuka | Yang diubah |
| --- | --- | --- | --- | --- | --- |

Naskah hanya berubah untuk yang benar. Yang salah dijawab dengan buktinya, supaya pengguna bisa menjelaskan kalau ditanya. Yang tidak bisa dipastikan ditulis begitu, tidak diam-diam diikuti.

**Bukti sudah membaca.** Untuk dokumen panjang, laporan menyebut jumlah halamannya dan rentang halaman yang benar-benar dibaca. Alat pembaca sering berhenti di tengah tanpa memberi tahu. "Tidak disebut di undang-undang ini" hanya boleh ditulis kalau seluruhnya terbaca atau teksnya sudah dicari utuh.

## 6. Menulis hasilnya

Simpan `audit.json` di folder audit, lalu jalankan `python alat/report_audit.py <folder audit>`. Skrip menolak audit yang tidak konsisten, dan membetulkan nomor baris dari kutipannya.

```json
{
  "level": "skripsi",
  "research_type": "qualitative",
  "summary": "Tiga atau empat kalimat: isi naskah, apakah rantainya utuh, satu hal yang paling perlu dibereskan.",
  "modules": {
    "M01": {"status": "not_found", "coverage": "full", "basis": "Semua bagian ada."},
    "M02": {"status": "found", "coverage": "full", "basis": "Dua rumusan, satu simpulan."},
    "M12": {"status": "not_assessable", "coverage": "limited", "basis": "Tidak ada laporan kemiripan.",
            "missing": "laporan kemiripan atau teks sumbernya"}
  },
  "findings": [
    {"id": "F1", "module": "M02", "related": ["M09"], "title": "Rumusan kedua tidak dijawab",
     "severity": "major", "status": "confirmed", "confidence": "high", "line": 16,
     "quote": "potongan persis dari naskah, 8 sampai 300 huruf",
     "problem": "Apa yang salah dan akibatnya.", "fix": "Tindakan yang bisa langsung dikerjakan."}
  ],
  "defence_questions": [
    {"question": "...", "why": "...", "strong_answer": "...", "findings": ["F1"]}
  ]
}
```

- Semua modul untuk jenjangnya muncul tepat sekali. `coverage`: `full`, `partial`, atau `limited`.
- Satu masalah satu pemilik: modul tempat perbaikannya dimulai. Modul lain masuk `related`.
- Nomor temuan tetap sama di putaran berikutnya supaya kemajuannya terlihat.
- `fix` yang hanya berisi "perbaiki" belum selesai ditulis.

Hasilnya `report.md` untuk pengguna dan pembimbing, serta `feedback.md` berisi butir terpenting per bab. Perbaiki dari hulu: rumusan dan metode dulu, angka dan ejaan terakhir.
