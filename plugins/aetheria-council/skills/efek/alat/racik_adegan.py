#!/usr/bin/env python3
"""Meracik suara adegan utuh: musik latar orisinal, efek besar, dan campurannya, semua di kisi ketukan yang sama dengan gambar.

Pemakaian:
    python racik_adegan.py naskah.json --out folder [--benih 7] [--sasaran -14]

Naskah memakai satuan ketukan, bukan detik (lihat referensi/suara-adegan.md):
    {"bpm": 150, "panjang": 28,
     "musik": [{"b": 0, "akor": "Dm", "gaya": "tegang", "tenaga": 0.5}, ...],
     "lagu":  [{"b": 14, "nada": "D5", "lama": 1.5}, ...],
     "efek":  [{"b": 14, "jenis": "ledakan", "kuat": 1.0, "unsur": "cahaya", "tinta": 0.0}, ...]}

Gaya musik: lari, tegang, tahan, megah, gaib, mesin, lega, tinta, hening.
Efek: tebas, tangkis, kena, ledakan, susulan, runtuh, guruh, kristal, pecah, raksasa, meteor, cincin, bilah, desir, naik, denyut, kilau.

Hasil: campur.wav, batang/musik.wav, batang/efek.wav, adegan.json (ukuran dan peringatan).
Semua bunyi dihitung dari rumus. Melodinya kamu tulis sendiri di "lagu", jadi jangan menyalin lagu orang.
Agent tidak bisa mendengar: angkanya membuktikan waktu dan isi, bukan rasa.
"""
from __future__ import annotations

import argparse
import json
import math
import re
import sys
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).resolve().parent))
from racik_sfx import UNSUR, awal_bunyi, ayun, badan, batasi, db, dentum, denting, lebarkan, lufs, lunak_acak, moda, nada_motif, puing, pukul_tajam, rms_db, saring_gerak, tabur, tempat  # noqa: E402
from rakit_sfx import SR, _n, _pudar, _puncak1, _saring, _turun, tulis_wav  # noqa: E402

TAU = 2 * math.pi
NADA = {"C": 0, "D": 2, "E": 4, "F": 5, "G": 7, "A": 9, "B": 11}
AKOR = {"": (0, 4, 7), "m": (0, 3, 7), "7": (0, 4, 7, 10), "m7": (0, 3, 7, 10), "maj7": (0, 4, 7, 11), "sus4": (0, 5, 7), "sus2": (0, 2, 7), "dim": (0, 3, 6), "m9": (0, 3, 7, 14), "add9": (0, 4, 7, 14)}
GAYA = ("lari", "tegang", "tahan", "megah", "gaib", "mesin", "lega", "tinta", "hening")
JENIS = ("tebas", "tangkis", "kena", "ledakan", "susulan", "runtuh", "guruh", "kristal", "pecah", "raksasa", "meteor", "cincin", "bilah", "desir", "naik", "denyut", "kilau")


def kelas_nada(s):
    m = re.fullmatch(r"([A-G])([#b]?)(.*)", s)
    if not m:
        raise ValueError(f"nada '{s}' tidak dikenal")
    return (NADA[m[1]] + {"#": 1, "b": -1, "": 0}[m[2]]) % 12, m[3]


def midi(s):
    k, okt = kelas_nada(s)
    if not re.fullmatch(r"-?\d", okt):
        raise ValueError(f"nada '{s}' butuh angka oktaf, misalnya D4")
    return k + 12 * (int(okt) + 1)


def hz(m):
    return 440.0 * 2 ** ((m - 69) / 12)


def nada_akor(akor, bawah, atas):
    """Semua nada akor di antara dua nomor midi. Akhiran /X memberi nada bas sendiri."""
    dasar, _, bas = akor.partition("/")
    k, jenis = kelas_nada(dasar)
    if jenis not in AKOR:
        raise ValueError(f"akor '{akor}' tidak dikenal, pilih dari {', '.join(j or '(mayor)' for j in AKOR)}")
    isi = {(k + i) % 12 for i in AKOR[jenis]}
    return [m for m in range(bawah, atas + 1) if m % 12 in isi], (kelas_nada(bas)[0] if bas else k)


# ---------- alat musik ----------

_TABEL = {}


def tabel(f, warna, badan=0):
    """Satu putaran gelombang yang harmoniknya dibentuk menurut alatnya, dibatasi di bawah 15 kHz.
    `badan` memilih alat yang mana: tiap badan kayu atau logam menonjolkan harmonik yang berbeda, dan itu yang membuat satu seksi terdengar ramai."""
    kunci = (round(math.log2(f) * 4), warna, badan)
    if kunci not in _TABEL:
        k = np.arange(1, max(2, int(min(64, 15000 / f))) + 1)
        h = k * f
        a = {"gesek": 1 / k * (1 + 0.9 * np.exp(-((h - 2600) / 900.0) ** 2)) / (1 + (h / 9000) ** 4),
             "redup": 1 / k / (1 + (h / 1500) ** 3),
             "tembaga": 1 / k**0.75 / (1 + (h / 3400) ** 5) * (1 + 0.8 * np.exp(-((h - 1250) / 500.0) ** 2)),
             "tembaga gelap": 1 / k / (1 + (h / 750) ** 3),
             "suara a": 1 / k * (0.05 + 1.0 * np.exp(-((h - 760) / 170.0) ** 2) + 0.75 * np.exp(-((h - 1180) / 200.0) ** 2) + 0.32 * np.exp(-((h - 2700) / 380.0) ** 2) + 0.7 * np.exp(-((h - 280) / 170.0) ** 2)),
             "suara o": 1 / k * (0.04 + 1.0 * np.exp(-((h - 430) / 130.0) ** 2) + 0.55 * np.exp(-((h - 790) / 150.0) ** 2) + 0.12 * np.exp(-((h - 2600) / 340.0) ** 2) + 0.8 * np.exp(-((h - 220) / 130.0) ** 2))}[warna]
        a = a * db(np.random.default_rng([badan, 5]).normal(0, 3.5, 64)[: len(k)] * np.minimum(1, k / 3))
        fase = np.random.default_rng([len(k), badan]).random(len(k)) * TAU
        t = np.arange(2048) / 2048
        _TABEL[kunci] = _puncak1((a[:, None] * np.sin(TAU * k[:, None] * t + fase[:, None])).sum(0))
    return _TABEL[kunci]


