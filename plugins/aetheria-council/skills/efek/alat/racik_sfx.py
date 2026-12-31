#!/usr/bin/env python3
"""Meracik SFX berlapis dari lembar ketukan: kena, kombo, skill, sampai ultimate.

Pemakaian:
    python racik_sfx.py ketukan.json --out folder --unsur cahaya
        [--nada "D4 A4 F5"] [--ruang dimensi|luar|aula] [--benih 7] [--sasaran -16]

Unsur: cahaya, gelap, api, es, petir, air, angin, logam.

Hasil:
    campur.wav            campuran jadi, 48 kHz stereo
    batang/*.wav          gerak, hantaman, unsur, nada (jumlahnya sama dengan campuran sebelum dibatasi)
    satuan/NN_nama.wav    tiap kejadian sendiri-sendiri untuk dipasang di mesin game
    racik.json            titik sinkron dan semua angka ukurannya
    racik.png             spektrogram dengan garis ketukan, kalau Pillow ada

Semua bunyi dihitung dari rumus, jadi bebas hak cipta orang lain. Rekaman milikmu bisa
dilapiskan lewat kolom "bunyi" di lembar ketukan (lihat referensi/lembar-ketukan.md).
Agent tidak bisa mendengar: angkanya membuktikan waktu dan isi, bukan rasa.
"""
from __future__ import annotations

import argparse
import json
import math
import re
import sys
import wave
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).resolve().parent))
from rakit_sfx import KELAS, RUPA, SR, _n, _pudar, _puncak1, _saring, _turun, periksa, tulis_wav  # noqa: E402

TAU = 2 * math.pi
LAPIS = ("gerak", "hantaman", "unsur", "nada")
BINGKAI = 1 / 30


# ---------- alat dasar ----------

def db(x):
    return 10 ** (x / 20)


def rms_db(x):
    return 20 * math.log10(max(1e-9, float(np.sqrt(np.mean(np.square(x))))))


def tempat(kanvas, x, i, gain=1.0):
    """Tambahkan x ke kanvas mulai sampel i, potong yang keluar."""
    a, z = max(0, i), min(len(kanvas), i + len(x))
    if a < z:
        kanvas[a:z] += x[a - i:z - i] * gain


def saring_gerak(x, bawah, atas):
    """Saring pita yang tepinya bergerak. `bawah` dan `atas` larik Hz sepanjang waktu."""
    N, lompat = 1024, 256
    p = np.concatenate([np.zeros(N), x, np.zeros(N)])
    hasil, jendela = np.zeros(len(p)), np.hanning(N + 1)[:N]
    f = np.fft.rfftfreq(N, 1 / SR)
    m = 1 + (len(p) - N) // lompat
    idx = np.arange(m) * lompat
    pos = np.clip((idx - N / 2) / max(1, len(x) - 1), 0, 1)
    b, a = (np.interp(pos, np.linspace(0, 1, len(v)), v)[:, None] for v in (np.atleast_1d(bawah), np.atleast_1d(atas)))
    blok = p[idx[:, None] + np.arange(N)] * jendela
    G = 1 / (1 + (b / np.maximum(f, 1)) ** 4) / (1 + (f / a) ** 4)
    blok = np.fft.irfft(np.fft.rfft(blok, axis=1) * G, N, axis=1) * jendela
    for i, j in enumerate(idx):
        hasil[j:j + N] += blok[i]
    return hasil[N:N + len(x)] / 1.5


def lunak_acak(n, hz, r):
    """Kurva acak halus 0..1, berubah kira-kira `hz` kali per detik."""
    k = max(2, int(n / SR * hz) + 3)
    return np.interp(np.arange(n), np.linspace(0, n, k), r.random(k))


def moda(n, f, rasio, turun, r, goyang=0.004):
    """Benda padat yang dipukul: beberapa nada yang mati dengan kecepatan berbeda."""
    t = np.arange(n) / SR
    x = np.zeros(n)
    for i, (q, d) in enumerate(zip(rasio, turun)):
        fi = f * q * (1 + r.normal(0, goyang))
        if fi < SR * 0.42:
            x += np.sin(TAU * fi * t + r.random() * TAU) * np.exp(-t / d) / (1 + 0.55 * i)
    return x


KACA = (1.0, 2.32, 4.25, 6.63, 9.38)      # mangkuk atau gelas
BILAH = (1.0, 2.76, 5.40, 8.93, 13.34)    # batang logam bebas
LEMPENG = (1.0, 1.59, 2.14, 2.65, 3.16, 4.15)


def denting(f, detik, r, macam="kaca"):
    n = _n(detik)
    rasio, k = {"kaca": (KACA, 0.24), "bilah": (BILAH, 0.30), "lempeng": (LEMPENG, 0.10)}[macam]
    x = moda(n, f, rasio, [detik * k / (1 + 0.8 * i) for i in range(len(rasio))], r)
    klik = _saring(r.standard_normal(n), 2500, 9000) * _turun(n, 0.0025)
    return _pudar(_puncak1(x) + 0.25 * _puncak1(klik), 0.0006, 0.02)


def tabur(n, per_detik, buat, r):
    """Banyak bunyi kecil dengan kepadatan yang berubah. per_detik: angka atau larik."""
    x = np.zeros(n)
    padat = np.broadcast_to(np.interp(np.linspace(0, 1, 256), np.linspace(0, 1, np.size(per_detik)), np.atleast_1d(per_detik)), 256)
    for i in range(256):
        for _ in range(r.poisson(max(0.0, padat[i]) * n / SR / 256)):
            tempat(x, buat(), int((i + r.random()) / 256 * n), r.uniform(0.25, 1.0) ** 1.6)
    return x


def lebarkan(x, r, seberapa=0.6):
    """Mono jadi stereo lewat beda waktu dan warna kecil. Bagian bawah tetap di tengah."""
    bawah = _saring(x, None, 160)
    atas = x - bawah
    g = _n(0.0004 + 0.011 * seberapa)
    lain = np.concatenate([np.zeros(g), atas[:-g]]) if g < len(x) else atas
    s = (_saring(atas, 160, 2600) - _saring(lain, 160, 6000)) * 0.35 * seberapa
    return np.stack([bawah + atas + s, bawah + atas - s], 1)


RUANG = {"luar": (0.9, 1900, 0.16, 0.055), "aula": (1.9, 3600, 0.26, 0.022), "dimensi": (3.4, 5200, 0.34, 0.030)}


