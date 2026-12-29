#!/usr/bin/env python3
"""Mengukur mix atau vokal. Angkanya menunjukkan di mana harus mendengar, bukan bagus atau tidaknya.

    python ukur_audio.py mix lagu.wav [--acuan acuan.wav] [--json hasil.json]
    python ukur_audio.py vokal rekaman.wav [--json hasil.json]

Butuh ffmpeg di PATH dan numpy. Berkas hanya dibaca. Tidak ada yang diunggah.
Vokal sebaiknya kering dan sendirian. Musik di belakangnya membuat pelacak nada salah baca.
"""
from __future__ import annotations

import argparse
import json
import re
import shutil
import subprocess
import sys
from pathlib import Path

import numpy as np

SR = 48_000
PITA = (("sub", 20, 80), ("dengung", 80, 200), ("keruh", 200, 500), ("badan", 500, 2000),
        ("tajam", 2000, 5000), ("desis", 5000, 10000), ("udara", 10000, 16000))
NADA = ("C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B")


class Gagal(Exception):
    pass


def ffmpeg(*arg):
    p = subprocess.run(["ffmpeg", "-hide_banner", "-nostdin", *arg], capture_output=True)
    if p.returncode:
        raise Gagal("ffmpeg: " + p.stderr.decode("utf-8", "replace").strip().splitlines()[-1][:200])
    return p


def muat(jalur, kanal=2, sr=SR):
    b = ffmpeg("-v", "error", "-i", str(jalur), "-vn", "-ac", str(kanal), "-ar", str(sr), "-f", "f32le", "-").stdout
    x = np.frombuffer(b, "<f4").reshape(-1, kanal).astype(np.float64)
    if len(x) < sr // 2:
        raise Gagal("rekaman lebih pendek dari setengah detik")
    if not np.any(np.abs(x) > 1e-5):
        raise Gagal("rekaman ini hening")
    return x


def loudness(jalur):
    teks = ffmpeg("-i", str(jalur), "-vn", "-af", "ebur128=peak=true", "-f", "null", "-").stderr.decode("utf-8", "replace")
    akhir = teks[teks.rfind("Summary:"):]
    ambil = lambda pola: float(m[1]) if (m := re.search(pola, akhir)) and m[1] not in ("-inf", "nan") else None
    return {"lufs": ambil(r"I:\s+(-?[\d.]+|-inf|nan) LUFS"), "lra": ambil(r"LRA:\s+(-?[\d.]+|nan) LU"),
            "puncak_sejati": ambil(r"Peak:\s+(-?[\d.]+|-inf|nan) dBFS")}


def db(x):
    return 10 * np.log10(np.maximum(x, 1e-12))


