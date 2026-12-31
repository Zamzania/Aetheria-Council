"""Bedah klip acuan: ukur gambar dan suaranya per frame, lalu jajarkan kejadiannya.

Claude tidak bisa mendengar. Skrip ini mengubah suara menjadi angka yang bisa dibaca: seberapa keras,
kapan hening, kapan hantaman, nadanya berat di bawah atau tajam di atas. Gambarnya diukur juga:
kilatan, potongan, frame hitam-putih, warna utama. Lalu keduanya dijajarkan supaya kelihatan suara
mana yang jatuh di frame mana.

Yang keluar di folder --out:
    laporan.md    ringkasan, garis waktu per setengah detik, daftar kejadian, kecocokan suara-gambar
    data.csv      satu baris per frame
    lembar.png    lembar kontak pada saat-saat penting

Ini pengukuran, bukan pendengaran. Skrip tidak tahu suara itu lonceng atau ledakan, hanya bentuknya.
Tidak memakai jaringan. Klipnya sendiri tidak diubah.

Butuh ffmpeg dan ffprobe di PATH, dan numpy:
    uv run --no-project --python 3.12 --with numpy python bedah_klip.py klip.mp4 --out bedah/
"""

import argparse
import csv
import json
import os
import re
import shutil
import subprocess
import sys

import numpy as np

SR = 44100
W, H = 96, 54
PITA = (("sub", 20, 60), ("bawah", 60, 250), ("tengah", 250, 2000), ("atas", 2000, 8000), ("udara", 8000, 20000))
LANTAI = -80.0


def jalankan(*perintah):
    p = subprocess.run(perintah, capture_output=True)
    if p.returncode:
        raise SystemExit(f"{perintah[0]} gagal: {p.stderr.decode('utf-8', 'replace').strip()[-400:]}")
    return p.stdout


def info(jalur):
    d = json.loads(jalankan("ffprobe", "-v", "error", "-show_entries",
                            "stream=codec_type,r_frame_rate,width,height:format=duration", "-of", "json", jalur))
    aliran = {s["codec_type"]: s for s in reversed(d.get("streams", []))}
    if "video" not in aliran:
        raise SystemExit("klip ini tidak punya gambar")
    a, b = aliran["video"]["r_frame_rate"].split("/")
    return {"fps": float(a) / float(b or 1), "lebar": aliran["video"]["width"], "tinggi": aliran["video"]["height"],
            "durasi": float(d["format"]["duration"]), "suara": "audio" in aliran}


def baca_gambar(jalur, fps, potong):
    vf = (f"crop={potong}," if potong else "") + f"fps={fps},scale={W}:{H}"
    mentah = jalankan("ffmpeg", "-v", "error", "-i", jalur, "-an", "-vf", vf, "-f", "rawvideo", "-pix_fmt", "rgb24", "-")
    n = len(mentah) // (W * H * 3)
    return np.frombuffer(mentah[:n * W * H * 3], np.uint8).reshape(n, H, W, 3).astype(np.float32) / 255