def gema(x, ruang, r, kirim=1.0):
    """Ekor ruang stereo dari derau yang meluruh: nada tinggi mati lebih dulu."""
    detik, terang, basah, awal = RUANG[ruang]
    n = _n(detik * 1.1)
    t = np.arange(n) / SR
    ir = np.zeros((n, 2))
    for k in range(2):
        d = r.standard_normal(n)
        ir[:, k] = (_saring(d, 120, 600) * np.exp(-6.9 * t / detik) + _saring(d, 600, 2200) * np.exp(-6.9 * t / (detik * 0.72))
                    + _saring(d, 2200, terang) * np.exp(-6.9 * t / (detik * 0.38)))
        if ruang == "luar":  # pantulan jauh yang terpisah, bukan ekor padat
            ir[:, k] *= 0.35
            for g in (0.11, 0.19, 0.31):
                ir[_n(g * (1 + 0.05 * k)), k] += 9 * (0.36 - g)
    ir *= np.clip(t / 0.012, 0, 1)[:, None]
    ir /= np.sqrt(np.sum(ir**2, 0)).max()
    m = len(x) + n
    F = np.fft.rfft(x, m, axis=0)
    basahnya = np.fft.irfft(F * np.fft.rfft(ir, m, axis=0), m, axis=0)
    hasil = np.zeros((m + _n(awal), 2))
    hasil[: len(x)] += x
    hasil[_n(awal):] += basahnya * basah * kirim
    return hasil


# ---------- nada ----------

NAMA = {"C": 0, "D": 2, "E": 4, "F": 5, "G": 7, "A": 9, "B": 11}


def hz(nada):
    m = re.fullmatch(r"([A-Ga-g])([#b]?)(\d)", nada.strip())
    if not m:
        raise ValueError(f"nada '{nada}' tidak dikenal, tulis seperti A4, F#5, atau Bb3")
    s = NAMA[m[1].upper()] + {"#": 1, "b": -1, "": 0}[m[2]]
    return 440 * 2 ** ((s + 12 * (int(m[3]) + 1) - 69) / 12)


# ---------- unsur ----------

def _api(n, r, motif):
    deru = _saring(r.standard_normal(n), 70, 620) * (0.35 + 0.9 * lunak_acak(n, 9, r) ** 2)
    desis = _saring(r.standard_normal(n), 900, 4200) * lunak_acak(n, 14, r) ** 3
    letup = tabur(n, 26, lambda: _saring(r.standard_normal(_n(0.03)), r.uniform(500, 1600), r.uniform(2500, 7000)) * _turun(_n(0.03), r.uniform(0.002, 0.007)), r)
    return _puncak1(deru) + 0.30 * _puncak1(desis) + 0.45 * _puncak1(letup)


def _es(n, r, motif):
    keping = tabur(n, 34, lambda: denting(r.uniform(1700, 5200), r.uniform(0.08, 0.35), r, "lempeng"), r)
    retak = tabur(n, 20, lambda: _saring(r.standard_normal(_n(0.018)), 900, 6500) * _turun(_n(0.018), 0.0022), r)
    embun = _saring(r.standard_normal(n), 3500, 9500) * (0.4 + 0.6 * lunak_acak(n, 3, r))
    return _puncak1(keping) + 0.55 * _puncak1(retak) + 0.10 * _puncak1(embun)


def _petir(n, r, motif):
    f = 74 * (1 + 0.10 * (lunak_acak(n, 22, r) - 0.5))
    gigi = 2 * ((np.cumsum(f) / SR) % 1) - 1
    pintu = (lunak_acak(n, 48, r) > 0.42).astype(float) * (0.3 + 0.7 * lunak_acak(n, 17, r))
    pintu = np.convolve(pintu, np.ones(96) / 96, "same")
    dengung = np.tanh(3 * _saring(gigi, 90, 3200)) * pintu
    cambuk = tabur(n, 13, lambda: _saring(r.standard_normal(_n(0.05)), 1200, 8000) * _turun(_n(0.05), r.uniform(0.003, 0.012)), r)
    return 0.7 * _puncak1(dengung) + 0.9 * _puncak1(cambuk)


def _air(n, r, motif):
    pusat = 380 + 900 * lunak_acak(n, 2.2, r)
    arus = saring_gerak(r.standard_normal(n), pusat * 0.55, pusat * 2.1) * (0.45 + 0.55 * lunak_acak(n, 5, r))

    def gelembung():
        m = _n(r.uniform(0.025, 0.09))
        u = np.arange(m) / m
        f = r.uniform(320, 1300) * (1 + r.uniform(0.15, 0.6) * u)
        return np.sin(TAU * np.cumsum(f) / SR) * np.sin(np.pi * u) * np.exp(-3 * u)

    return _puncak1(arus) + 0.42 * _puncak1(tabur(n, 30, gelembung, r))


def _angin(n, r, motif):
    p = 260 + 1100 * lunak_acak(n, 1.6, r) ** 1.4
    tiup = saring_gerak(r.standard_normal(n), p * 0.6, p * 1.7)
    siul = saring_gerak(r.standard_normal(n), p * 2.4, p * 2.6)
    return _puncak1(tiup) * (0.4 + 0.6 * lunak_acak(n, 3, r)) + 0.30 * _puncak1(siul)


def _gelap(n, r, motif):
    t = np.arange(n) / SR
    d = sum(np.sin(TAU * motif[0] / 4 * q * t + r.random() * TAU) / (1 + i * 0.4) for i, q in enumerate((1, 1.007, 1.498, 2.012, 2.94, 4.03)))
    napas = _saring(r.standard_normal(n), 130, 900) * lunak_acak(n, 2.4, r) ** 2
    gerogot = tabur(n, 16, lambda: (_saring(r.standard_normal(_n(0.12)), 180, 1500) * _turun(_n(0.12), 0.03))[::-1], r)
    return 0.8 * np.tanh(1.6 * _puncak1(d)) + 0.55 * _puncak1(napas) + 0.6 * _puncak1(gerogot)


def _cahaya(n, r, motif):
    t = np.arange(n) / SR
    x = np.zeros(n)
    for f in motif:
        for q, a in ((1, 0.8), (2, 1.0), (3, 0.35), (4, 0.5)):
            x += a * np.sin(TAU * f * q * (1 + r.normal(0, 0.0012)) * t + r.random() * TAU) * (0.35 + 0.65 * lunak_acak(n, 4 + 2 * r.random(), r))
    kerlip = tabur(n, 15, lambda: denting(r.choice(motif) * 2 ** r.integers(1, 4), r.uniform(0.25, 0.8), r), r)
    udara = _saring(r.standard_normal(n), 4500, 10500) * lunak_acak(n, 5, r) ** 2
    return 0.7 * _puncak1(x) + 0.8 * _puncak1(kerlip) + 0.12 * _puncak1(udara)


def _logam(n, r, motif):
    x = np.zeros(n)
    d = r.standard_normal(n)
    for i, q in enumerate(BILAH):
        f = motif[0] * 2 * q
        if f < 12000:
            x += saring_gerak(d, np.array([f * 0.985]), np.array([f * 1.015])) / (1 + 0.4 * i)
    gesek = _saring(d, 1800, 7000) * lunak_acak(n, 40, r) ** 2
    ting = tabur(n, 9, lambda: denting(r.uniform(900, 2600), r.uniform(0.2, 0.7), r, "bilah"), r)
    return 0.7 * _puncak1(x) * (0.4 + 0.6 * lunak_acak(n, 6, r)) + 0.35 * _puncak1(gesek) + 0.6 * _puncak1(ting)


