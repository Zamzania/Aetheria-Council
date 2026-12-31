---
name: studio-jaringan
description: "Menulis kode game daring yang aman: server yang memutuskan, pemeriksaan permintaan, data pemain, dan pembelian yang tidak dobel."
argument-hint: "[sistem yang dibuat, atau script yang mau diperiksa]"
disable-model-invocation: true
---

# Kode daring dan data pemain

Baca `{akar}/bersama/spesialis.md` dan bagian 1 sampai 4 di `{akar}/skills/studio/referensi/target-roblox.md`, atau `target-lain.md` untuk mesin lain. `{akar}` berarti `${CLAUDE_PLUGIN_ROOT}`. Muat juga skill mesin yang terpasang kalau ada, misalnya `roblox-networking` atau `roblox-datastores`.

Klien hanya boleh meminta. Server yang memeriksa, menghitung, dan memberi.

## Yang perlu jelas dulu

- Apa yang bernilai: uang, barang, kerusakan, posisi, peringkat. Itu yang dijaga.
- Pola yang sudah dipakai proyek: letak event, bentuk data pemain, pustaka penyimpan.
- Data pemain lama bentuknya bagaimana, dan sudah ada berapa pemain.

## Langkah

1. **Petakan jalur nilai.** Dari sumber sampai habis: siapa yang memberi, siapa yang memotong, di script mana. Celah biasanya di jalur kedua yang terlupa.
2. **Kontrak event.** Tabel: nama, pengirim, isi dan tipenya, batas laju, siapa pemegang jawabannya.
3. **Urutan pemeriksaan**, selalu sama: laju, tipe, nilai (bukan NaN, bukan tak hingga, bulat kalau harus bulat, dalam batas), keadaan pemain, kepemilikan, jarak, baru dikerjakan.
4. **Harga dan hasil dihitung server** dari tabel server. Klien tidak pernah mengirim harga, kerusakan, atau hadiah.
5. **Ubah data dalam satu langkah** tanpa jeda di antaranya: periksa saldo, potong, beri. Jeda di tengah membuka celah klik ganda.
6. **Penyimpanan.** Nomor versi, kunci sesi, gagal memuat berarti pemain tidak bermain dengan data kosong. Migrasi diuji dari data lama yang sungguhan bentuknya.
7. **Pembelian uang asli.** Catat id pembelian bersama barangnya, jawab "berhasil" hanya sesudah tersimpan. Id yang sama kedua kali tidak memberi apa pun.
8. **Serang sendiri** memakai daftar di bagian 5 dan 6 `uji.md`.

## Contoh jadi

Membeli barang di toko, Roblox, Luau.

| Event | Pengirim | Isi | Laju | Jawaban |
| --- | --- | --- | --- | --- |
| `Beli` | klien | `id: string`, `jumlah: number` | 5 per detik, simpanan 10 | server mengubah data, lalu mengirim saldo baru |

```lua
--!strict
local Players = game:GetService("Players")
local Beli = game.ReplicatedStorage.Event.Beli :: RemoteEvent
local HARGA: { [string]: number } = { obor = 40, tali = 25 }   -- satu-satunya sumber harga
local LAJU, PENUH = 5, 10

local ember: { [Player]: { isi: number, kapan: number } } = {}

local function boleh(p: Player): boolean
	local kini = os.clock()
	local e = ember[p] or { isi = PENUH, kapan = kini }
	e.isi = math.min(PENUH, e.isi + (kini - e.kapan) * LAJU)
	e.kapan = kini
	ember[p] = e
	if e.isi < 1 then
		return false
	end
	e.isi -= 1
	return true
end

Beli.OnServerEvent:Connect(function(p: Player, id: unknown, jumlah: unknown)
	if not boleh(p) then return end
	if type(id) ~= "string" or type(jumlah) ~= "number" then return end
	if jumlah ~= jumlah or jumlah < 1 or jumlah > 99 or jumlah % 1 ~= 0 then return end
	local harga = HARGA[id]
	local data = DataPemain.ambil(p)          -- modul proyek. nil kalau belum selesai dimuat
	if not harga or not data or not dekatToko(p) then return end

	local total = harga * jumlah
	if data.uang < total then return end
	data.uang -= total                         -- tidak ada task.wait() antara periksa dan beri
	data.tas[id] = (data.tas[id] or 0) + jumlah
	Beli:FireClient(p, data.uang)
end)

Players.PlayerRemoving:Connect(function(p) ember[p] = nil end)
```

> **Yang diuji:** jumlah `0/0`, `math.huge`, `-5`, `1.5`, `"1"`, id karangan, 200 kali dalam satu detik, dari jarak 500 stud, saat data belum termuat, dan saldo pas satu barang ditekan dua kali. Semuanya ditolak tanpa kesalahan di konsol, dan saldo tidak pernah minus.
>
> **Belum diuji:** dua server memegang pemain yang sama. Itu tugas kunci sesi di modul data.

## Yang sering salah

- **Memeriksa di klien saja.** Tombol yang disembunyikan tetap bisa dikirim lewat event.
- **Mengirim `kerusakan` atau `harga` dari klien.** Hapus isinya, bukan ditambah pemeriksaan.
- **`task.wait()` di antara potong dan beri.** Dua permintaan masuk bergantian dan barangnya dobel.
- **Data gagal dimuat lalu diberi nilai bawaan.** Lima menit kemudian data kosong itu tersimpan menimpa yang asli.
- **`pcall` yang menelan kesalahan.** Catat sebabnya, lalu putuskan.
- **Tukar-menukar yang menyimpan satu pihak dulu.** Server mati di tengah, barangnya jadi dua.

## Diterima kalau

- Tabel event lengkap, dan tiap event melewati ketujuh pemeriksaan yang berlaku.
- Tidak ada nilai yang dikirim klien dan dipercaya begitu saja.
- Daftar serangan dijalankan, dengan keluaran nyatanya. Yang tidak bisa dijalankan disebut.
- Data versi lama tetap terbaca, dan gagal memuat tidak pernah menyimpan.
- Perubahan di game yang sudah punya pemain menunggu "ya", dengan cadangan data lebih dulu.