def bunyi(f, n, warna, r, orang=4, lebar=9.0, getar=0.0):
    """Beberapa pemain sekaligus: tiap pemain sedikit sumbang dan bergetar sendiri. Hasilnya stereo."""
    x = np.zeros((n, 2))
    t = np.arange(n) / SR
    for i in range(orang):
        sen = r.normal(0, lebar) + getar * np.sin(TAU * r.uniform(4.8, 6.1) * t + r.random() * TAU) * np.clip((t - 0.12) / 0.3, 0, 1)
        fase = np.cumsum(np.broadcast_to(f * 2 ** (sen / 1200), n)) / SR + r.random()
        tb = tabel(f, warna, i % 4)
        s = np.interp(fase % 1 * 2048, np.arange(2049), np.append(tb, tb[0]))
        p = (i + 0.5) / orang
        x[:, 0] += s * math.cos(p * math.pi / 2)
        x[:, 1] += s * math.sin(p * math.pi / 2)
    return x / math.sqrt(orang)


def bentuk(n, masuk, keluar, tahan=1.0):
    u = np.ones(n)
    a, b = min(_n(masuk), n // 2), min(_n(keluar), n // 2)
    u[:a] = np.linspace(0, 1, a) ** 1.4
    u[n - b:] = np.linspace(1, 0, b) ** 1.6
    return u * np.linspace(1, tahan, n)


def gesek_pendek(f, kuat, r, lama=0.13):
    n = _n(lama + 0.06)
    x = bunyi(f, n, "gesek" if kuat > 0.45 else "redup", r, 3, 7)
    e = np.clip(np.arange(n) / _n(0.006), 0, 1) * _turun(n, lama * 0.55)
    gosok = _saring(r.standard_normal(n), 1800, 6500) * _turun(n, 0.012) * 0.10
    return (x + gosok[:, None]) * (e * _pudar(np.ones(n), 0.001, 0.03))[:, None] * kuat


def gesek_panjang(f, detik, kuat, r, tremolo=False, masuk=0.10):
    n = _n(detik + 0.25)
    terang = min(1.0, max(0.0, 1.8 * kuat - 0.25)) * bentuk(n, masuk * 2.5 + 0.05, 0.5, 0.8)  # makin ditekan makin terang, lalu melunak
    x = bunyi(f, n, "redup", r, 5, 9, 11) * (1 - 0.75 * terang)[:, None] + bunyi(f, n, "gesek", r, 6, 10, 12) * terang[:, None]
    x = (x + (_saring(r.standard_normal(n), 1500, 7000) * 0.03 * kuat)[:, None]) * bentuk(n, masuk, 0.30)[:, None]
    if tremolo:
        x *= (0.45 + 0.55 * np.abs(np.sin(math.pi * 13.3 * np.arange(n) / SR)) ** 0.7)[:, None]
    return x * kuat


def tembaga(f, detik, kuat, r):
    n = _n(detik + 0.18)
    u = np.clip(np.arange(n) / SR / 0.13, 0, 1)
    buka = (0.25 + 0.75 * u) * kuat
    x = bunyi(f, n, "tembaga gelap", r, 4, 6, 4) * (1 - buka)[:, None] + bunyi(f, n, "tembaga", r, 4, 6, 4) * buka[:, None]
    return x * bentuk(n, 0.035, 0.20, 0.82)[:, None] * kuat


def bas_panjang(f, detik, kuat, r):
    """Kontrabas dan trombon bas yang memegang nada dasar. Harmoniknya yang membuat bas tetap terdengar di pengeras suara kecil."""
    n = _n(detik + 0.22)
    x = bunyi(f, n, "redup", r, 5, 7, 6) + 0.7 * bunyi(f, n, "tembaga gelap", r, 3, 5, 3)
    return np.stack([_saring(x[:, k], 38, 900) for k in (0, 1)], 1) * (bentuk(n, 0.05, 0.22, 0.88) * kuat)[:, None]


def paduan(f, detik, kuat, r, huruf="a"):
    n = _n(detik + 0.5)
    x = bunyi(f, n, "suara " + huruf, r, 8, 14, 16)
    napas = _saring(r.standard_normal(n), 900, 4200) * 0.03
    return (x + napas[:, None]) * bentuk(n, 0.16, 0.55)[:, None] * kuat


def gebuk(kuat, r, besar=0.5):
    """Taiko: kulit yang nadanya turun, tamparan stik, dan badan kayu."""
    n = _n(0.5 + 0.9 * besar)
    t = np.arange(n) / SR
    f0 = 96 - 44 * besar
    f = f0 * (1 + 0.55 * np.exp(-t / 0.035)) * (1 + 0.004 * r.standard_normal())
    kulit = np.sin(TAU * np.cumsum(f) / SR) * np.exp(-t / (0.13 + 0.30 * besar))
    kulit += 0.45 * np.sin(TAU * np.cumsum(f * 1.59) / SR) * np.exp(-t / (0.07 + 0.10 * besar))
    stik = _saring(r.standard_normal(n), 500, 3800) * _turun(n, 0.010) * 0.35 + _saring(r.standard_normal(n), 120, 700) * _turun(n, 0.05) * 0.30
    return _pudar(_puncak1(np.tanh(1.6 * kulit) + stik * (0.5 + kuat)), 0.0006, 0.08) * kuat


def simbal(detik, kuat, r, balik=False):
    n = _n(detik)
    x = _saring(r.standard_normal(n), 3200, 15000) * _turun(n, detik * 0.28) + 0.25 * moda(n, 410, (1, 1.42, 2.31, 3.76, 5.17, 7.3, 9.1), [detik * 0.2] * 7, r)
    x = _pudar(_puncak1(x), 0.002, 0.05)
    return lebarkan((x[::-1] if balik else x) * kuat, r, 1.0)


def dawai(f, kuat, r, detik=1.6):
    """Petikan: harpa atau kotak musik."""
    n = _n(detik)
    return _pudar(moda(n, f, (1, 2.0, 3.01, 4.03, 5.06), [detik * 0.30, detik * 0.20, 0.16, 0.09, 0.05], r, 0.001), 0.0008, 0.05) * kuat


# ---------- efek besar: memakai unsur dan alat dari racik_sfx ----------

class Adegan:
    def __init__(self, naskah, benih):
        self.K = 60 / naskah["bpm"]
        self.D = naskah["panjang"] * self.K + naskah.get("ekor", 2.0)
        n = _n(self.D)
        self.bus = {k: np.zeros((n, 2)) for k in ("musik", "bawah", "efek")}
        self.kirim = {"musik": np.zeros((n, 2)), "efek": np.zeros((n, 2))}
        self.r = np.random.default_rng(benih)
        self.kena, self.naskah = [], naskah

    def taruh(self, bus, t, x, gain=0.0, ruang=0.25, pan=0.0, sinkron=0.0):
        if x.ndim == 1:
            x = np.stack([x, x], 1) * 0.71
        if pan:
            x = x * np.array([math.cos((pan + 1) * math.pi / 4), math.sin((pan + 1) * math.pi / 4)]) * 1.41
        i = int(round((t - sinkron) * SR))
        tempat(self.bus[bus], x, i, db(gain))
        if ruang:
            tempat(self.kirim["efek" if bus == "efek" else "musik"], x, i, db(gain) * ruang)

    # musik ---------------------------------------------------------------
    def musik(self):
        L = self.naskah["musik"]
        for i, m in enumerate(L):
            m["sampai"] = L[i + 1]["b"] if i + 1 < len(L) else self.naskah["panjang"]
            if m["gaya"] != "hening":
                self.r = np.random.default_rng([11, i])
                self.bagian(m, L[i + 1]["tenaga"] if i + 1 < len(L) else m["tenaga"] * 0.5)
        for j, c in enumerate(self.naskah.get("lagu", [])):
            self.r = np.random.default_rng([12, j])
            f, t, d, k = hz(midi(c["nada"])), c["b"] * self.K, c["lama"] * self.K, c.get("kuat", 0.8)
            alat = c.get("alat", "tembaga")
            if alat == "tembaga":
                self.taruh("musik", t, tembaga(f, d, k, self.r), -13, 0.45, -0.15)
                self.taruh("musik", t, tembaga(f / 2, d, k * 0.8, self.r), -15, 0.35, 0.15)
                self.taruh("musik", t, gesek_panjang(f * 2, d, k, self.r, masuk=0.05), -20, 0.45)
            elif alat == "paduan":
                self.taruh("musik", t, paduan(f, d, k, self.r), -12, 0.6)
            elif alat == "gesek":
                self.taruh("musik", t, gesek_panjang(f, d, k, self.r, masuk=0.07), -13, 0.5)
            else:
                self.taruh("musik", t, dawai(f, k, self.r, 2.2), -12, 0.7)
                self.taruh("musik", t, denting(f * 2, 1.4, self.r) * k, -25, 0.8)

    def bagian(self, m, nanti):
        K, r, g, e0 = self.K, self.r, m["gaya"], m["tenaga"]
        b0, b1 = m["b"], m["sampai"]
        T, t0 = (b1 - b0) * K, b0 * K
        e = lambda b: e0 + (nanti - e0) * (b - b0) / (b1 - b0) if g in ("tegang", "mesin") else e0  # noqa: E731
        rendah, bas = nada_akor(m["akor"], 36, 59)
        tengah = nada_akor(m["akor"], 55, 74)[0]
        tinggi = nada_akor(m["akor"], 72, 91)[0]
        fb = hz(24 + bas if bas >= 2 else 36 + bas)
        # alas rendah yang tidak pernah putus: ini yang mengisi ruang di antara hantaman
        if g != "tinta":
            n = _n(T + 0.25)
            t = np.arange(n) / SR
            s = np.sin(TAU * fb * t) + 0.35 * np.sin(TAU * 2 * fb * t + 1) + 0.12 * np.sin(TAU * 3 * fb * t)
            s = np.tanh(1.3 * s) * bentuk(n, 0.06, 0.25) * (0.85 + 0.15 * lunak_acak(n, 3, r))
            self.taruh("bawah", t0, s, -18 + 7 * e0, 0.0)
            self.taruh("musik", t0, bas_panjang(2 * fb if fb < 50 else fb, T, 0.4 + 0.6 * e0, r), -14 + 4 * e0, 0.12)
        if g in ("lari", "megah", "mesin", "tegang"):  # pola gesek 1/16, aksennya 3 3 2
            pola = [0, 2, 1, 2, 0, 2, 1, 2] if g != "mesin" else [0, 0, 2, 0, 1, 0, 2, 0]
            nd = (rendah[-5:] if g != "megah" else tengah[-5:]) or rendah
            for i in range(int(round((b1 - b0) * 4))):
                b = b0 + i / 4
                ak = 1.0 if i % 8 in (0, 3, 6) else 0.52
                x = gesek_pendek(hz(nd[pola[i % 8] % len(nd)]), ak * (0.35 + 0.65 * e(b)), r, 0.10)
                self.taruh("musik", b * K, x, -13 if g != "tegang" else -15, 0.28, -0.3)
                if g in ("lari", "megah") and i % 2 == 0:
                    self.taruh("musik", b * K, gesek_pendek(hz(rendah[0]), ak * e(b), r, 0.16), -12, 0.2, 0.3)
        if g in ("lari", "megah", "tegang", "tinta"):  # gendang besar
            for i in range(int(round((b1 - b0) * 4))):
                b, s = b0 + i / 4, i % 16
                if g == "tegang":
                    main = i % 4 == 0 or (e(b) > 0.6 and i % 2 == 0) or e(b) > 0.85
                    k = (0.45 + 0.5 * e(b)) * (1 if i % 4 == 0 else 0.6)
                elif g == "tinta":
                    main, k = i % 2 == 0, 0.75
                else:
                    main, k = s in (0, 3, 6, 8, 11, 14) or (g == "megah" and s in (12, 13, 15)), (0.95 if s in (0, 8) else 0.6) * (0.5 + 0.5 * e0)
                if main:
                    self.taruh("musik", b * K, gebuk(k, r, 0.75 if s % 8 == 0 else 0.35), -10 if g != "tinta" else -9, 0.22, r.uniform(-0.35, 0.35))
        if g in ("megah", "tahan", "gaib", "lega", "tegang"):  # bantalan
            suara = rendah[-3:-1] + tengah[:4] + (tinggi[:1] if g in ("megah", "gaib") else [])  # selo, biola alto, biola: susunan lebar, bukan satu gerombol
            for j, nd in enumerate(suara):
                p = 0.6 - 1.2 * j / max(1, len(suara) - 1)  # rendah di kanan, tinggi di kiri, seperti duduknya orkes
                if g == "tegang":
                    self.taruh("musik", t0, gesek_panjang(hz(nd), T, 0.3 + 0.6 * e0, r, True) * np.linspace(0.45 + 0.3 * e0, 1, _n(T + 0.25))[:, None], -18, 0.4, p)
                else:
                    self.taruh("musik", t0, gesek_panjang(hz(nd), T, 0.35 + 0.5 * e0, r, masuk=0.04 if g == "megah" else 0.25), -17.5, 0.5, p)
        if g in ("megah", "gaib", "tahan"):  # paduan suara
            for j, nd in enumerate(tengah[:3] + ([tinggi[0]] if g == "megah" and tinggi else [])):
                self.taruh("musik", t0, paduan(hz(nd), T, 0.45 + 0.55 * e0, r, "a" if g == "megah" else "o"), -15 if g == "megah" else -13, 0.65, (j - 1) * 0.4)
        if g == "megah":
            for nd in rendah[1:4]:
                self.taruh("musik", t0, tembaga(hz(nd), min(T, 2.2 * K), e0, r), -15, 0.35, r.uniform(-0.4, 0.4))
            self.taruh("musik", t0, simbal(2.6, 0.6 * e0, r), -14, 0.4)
            for j, nd in enumerate(tinggi[1:3]):  # biola tinggi bergetar cepat: udara di atas tiupan logam
                self.taruh("musik", t0, gesek_panjang(hz(nd), T, 0.5 + 0.5 * e0, r, True, 0.03), -18, 0.45, -0.5 + 0.2 * j)
        if g in ("gaib", "lega"):  # petikan naik turun di atas bantalan
            nd = (tengah + tinggi)[1:9]
            for i in range(int(round((b1 - b0) * 4))):
                k = [0, 2, 4, 6, 7, 5, 3, 1][i % 8] if g == "gaib" else [0, 1, 2, 4, 3, 5, 4, 2][i % 8]
                if g == "gaib" or i % 2 == 0:
                    self.taruh("musik", (b0 + i / 4) * K, dawai(hz(nd[k % len(nd)]), (0.35 + 0.5 * e0) * (1 if i % 4 == 0 else 0.6), r), -17, 0.75, math.sin(i * 0.9) * 0.6)
        if g == "mesin":  # detak roda gigi: dua kayu yang bergantian, makin rapat
            for i in range(int(round((b1 - b0) * 4))):
                b = b0 + i / 4
                if i % 2 == 0 or e(b) > 0.7:
                    self.taruh("musik", b * K, _pudar(moda(_n(0.09), 1900 if i % 4 else 1350, (1, 1.71, 2.6), [0.012, 0.008, 0.005], r), 0.0004, 0.01) * (0.4 + 0.6 * e(b)), -15, 0.3, 0.5 if i % 4 else -0.5)

    # efek ----------------------------------------------------------------
    def efek(self):
        for i, c in enumerate(self.naskah["efek"]):
            self.r = np.random.default_rng([13, i])
            c = {"kuat": 0.7, "unsur": "cahaya", "pan": 0.0, **c}
            getattr(self, "_" + c["jenis"])(c["b"] * self.K, c)

    def _bahan(self, n, u):
        return _puncak1(UNSUR[u][0](n, self.r, (293.7, 440.0, 698.5)))

    def _sub(self, t, detik, gain, serang=0.004):
        self.taruh("bawah", t, dentum(self.r, detik, serang), gain, 0.0, sinkron=0.0)

    def _tebas(self, t, c):
        r, k, g = self.r, c["kuat"], -8 + 7 * c["kuat"]
        x, pk = ayun(0.26 + 0.12 * k, k, r)
        self.taruh("efek", t - 0.028, lebarkan(x, r, 0.8), g - 8, 0.2, -c["pan"], pk)
        self.taruh("efek", t, lebarkan(pukul_tajam(r, k), r, 0.4), g + 3, 0.3, c["pan"])
        self.taruh("efek", t, badan(r, k * 0.8), g - 1, 0.2)
        n = _n(0.4 + 0.3 * k)
        self.taruh("efek", t + 0.005, lebarkan(_pudar(self._bahan(n, c["unsur"]) * _turun(n, 0.10 + 0.08 * k), 0.002), r, 0.9), g - 4, 0.5)
        self._sub(t, 0.35 + 0.4 * k, g - 6)
        self.kena.append((t, k * 0.7))

    _kena = _tebas

    def _tangkis(self, t, c):
        r, g = self.r, -10 + 8 * c["kuat"]
        self.taruh("efek", t, lebarkan(pukul_tajam(r, 0.9, 420), r, 0.5), g + 2, 0.4)
        for f, a, p in ((1870, 0, -0.3), (2640, -3, 0.3), (1240, -4, 0), (3310, -8, 0.5)):
            self.taruh("efek", t, denting(f * r.uniform(0.98, 1.02), 1.7, r, "bilah"), g - 4 + a, 0.7, p)
        self.taruh("efek", t, badan(r, 0.8), g - 3, 0.3)
        n = _n(0.8)
        self.taruh("efek", t + 0.02, lebarkan(tabur(n, 90 * np.linspace(1, 0, 16) ** 2, lambda: denting(r.uniform(3000, 7800), 0.05, r, "bilah") * 0.5, r), r, 1.0), g - 9, 0.5)
        self._sub(t, 0.8, g - 5)
        self.kena.append((t, 0.8))

    def _ledakan(self, t, c, susulan=False):
        """Retak dulu, badan, udara tersibak, dentuman rendah yang datang belakangan, lalu gemuruh dan puing yang panjang."""
        r, k = self.r, c["kuat"]
        g = -9 + 9 * k
        T = t + c.get("tinta", 0.0)
        self.taruh("efek", t, lebarkan(pukul_tajam(r, 1.0, 200 if c.get("tinta") else 0), r, 0.6), g, 0.4)
        self.taruh("efek", T, badan(r, 1.0), g + 1.5, 0.35)
        n = _n(0.7 + 0.9 * k)
        u = np.linspace(0, 1, n)
        buka = _puncak1(saring_gerak(r.standard_normal(n), 600 - 420 * u, 12000 * (1 - u) ** 1.7 + 600)) * _turun(n, 0.16 + 0.14 * k)
        self.taruh("efek", T, lebarkan(_pudar(buka, 0.001, 0.1), r, 1.0), g - 3, 0.6)
        n = _n(1.0 + 1.1 * k)
        self.taruh("efek", T + 0.01, lebarkan(_pudar(self._bahan(n, c["unsur"]) * _turun(n, 0.25 + 0.25 * k), 0.004, 0.1), r, 1.0), g - 4, 0.8, c["pan"])
        jeda = c.get("jeda_bawah", 0.10 if susulan else 0.03)
        self._sub(T + jeda, 1.0 + 1.3 * k, g - 3, 0.012)
        if not susulan:
            self._sub(T + jeda + 0.33, 2.8, g - 6, 0.10)
            n = _n(3.4)
            gem = _saring(r.standard_normal(n), 32, 210) * (0.35 + 0.65 * lunak_acak(n, 4.5, r)) * _turun(n, 1.25)
            self.taruh("efek", T + 0.12, lebarkan(_pudar(np.tanh(2 * _puncak1(gem)), 0.12, 0.3), r, 0.9), g - 6, 0.25)
            self.taruh("efek", T + 0.06, lebarkan(puing(r, 2.8, c["unsur"], None), r, 1.0), g - 9, 0.5)
        else:
            self.taruh("efek", T + 0.04, lebarkan(puing(r, 1.1, c["unsur"], None), r, 1.0), g - 9, 0.5, c["pan"])
        self.kena.append((T, k))

    def _susulan(self, t, c):
        self._ledakan(t, c, True)

    def _runtuh(self, t, c):
        """Tiang batu: benturan, gesekan batu saat miring, lalu potongannya jatuh satu per satu dan makin jarang."""
        r, k, lama = self.r, c["kuat"], c.get("lama", 3.2) * self.K
        g = -11 + 8 * k
        self.taruh("efek", t, badan(r, 1.0), g + 1, 0.4, c["pan"])
        self.taruh("efek", t, pukul_tajam(r, 0.8), g - 2, 0.4, c["pan"])
        n = _n(lama)
        gores = _saring(r.standard_normal(n), 90, 900) * lunak_acak(n, 26, r) ** 2 * np.sin(np.pi * np.linspace(0, 1, n)) ** 0.7
        self.taruh("efek", t + 0.05, lebarkan(_pudar(np.tanh(2 * _puncak1(gores)), 0.05, 0.1), r, 0.7), g - 7, 0.35, c["pan"])
        for j in range(c.get("potong", 6)):
            x = lama * (0.30 + 0.70 * (j / 6) ** 0.8) + r.uniform(-0.04, 0.04)
            b = badan(r, r.uniform(0.5, 1.0)) * r.uniform(0.6, 1.0)
            self.taruh("efek", t + x, b, g - 2 - j * 0.6, 0.35, c["pan"] + r.uniform(-0.25, 0.25))
            self._sub(t + x, 0.5, g - 9 - j)
        self.taruh("efek", t + 0.1, lebarkan(puing(r, lama + 0.8, "logam" if c["unsur"] == "logam" else "gelap", None), r, 1.0), g - 7, 0.45, c["pan"])
        self.kena.append((t, k * 0.8))

    def _guruh(self, t, c):
        r, k = self.r, c["kuat"]
        n = _n(1.6)
        retak = tabur(n, 260 * np.linspace(1, 0, 20) ** 5, lambda: _saring(r.standard_normal(_n(0.03)), 700, 7000) * _turun(_n(0.03), 0.006), r)
        gelegar = _saring(r.standard_normal(n), 45, 420) * (0.3 + 0.7 * lunak_acak(n, 9, r)) * _turun(n, 0.42)
        self.taruh("efek", t, lebarkan(_pudar(_puncak1(retak) + 0.8 * _puncak1(gelegar), 0.0008, 0.2), r, 1.0), -15 + 9 * k, 0.5, c["pan"])

    def _kristal(self, t, c):
        """Kristal tumbuh: denting yang naik berurutan, tiap batang mengunci dengan retak kecil."""
        r, k, lama = self.r, c["kuat"], c.get("lama", 0.8) * self.K
        m = 14
        for j in range(m):
            x = lama * (j / m) ** 0.85
            f = 620 * 2 ** (j / m * 1.9) * r.uniform(0.98, 1.02)
            self.taruh("efek", t + x, denting(f, 1.5, r), -17 + 7 * k - j * 0.15, 0.9, math.sin(j * 1.7) * 0.7)
            self.taruh("efek", t + x, pukul_tajam(r, 0.3, 900), -21 + 7 * k, 0.4, math.sin(j * 1.7) * 0.7)
        n = _n(lama + 0.4)
        u = np.linspace(0, 1, n)
        self.taruh("efek", t, lebarkan(_pudar(_puncak1(saring_gerak(r.standard_normal(n), 900 + 2600 * u, 2600 + 8000 * u)) * np.sin(np.pi * u) ** 0.8, 0.01, 0.1), r, 1.0), -19 + 7 * k, 0.6)

    def _pecah(self, t, c):
        """Kaca besar pecah: satu retak, hujan keping, lalu denting terakhir yang jarang."""
        r, k = self.r, c["kuat"]
        g = -13 + 8 * k
        self.taruh("efek", t, lebarkan(pukul_tajam(r, 0.8, 500), r, 0.7), g + 2, 0.5)
        n = _n(3.0)
        hujan = tabur(n, 150 * np.linspace(1, 0, 32) ** 2.6, lambda: denting(r.uniform(1500, 7200), r.uniform(0.05, 0.4), r), r)
        self.taruh("efek", t + 0.01, lebarkan(_pudar(_puncak1(hujan), 0.002, 0.3), r, 1.0), g - 1, 0.9)
        self.taruh("efek", t, badan(r, 0.6), g - 3, 0.3)
        self._sub(t + 0.02, 1.0, g - 6)
        self.kena.append((t, k * 0.8))

    def _raksasa(self, t, c):
        """Sosok besar: geraman dari nada rendah yang bergetar, dilapis tembaga rendah yang membuka."""
        r, k, lama = self.r, c["kuat"], c.get("lama", 3) * self.K
        n = _n(lama + 0.6)
        u = np.linspace(0, 1, n)
        f = 41 * (1 + 0.10 * np.sin(np.pi * u)) * (1 + 0.03 * (lunak_acak(n, 14, r) - 0.5))
        gigi = (np.cumsum(f) / SR) % 1
        ger = np.tanh(3 * (2 * gigi - 1)) * (0.55 + 0.45 * lunak_acak(n, 27, r))
        ger = saring_gerak(ger + 0.25 * r.standard_normal(n), np.full(n, 60.0), 260 + 900 * np.sin(np.pi * u) ** 1.5)
        self.taruh("efek", t, lebarkan(_puncak1(ger) * bentuk(n, 0.35, 0.7), r, 0.9), -19 + 8 * k, 0.5)
        for f0, p in ((36.7, 0), (73.4, -0.4), (110.0, 0.4), (146.8, 0.0)):
            self.taruh("musik", t, tembaga(f0, lama, 0.6 + 0.4 * k, r), -17 + 5 * k, 0.5, p)

    def _meteor(self, t, c):
        """Benda jatuh dari jauh: nadanya turun sambil mendekat, berakhir di benturan kecil tepat di ketukannya."""
        r, k = self.r, c["kuat"]
        n = _n(0.62)
        u = np.linspace(0, 1, n)
        x = _puncak1(saring_gerak(r.standard_normal(n), 2600 - 2200 * u**0.8, 6500 - 4700 * u)) * (0.05 + 0.95 * u**2.4)
        siul = np.sin(TAU * np.cumsum(2100 - 1450 * u**1.2) / SR) * u**2 * 0.16
        self.taruh("efek", t, lebarkan(_pudar(x + siul, 0.02, 0.008), r, 0.5), -17 + 9 * k, 0.4, c["pan"], 0.62)
        self.taruh("efek", t, badan(r, 0.5 + 0.4 * k), -13 + 8 * k, 0.4, c["pan"])
        n = _n(0.6)
        self.taruh("efek", t, lebarkan(_pudar(self._bahan(n, "api") * _turun(n, 0.14), 0.002), r, 0.8), -15 + 8 * k, 0.4, c["pan"])
        self._sub(t, 0.6, -18 + 9 * k)

    def _cincin(self, t, c):
        """Logam besar mengunci: benturan lempeng, dengung panjang, dan satu nada."""
        r, k = self.r, c["kuat"]
        g = -19 + 8 * k
        self.taruh("efek", t, lebarkan(pukul_tajam(r, 0.6, 180), r, 0.5), g - 1, 0.5, c["pan"])
        n = _n(2.6)
        self.taruh("efek", t, _pudar(moda(n, c.get("hz", 98), (1, 1.59, 2.14, 2.65, 3.16, 4.15, 5.4), [1.1, 0.8, 0.6, 0.5, 0.35, 0.25, 0.15], r, 0.01), 0.001, 0.2), g, 0.7, c["pan"])
        self.taruh("efek", t, denting(c.get("hz", 98) * 6, 2.0, r, "bilah"), g - 10, 0.9, -c["pan"])
        x, pk = ayun(0.4, 0.9, r)
        self.taruh("efek", t, lebarkan(x, r, 1.0), g - 5, 0.4, c["pan"], pk)
        self._sub(t, 0.9, g - 7)
        self.kena.append((t, k * 0.5))

    def _bilah(self, t, c):
        """Hujan bilah: n tancapan yang berurutan melingkar."""
        r, k, m, lama = self.r, c["kuat"], c.get("n", 14), c.get("lama", 1.2) * self.K
        for j in range(m):
            x, p = lama * j / m, math.sin(j / m * TAU) * 0.8
            self.taruh("efek", t + x, denting(r.uniform(1500, 3400), 0.5, r, "bilah"), -20 + 8 * k, 0.6, p)
            self.taruh("efek", t + x, pukul_tajam(r, 0.35, 260), -17 + 8 * k, 0.35, p)

    def _desir(self, t, c):
        x, pk = ayun(c.get("lama", 0.8) * self.K, c["kuat"], self.r)
        self.taruh("efek", t, lebarkan(x, self.r, 1.0), -15 + 8 * c["kuat"], 0.4, c["pan"], pk)

    def _naik(self, t, c):
        """Tarikan yang berhenti tepat di akhir. t adalah awalnya, `lama` panjangnya dalam ketukan."""
        r, k, T = self.r, c["kuat"], c.get("lama", 4) * self.K
        n = _n(T)
        u = np.linspace(0, 1, n)
        x = _puncak1(saring_gerak(r.standard_normal(n), 120 + 1400 * u**2, 500 + 9000 * u**2)) * u**2.2
        x += 0.5 * self._bahan(n, c["unsur"]) * u**2
        nada = np.sin(TAU * np.cumsum(110 * 2 ** (2.0 * u**1.5)) / SR) * u**2 * 0.18
        self.taruh("efek", t, lebarkan(_pudar(x + nada, 0.05, 0.006), r, 1.0), -21 + 8 * k, 0.25)
        self.taruh("musik", t + T, simbal(min(T, 1.6), 0.9 * k, r, True), -15, 0.0, 0.0, min(T, 1.6))

    def _denyut(self, t, c):
        x = _pudar(np.sin(TAU * np.cumsum(58 - 16 * np.linspace(0, 1, _n(0.26))) / SR) * _turun(_n(0.26), 0.07), 0.004, 0.03)
        for g, a in ((0.0, 0), (0.17, -4)):
            self.taruh("bawah", t + g, x, -9 + 7 * c["kuat"] + a, 0.0)

    def _kilau(self, t, c):
        r = self.r
        for j, f in enumerate((1174.7, 1760.0, 2793.8)):
            self.taruh("efek", t + 0.035 * j, denting(f, 1.8, r), -20 + 9 * c["kuat"] - j, 1.0, (j - 1) * 0.5)
        n = _n(0.5)
        self.taruh("efek", t, lebarkan(_pudar(self._bahan(n, c["unsur"]) * _turun(n, 0.14), 0.01), r, 0.9), -20 + 8 * c["kuat"], 0.6)

    # menyatukan ----------------------------------------------------------
    def campur(self):
        n = len(self.bus["musik"])
        ts = np.arange(n) / SR
        tepi = np.ones(n)  # musik menepi sebentar tiap ada yang kena, supaya hantamannya tidak perlu dikeraskan
        for t, k in self.kena:
            d = ts - t
            tepi *= 1 - (1 - db(-6 * k)) * np.where((d > -0.004) & (d < 0.07), 1.0, np.where(d >= 0.07, np.exp(-(d - 0.07) / 0.16), 0.0))
        r = np.random.default_rng(99)
        lubang = np.ones(n)
        lunak = np.ones(n)
        for m in self.naskah["musik"]:  # hening: bunyi baru berhenti, ekor ruangnya tetap ada walau tipis
            if m["gaya"] == "hening":
                a, b = m["b"] * self.K, m["sampai"] * self.K
                turun = np.clip((ts - a) / 0.03, 0, 1) * np.where(ts < b - 0.002, 1.0, 0.0)
                lubang *= 1 - turun
                lunak *= 1 - turun * (1 - db(-13))
                tahan = (ts > a) & (ts < b)
                lunak[tahan] *= np.linspace(1, db(-9), int(tahan.sum()))
        M, B, F = self.bus["musik"] * (tepi * lubang)[:, None], self.bus["bawah"] * lubang[:, None], self.bus["efek"] * lubang[:, None]
        gm = aula(self.kirim["musik"] * lubang[:, None], 2.9, r) * lunak[:, None]
        ge = aula(self.kirim["efek"] * lubang[:, None], 2.4, r) * lunak[:, None]
        M = M + gm * db(-4)
        M = (M + 0.9 * np.stack([_saring(M[:, k], 3000, 14000) for k in (0, 1)], 1)) * db(3)  # orkes buatan rumus kurang udara; di klip acuan pita atasnya 9 dB lebih kuat
        F = F + ge * db(-5)
        return M, B, F


def aula(x, detik, r):
    """Ruang besar: pantulan awal yang jarang, lalu ekor yang nada tingginya mati lebih dulu."""
    n = _n(detik * 1.15)
    t = np.arange(n) / SR
    ir = np.zeros((n, 2))
    for k in range(2):
        for a, b, w, q in ((90, 500, 0.8, 1.0), (500, 2200, 1.0, 0.8), (2200, 7000, 0.7, 0.45)):
            ir[:, k] += w * _saring(r.standard_normal(n), a, b) * np.exp(-6.9 * t / (detik * q))
        for g in (0.019, 0.031, 0.047, 0.071):
            ir[_n(g * (1 + 0.07 * k)), k] += 2.5
    ir *= np.clip(t / 0.015, 0, 1)[:, None]
    ir /= np.sqrt((ir**2).sum(0)).max()
    m = len(x) + n
    return np.fft.irfft(np.fft.rfft(x, m, axis=0) * np.fft.rfft(ir, m, axis=0), m, axis=0)[: len(x)]


def periksa_naskah(d):
    for k in ("bpm", "panjang", "musik", "efek"):
        if k not in d:
            raise ValueError(f"naskah butuh '{k}'")
    if not 40 <= d["bpm"] <= 240 or not 0 < d["panjang"] * 60 / d["bpm"] <= 180:
        raise ValueError("bpm harus 40 sampai 240 dan panjangnya paling lama 180 detik")
    if not d["musik"] or d["musik"][0]["b"] != 0:
        raise ValueError("'musik' harus mulai di ketukan 0")
    lalu = -1
    for m in d["musik"]:
        if m.get("gaya") not in GAYA:
            raise ValueError(f"gaya '{m.get('gaya')}' tidak dikenal, pilih dari {', '.join(GAYA)}")
        if m["gaya"] != "hening":
            nada_akor(m["akor"], 48, 60)
        if not lalu < m["b"] < d["panjang"] or not 0 <= m.setdefault("tenaga", 0) <= 1:
            raise ValueError(f"musik di ketukan {m['b']}: urutannya harus naik, di dalam panjang, dan tenaga 0 sampai 1")
        lalu = m["b"]
    for c in d.get("lagu", []):
        midi(c["nada"])
        c["b"], c["lama"]
    for c in d["efek"]:
        if c.get("jenis") not in JENIS:
            raise ValueError(f"efek '{c.get('jenis')}' tidak dikenal, pilih dari {', '.join(JENIS)}")
        if c.get("unsur", "cahaya") not in UNSUR:
            raise ValueError(f"unsur '{c['unsur']}' tidak dikenal, pilih dari {', '.join(UNSUR)}")
        if not 0 <= c["b"] < d["panjang"]:
            raise ValueError(f"efek {c['jenis']} di ketukan {c['b']} ada di luar panjang")
    d["efek"].sort(key=lambda c: c["b"])


def ukur(x, naskah, efek):
    """Tiga hal yang paling sering salah: meleset dari ketukan, bolong di antara hantaman, dan puncak yang tidak paling keras."""
    K, masalah, h = 60 / naskah["bpm"], [], {"kena": []}
    lalu = -9.0
    for c in naskah["efek"]:
        if c["jenis"] in ("tebas", "tangkis", "kena", "ledakan", "pecah") and c.get("kuat", 0.7) >= 0.5:
            t, rapat = c["b"] * K, c["b"] * K - lalu < 0.3
            lalu = t
            if rapat:  # serangannya tertutup kena sebelumnya, jadi tidak bisa diukur sendiri
                continue
            w = awal_bunyi(efek, t)
            s = None if w is None else round((w - t) * 1000, 1)
            h["kena"].append({"b": c["b"], "jenis": c["jenis"], "selisih_ms": s})
            if s is None or abs(s) > 20:
                masalah.append(f"{c['jenis']} di ketukan {c['b']}: serangannya meleset {s} ms")
    bl = _n(0.25)
    akhir = _n(naskah["panjang"] * K)
    bawah = np.stack([_saring(x[:, k], 30, 160) for k in range(2)], 1)
    hening = [(m["b"] * K, m["sampai"] * K) for m in naskah["musik"] if m["gaya"] == "hening"]
    L = []
    for i in range(0, akhir - bl, bl):
        t = i / SR
        if not any(a - 0.25 < t < b for a, b in hening):
            L.append((t, rms_db(bawah[i:i + bl]), rms_db(x[i:i + bl])))
    a = np.array(L)
    h["nada_rendah_db"] = {"tengah": round(float(np.median(a[:, 1])), 1), "terendah": round(float(np.percentile(a[:, 1], 5)), 1)}
    if h["nada_rendah_db"]["tengah"] - h["nada_rendah_db"]["terendah"] > 16:
        masalah.append("nada rendahnya bolong di antara hantaman. Isi dengan alas musik yang tidak putus")
    for p, q in hening:
        turun = rms_db(x[_n(max(p + 0.05, q - 0.12)):_n(q - 0.004)]) - rms_db(x[_n(max(0, p - 0.8)):_n(p)])
        h.setdefault("hening_db", []).append(round(turun, 1))
        if turun > -10:
            masalah.append(f"hening di {p:.2f} detik hanya turun {turun:.0f} dB")
    h["paling_keras_detik"] = round(float(a[np.argmax(a[:, 2]), 0]), 2)
    h["lufs"], h["puncak_dbfs"] = round(lufs(x), 1), round(20 * math.log10(max(1e-9, float(np.abs(x).max()))), 1)
    h["rugi_mono_db"] = round(rms_db(x) - rms_db(x.mean(1)), 1)
    return h, masalah


def main(argv=None):
    p = argparse.ArgumentParser(description="Meracik musik dan efek satu adegan di kisi ketukan.")
    p.add_argument("naskah")
    p.add_argument("--out", required=True)
    p.add_argument("--benih", type=int, default=7)
    p.add_argument("--sasaran", type=float, default=-14.0, help="keras rata-rata dalam LUFS")
    a = p.parse_args(argv)
    try:
        naskah = json.loads(Path(a.naskah).read_text("utf-8"))
        periksa_naskah(naskah)
    except (OSError, ValueError, KeyError, TypeError) as e:
        print(f"Naskahnya belum bisa dipakai: {e}", file=sys.stderr)
        return 2
    A = Adegan(naskah, a.benih)
    A.musik()
    A.efek()
    M, B, F = A.campur()
    x = M + B + F
    x = np.stack([_saring(x[:, k], 24, None) for k in range(2)], 1)
    for _ in range(3):  # pembatas mengubah kerasnya sedikit, jadi didekati bertahap
        g = db(a.sasaran - lufs(batasi(x)))
        x, M, B, F = x * g, M * g, B * g, F * g
    x = batasi(x)
    h, masalah = ukur(x, naskah, F)
    out = Path(a.out)
    (out / "batang").mkdir(parents=True, exist_ok=True)
    tulis_wav(out / "campur.wav", x)
    aman = 0.98 / max(0.98, float(max(np.abs(M + B).max(), np.abs(F).max())))
    tulis_wav(out / "batang" / "musik.wav", (M + B) * aman)
    tulis_wav(out / "batang" / "efek.wav", F * aman)
    (out / "adegan.json").write_text(json.dumps({"ukuran": h, "masalah": masalah, "bpm": naskah["bpm"]}, ensure_ascii=False, indent=1), "utf-8")
    print(json.dumps(h, ensure_ascii=False))
    for m in masalah:
        print("PERIKSA:", m)
    return 0


if __name__ == "__main__":
    sys.exit(main())