def ukur_gambar(rgb):
    terang = rgb @ np.array([0.2126, 0.7152, 0.0722], np.float32)
    maks, mini = rgb.max(-1), rgb.min(-1)
    sat = np.where(maks > 0.05, (maks - mini) / np.maximum(maks, 1e-6), 0)
    beda = np.zeros(len(rgb), np.float32)
    beda[1:] = np.abs(terang[1:] - terang[:-1]).mean((1, 2))
    linear = np.where(rgb <= 0.04045, rgb / 12.92, ((rgb + 0.055) / 1.055) ** 2.4) @ np.array([0.2126, 0.7152, 0.0722], np.float32)
    petak = linear.reshape(len(rgb), H // 3, 3, W // 3, 3).mean((2, 4))
    return {"petak": petak, "terang": terang.mean((1, 2)), "kontras": terang.std((1, 2)), "jenuh": (sat * maks).mean((1, 2)),
            "beda": beda, "hitam": (terang < 0.06).mean((1, 2)), "putih": (terang > 0.9).mean((1, 2)),
            "silau": (linear > 0.8).mean((1, 2)), "gelap": (terang < 0.157).mean((1, 2)),
            "warna": rgb.reshape(len(rgb), -1, 3).mean(1)}


def baca_suara(jalur):
    mentah = jalankan("ffmpeg", "-v", "error", "-i", jalur, "-vn", "-ac", "2", "-ar", str(SR), "-f", "f32le", "-")
    return np.frombuffer(mentah, np.float32).reshape(-1, 2)


def db(x):
    return 20 * np.log10(np.maximum(x, 10 ** (LANTAI / 20)))


def ukur_suara(stereo, fps, n):
    mono, jendela = stereo.mean(1), 2048
    hann = np.hanning(jendela)
    frek = np.fft.rfftfreq(jendela, 1 / SR)
    topeng = [(frek >= a) & (frek < b) for _, a, b in PITA]
    isi = np.concatenate([np.zeros(jendela // 2, np.float32), mono, np.zeros(jendela, np.float32)])
    langkah = SR / fps
    k = {"rms": np.zeros(n), "puncak": np.zeros(n), "pusat": np.zeros(n), "alir": np.zeros(n), "lebar": np.zeros(n)}
    pita, lalu = np.zeros((n, len(PITA))), None
    for i in range(n):
        a = int(i * langkah)
        kini = mono[a:a + int(langkah) + 1]
        if len(kini):
            k["rms"][i], k["puncak"][i] = np.sqrt((kini ** 2).mean()), np.abs(kini).max()
            s = stereo[a:a + int(langkah) + 1]
            k["lebar"][i] = np.sqrt(((s[:, 0] - s[:, 1]) ** 2).mean()) / (np.sqrt((s ** 2).mean()) * 2 + 1e-9)
        spek = np.abs(np.fft.rfft(isi[a:a + jendela] * hann))
        daya = spek ** 2
        pita[i] = [daya[t].sum() for t in topeng]
        k["pusat"][i] = (frek * daya).sum() / (daya.sum() + 1e-12) if daya.sum() > 1e-6 else 0
        lg = np.log1p(spek * 100)
        k["alir"][i] = np.maximum(lg - lalu, 0).mean() if lalu is not None else 0
        lalu = lg
    k["rms"], k["puncak"] = db(k["rms"]), db(k["puncak"])
    k["pita"] = pita / (pita.sum(1, keepdims=True) + 1e-12)
    return k


def puncak_lokal(x, jarak, ambang):
    """Indeks puncak yang lebih tinggi dari ambang, paling rapat sejauh `jarak` frame."""
    urut = [i for i in np.argsort(-x) if x[i] > ambang[i]]
    ambil = []
    for i in urut:
        if all(abs(i - j) >= jarak for j in ambil):
            ambil.append(int(i))
    return sorted(ambil)


def rentang(topeng, minimum):
    keluar, awal = [], None
    for i, v in enumerate(list(topeng) + [False]):
        if v and awal is None:
            awal = i
        elif not v and awal is not None:
            if i - awal >= minimum:
                keluar.append((awal, i))
            awal = None
    return keluar


def hantaman(s, fps):
    """Awal bunyi yang jelas: lonjakan spektrum yang juga menaikkan volume."""
    a = s["alir"]
    lokal = np.array([np.median(a[max(0, i - int(fps / 2)):i + int(fps / 2) + 1]) for i in range(len(a))])
    calon = puncak_lokal(a, max(2, int(fps * 0.1)), lokal * 1.6 + a.std() * 0.6)
    hasil = []
    for i in calon:
        sebelum = s["rms"][max(0, i - 3):max(1, i)].mean()
        naik = s["rms"][i:i + 3].max() - sebelum
        if naik > 2:
            hasil.append((i, float(naik)))
    return hasil


def tanjakan(s, fps):
    """Riser: volume naik cukup lurus sedikitnya 0,8 detik."""
    lembut = np.convolve(s["rms"], np.ones(5) / 5, "same")
    panjang, hasil = int(fps * 0.8), []
    for i in range(0, len(lembut) - panjang, 2):
        j = i + panjang
        while j < len(lembut) - 1 and lembut[j + 1] >= lembut[j] - 0.5 and j - i < fps * 6:
            j += 1
        potong = lembut[i:j]
        if potong[-1] - potong[0] > 10 and np.corrcoef(np.arange(len(potong)), potong)[0, 1] > 0.9:
            if not hasil or i >= hasil[-1][1]:
                hasil.append((i, j, float(potong[-1] - potong[0])))
    return hasil


def lubang(s, g, fps, bunyi):
    """Yang diambil tepat sebelum hantaman: volume, bass, atau cahaya di 2 sampai 6 frame terakhir."""
    dekat, jauh, hasil = max(2, int(round(fps * 0.1))), int(round(fps * 0.6)), []
    bass = s["pita"][:, :2].sum(1)
    for i, naik in bunyi:
        a, b = max(0, i - dekat - 1), i
        lama = slice(max(0, a - jauh), a)
        if naik < 6 or a - lama.start < dekat or s["rms"][i:i + 3].max() < np.percentile(s["rms"], 60):
            continue
        ambil = []
        turun = np.median(s["rms"][lama]) - s["rms"][a:b].min()
        if turun >= 5:
            ambil.append(f"volume -{turun:.0f} dB")
        sempit = np.median(bass[lama]) - bass[a:b].min()
        if sempit >= 0.3 and s["rms"][a:b].max() > -60:
            ambil.append(f"bass {np.median(bass[lama]) * 100:.0f}% ke {bass[a:b].min() * 100:.0f}%")
        gelap = np.median(g["terang"][lama]) - g["terang"][a:b].min()
        if gelap >= 0.08:
            ambil.append(f"terang -{gelap:.2f}")
        if ambil:
            hasil.append((i, naik, ", ".join(ambil)))
    return hasil


def kilatan(petak, fps):
    """Kilat menurut WCAG 2.3.1: tiap petak layar berbalik terang >= 10% luminans dengan sisi gelap di bawah 0,8, dan
    dihitung hanya kalau >= 25% layar berbalik ke arah yang sama dalam 0,1 detik. Dua balikan = satu kilat."""
    mini, maks, arah = petak[0].copy(), petak[0].copy(), np.zeros(petak[0].shape, int)
    naik, turun = np.zeros(petak.shape, bool), np.zeros(petak.shape, bool)
    for i, x in enumerate(petak):
        mini, maks = np.minimum(mini, x), np.maximum(maks, x)
        naik[i] = (x - mini >= 0.1) & (mini < 0.8) & (arah != 1)
        turun[i] = (maks - x >= 0.1) & (x < 0.8) & (arah != -1) & ~naik[i]
        arah[naik[i]], arah[turun[i]] = 1, -1
        kena = naik[i] | turun[i]
        mini[kena] = maks[kena] = x[kena]
    balik, lalu, mulai, lebar = [], 0, 0, max(1, round(fps * 0.1))
    for i in range(len(petak)):
        n, t = (np.any(m[max(mulai, i - lebar + 1):i + 1], 0).mean() for m in (naik, turun))
        if max(n, t) < 0.25:
            continue
        kini = 1 if n > t else -1 if t > n else -lalu or 1       # sama luas: layarnya bertukar, tetap satu balikan
        if kini != lalu:
            balik.append(i)
            lalu, mulai = kini, i + 1                            # yang sudah dihitung tidak dihitung lagi
    terbanyak = max((sum(1 for j in balik if i <= j < i + fps) for i in balik), default=0)
    return balik, terbanyak / 2


def tempo(stereo):
    """Denyut musiknya: bpm yang paling banyak menampung awal bunyi, kekuatannya (0 sampai 1), dan batas kebetulan."""
    mono, lompat, jendela = stereo.mean(1), SR // 100, 1024
    n = max(0, (len(mono) - jendela) // lompat)
    if n < 300:
        return None
    hann, alir, keras, lalu = np.hanning(jendela), np.zeros(n), np.zeros(n), None
    for i in range(n):
        spek = np.abs(np.fft.rfft(mono[i * lompat:i * lompat + jendela] * hann))
        if lalu is not None:
            alir[i] = np.maximum(np.log1p(100 * spek) - np.log1p(100 * lalu), 0).mean()
            keras[i] = np.maximum(spek - lalu, 0).sum()
        lalu = spek
    lokal = np.array([np.median(alir[max(0, i - 25):i + 26]) for i in range(n)])
    letak = np.array(puncak_lokal(alir, 7, lokal * 1.5 + alir.std() * 0.5), int)
    if len(letak) < 8:
        return None
    # yang keras lebih menentukan: tanpa bobot, gesek 1/16 yang rata saling menghapus dan denyutnya tidak terbaca
    saat, bobot = letak / 100, np.array([keras[k:k + 7].sum() for k in letak])
    bpm = np.arange(70, 180, 0.25)
    kunci = lambda t: np.abs(np.exp(2j * np.pi * t[None, :] * bpm[:, None] / 60) @ bobot) / bobot.sum()  # noqa: E731
    acak, k = np.random.default_rng(1), kunci(saat)
    batas = np.percentile([kunci(acak.uniform(0, n / 100, len(saat))).max() for _ in range(40)], 95)
    return float(bpm[k.argmax()]), float(k.max()), float(batas)


def sesudah_puncak(g, fps, puncak=None, lama=1.5):
    """Isi gambar sesudah hantaman terbesar: bagian silau, bagian gelap, dan kejadian susulan per detik."""
    b = g["beda"]
    i = int(round(puncak * fps)) if puncak is not None else int(np.argmax(np.convolve(b, np.ones(max(1, int(fps * 0.3))), "same")))
    i = min(max(0, i), len(b) - 1)
    j = min(len(b), i + max(3, int(lama * fps)))
    lokal = np.array([np.median(b[max(0, k - 5):k + 6]) for k in range(len(b))])
    susulan = [k for k in range(i + int(fps * 0.1), j - 1) if b[k] > 1.35 * lokal[k] + 0.003 and b[k - 1] <= b[k] > b[k + 1]]
    return {"detik": i / fps, "silau": float(g["silau"][i:j].mean()), "gelap": float(g["gelap"][i:j].mean()),
            "susulan": len(susulan) / max(1 / fps, (j - i) / fps),
            "warna": [nama_warna(g["warna"][min(j - 1, k)]) for k in (i + 2, (i + j) // 2, j - 1)]}


def kejadian_gambar(g, fps):
    b, k = g["beda"], []
    lokal = np.array([np.median(b[max(0, i - int(fps / 2)):i + int(fps / 2) + 1]) for i in range(len(b))])
    for i in puncak_lokal(b, max(2, int(fps * 0.06)), lokal * 3 + 0.05):
        dua_nada = g["hitam"][i] + g["putih"][i]
        naik = g["terang"][i] - g["terang"][i - 1]
        if dua_nada > 0.6 and g["jenuh"][i] < 0.12 and g["kontras"][i] > 0.2:
            jenis = "frame hitam-putih"
        elif g["putih"][i] > 0.55:
            jenis = "putih penuh"
        elif naik > 0.12:
            jenis = "kilat terang"
        elif naik < -0.12:
            jenis = "gelap mendadak"
        else:
            jenis = "potongan atau gerak besar"
        k.append((i, jenis, float(b[i])))
    return k


def nama_warna(rgb):
    r, g, b = (float(x) for x in rgb)
    mx, mn = max(r, g, b), min(r, g, b)
    if mx < 0.06:
        return "hitam"
    if (mx - mn) / mx < 0.12:
        return "putih" if mx > 0.8 else "abu"
    h = {r: ((g - b) / (mx - mn)) % 6, g: (b - r) / (mx - mn) + 2, b: (r - g) / (mx - mn) + 4}[mx] * 60
    for batas, nama in ((20, "merah"), (45, "jingga"), (70, "kuning"), (165, "hijau"), (200, "sian"), (255, "biru"),
                        (290, "ungu"), (335, "magenta"), (361, "merah")):
        if h < batas:
            return nama
    return "merah"


def tulis_csv(jalur, g, s, fps):
    with open(jalur, "w", newline="", encoding="utf-8") as f:
        t = csv.writer(f)
        t.writerow(["frame", "detik", "terang", "kontras", "jenuh", "beda", "hitam", "putih", "warna"]
                   + (["rms_db", "puncak_db", "pusat_hz", "alir", "lebar"] + [p[0] for p in PITA] if s else []))
        for i in range(len(g["terang"])):
            baris = [i, f"{i / fps:.3f}"] + [f"{g[k][i]:.3f}" for k in ("terang", "kontras", "jenuh", "beda", "hitam", "putih")]
            baris.append(nama_warna(g["warna"][i]))
            if s:
                baris += [f"{s['rms'][i]:.1f}", f"{s['puncak'][i]:.1f}", f"{s['pusat'][i]:.0f}", f"{s['alir'][i]:.3f}",
                          f"{s['lebar'][i]:.2f}"] + [f"{x:.2f}" for x in s["pita"][i]]
            t.writerow(baris)


def lembar_kontak(jalur, keluar, saat, fps):
    """Satu gambar berisi frame pada saat-saat penting, dengan detiknya."""
    pilih = "+".join(f"eq(n\\,{i})" for i in saat)
    kolom = min(6, len(saat))
    baris = -(-len(saat) // kolom)
    jalankan("ffmpeg", "-v", "error", "-y", "-i", jalur, "-an", "-vf",
             f"fps={fps},select='{pilih}',scale=300:-2,tile={kolom}x{baris}:padding=4", "-frames:v", "1", keluar)


def cap(gambar, teks):
    """Nomor frame di pojok kiri atas, digambar sendiri supaya tidak bergantung pada font di komputer."""
    bit = {"0": "75557", "1": "26227", "2": "71747", "3": "71717", "4": "55711", "5": "74717", "6": "74757", "7": "71122", "8": "75757", "9": "75717"}
    skala = max(2, gambar.shape[1] // 110)
    gambar[: 7 * skala, : (4 * len(teks) + 1) * skala] = 0
    for i, h in enumerate(teks):
        for y, b in enumerate(bit[h]):
            for x in range(3):
                if int(b) >> (2 - x) & 1:
                    gambar[(1 + y) * skala : (2 + y) * skala, (1 + 4 * i + x) * skala : (2 + 4 * i + x) * skala] = (255, 230, 0)


def semua_frame(jalur, keluar, potong, lebar=240, kolom=8):
    """Tiap frame klip, tanpa kecuali, berurutan di lembar bernomor. Mengembalikan jumlah framenya."""
    vf = (f"crop={potong}," if potong else "") + f"scale={lebar}:-2"
    satu = jalankan("ffmpeg", "-v", "error", "-i", jalur, "-an", "-vf", vf, "-frames:v", "1", "-f", "image2pipe", "-c:v", "ppm", "-")
    tinggi = int(satu.split(None, 3)[2])
    baris, ukuran = max(1, 1960 // tinggi), lebar * tinggi * 3
    os.makedirs(keluar, exist_ok=True)
    p = subprocess.Popen(["ffmpeg", "-v", "error", "-i", jalur, "-an", "-vf", vf, "-fps_mode", "passthrough", "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], stdout=subprocess.PIPE)
    n, daftar = 0, []
    while True:
        isi = []
        while len(isi) < kolom * baris and len(b := p.stdout.read(ukuran)) == ukuran:
            f = np.frombuffer(b, np.uint8).reshape(tinggi, lebar, 3).copy()
            f[-2:], f[:, -2:] = 0, 0
            cap(f, str(n + len(isi)))
            isi.append(f)
        if not isi:
            break
        nama = f"semua-{len(daftar) + 1:03d}.jpg"
        daftar.append(f"{nama}: frame {n} sampai {n + len(isi) - 1}")
        n += len(isi)
        isi += [np.zeros_like(isi[0])] * (-len(isi) % kolom)
        utuh = np.vstack([np.hstack(isi[k : k + kolom]) for k in range(0, len(isi), kolom)])
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{utuh.shape[1]}x{utuh.shape[0]}", "-i", "-",
                        "-q:v", "3", os.path.join(keluar, nama)], input=utuh.tobytes(), check=True)
    p.wait()
    with open(os.path.join(keluar, "daftar.txt"), "w", encoding="utf-8") as f:
        f.write("\n".join(daftar) + f"\njumlah: {n} frame\n")
    return n


def periksa_catatan(teks, n):
    """Catatan berbentuk `12-15 | yang terlihat`. Tiap frame dari 0 sampai n-1 harus kena tepat satu baris. Mengembalikan (jumlah baris, daftar masalah)."""
    baris = sorted((int(m[1]), int(m[2] or m[1])) for m in re.finditer(r"(?m)^\s*(\d+)(?:\s*-\s*(\d+))?\s*\|", teks))
    masalah, harap = [], 0
    for a, b in baris + [(n, n)]:
        if a > harap:
            masalah.append(f"belum dicatat: {harap} sampai {min(a, n) - 1}")
        elif a < harap:
            masalah.append(f"dicatat dua kali atau lewat akhir klip: {a}")
        harap = max(harap, b + 1)
    return len(baris), masalah


def laporan(jalur, inf, g, s, fps, saat, denyut=None, puncak=None):
    n = len(g["terang"])
    L = [f"# Bedah klip: {os.path.basename(jalur)}", "",
         f"{inf['durasi']:.2f} detik, {inf['lebar']}x{inf['tinggi']}, diukur {fps:g} frame per detik.", ""]
    gambar = kejadian_gambar(g, fps)
    balik, per_detik = kilatan(g["petak"], fps)
    bunyi = hantaman(s, fps) if s else []
    if s:
        diam = rentang(s["rms"] < max(-50, np.percentile(s["rms"], 95) - 38), int(fps * 0.12))
        naik = tanjakan(s, fps)
        keras = int(np.argmax(np.convolve(s["rms"], np.ones(3) / 3, "same")))
        L += ["## Suara", "",
              f"- Paling keras di {keras / fps:.2f} dtk ({s['rms'][keras]:.1f} dBFS). Tengahnya {np.median(s['rms']):.1f} dBFS.",
              f"- Hening: " + (", ".join(f"{a / fps:.2f}-{b / fps:.2f}" for a, b in diam) or "tidak ada"),
              f"- Tanjakan (riser): " + (", ".join(f"{a / fps:.2f}-{b / fps:.2f} (+{d:.0f} dB)" for a, b, d in naik) or "tidak ada"),
              f"- Awal bunyi yang jelas: {len(bunyi)}", ""]
        ambil = lubang(s, g, fps, bunyi)
        L += ["## Yang diambil sebelum hantaman", "",
              "Dibandingkan dengan sekitar setengah detik sebelumnya.", ""]
        L += [f"- {i / fps:.2f} dtk (naik {d:.0f} dB): {apa}" for i, d, apa in ambil] or ["Tidak ada lubang yang jelas."]
        L += [""]
    L += ["## Keamanan kilat", "",
          f"Paling banyak {per_detik:g} kilatan dalam satu detik. "
          + ("LEBIH dari 3: kurangi atau sediakan versi tenang (WCAG 2.3.1)." if per_detik > 3 else "Masih di batas 3 per detik (WCAG 2.3.1)."),
          "Yang dihitung hanya kilat yang mengenai seperempat layar atau lebih, dan kilat merah jenuh tidak diukur di sini.", ""]
    p = sesudah_puncak(g, fps, puncak)
    L += ["## Sesudah puncak", "",
          f"Puncak gambarnya di {p['detik']:.2f} dtk" + (". Kalau meleset, ulangi dengan --puncak." if puncak is None else ".")
          + f" Selama 1,5 detik sesudahnya: silau {p['silau'] * 100:.1f}% layar, gelap {p['gelap'] * 100:.0f}% layar, "
          f"{p['susulan']:.1f} kejadian susulan per detik, warna {' ke '.join(p['warna'])}.",
          "Pembanding dari enam ledakan gim yang diukur: silau 1,5 sampai 8%, gelap 16 sampai 36% di lima dari enam, susulan 0,3 sampai 4 per detik.", ""]
    if s:
        L += ["## Denyut musik", "", "Tidak cukup bunyi untuk diukur." if not denyut else
              f"Paling cocok {denyut[0]:.0f} ketukan per menit, satu ketukan {60 / denyut[0]:.2f} dtk atau {60 / denyut[0] * fps:.1f} frame. "
              f"Kekuatannya {denyut[1]:.2f}, batas kebetulan {denyut[2]:.2f}. "
              + ("Denyutnya jelas." if denyut[1] > denyut[2] * 1.15 else "Belum jelas, jangan dipakai sebagai patokan."), ""]
    L += ["## Garis waktu per 0,5 detik", "",
          "| Detik | Terang | Gerak | Warna |" + (" Volume | Berat di | Hantaman |" if s else ""),
          "|---|---|---|---|" + ("---|---|---|" if s else "")]
    lang = max(1, int(round(fps / 2)))
    for a in range(0, n, lang):
        p = slice(a, min(n, a + lang))
        b = f"| {a / fps:.1f} | {g['terang'][p].mean():.2f} | {g['beda'][p].mean() * 100:.1f} | {nama_warna(g['warna'][p].mean(0))} |"
        if s:
            pita = s["pita"][p].mean(0)
            jml = sum(1 for i, _ in bunyi if a <= i < a + lang)
            b += f" {s['rms'][p].max():.0f} dB | {PITA[int(np.argmax(pita))][0]} {pita.max() * 100:.0f}% | {jml or ''} |"
        L.append(b)
    if s:
        L += ["", "## Suara terhadap gambar", "",
              "Selisih positif berarti suaranya sesudah gambarnya. Kosong berarti tidak ada kejadian gambar dalam 4 frame.", "",
              "| Suara (dtk) | Naik | Berat di | Kejadian gambar | Selisih frame |", "|---|---|---|---|---|"]
        for i, d in bunyi:
            dekat = min(gambar, key=lambda k: abs(k[0] - i), default=None)
            ada = dekat and abs(dekat[0] - i) <= 4
            pita = s["pita"][i:i + 3].mean(0)
            L.append(f"| {i / fps:.2f} | +{d:.0f} dB | {PITA[int(np.argmax(pita))][0]} | "
                     f"{dekat[1] if ada else ''} | {i - dekat[0] if ada else ''} |")
    L += ["", "## Kejadian gambar", "", "| Detik | Frame | Jenis | Besar |", "|---|---|---|---|"]
    L += [f"| {i / fps:.2f} | {i} | {j} | {b * 100:.0f} |" for i, j, b in gambar]
    L += ["", "Lembar kontak (`lembar.png`) berisi, urut kiri ke kanan: " + ", ".join(f"{i / fps:.2f}" for i in saat) + "."]
    return "\n".join(L) + "\n"


def main(argv=None):
    ap = argparse.ArgumentParser(description="Ukur gambar dan suara sebuah klip per frame.")
    ap.add_argument("klip")
    ap.add_argument("--out", required=True, help="folder hasil, dibuat kalau belum ada")
    ap.add_argument("--fps", type=float, help="frame per detik yang diukur (bawaan: mengikuti klip, paling tinggi 60)")
    ap.add_argument("--potong", help="bagian layar yang diukur, format ffmpeg lebar:tinggi:x:y, misalnya kalau ada bingkai blur")
    ap.add_argument("--puncak", type=float, help="detik hantaman terbesar, kalau tebakan alatnya meleset")
    ap.add_argument("--semua", action="store_true", help="tambah lembar berisi setiap frame klip, bernomor, di folder semua/")
    ap.add_argument("--periksa", metavar="CATATAN", help="cek catatan per frame (baris `dari-sampai | isi`): ada yang bolong atau dobel atau tidak")
    a = ap.parse_args(argv)
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")
    if not os.path.isfile(a.klip):
        print(f"tidak ada: {a.klip}", file=sys.stderr)
        return 2
    if not (shutil.which("ffmpeg") and shutil.which("ffprobe")):
        print("ffmpeg dan ffprobe tidak ada di PATH", file=sys.stderr)
        return 2
    inf = info(a.klip)
    if a.periksa:
        n = int(jalankan("ffprobe", "-v", "error", "-select_streams", "v:0", "-count_packets", "-show_entries", "stream=nb_read_packets", "-of", "csv=p=0", a.klip).split(b",")[0])
        with open(a.periksa, encoding="utf-8") as f:
            jumlah, masalah = periksa_catatan(f.read(), n)
        print(f"{jumlah} baris untuk {n} frame: " + ("; ".join(masalah) or "lengkap, tidak ada yang bolong"))
        return 1 if masalah else 0
    fps = a.fps or min(60.0, inf["fps"])
    g = ukur_gambar(baca_gambar(a.klip, fps, a.potong))
    n = len(g["terang"])
    bunyi = baca_suara(a.klip) if inf["suara"] else None
    s = ukur_suara(bunyi, fps, n) if inf["suara"] else None
    penting = {i for i, _, b in sorted(kejadian_gambar(g, fps), key=lambda k: -k[2])[:12]}
    if s:
        penting |= {i for i, _ in sorted(hantaman(s, fps), key=lambda k: -k[1])[:6]}
    saat = sorted(penting | {int(n * x) for x in (0, 0.25, 0.5, 0.75)} | {n - 1})
    os.makedirs(a.out, exist_ok=True)
    tulis_csv(os.path.join(a.out, "data.csv"), g, s, fps)
    lembar_kontak(a.klip, os.path.join(a.out, "lembar.png"), saat, fps)
    md = laporan(a.klip, inf, g, s, fps, saat, tempo(bunyi) if s else None, a.puncak)
    with open(os.path.join(a.out, "laporan.md"), "w", encoding="utf-8") as f:
        f.write(md)
    print(md)
    if a.semua:
        print(f"semua/: {semua_frame(a.klip, os.path.join(a.out, 'semua'), a.potong)} frame, urutannya di daftar.txt")
    return 0


if __name__ == "__main__":
    sys.exit(main())