# bahan, motif bawaan, bunyi nada, porsi bawah pada ledakan
UNSUR = {
    "cahaya": (_cahaya, "D4 A4 E5", "kaca", 0.80), "gelap": (_gelap, "D3 G#3 D4", "bilah", 1.00),
    "api": (_api, "E3 B3 G4", "bilah", 1.00), "es": (_es, "F#4 C#5 G#5", "lempeng", 0.75),
    "petir": (_petir, "C#4 G4 C5", "bilah", 0.85), "air": (_air, "A3 E4 C5", "kaca", 0.90),
    "angin": (_angin, "G3 D4 A4", "kaca", 0.75), "logam": (_logam, "D3 A3 F4", "bilah", 0.95),
}


# ---------- kejadian ----------

def ayun(detik, kuat, r):
    """Desir: naik ke titik kena lalu turun. Berat datang dari bagian bawahnya."""
    n = _n(detik)
    u = np.linspace(0, 1, n)
    pk = 0.72
    naik_turun = np.minimum((u / pk) ** 2.6, ((1 - u) / (1 - pk)) ** 1.5)
    pusat = np.interp(u, [0, pk * 0.5, pk, pk + 0.1, 1], [260, 760, 1760, 1050, 460])
    d = r.standard_normal(n)
    x = _puncak1(saring_gerak(d, pusat * 0.55, pusat * 1.6)) + 0.75 * _puncak1(saring_gerak(r.standard_normal(n), pusat * 0.16, pusat * 0.42)) * (0.6 + 0.6 * kuat)
    return _pudar(_puncak1(x * naik_turun), 0.004, 0.02), pk * detik


def pukul_tajam(r, kuat, rendah=0):
    """Serangan dan retak: tiga benturan kecil dalam 25 ms, seperti benda nyata yang pecah."""
    n = _n(0.30)
    x = np.zeros(n)
    for g, a in ((0.0, 1.0), (r.uniform(0.006, 0.010), 0.55), (r.uniform(0.016, 0.025), 0.38)):
        k = _saring(r.standard_normal(n), 900, 5200) * _turun(n, 0.004 + 0.005 * kuat)
        tempat(x, k, _n(g) if g else 0, a)
    retak = _saring(r.standard_normal(n), 320, 2600) * _turun(n, 0.028 + 0.03 * kuat)
    x = _puncak1(x) + 0.55 * _puncak1(retak)
    return _pudar(_puncak1(_saring(x, rendah, None) if rendah else x), 0.0004, 0.03)


def badan(r, kuat):
    """Badan hantaman: derau rendah yang dijenuhkan ditambah moda benda besar yang tidak selaras."""
    n = _n(0.5 + 0.7 * kuat)
    d = _saring(r.standard_normal(n), 95, 900) * _turun(n, 0.05 + 0.13 * kuat)
    m = moda(n, 92 - 14 * kuat, (1, 1.53, 2.21, 2.98, 4.1), [0.05 + 0.06 * kuat] + [0.05] * 4, r, 0.03)
    x = np.tanh(2.4 * (_puncak1(d) + 0.55 * _puncak1(m)))
    return _pudar(_puncak1(x), 0.0015, 0.08)


def dentum(r, detik, serang=0.004):
    """Sub: derau 28 sampai 75 Hz dan nada yang bergoyang acak, supaya tidak jadi bunyi drum."""
    n = _n(detik)
    t = np.arange(n) / SR
    f = 47 - 9 * np.clip(t / detik, 0, 1) + 5 * (lunak_acak(n, 7, r) - 0.5)
    nada = np.sin(TAU * np.cumsum(f) / SR + r.random() * TAU)
    kasar = _puncak1(_saring(r.standard_normal(n), 28, 78))
    x = np.tanh(1.7 * (0.75 * nada + 0.8 * kasar))
    amp = np.clip(t / serang, 0, 1) ** 1.3 * np.exp(-np.clip(t - serang, 0, None) / (detik * 0.27))
    # harmonik 150 sampai 450 Hz: bagian yang masih terdengar di speaker HP
    atas = _saring(np.tanh(5 * x * amp), 150, 460)
    return _pudar(_puncak1(x * amp) + 0.40 * _puncak1(atas), 0.002, 0.1)


def puing(r, detik, unsur, motif):
    """Serpih jatuh: rapat di awal, makin jarang, makin gelap."""
    n = _n(detik)
    macam = UNSUR[unsur][2]

    def keping():
        m = _n(r.uniform(0.02, 0.12))
        if r.random() < 0.45:
            return denting(r.uniform(500, 3200), m / SR, r, macam) * 0.7
        return _puncak1(_saring(r.standard_normal(m), r.uniform(250, 1400), r.uniform(1800, 6000)) * _turun(m, m / SR * 0.22))

    x = tabur(n, 46 * np.linspace(1, 0, 24) ** 2.2, keping, r)
    return _pudar(_puncak1(x), 0.01, 0.1)


def nada_motif(f, detik, unsur, r):
    x = denting(f, detik, r, UNSUR[unsur][2])
    n = len(x)
    t = np.arange(n) / SR
    tahan = (np.sin(TAU * f * t) + 0.35 * np.sin(TAU * f * 2.002 * t)) * np.clip(t / 0.03, 0, 1) * _turun(n, detik * 0.3)
    return _puncak1(x + 0.6 * tahan)