def daya_pita(x, n=8192):
    """Daya per pita per potongan. x satu kanal."""
    m = len(x) // (n // 2) - 1
    if m < 1:
        x, m = np.pad(x, (0, n)), 1
    j = np.hanning(n)
    f = np.fft.rfftfreq(n, 1 / SR)
    pilih = [(f >= a) & (f < b) for _, a, b in PITA]
    hasil = np.empty((m, len(PITA)))
    for i in range(m):
        s = np.abs(np.fft.rfft(x[i * n // 2: i * n // 2 + n] * j)) ** 2
        hasil[i] = [s[p].sum() for p in pilih]
    return hasil


def detik(t):
    return f"{int(t // 60)}:{t % 60:05.2f}"


def ukur_mix(jalur, acuan=None):
    x = muat(jalur)
    m = x.mean(1)
    h = {"berkas": Path(jalur).name, "durasi": round(len(x) / SR, 2), **loudness(jalur)}
    p = daya_pita(m)
    bagian = db(p.mean(0) / p.mean(0).sum())
    h["keseimbangan_db"] = {n: round(float(v), 1) for (n, *_), v in zip(PITA, bagian)}
    if acuan:
        q = daya_pita(muat(acuan).mean(1))
        beda = bagian - db(q.mean(0) / q.mean(0).sum())
        h["beda_dari_acuan_db"] = {n: round(float(v), 1) for (n, *_), v in zip(PITA, beda)}
    L, R = x[:, 0], x[:, 1]
    e = (L**2).mean() * (R**2).mean()
    h["korelasi_kiri_kanan"] = round(float((L * R).mean() / np.sqrt(e)), 2) if e > 1e-16 else None
    pl, pr = daya_pita(L).mean(0), daya_pita(R).mean(0)
    h["hilang_di_mono_db"] = {n: round(float(v), 1) for (n, *_), v in
                              zip(PITA, db(p.mean(0)) - db((pl + pr) / 2))}
    n = int(0.4 * SR)
    potong = m[: len(m) // n * n].reshape(-1, n) if len(m) >= n else m[None]
    rms, puncak = np.sqrt((potong**2).mean(1)), np.abs(potong).max(1)
    isi = rms > rms.max() * 10 ** (-30 / 20)
    crest = 20 * np.log10(puncak[isi] / rms[isi])
    h["puncak_terhadap_rata_db"] = {"p10": round(float(np.percentile(crest, 10)), 1), "tengah": round(float(np.median(crest)), 1)}
    k = np.abs(x).max(1) >= 0.999
    tepi = np.flatnonzero(np.diff(np.concatenate([[0], k.astype(int), [0]])))
    klip = [(a, z) for a, z in zip(tepi[::2], tepi[1::2]) if z - a >= 3]
    h["klip"] = {"jumlah": len(klip), "detik": [detik(a / SR) for a, _ in klip[:8]]}
    if len(p) > 4:
        jumlah = p.sum(1)
        ramai = jumlah > np.percentile(jumlah, 50) * 0.3
        for nama, i in (("tajam", 4), ("desis", 5), ("keruh", 2)):
            r = np.where(ramai, p[:, i] / np.maximum(jumlah, 1e-12), 0)
            urut, ambil = np.argsort(-r), []
            for u in urut:
                if len(ambil) == 3 or r[u] < 2 * np.median(r[ramai]):
                    break
                if all(abs(u - v) * 4096 / SR > 1 for v in ambil):
                    ambil.append(int(u))
            h[f"detik_{nama}"] = [detik(u * 4096 / SR) for u in sorted(ambil)]
    diam = potong[rms <= np.percentile(rms, 5)]
    h["bagian_terpelan_db"] = round(float(20 * np.log10(np.sqrt((diam**2).mean()) + 1e-9)), 1)
    return h


def lacak_nada(x, sr=16_000, langkah=160, rendah=70, tinggi=1100):
    """Pelacak nada YIN. Kembalikan f0 (0 untuk tak bernada) dan keteraturannya per 10 ms."""
    W = 1024
    tau_maks, tau_min = int(sr / rendah), int(sr / tinggi)
    N = 2 * W
    x = np.concatenate([np.zeros(W // 2), x, np.zeros(N + tau_maks)])
    n = (len(x) - N - tau_maks) // langkah
    f0, teratur = np.zeros(n), np.zeros(n)
    batas = max(1e-7, 10 ** (-45 / 10) * np.percentile(x**2, 99.5))
    kum = np.concatenate([[0], np.cumsum(x**2)])
    for i in range(n):
        a = i * langkah
        s = x[a:a + W + tau_maks]
        e0 = (kum[a + W] - kum[a])
        if e0 / W < batas:
            continue
        F = np.fft.rfft(s, 4096)
        G = np.fft.rfft(s[:W], 4096)
        r = np.fft.irfft(F * np.conj(G), 4096)[:tau_maks + 1]
        t = np.arange(tau_maks + 1)
        d = e0 + (kum[a + t + W] - kum[a + t]) - 2 * r
        d[0] = 0
        c = np.ones(tau_maks + 1)
        c[1:] = d[1:] * t[1:] / np.maximum(np.cumsum(d[1:]), 1e-12)
        calon = np.flatnonzero(c[tau_min:tau_maks] < 0.15)
        k = tau_min + (calon[0] if len(calon) else int(np.argmin(c[tau_min:tau_maks])))
        while k + 1 < tau_maks and c[k + 1] < c[k]:
            k += 1
        teratur[i] = 1 - min(1, max(0, c[k]))
        if c[k] < 0.25 and 0 < k < tau_maks:
            p, q, u = c[k - 1], c[k], c[k + 1]
            geser = 0.5 * (p - u) / (p - 2 * q + u) if p - 2 * q + u > 1e-12 else 0
            f0[i] = sr / (k + geser)
    return f0, teratur


def jernih(teratur):
    """Nada terhadap derau dalam dB, dari keteraturan gelombangnya."""
    r = np.clip(teratur, 1e-3, 0.9995)
    return 10 * np.log10(r / (1 - r))


def nama_nada(midi):
    m = int(round(midi))
    return f"{NADA[m % 12]}{m // 12 - 1}"


def ukur_vokal(jalur):
    x = muat(jalur, 1, 16_000)[:, 0]
    f0, teratur = lacak_nada(x)
    ada = f0 > 0
    if ada.sum() < 30:
        raise Gagal("terlalu sedikit nada yang jelas. Pakai rekaman vokal kering tanpa musik")
    midi = np.full(len(f0), np.nan)
    midi[ada] = 69 + 12 * np.log2(f0[ada] / 440)
    sudut = np.exp(2j * np.pi * midi[ada])
    setem = float(np.angle((sudut * teratur[ada]).sum()) / (2 * np.pi))
    halus = midi.copy()
    for i in np.flatnonzero(ada):
        w = midi[max(0, i - 9): i + 10]
        halus[i] = np.nanmedian(w)
    potongan, awal = [], None
    for i in range(len(midi) + 1):
        putus = i == len(midi) or np.isnan(midi[i]) or (awal is not None and abs(halus[i] - np.nanmedian(halus[awal:i])) > 0.8)
        if awal is not None and putus:
            if i - awal >= 25:
                potongan.append((awal, i))
            awal = None
        if awal is None and i < len(midi) and not np.isnan(midi[i]):
            awal = i
    nada = []
    for a, z in potongan:
        tepi = min(6, (z - a) // 6)
        v = midi[a + tepi:z - tepi]
        t = np.arange(len(v)) / 100
        naik, pangkal = np.polyfit(t, v, 1)
        sisa = v - (naik * t + pangkal)
        pusat = float(np.median(v))
        d = {"detik": detik(a / 100), "panjang": round((z - a) / 100, 2), "nada": nama_nada(pusat - setem),
             "meleset_sen": round(100 * (pusat - setem - round(pusat - setem))),
             "geser_sen": round(100 * naik * (len(v) / 100)), "goyang_sen": round(100 * float(sisa.std())),
             "jernih_db": round(float(np.median(jernih(teratur[a:z]))), 1)}
        if z - a >= 60:
            n = 2048
            s = np.abs(np.fft.rfft(sisa * np.hanning(len(sisa)), n)) ** 2
            f = np.fft.rfftfreq(n, 0.01)
            pita = (f >= 3) & (f <= 9)
            puncak = int(np.argmax(np.where(pita, s, 0)))
            kuat = s[(f > f[puncak] - 1) & (f < f[puncak] + 1)].sum() / max(s[f > 0.8].sum(), 1e-12)
            lebar = float(np.sqrt(2) * sisa.std() * 100 / np.sinc(f[puncak] * 0.064))  # jendela 64 ms melunakkan goyangan
            if kuat > 0.55 and lebar > 10:
                d["vibrato"] = {"per_detik": round(float(f[puncak]), 1), "lebar_sen": round(lebar)}
        nada.append(d)
    if not nada:
        raise Gagal("tidak ada nada yang ditahan lebih dari seperempat detik")
    panjang = [d for d in nada if d["panjang"] >= 0.6] or nada
    peta = {}
    for d in nada:
        peta.setdefault(d["nada"], []).append(d["meleset_sen"])
    vib = [d["vibrato"] for d in panjang if "vibrato" in d]
    med = lambda k: round(float(np.median([d[k] for d in panjang])))
    return {"berkas": Path(jalur).name, "durasi": round(len(x) / 16_000, 2),
            "kisaran": [nama_nada(np.nanpercentile(midi, 3) - setem), nama_nada(np.nanpercentile(midi, 97) - setem)],
            "setem_dari_440_sen": round(100 * setem), "jumlah_nada": len(nada),
            "meleset_tengah_sen": round(float(np.median([abs(d["meleset_sen"]) for d in nada]))),
            "geser_nada_panjang_sen": med("geser_sen"), "goyang_nada_panjang_sen": med("goyang_sen"),
            "jernih_db": round(float(np.median(jernih(teratur[ada]))), 1),
            "vibrato": {"nada_bervibrato": len(vib), "dari": len(panjang),
                        "per_detik": round(float(np.median([v["per_detik"] for v in vib])), 1) if vib else None,
                        "lebar_sen": round(float(np.median([v["lebar_sen"] for v in vib]))) if vib else None},
            "nada_paling_meleset": sorted(({"nada": k, "meleset_sen": round(float(np.mean(v))), "kali": len(v)}
                                           for k, v in peta.items() if len(v) >= 2 and abs(np.mean(v)) >= 15),
                                          key=lambda d: -abs(d["meleset_sen"]))[:4],
            "nada": nada}


def tampil_mix(h):
    b = [f"# Ukuran mix: {h['berkas']}", "", f"- Durasi {h['durasi']} detik",
         f"- Loudness {h['lufs']} LUFS, rentang {h['lra']} LU, puncak sejati {h['puncak_sejati']} dBTP",
         f"- Puncak terhadap rata-rata: tengah {h['puncak_terhadap_rata_db']['tengah']} dB, terpadat {h['puncak_terhadap_rata_db']['p10']} dB",
         f"- Kiri dan kanan: korelasi {h['korelasi_kiri_kanan']}", f"- Bagian paling pelan {h['bagian_terpelan_db']} dBFS (ini derau ruangnya kalau rekaman punya bagian kosong)",
         f"- Klip: {h['klip']['jumlah']}" + (f" (mulai {', '.join(h['klip']['detik'])})" if h["klip"]["jumlah"] else ""), "",
         "| Pita | Hz | Bagian (dB) | Beda dari acuan | Hilang di mono |", "| --- | --- | --- | --- | --- |"]
    acu = h.get("beda_dari_acuan_db", {})
    for n, a, z in PITA:
        b.append(f"| {n} | {a}-{z} | {h['keseimbangan_db'][n]} | {acu.get(n, '')} | {h['hilang_di_mono_db'][n]} |")
    b.append("")
    for n in ("tajam", "desis", "keruh"):
        if h.get(f"detik_{n}"):
            b.append(f"- Dengarkan bagian {n} di {', '.join(h[f'detik_{n}'])}")
    if h["puncak_sejati"] is not None and h["puncak_sejati"] > -1:
        b.append("- Puncak sejati di atas -1 dBTP. Bisa pecah sesudah diubah ke MP3 atau AAC.")
    if min(h["hilang_di_mono_db"][n] for n in ("sub", "dengung")) < -3:
        b.append("- Bagian rendah hilang lebih dari 3 dB di mono. Cek pelebar atau fase.")
    b += ["", "Ini pengukuran, bukan pendengaran. Beda 3 dB ke atas dari acuan layak didengar, belum tentu salah."]
    return "\n".join(b)


def tampil_vokal(h):
    v = h["vibrato"]
    b = [f"# Ukuran vokal: {h['berkas']}", "", f"- Kisaran di rekaman ini: {h['kisaran'][0]} sampai {h['kisaran'][1]}",
         f"- {h['jumlah_nada']} nada. Meleset tengah {h['meleset_tengah_sen']} sen dari nada terdekat, sesudah setem lagu "
         f"disesuaikan {h['setem_dari_440_sen']:+d} sen",
         f"- Nada panjang: bergeser {h['geser_nada_panjang_sen']:+d} sen dari awal ke akhir, bergoyang {h['goyang_nada_panjang_sen']} sen",
         f"- Vibrato di {v['nada_bervibrato']} dari {v['dari']} nada panjang"
         + (f", sekitar {v['per_detik']} kali per detik, lebar {v['lebar_sen']} sen" if v["per_detik"] else ""),
         f"- Nada terhadap derau {h['jernih_db']} dB (turun kalau berangin, serak, atau ruangnya berisik)", ""]
    for d in h["nada_paling_meleset"]:
        b.append(f"- {d['nada']} rata-rata {d['meleset_sen']:+d} sen, {d['kali']} kali")
    b += ["", "| Detik | Panjang | Nada | Meleset | Geser | Goyang | Vibrato |", "| --- | --- | --- | --- | --- | --- | --- |"]
    pilih = sorted(sorted(h["nada"], key=lambda d: -d["panjang"])[:15], key=lambda d: d["detik"])
    for d in pilih:
        w = d.get("vibrato")
        b.append(f"| {d['detik']} | {d['panjang']} | {d['nada']} | {d['meleset_sen']:+d} | {d['geser_sen']:+d} | {d['goyang_sen']} | "
                 + (f"{w['per_detik']}/dtk, {w['lebar_sen']} sen" if w else "") + " |")
    b += ["", "Bandingkan dengan rekamanmu yang lain, bukan dengan penyanyi lain. Masuk nada dari bawah atau menggeser "
          "nada dengan sengaja ikut terhitung meleset, jadi dengarkan dulu sebelum memperbaiki."]
    return "\n".join(b)


def main(argv=None):
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = ap.add_subparsers(dest="perintah", required=True)
    for nama in ("mix", "vokal"):
        s = sub.add_parser(nama)
        s.add_argument("berkas", type=Path)
        s.add_argument("--json", type=Path)
        if nama == "mix":
            s.add_argument("--acuan", type=Path)
    a = ap.parse_args(argv)
    try:
        if not shutil.which("ffmpeg"):
            raise Gagal("ffmpeg tidak ada di PATH. Di Windows bisa dipasang dengan: winget install Gyan.FFmpeg")
        for f in filter(None, (a.berkas, getattr(a, "acuan", None))):
            if not f.is_file():
                raise Gagal(f"berkas tidak ada: {f}")
        h = ukur_mix(a.berkas, a.acuan) if a.perintah == "mix" else ukur_vokal(a.berkas)
    except Gagal as e:
        print(f"Gagal: {e}", file=sys.stderr)
        return 2
    print((tampil_mix if a.perintah == "mix" else tampil_vokal)(h))
    if a.json:
        a.json.write_text(json.dumps(h, ensure_ascii=False, indent=2), encoding="utf-8")
    return 0


if __name__ == "__main__":
    sys.exit(main())
