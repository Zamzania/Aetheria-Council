---
name: profil
description: "Membuat atau memperbarui profil lokal Aetheria Council: panggilan, nada, aturan proyek, selera, dan izin alat."
argument-hint: "[lihat|buat|ubah] apa yang ingin diatur"
disable-model-invocation: true
---

# Profil council

Permintaan: $ARGUMENTS

Profil ada di `~/Documents/Aetheria_Council/profil.md`, di komputer pengguna. File ini tidak ikut plugin dan tidak pernah dikirim ke mana pun oleh tim.

1. Kalau filenya sudah ada, baca, lalu tunjukkan ringkasnya. Kalau belum, salin `${CLAUDE_PLUGIN_ROOT}/profil.contoh.md` ke sana.
2. Tanya paling banyak empat hal, hanya yang mengubah cara tim bekerja: panggilan dan nada, proyek yang punya folder aturan, izin rekam layar dan mesh AI, gaya sitasi atau daftar pantau kalau relevan. Kalau pengguna sudah menyebutnya di permintaan, jangan tanya lagi.
3. Tulis dengan kata-kata pengguna. Hapus baris contoh yang tidak dipakai supaya filenya pendek.
4. Jangan menulis kata sandi, kunci API, nomor kartu, nomor identitas, jumlah aset, atau harga beli. Kalau pengguna memintanya, jelaskan kenapa tidak.
5. Saat memperbarui, ubah barisnya saja dan jangan menghapus bagian lain. Tunjukkan baris yang berubah.