class Racik:
    def __init__(self, ketukan, durasi, unsur, motif, ruang, benih, kelas="ultimate"):
        self.kelas = kelas
        self.k, self.durasi, self.unsur, self.motif, self.ruang, self.benih = ketukan, durasi, unsur, motif, ruang, benih
        self.bahan, _, self.macam, self.porsi_bawah = UNSUR[unsur]
        self.kejadian = []  # (nama, lapis, mulai detik, stereo, sinkron detik, kelompok)
        for i, b in enumerate(ketukan):
            self.r = np.random.default_rng([benih, i])
            getattr(self, "_" + b["jenis"])(i, b)
            for j, s in enumerate(b.get("bunyi") or []):
                self._rekaman(i, b, j, s)

    def catat(self, i, lapis, t, x, gain, sinkron=0.0, lebar=0.5, kirim=1.0):
        """Satu bunyi: diberi lebar dan ruang, lalu ditaruh supaya titik sinkronnya jatuh di t."""
        s = lebarkan(x, self.r, lebar) if x.ndim == 1 else x
        s = gema(s, self.ruang, self.r, kirim) if kirim > 0 else s
        self.kejadian.append((i, lapis, t - sinkron, s * db(gain), sinkron))

    # tiap jenis ketukan ---------------------------------------------------

    def _tenang(self, i, b):
        akhir = next((c["t"] for c in self.k[i + 1:] if c["jenis"] in ("naik", "hantam", "hening")), self.durasi)
        n = _n(max(0.4, akhir - b["t"] + 0.3))
        x = _pudar(_puncak1(_saring(self.r.standard_normal(n), 60, 420) * (0.5 + 0.5 * lunak_acak(n, 0.8, self.r))), 0.4, 0.3)
        self.catat(i, "gerak", b["t"], x, -34, 0, 0.9, 0)

    def _pemicu(self, i, b):
        g, r, m, rupa = -13 + 6 * b["kuat"], self.r, self.motif, b["rupa"]
        if rupa == "dash":  # satu sapuan udara, tanpa kena
            x, pk = ayun(0.26, 0.4, r)
            self.catat(i, "gerak", b["t"] + 0.05, x, g + 1, pk, 0.9, 0.4)
            n = _n(0.22)
            self.catat(i, "unsur", b["t"], _pudar(_puncak1(self.bahan(n, r, m)) * _turun(n, 0.06), 0.004), g - 6, 0.0, 0.9, 0.5)
            return
        if rupa == "tameng":  # terkunci di awal, lalu berdengung tipis selama aktif
            self.catat(i, "hantaman", b["t"], pukul_tajam(r, 0.25, 500), g - 4, 0.0, 0.5, 0.6)
            for k, f in enumerate(m[:3]):
                self.catat(i, "nada", b["t"] + 0.03 * k, nada_motif(f * 2, 1.1, self.unsur, r), g - 3 - k, 0.0, 0.8, 1.0)
            n = _n(1.3)
            u, t = np.linspace(0, 1, n), np.arange(n) / SR
            dengung = sum(np.sin(TAU * f * q * t + k) for k, (f, q) in enumerate([(m[0], 1), (m[0], 1.004), (m[-1], 1), (m[0], 0.5)]))
            self.catat(i, "unsur", b["t"], _pudar(_puncak1(dengung * (0.7 + 0.3 * lunak_acak(n, 5, r))) * np.minimum(1, (1 - u) * 4), 0.05, 0.05), g - 11, 0.0, 0.6, 0.4)
            return
        if rupa == "sembuh":  # motif naik, serangannya lunak, tanpa benturan
            for k, f in enumerate(sorted(m)):
                self.catat(i, "nada", b["t"] + 0.13 * k, _pudar(nada_motif(f * 2, 1.6, self.unsur, r), 0.030), g - 2, 0.0, 0.8, 1.6)
            n = _n(1.2)
            u = np.linspace(0, 1, n)
            napas = saring_gerak(r.standard_normal(n), 500 + 1500 * u, 1600 + 4200 * u) * np.sin(np.pi * u) ** 1.5
            self.catat(i, "gerak", b["t"], _puncak1(napas), g - 13, 0.0, 1.0, 0.8)
            return
        tarik = nada_motif(m[0] * 2, 0.7, self.unsur, r)[::-1]
        self.catat(i, "nada", b["t"], _pudar(tarik[-_n(0.32):], 0.12, 0.004), g - 9, 0.32, 0.8, 0.8)
        self.catat(i, "nada", b["t"], nada_motif(m[0], 1.5, self.unsur, r), g, 0.0, 0.6, 1.4)
        n = _n(0.5)
        self.catat(i, "unsur", b["t"], _pudar(_puncak1(self.bahan(n, r, m)) * _turun(n, 0.12), 0.003), g - 5, 0.0, 0.7, 0.8)

    def _detak(self, i, b):
        ke = sum(1 for c in self.k[:i] if c["jenis"] == "detak")
        g = -14 + 10 * b["kuat"]
        self.catat(i, "nada", b["t"], nada_motif(self.motif[ke % len(self.motif)] * 2, 0.8, self.unsur, self.r), g, 0.0, 0.5, 1.0)
        self.catat(i, "hantaman", b["t"], pukul_tajam(self.r, 0.2), g - 6, 0.0, 0.3, 0.4)

    def _naik(self, i, b):
        """Tarikan: energi, desir, denyut, dan motif yang makin rapat. Berhenti tepat di awal hening."""
        T = b["sampai"] - b["t"]
        n, g = _n(T), -10 + 5 * b["kuat"]
        u = np.linspace(0, 1, n)
        r = self.r
        x = _puncak1(self.bahan(n, r, self.motif)) * (0.10 + 0.90 * u**1.9)
        self.catat(i, "unsur", b["t"], _pudar(x, 0.05, 0.004), g, 0.0, 0.9, 0.35)
        desir = saring_gerak(r.standard_normal(n), 110 + 900 * u**2, 420 + 7600 * u**2.2) * u**2.4
        self.catat(i, "gerak", b["t"], _pudar(_puncak1(desir), 0.05, 0.004), g - 2, 0.0, 0.8, 0.2)
        fase = np.cumsum(3.0 + 15 * u**2.2) / SR
        denyut = np.exp(-((fase % 1) / 0.22)) * (0.35 + 0.65 * u)
        rendah = _saring(r.standard_normal(n), 55, 210) * denyut
        self.catat(i, "gerak", b["t"], _pudar(np.tanh(1.5 * _puncak1(rendah)), 0.02, 0.004), g - 3, 0.0, 0.1, 0)
        t, k = 0.0, 0
        while t < T - 0.05:  # motif dipercepat: jaraknya menyusut dari 0,30 ke 0,055 detik
            f = self.motif[k % len(self.motif)] * 2 ** min(3, 1 + k // (2 * len(self.motif)))
            v = t / T
            self.catat(i, "nada", b["t"] + t, _pudar(nada_motif(f, 0.30, self.unsur, r)[: _n(max(0.02, min(0.30, T - t)))], 0.0008, 0.004), g - 13 + 9 * v, 0.0, 0.7, 0.3)
            t += 0.30 * (1 - v) ** 1.35 + 0.055
            k += 1

    def _hening(self, i, b):
        """Nada tipis yang menahan napas, lalu 80 ms terakhir benar-benar kosong."""
        T = b["sampai"] - b["t"]
        if T > 0.20:
            n = _n(T - 0.085)
            t = np.arange(n) / SR
            f = self.motif[-1] * 4
            x = np.sin(TAU * f * t) + 0.5 * np.sin(TAU * f * 1.0035 * t)
            self.catat(i, "nada", b["t"], _pudar(_puncak1(x), min(0.05, T / 5), 0.012), -31, 0.0, 0.3, 0)

    def _kena(self, i, b, kuat, tambah=0.0):
        """Satu pukulan: gerak menuju kena, benturannya, unsurnya, dan satu nada motif."""
        r, t, rupa, g = self.r, b["t"], b["rupa"], -13 + 8 * kuat + tambah
        if rupa == "panah":  # terbang 0,3 detik: makin dekat makin terang
            n = _n(0.30)
            u = np.linspace(0, 1, n)
            terbang = saring_gerak(self.bahan(n, r, self.motif) + 0.5 * r.standard_normal(n), 200 + 900 * u, 900 + 6500 * u**2)
            self.catat(i, "gerak", t, _pudar(_puncak1(terbang) * (0.15 + 0.85 * u**1.8), 0.01, 0.006), g - 4, 0.30, 0.9, 0.3)
        elif rupa not in ("petir", "tanah", "tangkis"):
            x, pk = ayun({"tusuk": 0.17, "pukul": 0.30}.get(rupa, 0.26) + 0.12 * kuat, kuat if rupa != "tusuk" else 0.2, r)
            self.catat(i, "gerak", t - 0.028, x, g - (5 if rupa == "pukul" else 3), pk, 0.7, 0.25)
        tajam, isi, sub = {"tebas": (2, -2, None), "tusuk": (1, -7, None), "pukul": (0, 1, 0.45), "panah": (-1, -1, 0.40),
                           "petir": (2, -3, 0.60), "tanah": (-4, 1, 0.70), "tangkis": (1, -8, None)}[rupa]
        self.catat(i, "hantaman", t, pukul_tajam(r, kuat, 420 if rupa in ("tusuk", "tangkis") else 0), g + tajam, 0.0, 0.35, 0.5)
        self.catat(i, "hantaman", t, badan(r, kuat * 0.7), g + isi, 0.0, 0.2, 0.35)
        if sub:
            self.catat(i, "hantaman", t + (0.045 if rupa == "petir" else 0), dentum(r, sub + 0.3 * kuat), g - 4, 0.0, 0, 0.05)
        if rupa == "tangkis":  # dua batang logam yang nadanya sengaja tidak selaras
            for f, a in ((1870, 0), (2640, -3), (1240, -5)):
                self.catat(i, "nada", t, denting(f * r.uniform(0.97, 1.03), 1.3, r, "bilah"), g - 2 + a, 0.0, 0.6, 1.0)
        if rupa == "tanah":
            self.catat(i, "hantaman", t + 0.03, puing(r, 0.8, self.unsur, self.motif), g - 7, 0.0, 0.9, 0.5)
        n = _n(0.35 + 0.3 * kuat)
        self.catat(i, "unsur", t + 0.006, _pudar(_puncak1(self.bahan(n, r, self.motif)) * _turun(n, 0.07 + 0.08 * kuat), 0.002), g - 4, 0.0, 0.8, 0.7)
        ke = sum(1 for c in self.k[:i] if c["jenis"] == "hantam")
        self.catat(i, "nada", t, nada_motif(self.motif[ke % len(self.motif)], 0.6, self.unsur, r), g - 9, 0.0, 0.5, 0.8)

    def _hantam(self, i, b):
        r, kuat = self.r, b["kuat"]
        if kuat < 1:
            return self._kena(i, b, kuat)
        if self.kelas != "ultimate":  # penutup kelas kecil: pukulan yang sama, ditambah berat secukupnya
            self._kena(i, b, 1.0, 3.0)
            if self.kelas == "ringan":
                return
            besar = self.kelas == "skill"
            self.catat(i, "hantaman", b["t"], dentum(r, 1.1 if besar else 0.7), -6 + 20 * math.log10(self.porsi_bawah), 0.0, 0, 0.1)
            self.catat(i, "hantaman", b["t"] + 0.04, puing(r, 1.1 if besar else 0.6, self.unsur, self.motif), -15, 0.0, 0.9, 0.7)
            if besar:
                for j, f in enumerate(self.motif):
                    self.catat(i, "nada", b["t"] + 0.012 * j, nada_motif(f, 1.5, self.unsur, r), -16 - j, 0.0, 0.8, 1.2)
            return
        tinta = b.get("tinta") or 0.0
        D = b["t"] + tinta
        # 1. bingkai tinta: tajam dan kering, hampir tanpa bas, supaya ledakannya punya tempat jatuh
        self.catat(i, "hantaman", b["t"], pukul_tajam(r, 0.9, 220 if tinta else 0), -3.5 if tinta else -1, 0.0, 0.5, 0.25)
        t, k = 2 * BINGKAI, 0
        while t < tinta - 0.02:  # satu goresan tiap dua bingkai, panning berganti
            n = _n(0.055)
            g = _saring(r.standard_normal(n), r.uniform(350, 900), r.uniform(2600, 7000)) * _turun(n, r.uniform(0.008, 0.018))
            p = 0.5 + (0.32 if k % 2 else -0.32)
            s = _pudar(_puncak1(g), 0.0005, 0.01)
            self.catat(i, "hantaman", b["t"] + t, np.stack([s * math.cos(p * math.pi / 2), s * math.sin(p * math.pi / 2)], 1) * 1.3, -8 + min(4, k), 0.0, 0, 0.12)
            t += 2 * BINGKAI
            k += 1
        # 2. ledakan saat dunia kembali
        self.catat(i, "hantaman", D, badan(r, 1.0), -0.5, 0.0, 0.25, 0.7)
        self.catat(i, "hantaman", D, dentum(r, 1.5), -5.5 + 20 * math.log10(self.porsi_bawah), 0.0, 0, 0.10)
        self.catat(i, "hantaman", D, pukul_tajam(r, 1.0), -3, 0.0, 0.6, 1.0)
        n = _n(1.1)  # udara yang tersibak: desis lebar yang menutup dari atas ke bawah
        u = np.linspace(0, 1, n)
        self.catat(i, "hantaman", D, _pudar(_puncak1(saring_gerak(r.standard_normal(n), 700 - 450 * u, 11000 * (1 - u) ** 1.6 + 700)) * _turun(n, 0.20), 0.001, 0.1), -7, 0.0, 1.0, 0.9)
        n = _n(1.5)
        self.catat(i, "unsur", D + 0.008, _pudar(_puncak1(self.bahan(n, r, self.motif)) * _turun(n, 0.34), 0.004, 0.1), -5.5, 0.0, 1.0, 1.2)
        # 3. gelombang kedua sekitar 0,3 detik sesudahnya: tubuhnya lebih besar, serangannya lunak
        self.catat(i, "hantaman", D + 0.30, dentum(r, 2.1, 0.11), -6 + 20 * math.log10(self.porsi_bawah), 0.11, 0, 0.15)
        x, pk = ayun(0.9, 1.0, r)
        self.catat(i, "gerak", D + 0.26, x, -12, pk, 1.0, 0.8)
        # 4. akor motif dan serpih
        for j, f in enumerate(self.motif):
            self.catat(i, "nada", D + 0.012 * j, nada_motif(f, 2.4, self.unsur, r), -13 - j, 0.0, 0.9, 1.5)
            self.catat(i, "nada", D + 0.012 * j, nada_motif(f * 2, 1.6, self.unsur, r), -17 - j, 0.0, 1.0, 1.5)
        self.catat(i, "hantaman", D + 0.05, puing(r, 1.9, self.unsur, self.motif), -13, 0.0, 1.0, 0.8)

    def _akibat(self, i, b):
        T, r = b["sampai"] - b["t"], self.r
        n, g = _n(T), -17 + 6 * b["kuat"]
        u = np.linspace(0, 1, n)
        self.catat(i, "unsur", b["t"], _pudar(_puncak1(self.bahan(n, r, self.motif)) * (1 - u) ** 1.7, 0.03, 0.15), g, 0.0, 1.0, 0.8)
        gemuruh = _saring(r.standard_normal(n), 38, 170) * (0.35 + 0.65 * lunak_acak(n, 2.0, r)) * (1 - u) ** 1.3
        self.catat(i, "hantaman", b["t"], _pudar(_puncak1(gemuruh), 0.05, 0.2), g - 1, 0.0, 0.2, 0)

    def _sisa(self, i, b):
        """Nada pertama yang tadi dipakai pemicu, satu oktaf di atas, sendirian."""
        self.catat(i, "nada", b["t"], nada_motif(self.motif[0] * 2, 2.2, self.unsur, self.r), -20 + 8 * b["kuat"], 0.0, 0.7, 1.8)

    def _rekaman(self, i, b, j, s):
        x = baca_wav(s["berkas"], float(s.get("nada", 0)))
        if s.get("balik"):
            x = x[::-1]
        if s.get("rendah") or s.get("tinggi"):
            x = np.stack([_saring(x[:, k], s.get("rendah"), s.get("tinggi")) for k in range(2)], 1)
        puncak = float(np.argmax(np.abs(x).max(1))) / SR
        sinkron = {"puncak": puncak, "awal": 0.0}[s.get("sinkron", "puncak")]
        lapis = s.get("lapis", "hantaman")
        if lapis not in LAPIS:
            raise ValueError(f"lapis '{lapis}' tidak dikenal, pilih dari {', '.join(LAPIS)}")
        self.catat(i, lapis, b["t"] + float(s.get("t", 0)), x / max(1e-9, np.abs(x).max()), float(s.get("db", -6)), sinkron, 0, float(s.get("ruang", 0.4)))

    # menyatukan -----------------------------------------------------------

    def campur(self):
        total = _n(self.durasi + RUANG[self.ruang][0] * 0.8)
        batang = {l: np.zeros((total, 2)) for l in LAPIS}
        hening = [(b["t"], b["sampai"]) for b in self.k if b["jenis"] == "hening"]
        besar = [(b["t"] + (b.get("tinta") or 0), b["kuat"]) for b in self.k if b["jenis"] == "hantam"]
        ts = np.arange(total) / SR
        # musik dan unsur menepi sebentar tiap ada yang kena
        tepi = np.ones(total)
        for t, k in besar:
            d = ts - t
            tepi *= 1 - (1 - db(-7 * k)) * np.where((d > -0.004) & (d < 0.09), 1.0, np.where(d >= 0.09, np.exp(-(d - 0.09) / 0.14), 0.0))
        for i, lapis, mulai, s, _ in self.kejadian:
            a = int(round(mulai * SR))
            if a < 0:
                s, a = s[-a:], 0
            z = min(total, a + len(s))
            if a >= z:
                continue
            s = s[: z - a].copy()
            for h0, h1 in hening:  # apa pun yang mulai sebelum hening berhenti di sana, gemanya juga
                if mulai < h0 - 1e-6:
                    q0, q1, f = _n(h0) - a, _n(h1) - a, _n(0.010)
                    if q0 < len(s):
                        m = np.ones(len(s))
                        p = max(0, q0 - f)
                        m[p:max(0, q0)] = np.linspace(1, 0.0, max(0, q0) - p)
                        m[max(0, q0):] = 0.0
                        s *= m[:, None]
            if lapis in ("nada", "unsur"):
                s *= tepi[a:z, None]
            batang[lapis][a:z] += s
        return batang


def baca_wav(jalur, setengah=0.0):
    """WAV 16, 24, atau 32 bit jadi stereo 48 kHz. `setengah` menggeser nada, panjangnya ikut berubah."""
    with wave.open(str(jalur), "rb") as w:
        k, lebar, sr, n = w.getnchannels(), w.getsampwidth(), w.getframerate(), w.getnframes()
        if n > sr * 60:
            raise ValueError(f"{jalur}: lebih dari 60 detik, potong dulu")
        mentah = w.readframes(n)
    if lebar == 3:
        b = np.frombuffer(mentah, np.uint8).reshape(-1, 3).astype(np.int32)
        x = ((b[:, 0] << 8 | b[:, 1] << 16 | b[:, 2] << 24) >> 8) / 2**23
    elif lebar in (2, 4):
        x = np.frombuffer(mentah, {2: "<i2", 4: "<i4"}[lebar]) / 2.0 ** (8 * lebar - 1)
    else:
        raise ValueError(f"{jalur}: hanya WAV 16, 24, atau 32 bit")
    x = x.reshape(-1, k).astype(float)
    x = np.repeat(x, 2, 1) if k == 1 else x[:, :2]
    laju = sr / SR * 2 ** (setengah / 12)
    pos = np.arange(0, len(x) - 1, laju)
    if laju > 1:  # buang nada di atas batas baru supaya tidak berdesis
        F = np.fft.rfft(x, axis=0)
        F[int(len(F) / laju):] = 0
        x = np.fft.irfft(F, len(x), axis=0)
    return np.stack([np.interp(pos, np.arange(len(x)), x[:, c]) for c in range(2)], 1)


# ---------- ukuran ----------

def lufs(x):
    """Loudness terintegrasi mendekati BS.1770: saringan K, blok 400 ms, dua gerbang."""
    m = len(x)
    f = np.fft.rfftfreq(m, 1 / SR)
    K = f**2 / (f**2 + 38.1**2) * np.sqrt((1 + 1.585**2 * (f / 1500) ** 4) / (1 + (f / 1500) ** 4))
    y = np.fft.irfft(np.fft.rfft(x, axis=0) * K[:, None], m, axis=0)
    N, H = _n(0.4), _n(0.1)
    e = np.concatenate([np.zeros((1, 2)), np.cumsum(y**2, 0)])
    i = np.arange(0, max(1, m - N), H)
    z = ((e[np.minimum(i + N, m)] - e[i]) / N).sum(1)
    L = -0.691 + 10 * np.log10(np.maximum(z, 1e-12))
    ada = L > -70
    if not ada.any():
        return -70.0
    batas = -0.691 + 10 * np.log10(z[ada].mean()) - 10
    return float(-0.691 + 10 * np.log10(z[ada & (L > batas)].mean()))


def batasi(x, atap=-1.2):
    """Pembatas yang melihat 4 ms ke depan, supaya puncaknya turun tanpa terpotong."""
    c, B = db(atap), 48
    m = np.abs(x).max(1)
    m = np.pad(m, (0, -len(m) % B)).reshape(-1, B).max(1)
    depan = np.max([np.pad(m, (0, k))[k:] if k else m for k in range(5)], 0)
    g = np.minimum(1, c / np.maximum(depan, 1e-9))
    lepas = math.exp(-B / SR / 0.09)
    for i in range(1, len(g)):  # turun seketika, naik pelan
        g[i] = min(g[i], 1 - (1 - g[i - 1]) * lepas)
    g = np.interp(np.arange(len(x)), np.arange(len(g)) * B, g)
    return np.clip(x * g[:, None], -c, c)


def pita(x, a, b):
    F = np.abs(np.fft.rfft(x.mean(1) * np.hanning(len(x)))) ** 2
    f = np.fft.rfftfreq(len(x), 1 / SR)
    return float(F[(f >= a) & (f < b)].sum() / max(1e-12, F[(f >= 25) & (f < 16000)].sum()))


def awal_bunyi(x, t):
    """Kapan energinya benar-benar melompat di sekitar t, dalam detik."""
    a = max(0, _n(t) - _n(0.045))
    m = np.abs(_saring(x[a: _n(t) + _n(0.045)].mean(1), 1500, 7000))  # pita serangan, bukan desir ayunannya
    H = 48
    e = m[: len(m) // H * H].reshape(-1, H).max(1)
    if e.max() < 1e-5:
        return None
    dasar = np.concatenate([[e[0]], np.maximum.accumulate(e)[:-1]])
    return (a + int(np.argmax(e - dasar)) * H) / SR


def ukur(x, ketukan):
    h, masalah = {"kena": []}, []
    for b in ketukan:
        if b["jenis"] == "hantam":
            w = awal_bunyi(x, b["t"])
            s = None if w is None else round((w - b["t"]) * 1000, 1)
            h["kena"].append({"nama": b["nama"], "t": b["t"], "selisih_ms": s})
            if s is None or abs(s) > 20:
                masalah.append(f"'{b['nama']}': serangannya meleset {s} ms dari ketukan")
    p = next(b for b in ketukan if b["kuat"] == 1)
    t, tinta = p["t"], p.get("tinta") or 0.0
    D = t + tinta
    ambil = lambda a, b: x[max(0, _n(a) if a > 0 else 0): _n(max(b, 0.01))]
    lubang = rms_db(ambil(t - 0.075, t - 0.004)) - rms_db(ambil(t - 0.75, t - 0.35)) if t > 0.8 else -99
    h["lubang_db"] = round(lubang, 1)
    if lubang > -12:
        masalah.append(f"80 ms sebelum puncak hanya turun {lubang:.0f} dB. Sasaran 12 dB atau lebih")
    ledak = ambil(D, D + 0.75)
    h["puncak"] = {"bawah_80": round(pita(ledak, 25, 80), 2), "80_300": round(pita(ledak, 80, 300), 2),
                   "300_4000": round(pita(ledak, 300, 4000), 2), "atas_4000": round(pita(ledak, 4000, 16000), 2)}
    if tinta >= 0.12:  # dua sampai tiga bingkai terlalu pendek untuk menahan bas
        a, b = ambil(t, D), ambil(D, D + max(tinta, 0.2))
        sub = lambda s: 10 * math.log10(max(1e-12, float(np.mean(_saring(s.mean(1), 25, 80) ** 2))))
        h["bas_saat_tinta_db"] = round(sub(a) - sub(b), 1)
        if h["bas_saat_tinta_db"] > -12:
            masalah.append("bas sudah penuh selama gambar tinta. Simpan sampai warnanya kembali")
    hp = np.stack([_saring(ledak[:, k], 300, None) for k in range(2)], 1)
    h["rugi_speaker_hp_db"] = round(rms_db(ledak) - rms_db(hp), 1)
    if h["rugi_speaker_hp_db"] > 14:
        masalah.append(f"di speaker HP puncaknya hilang {h['rugi_speaker_hp_db']:.0f} dB. Tambah isi 300 sampai 900 Hz")
    h["rugi_mono_db"] = round(rms_db(x) - rms_db(x.mean(1)), 1)
    if h["rugi_mono_db"] > 3:
        masalah.append("terlalu banyak isi yang saling menghapus kalau diputar mono")
    blok = _n(0.05)
    e = np.array([np.mean(x[i:i + blok] ** 2) for i in range(0, len(x) - blok, blok // 2)])
    h["paling_keras_detik"] = round(float(np.argmax(e)) * blok / 2 / SR + 0.025, 2)
    if not D - 0.06 <= h["paling_keras_detik"] <= D + 0.9:
        masalah.append(f"bagian paling keras ada di {h['paling_keras_detik']} detik, bukan di puncaknya")
    h["lufs"], h["puncak_dbfs"] = round(lufs(x), 1), round(20 * math.log10(max(1e-9, float(np.abs(x).max()))), 1)
    return h, masalah


def spektrogram(jalur, x, ketukan):
    """Gambar yang bisa dibaca agent: lubang, riser, dan bas yang datang belakangan terlihat jelas."""
    try:
        from PIL import Image, ImageDraw
    except ImportError:
        return False
    W, H, N = 1400, 420, 4096
    m = np.pad(x.mean(1), (N // 2, N // 2))
    idx = np.linspace(0, len(x) - 1, W).astype(int)
    S = np.abs(np.fft.rfft(m[idx[:, None] + np.arange(N)] * np.hanning(N), axis=1)) ** 2
    f = np.geomspace(30, 16000, H)
    pos = np.clip(f * N / SR, 1, N // 2 - 1)
    lo, hi = np.clip((pos / 1.012).astype(int), 0, None), (pos * 1.012).astype(int) + 1
    C = np.concatenate([np.zeros((W, 1)), np.cumsum(S, 1)], 1)
    D = 10 * np.log10((C[:, hi] - C[:, lo]) / (hi - lo) + 1e-9)
    v = np.clip((D - D.max() + 72) / 72, 0, 1).T[::-1][..., None]
    warna = np.array([[15, 18, 25], [40, 45, 110], [150, 50, 130], [245, 130, 70], [255, 240, 200]], float)
    q = v[..., 0] * 4
    i = np.minimum(q.astype(int), 3)
    rgb = warna[i] + (warna[i + 1] - warna[i]) * (q - i)[..., None]
    im = Image.new("RGB", (W, H + 26), "#0f1219")
    im.paste(Image.fromarray(rgb.astype(np.uint8)), (0, 26))
    d = ImageDraw.Draw(im)
    for hzz in (60, 200, 1000, 5000):
        y = 26 + int(H * (1 - math.log(hzz / 30) / math.log(16000 / 30)))
        d.line([(0, y), (8, y)], fill="#cfd6e2")
        d.text((11, y - 6), f"{hzz} Hz", fill="#cfd6e2")
    kanan = -99
    for b in ketukan:
        px = int(b["t"] / (len(x) / SR) * W)
        d.line([(px, 14), (px, H + 26)], fill="#ffd36b" if b["kuat"] == 1 else "#5f6b80")
        d.text((px + 3, 1 if px - kanan > 70 else 12), b["nama"][:14], fill="#ffd36b" if b["kuat"] == 1 else "#aab4c2")
        kanan = px
    im.save(jalur)
    return True


def main(argv=None):
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("ketukan", type=Path)
    ap.add_argument("--out", type=Path, required=True)
    ap.add_argument("--unsur", choices=sorted(UNSUR), required=True)
    ap.add_argument("--nada", help='motif 2 sampai 5 nada, misalnya "D4 A4 F5". Bawaan tiap unsur berbeda')
    ap.add_argument("--ruang", choices=sorted(RUANG), help="bawaan: dimensi untuk ultimate, aula untuk skill, luar untuk yang lain")
    ap.add_argument("--ragam", type=int, default=1, help="banyaknya variasi satuan tiap kena, 1 sampai 6")
    ap.add_argument("--benih", type=int, default=7, help="ganti untuk variasi yang sekeluarga")
    ap.add_argument("--sasaran", type=float, default=-16, help="loudness campuran dalam LUFS")
    a = ap.parse_args(argv)
    try:
        data = json.loads(a.ketukan.read_text(encoding="utf-8"))
        ketukan, masalah = periksa(data)
        if masalah:
            print("Lembar ketukan belum sah:", *[f"- {m}" for m in masalah], sep="\n", file=sys.stderr)
            return 1
        if data["durasi"] > 20:
            raise ValueError("durasi paling lama 20 detik, pecah jadi beberapa lembar")
        for k, m in zip(ketukan, sorted(data["ketukan"], key=lambda b: b["t"])):
            k["rupa"] = rupa_sah(k, m)
            k["tinta"], k["bunyi"] = m.get("tinta"), [dict(s, berkas=a.ketukan.parent / s["berkas"]) for s in m.get("bunyi") or []]
        motif = [hz(n) for n in (a.nada or UNSUR[a.unsur][1]).split()]
        if not 2 <= len(motif) <= 5 or not all(60 <= f <= 1400 for f in motif):
            raise ValueError("--nada harus 2 sampai 5 nada antara C2 dan F6")
        kelas = data.get("kelas", "ultimate")
        if kelas not in KELAS or not 1 <= a.ragam <= 6:
            raise ValueError(f"kelas harus salah satu dari {', '.join(KELAS)}, dan --ragam 1 sampai 6")
        ruang = a.ruang or {"ultimate": "dimensi", "skill": "aula"}.get(kelas, "luar")
        R = Racik(ketukan, float(data["durasi"]), a.unsur, motif, ruang, a.benih, kelas)
        batang = R.campur()
    except (OSError, ValueError, KeyError, wave.Error) as e:
        print(f"Gagal: {e}", file=sys.stderr)
        return 2
    kering = sum(batang.values())
    puncak = max(1e-9, float(np.abs(kering).max()))
    x = np.tanh(kering / puncak * 1.5) / math.tanh(1.5)     # perekat: puncak dijenuhkan sedikit
    for _ in range(3):  # loudness sesudah dibatasi sedikit berubah, jadi dikejar beberapa kali
        x = x * db(np.clip(a.sasaran - lufs(batasi(x)), -24, 12))
    x = batasi(x)
    (a.out / "batang").mkdir(parents=True, exist_ok=True)
    (a.out / "satuan").mkdir(exist_ok=True)
    tulis_wav(a.out / "campur.wav", x)
    for l, s in batang.items():
        tulis_wav(a.out / "batang" / f"{l}.wav", s / puncak * 0.89)
    satuan = []
    for v in range(a.ragam):  # variasi memakai benih lain, hanya untuk yang kena
        Q = R if v == 0 else Racik(ketukan, float(data["durasi"]), a.unsur, motif, ruang, a.benih + 1000 * v, kelas)
        for i, b in enumerate(ketukan):
            milik = [k for k in Q.kejadian if k[0] == i]
            if not milik or b["jenis"] == "hening" or (v and b["jenis"] != "hantam"):
                continue
            satuan.append(tulis_satuan(a.out / "satuan", f"{i + 1:02d}_{re.sub(r'[^a-z0-9]+', '-', b['nama'].lower()).strip('-') or b['jenis']}{'' if not v else '_' + 'abcdef'[v]}.wav", milik, b, puncak))
    h, catatan = ukur(x, ketukan)
    (a.out / "racik.json").write_text(json.dumps({"unsur": a.unsur, "motif_hz": [round(f, 1) for f in motif], "kelas": kelas, "ruang": ruang, "benih": a.benih,
                                                  "ukuran": h, "catatan": catatan, "satuan": satuan}, ensure_ascii=False, indent=2), encoding="utf-8")
    ada = spektrogram(a.out / "racik.png", x, ketukan)
    print(f"Jadi: {a.out / 'campur.wav'} ({len(x) / SR:.1f} detik), 4 batang, {len(satuan)} satuan" + ("" if ada else ". Gambar dilewati karena Pillow tidak ada"))
    for k, v in h.items():
        print(f"  {k}: {v}")
    for c in catatan:
        print("Periksa:", c, file=sys.stderr)
    return 1 if catatan else 0


def rupa_sah(k, m):
    pilihan = RUPA.get(k["jenis"], ("",))
    rupa = m.get("rupa", pilihan[0])
    if rupa not in pilihan:
        raise ValueError(f"'{k['nama']}': rupa '{rupa}' tidak ada untuk {k['jenis']}, pilih dari {', '.join(pilihan)}")
    return rupa


def tulis_satuan(folder, nama, milik, b, puncak):
    """Satu kejadian jadi satu berkas, dengan titik sinkron untuk memutarnya tepat waktu."""
    awal = min(k[2] for k in milik)
    s = np.zeros((max(_n(k[2] - awal + 1e-9) + len(k[3]) for k in milik) + 2, 2))
    for _, _, mulai, isi, _ in milik:
        q = int(round((mulai - awal) * SR))
        s[q:q + len(isi)] += isi
    keras = np.flatnonzero(np.abs(s).max(1) > db(-62) * np.abs(s).max())
    s = _tepi(s[: keras[-1] + 1])
    tinggi = float(np.abs(s).max())
    tulis_wav(folder / nama, s / tinggi * 0.89)
    return {"berkas": nama, "ketukan": b["nama"], "t": b["t"], "titik_sinkron": round(b["t"] - awal, 4), "mulai_putar": round(awal, 4),
            "panjang": round(len(s) / SR, 3), "volume_db": round(20 * math.log10(tinggi / puncak), 1)}


def _tepi(s, detik=0.03):
    n = min(_n(detik), len(s))
    s = s.copy()
    s[-n:] *= np.linspace(1, 0, n)[:, None]
    return s


if __name__ == "__main__":
    sys.exit(main())
