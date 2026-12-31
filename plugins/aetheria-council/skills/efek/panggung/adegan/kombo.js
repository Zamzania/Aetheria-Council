// Gerak main tanpa potongan, versi ketiga: tiap tebasan lahir dari akhir tebasan sebelumnya, dan tiap pemulihan jadi perjalanan menembus lawan ke sisi lain.
// Semua angka memakai detik video. `badan` mengerem waktu badan sesaat sesudah kena (rem 4 gambar, hampir diam 2, lepas 3) lalu menyusul; efek, kain, dan kamera tetap berjalan.
import * as THREE from 'three';
import { siapkan, putar, CAHAYA } from './dasar.js';
import { Kamera, denyut } from '../mesin/kamera.js';
import { Lakon, V } from '../mesin/gerak.js';
import {
  Tebasan,
  Jejak,
  Bintang,
  Percikan,
  Pecahan,
  Asap,
  Cincin,
  Tanda,
  Tiang,
  Sulur,
  Kilat,
  Lampu,
  BilahCahaya,
  lembut,
} from '../mesin/efek.js';
import { Gumpal, Semburat, Kubah, Runtuh, Kawah } from '../mesin/megah.js';
import { Sabit, Letus, Bayang, Hitung } from '../mesin/efek_kombo.js';
export const AKHIR = 8,
  KENA = [0.8, 1.2, 1.6, 2.4, 3.2, 5.2],
  TANGKIS = 2.4;
// [detik kena, detik badan tertinggal, separuh lama rem]
const REM = [
  [0.8, 0.1, 0.19],
  [1.2, 0.08, 0.17],
  [1.6, 0.13, 0.2],
  [3.2, 0.12, 0.17],
  [5.2, 0.13, 0.25],
];
export const badan = (t) =>
  REM.reduce((a, [t0, L, d]) => a - L * lembut(t0, t0 + d, t) * (1 - lembut(t0 + d, t0 + 2 * d, t)), t);
const ES = 0x6fc4ff,
  EMAS = 0xffc060,
  JGA = 0xff7a28;
export async function buat({ w, h }) {
  const X = await siapkan({ w, h });
  const { pg, D, A, B, E } = X;
  const rem = (k) => {
    const L = new Lakon(k);
    return { di: (t) => L.di(badan(t)) };
  };
  const RENDAH = {
    h: [0, -0.4, 0.04],
    p: [24, 18, 0],
    s: [18, 16, -6],
    k: [-30, -26, 0],
    fR: [-0.3, 0, -0.34],
    yR: -46,
    nR: 8,
    fL: [0.2, 0, 0.34],
    yL: 10,
    nL: 0,
    lR: 0,
    lL: 0,
    dua: 0,
  };
  const lakonA = rem([
    {
      t: 0,
      akar: [0, 0, 7.2],
      hadap: 180,
      h: [0, -0.34, 0.16],
      p: [34, -24, 0],
      s: [20, -18, 0],
      k: [-40, 36, 0],
      tR: [-0.4, -0.26, -0.3],
      eR: [-0.6, -0.2, -0.8],
      b: [-0.42, -0.2, -0.88],
      tL: [0.24, -0.16, 0.36],
      fR: [-0.12, 0.34, -0.72],
      yR: -10,
      nR: 60,
      lR: 0.6,
      fL: [0.1, 0, 0.46],
      yL: 0,
    },
    {
      t: 0.17,
      e: 'l',
      akar: [0, 0, 5.75],
      h: [0, -0.26, 0.16],
      fR: [-0.12, 0.1, 0.1],
      lR: 0.3,
      nR: 10,
      fL: [0.11, 0.06, -0.36],
      nL: 40,
      lL: 0.4,
    },
    {
      t: 0.33,
      e: 'l',
      akar: [0, 0, 4.35],
      h: [0, -0.34, 0.18],
      fR: [-0.12, 0, 0.52],
      lR: 0,
      nR: 0,
      fL: [0.12, 0.36, -0.74],
      nL: 60,
      lL: 0.7,
    },
    {
      t: 0.48,
      e: 'l',
      akar: [0, 0, 3.0],
      h: [0, -0.24, 0.14],
      p: [26, -34, 0],
      s: [16, -26, 2],
      k: [-30, 46, 0],
      tR: [-0.46, -0.02, -0.36],
      b: [-0.55, 0.25, -0.8],
      fR: [-0.14, 0, -0.2],
      nR: 30,
      fL: [0.12, 0.24, 0.3],
      nL: 0,
    },
    {
      t: 0.64,
      e: 'l',
      akar: [0.08, 0, 1.85],
      h: [0, -0.34, 0.1],
      p: [12, -50, 0],
      s: [10, -36, 6],
      k: [-10, 60, 0],
      tR: [-0.46, 0.14, -0.3],
      eR: [-0.8, 0.2, -0.5],
      b: [-0.6, 0.5, -0.62],
      tL: [0.06, -0.06, 0.5],
      fR: [-0.2, 0, -0.48],
      nR: 34,
      fL: [0.12, 0, 0.48],
      lL: 0,
    },
    // 1: mendatar kanan ke kiri, lalu tembus ke belakang lawan
    {
      t: 0.8,
      e: 'i2',
      akar: [0.22, 0, 1.02],
      h: [0, -0.36, 0.16],
      p: [18, 14, 0],
      s: [12, 18, -4],
      k: [-16, -20, 0],
      tR: [-0.02, -0.1, 0.6],
      eR: [-0.7, -0.6, 0],
      b: [0.12, 0.02, 1],
      tL: [0.42, -0.18, -0.12],
    },
    {
      t: 0.9,
      e: 'l',
      akar: [0.52, 0, -0.1],
      h: [0, -0.42, 0.18],
      p: [24, 40, 0],
      s: [14, 34, -8],
      k: [-22, -50, 0],
      tR: [0.46, -0.18, 0.24],
      eR: [-0.1, -0.7, 0.5],
      b: [0.94, -0.1, -0.1],
      tL: [0.46, 0.02, -0.34],
      fR: [-0.18, 0.1, 0.2],
      nR: 0,
      lR: 0.3,
      fL: [0.14, 0, -0.42],
      nL: 34,
    },
    {
      t: 1.05,
      e: 'l',
      akar: [0.3, 0, -1.55],
      hadap: 262,
      h: [0, -0.44, 0.02],
      p: [26, 30, 0],
      s: [18, 26, -8],
      k: [-30, -40, 0],
      tR: [0.3, -0.4, 0.24],
      b: [0.62, -0.62, 0.3],
      tL: [0.5, -0.12, -0.18],
      fR: [-0.32, 0, -0.3],
      yR: -40,
      lR: 0,
      fL: [0.24, 0, 0.34],
      nL: 0,
    },
    // 2: naik menyilang dari kanan bawah sambil kembali
    {
      t: 1.12,
      e: 'l',
      akar: [0.22, 0, -1.5],
      hadap: 322,
      p: [24, -20, 0],
      s: [14, -18, 6],
      k: [-26, 30, 0],
      tR: [-0.34, -0.48, 0.1],
      b: [-0.55, -0.8, 0.1],
      tL: [0.34, -0.1, 0.34],
      fR: [-0.24, 0, -0.34],
      yR: -22,
      nR: 20,
      fL: [0.16, 0, 0.4],
    },
    {
      t: 1.2,
      e: 'i2',
      akar: [0.18, 0, -1.12],
      hadap: 360,
      h: [0, -0.22, 0.14],
      p: [6, 10, 0],
      s: [2, 8, 0],
      k: [-6, -10, 0],
      tR: [-0.02, 0.02, 0.6],
      eR: [-0.7, -0.5, 0],
      b: [0.1, 0.3, 1],
      fR: [-0.16, 0, 0.3],
      nR: 0,
      fL: [0.16, 0, -0.36],
      nL: 36,
    },
    {
      t: 1.29,
      e: 'l',
      akar: [0.2, 0.18, -0.95],
      hadap: 392,
      h: [0, 0.0, 0.08],
      p: [-8, 30, 0],
      s: [-12, 24, -6],
      k: [6, -30, 0],
      tR: [0.2, 0.54, 0.2],
      b: [0.55, 0.86, -0.15],
      tL: [0.46, -0.2, -0.16],
      fR: [-0.12, 0.22, -0.1],
      lR: 0.7,
      fL: [0.13, 0.06, -0.34],
      lL: 0.6,
    },
    // 1/2 ketuk: putaran di udara, sabetan balik
    {
      t: 1.4,
      e: 'l',
      akar: [0.42, 0.5, -0.55],
      hadap: 540,
      h: [0, -0.04, 0],
      p: [16, 10, 10],
      s: [10, 14, 0],
      k: [-14, -10, 0],
      tR: [-0.3, -0.06, 0.5],
      eR: [-0.7, -0.5, 0],
      b: [-0.55, -0.1, 0.85],
      tL: [0.52, 0.02, -0.1],
      fR: [-0.12, 0.4, -0.46],
      fL: [0.14, 0.26, 0.24],
      lR: 1,
      lL: 1,
    },
    // 3: putaran turun, menembus balik ke sisi semula
    {
      t: 1.6,
      e: 'l',
      akar: [0.45, 0, 0.42],
      hadap: 712,
      h: [0, -0.4, 0.06],
      p: [20, 6, 0],
      s: [14, 12, -6],
      k: [-20, -6, 0],
      tR: [-0.1, -0.2, 0.57],
      b: [-0.05, -0.12, 1],
      tL: [0.52, -0.04, -0.14],
      fR: [-0.28, 0, -0.14],
      yR: -30,
      nR: 0,
      lR: 0,
      fL: [0.22, 0, 0.36],
      nL: 0,
      lL: 0,
    },
    {
      t: 1.7,
      e: 'l',
      akar: [0.34, 0, 1.15],
      hadap: 790,
      ...RENDAH,
      p: [22, 34, 0],
      s: [16, 30, -8],
      tR: [0.4, -0.3, 0.26],
      eR: [-0.1, -0.7, 0.5],
      b: [0.9, -0.24, -0.05],
      tL: [0.48, -0.05, -0.3],
    },
    {
      t: 1.86,
      e: 'o2',
      akar: [0.1, 0, 1.95],
      hadap: 893,
      ...RENDAH,
      tR: [0.3, -0.4, 0.3],
      b: [0.86, -0.4, 0.24],
      tL: [0.42, -0.3, 0.26],
    },
    {
      t: 2.04,
      e: 'o2',
      akar: [0, 0, 2.12],
      hadap: 900,
      h: [0, -0.34, 0],
      p: [16, 20, 0],
      s: [12, 18, 0],
      k: [-18, -34, 0],
      tR: [0.22, -0.34, 0.38],
      b: [0.88, -0.3, 0.26],
      tL: [0.4, -0.3, 0.2],
    },
    // tangkisan: bilah naik dari kiri bawah, kena di tengah jalan, baru berhenti sesudah badan tegak
    {
      t: 2.27,
      e: 's',
      akar: [0, 0, 2.0],
      h: [0, -0.4, -0.04],
      p: [20, 26, 0],
      s: [14, 24, 0],
      k: [-22, -44, 0],
      tR: [0.2, -0.4, 0.36],
      b: [0.9, -0.32, 0.2],
      fR: [-0.24, 0, -0.34],
      yR: -30,
      nR: 20,
      fL: [0.16, 0, 0.34],
    },
    {
      t: 2.4,
      e: 'i2',
      akar: [0, 0, 1.6],
      h: [0, -0.32, 0.08],
      p: [12, -16, 0],
      s: [8, -12, 4],
      k: [-14, 24, 0],
      tR: [-0.18, 0.2, 0.44],
      eR: [-0.9, -0.4, 0],
      b: [0.88, 0.4, 0.18],
      bu: [0, 1, 0.2],
      tL: [0.3, 0.3, 0.44],
      eL: [0.9, -0.3, 0],
      jL: [0, 0.6, 0.8],
      mL: [0, -0.6, 1],
      cL: 0.1,
    },
    {
      t: 2.52,
      e: 'o2',
      akar: [0, 0, 1.5],
      h: [0, -0.2, 0.06],
      p: [0, -26, 0],
      s: [-2, -22, 4],
      k: [-4, 38, 0],
      tR: [-0.16, 0.34, 0.42],
      b: [0.85, 0.46, 0.2],
      tL: [0.3, 0.42, 0.4],
      fR: [-0.24, 0, -0.42],
    },
    { t: 3.0, e: 's', tR: [-0.15, 0.36, 0.42], h: [0, -0.19, 0.09], akar: [0, 0, 1.46] },
    // balasan: akhir tangkisan ditarik jadi ancang, lalu menembus lawan
    {
      t: 3.09,
      e: 's',
      akar: [0.08, 0, 1.52],
      h: [0, -0.34, 0.04],
      p: [14, -50, 0],
      s: [10, -38, 4],
      k: [-12, 60, 0],
      tR: [-0.46, 0.1, -0.28],
      eR: [-0.8, 0.2, -0.5],
      b: [-0.7, 0.36, -0.62],
      bu: [-1, 0, 0],
      tL: [0.1, -0.06, 0.5],
      eL: [0.5, -0.3, -0.8],
      jL: [0, -1, 0],
      mL: [-1, 0, 0],
      cL: 0.6,
      nR: 34,
    },
    {
      t: 3.2,
      e: 'i2',
      akar: [0.3, 0, 0.82],
      h: [0, -0.38, 0.18],
      p: [20, 16, 0],
      s: [14, 20, -4],
      k: [-18, -24, 0],
      tR: [-0.02, -0.12, 0.6],
      eR: [-0.7, -0.6, 0],
      b: [0.14, 0.02, 1],
      tL: [0.42, -0.18, -0.12],
      fL: [0.12, 0, 0.52],
    },
    {
      t: 3.31,
      e: 'l',
      akar: [0.62, 0, -0.62],
      hadap: 930,
      h: [0, -0.42, 0.16],
      p: [24, 44, 0],
      s: [14, 36, -8],
      k: [-22, -50, 0],
      tR: [0.46, -0.14, 0.22],
      eR: [-0.1, -0.7, 0.5],
      b: [0.92, 0.0, -0.2],
      tL: [0.46, 0.05, -0.34],
      fR: [-0.18, 0.1, 0.24],
      nR: 0,
      lR: 0.3,
      fL: [0.14, 0, -0.4],
      nL: 30,
    },
    // jongkok sesudah tembus = ancang lompat
    {
      t: 3.44,
      e: 'l',
      akar: [0.62, 0, -1.72],
      hadap: 1050,
      h: [0, -0.5, 0],
      p: [34, 10, 0],
      s: [24, 10, 0],
      k: [-36, -10, 0],
      tR: [-0.1, -0.46, 0.36],
      eR: [-0.5, -0.5, -0.4],
      b: [-0.35, -0.6, 0.7],
      tL: [0.4, -0.4, 0.24],
      fR: [-0.18, 0, -0.26],
      lR: 0,
      nR: 30,
      fL: [0.18, 0, 0.22],
      nL: 20,
    },
    // badan mendatar, berputar melewati atas lawan
    {
      t: 3.6,
      e: 'l',
      akar: [0.38, 1.35, -0.42],
      hadap: 1180,
      h: [0, 0.04, 0],
      p: [74, 0, 24],
      s: [2, 18, 0],
      k: [-46, -10, 0],
      tR: [-0.3, -0.26, 0.52],
      eR: [-0.8, 0.2, 0],
      b: [-0.55, -0.78, 0.28],
      tL: [0.46, -0.02, 0.34],
      fR: [-0.14, 0.95, -0.78],
      nR: 60,
      lR: 1,
      fL: [0.12, 0.78, -0.72],
      nL: 60,
      lL: 1,
    },
    {
      t: 3.76,
      e: 'l',
      akar: [0, 2.35, 1.45],
      hadap: 1400,
      p: [62, 0, -20],
      s: [-6, 24, 0],
      k: [-40, -10, 0],
      tR: [0.3, -0.1, 0.5],
      b: [0.85, -0.35, 0.35],
      tL: [0.5, 0.1, 0.1],
      fR: [-0.12, 0.8, -0.74],
      fL: [0.14, 1.0, -0.6],
    },
    {
      t: 3.95,
      e: 'o2',
      akar: [0, 2.78, 2.75],
      hadap: 1620,
      h: [0, -0.02, 0],
      p: [-14, -16, 0],
      s: [-16, -14, 0],
      k: [18, 22, 0],
      tR: [-0.12, 0.54, 0.0],
      eR: [-1, 0.1, -0.2],
      b: [0.08, 1, -0.05],
      tL: [0.48, 0.02, 0.1],
      jL: [0.8, 0.2, 0.5],
      mL: [0, -1, 0],
      cL: 0.15,
      fR: [-0.1, 0.34, -0.34],
      nR: 40,
      fL: [0.12, 0.62, 0.14],
      nL: 20,
    },
    {
      t: 4.58,
      e: 's',
      akar: [0, 2.72, 2.85],
      p: [-18, -20, 0],
      s: [-20, -16, 0],
      tR: [-0.14, 0.52, -0.14],
      b: [0.05, 0.75, -0.65],
      fL: [0.12, 0.7, 0.16],
    },
    // jatuh panjang jadi ancang: badan rebah, bilah tertinggal di belakang, satu putaran ulir
    {
      t: 4.82,
      e: 'i2',
      akar: [0, 2.55, 2.55],
      hadap: 1650,
      p: [58, -10, 0],
      s: [10, -22, 0],
      k: [-46, 20, 0],
      tR: [-0.36, 0.36, -0.1],
      eR: [-0.9, 0.2, -0.2],
      b: [-0.35, 0.55, -0.76],
      tL: [0.38, -0.1, 0.42],
      jL: [0.3, -0.3, 0.9],
      cL: 0.3,
      fR: [-0.12, 0.98, -0.7],
      nR: 60,
      fL: [0.13, 0.8, -0.66],
      nL: 60,
    },
    {
      t: 5.02,
      e: 'l',
      akar: [0, 1.45, 1.75],
      hadap: 1850,
      p: [52, 0, 10],
      s: [8, 10, 0],
      k: [-44, 0, 0],
      tR: [-0.34, 0.12, 0.42],
      b: [-0.6, 0.1, 0.8],
      tL: [0.5, 0.05, -0.05],
      fR: [-0.12, 0.9, -0.62],
      fL: [0.14, 0.62, -0.4],
    },
    {
      t: 5.12,
      e: 'l',
      akar: [0, 0.62, 1.25],
      hadap: 1950,
      p: [24, 4, 0],
      s: [14, 4, 0],
      k: [-26, -4, 0],
      tR: [-0.1, 0.44, 0.34],
      b: [-0.05, 0.95, 0.3],
      dua: 0.8,
      tL: [0.2, 0.3, 0.4],
      fR: [-0.12, 0.36, -0.5],
      fL: [0.14, 0.34, 0.2],
      nL: 0,
    },
    {
      t: 5.2,
      e: 'l',
      akar: [0, 0, 0.98],
      hadap: 1980,
      h: [0, -0.44, 0.16],
      p: [30, 8, 0],
      s: [26, 6, 0],
      k: [-34, -8, 0],
      tR: [-0.02, -0.36, 0.46],
      b: [0.03, -0.48, 0.88],
      dua: 1,
      lR: 0,
      lL: 0,
      fR: [-0.18, 0, -0.46],
      yR: -22,
      nR: 36,
      fL: [0.18, 0, 0.46],
    },
    // terdorong mundur oleh ledakan sendiri: meluncur rendah, satu tangan mengerem di lantai
    { t: 5.36, e: 'l', akar: [0, 0, 1.12], h: [0, -0.45, 0.08] },
    {
      t: 5.62,
      e: 'o2',
      akar: [0.06, 0, 2.15],
      h: [0, -0.52, -0.06],
      p: [36, 26, 0],
      s: [22, 18, 0],
      k: [-42, -34, 0],
      tR: [-0.52, -0.1, -0.24],
      eR: [-0.7, 0.2, -0.5],
      b: [-0.72, 0.2, -0.66],
      dua: 0,
      tL: [0.2, -0.66, 0.36],
      eL: [0.8, 0, -0.4],
      jL: [0, -0.4, 0.9],
      mL: [0, -1, 0.1],
      cL: 0.1,
      fR: [-0.42, 0, -0.1],
      yR: -60,
      nR: 0,
      fL: [0.22, 0, 0.36],
      yL: 16,
    },
    { t: 6.05, e: 'o2', akar: [0.08, 0, 2.42] },
    // bangkit dengan satu kibasan bilah
    {
      t: 6.4,
      e: 'io',
      akar: [0.05, 0, 2.36],
      h: [0, -0.18, 0],
      p: [8, 28, 0],
      s: [8, 26, 0],
      k: [-8, -44, 0],
      tR: [0.3, -0.1, 0.36],
      eR: [-0.3, -0.7, 0.3],
      b: [0.75, 0.3, 0.55],
      tL: [0.34, -0.4, -0.1],
      eL: [0.5, -0.3, -0.8],
      jL: [0.1, -1, 0.1],
      mL: [-1, 0, 0],
      cL: 0.4,
      fR: [-0.18, 0, -0.18],
      yR: -30,
      fL: [0.13, 0, 0.24],
    },
    {
      t: 6.62,
      e: 'i2',
      h: [0, -0.1, 0],
      p: [2, -6, 0],
      s: [2, -10, 0],
      k: [0, 14, 0],
      tR: [-0.5, -0.1, 0.24],
      eR: [-0.7, 0, -0.6],
      b: [-0.75, -0.35, 0.55],
    },
    {
      t: 6.85,
      e: 'o3',
      h: [0, -0.05, 0],
      p: [0, 18, 0],
      s: [2, 14, 0],
      k: [2, -28, 0],
      tR: [-0.4, -0.36, 0.02],
      b: [-0.62, -0.7, 0.22],
      tL: [0.27, -0.45, 0.06],
      fR: [-0.14, 0, -0.1],
      yR: -26,
      fL: [0.12, 0, 0.18],
      marah: 0.2,
    },
    { t: 7.9, e: 'l', s: [4, 12, 0] },
  ]);
  const bS = {
      h: [0, -0.14, 0],
      p: [6, 16, 0],
      s: [8, 10, 0],
      k: [-8, -20, 0],
      tR: [-0.38, -0.28, 0.24],
      b: [-0.3, 0.25, 0.92],
      tL: [0.36, -0.34, 0.2],
      eL: [0.5, -0.3, -0.8],
      fR: [-0.22, 0, -0.24],
      yR: -22,
      nR: 0,
      fL: [0.18, 0, 0.26],
      yL: 14,
      nL: 0,
      lR: 0,
      lL: 0,
      dua: 0,
    },
    UDARA = { lR: 1, lL: 1, fR: [-0.2, 0.3, -0.26], nR: 40, fL: [0.2, 0.42, 0.16], nL: 30 };
  const lakonB = rem([
    { t: 0, akar: [0, 0, 0], hadap: 0, ...bS, marah: 1 },
    { t: 0.5, e: 's', h: [0, -0.24, 0.05], p: [10, -14, 0], tR: [-0.4, 0.1, 0.1], b: [-0.4, 0.9, 0.1] },
    { t: 0.8, e: 'l' },
    // 1: terpelintir setengah putaran
    {
      t: 0.85,
      e: 'o2',
      akar: [0, 0, -0.22],
      hadap: 24,
      h: [0, -0.14, -0.1],
      p: [-18, 26, 8],
      s: [-24, 24, 12],
      k: [-20, 20, 0],
      tR: [-0.5, 0.06, -0.05],
      b: [-0.8, 0.4, 0.2],
      tL: [0.5, 0.18, -0.1],
    },
    {
      t: 1.02,
      e: 'l',
      akar: [-0.06, 0, -0.4],
      hadap: 150,
      h: [0, -0.2, 0.06],
      p: [16, 20, -10],
      s: [22, 16, -8],
      k: [10, 20, 0],
      tR: [-0.46, -0.2, 0.1],
      b: [-0.7, -0.4, 0.2],
      tL: [0.46, -0.2, 0.26],
      fL: [0.22, 0.1, 0.1],
      lL: 0.4,
    },
    {
      t: 1.2,
      e: 'l',
      akar: [-0.04, 0, -0.34],
      hadap: 186,
      h: [0, -0.18, 0],
      p: [10, 6, 0],
      s: [12, 6, 0],
      k: [-4, 0, 0],
      fL: [0.2, 0, 0.24],
      lL: 0,
    },
    // 2: terangkat, 1/2 ketuk: dipukul lagi di udara
    {
      t: 1.26,
      e: 'o2',
      akar: [-0.02, 0.3, -0.2],
      h: [0, -0.02, -0.1],
      p: [-30, -14, -6],
      s: [-30, -12, -8],
      k: [-24, 0, 0],
      tR: [-0.5, 0.3, -0.1],
      b: [-0.6, 0.7, 0.0],
      tL: [0.48, 0.36, -0.12],
      ...UDARA,
    },
    { t: 1.4, e: 'l', akar: [0, 0.92, -0.22], p: [-48, -8, 0] },
    {
      t: 1.44,
      e: 'o2',
      p: [-20, 34, 14],
      s: [-6, 26, 10],
      k: [10, 20, 0],
      akar: [0, 1.0, -0.24],
      tL: [0.4, -0.2, 0.4],
    },
    { t: 1.6, e: 'l', akar: [-0.05, 0.5, -0.42], hadap: 200, p: [-34, 20, 8] },
    // 3: terlempar rendah ke belakang, mendarat, menyeret telapak
    {
      t: 1.67,
      e: 'o2',
      akar: [-0.1, 0.52, -0.55],
      hadap: 250,
      p: [-52, 10, 0],
      s: [-20, 10, 0],
      tR: [-0.5, 0.36, -0.1],
      tL: [0.52, 0.3, -0.1],
    },
    {
      t: 1.84,
      e: 'l',
      akar: [-0.12, 0.0, -1.45],
      hadap: 350,
      h: [0, -0.36, -0.06],
      p: [22, 12, 0],
      s: [24, 10, 0],
      k: [-10, 0, 0],
      tR: [-0.46, -0.3, 0.16],
      b: [-0.6, -0.5, 0.5],
      tL: [0.4, -0.44, 0.26],
      fR: [-0.26, 0, -0.3],
      nR: 20,
      lR: 0,
      fL: [0.24, 0, 0.3],
      nL: 0,
      lL: 0,
    },
    { t: 1.95, e: 'o2', akar: [-0.06, 0, -1.65], hadap: 360 },
    // lawan membalas: tebasan atas
    {
      t: 2.12,
      e: 'io',
      ...bS,
      akar: [0, 0, -1.15],
      h: [0, -0.06, -0.1],
      p: [-12, -20, 0],
      s: [-18, -16, 0],
      k: [6, 20, 0],
      tR: [-0.16, 0.52, -0.14],
      eR: [-1, 0.1, -0.2],
      b: [-0.05, 0.7, -0.75],
      dua: 1,
    },
    { t: 2.27, e: 's', akar: [0, 0, -0.85], p: [-16, -22, 0] },
    {
      t: 2.4,
      e: 'i',
      akar: [0, 0, 0.12],
      h: [0, -0.24, 0.2],
      p: [16, 8, 0],
      s: [14, 8, 0],
      k: [-14, -6, 0],
      tR: [-0.06, 0.24, 0.54],
      b: [0.12, 0.8, 0.6],
      fR: [-0.2, 0, -0.5],
      nR: 30,
      fL: [0.16, 0, 0.5],
    },
    {
      t: 2.52,
      e: 'o2',
      akar: [0, 0, 0.02],
      h: [0, -0.2, 0.14],
      p: [8, 6, 0],
      s: [6, 8, 0],
      k: [-6, -6, 0],
      tR: [-0.06, 0.36, 0.48],
      b: [0.14, 0.9, 0.42],
    },
    { t: 3.02, e: 'l', akar: [0, 0, -0.04], tR: [-0.06, 0.38, 0.46] },
    // bilahnya terpental ke atas, dadanya terbuka
    {
      t: 3.1,
      e: 'o2',
      p: [-12, 12, 0],
      s: [-14, 10, 0],
      k: [-6, 0, 0],
      tR: [-0.3, 0.5, 0.1],
      b: [-0.4, 0.9, -0.2],
      dua: 0.2,
      akar: [0, 0, -0.12],
    },
    { t: 3.2, e: 'l', tR: [-0.4, 0.44, -0.06], dua: 0, akar: [0, 0, -0.18] },
    {
      t: 3.26,
      e: 'o2',
      akar: [-0.04, 0.1, -0.34],
      hadap: 384,
      h: [0, -0.06, -0.1],
      p: [-26, 26, 8],
      s: [-28, 22, 10],
      k: [-18, 10, 0],
      tR: [-0.5, 0.3, -0.2],
      b: [-0.7, 0.5, -0.4],
      tL: [0.52, 0.24, -0.1],
      ...UDARA,
    },
    { t: 3.42, e: 'l', akar: [-0.06, 0.06, -0.46], hadap: 340, p: [-6, -14, -6], s: [6, -10, 0], k: [8, 0, 0] },
    {
      t: 3.6,
      e: 'l',
      akar: [-0.04, 0, -0.46],
      ...bS,
      hadap: 360,
      h: [0, -0.24, 0],
      p: [14, 10, 0],
      s: [18, 8, 0],
      k: [4, 0, 0],
    },
    {
      t: 3.66,
      e: 'o2',
      h: [0, -0.44, 0.04],
      p: [34, 14, 4],
      s: [34, 10, 6],
      k: [18, 0, 0],
      tR: [-0.34, -0.5, 0.26],
      b: [-0.4, -0.6, 0.6],
      tL: [0.36, -0.52, 0.22],
    },
    {
      t: 4.0,
      e: 's',
      akar: [0, 0, -0.45],
      h: [0, -0.36, 0],
      p: [20, 10, 0],
      s: [24, 8, 0],
      k: [2, 0, 0],
      tR: [-0.26, -0.46, 0.3],
      b: [-0.2, -0.6, 0.75],
      tL: [0.32, -0.46, 0.24],
    },
    { t: 4.6, e: 's', h: [0, -0.32, 0], k: [-26, 0, 0], p: [14, 10, 0] },
    { t: 5.2, e: 's' },
    {
      t: 5.29,
      e: 'o2',
      akar: [0, 0, -1.2],
      h: [0, -0.05, -0.2],
      p: [-34, 0, 0],
      s: [-30, 0, 0],
      k: [-20, 0, 0],
      tR: [-0.5, 0.3, -0.2],
      b: [-0.8, 0.4, -0.4],
      tL: [0.5, 0.35, -0.2],
      ...UDARA,
    },
    { t: 5.56, e: 'l', akar: [-0.6, 1.3, -4.6], p: [-70, 0, 20] },
    { t: 6.0, e: 'l', akar: [-1.35, 1.5, -7.9], p: [-96, 10, 30] },
    { t: 6.07, e: 'o2', p: [6, 0, 0], k: [24, 0, 0], akar: [-1.4, 1.5, -8.0] },
    { t: 8, e: 'l' },
  ]);
  const bilah = (t) => A.bilahDi(lakonA, t),
    ujung = (t) => bilah(t).ujung,
    bilahB = (t) => B.bilahDi(lakonB, t, 1.25);
  const kam = new Kamera(
    pg,
    [
      {
        t: 0,
        tangan: 0.02,
        fokus: (t) => {
          const a = lakonA.di(t).akar,
            b = lakonB.di(Math.min(t, 5.2)).akar;
          const w = t < 0.6 ? 0.72 : t > 5.2 ? 0.5 - 0.2 * lembut(5.3, 5.9, t) : 0.5;
          return [0, 0.5 * Math.min(1.2, a[1]), a[2] * w + b[2] * (1 - w)];
        },
        k: [
          { t: 0, o: [40, 4.4, 0.85, 0, 1.05, 0.3], fov: 54, r: 3 },
          { t: 0.48, o: [42, 4.0, 0.9, 0, 1.0, 0], fov: 62, r: -1, e: 's' },
          { t: 0.78, o: [40, 3.6, 1.05, 0, 1.0, 0], fov: 52, r: -5, e: 'i2' },
          { t: 0.9, o: [43, 3.5, 1.1, 0, 1.0, 0], fov: 51, r: -5, e: 'l' },
          { t: 1.18, o: [60, 3.8, 0.75, 0, 1.05, 0], fov: 53, r: 5, e: 's' },
          { t: 1.4, o: [66, 3.9, 0.62, 0, 1.25, 0], fov: 54, r: 6, e: 's' },
          { t: 1.58, o: [76, 4.0, 1.3, 0, 1.08, -0.05], fov: 53, r: -3, e: 'i2' },
          { t: 1.72, o: [79, 3.9, 1.5, 0, 1.0, 0], fov: 50, r: -3, e: 'l' },
          { t: 2.05, o: [86, 4.2, 1.25, 0, 1.0, 0], fov: 50, r: 0, e: 's' },
          { t: 2.36, o: [90, 3.7, 1.0, 0, 1.1, 0], fov: 48, r: 2, e: 's' },
          { t: 2.52, o: [82, 2.6, 1.05, 0, 1.34, 0.1], fov: 45, r: -8, e: 'o3' },
          { t: 3.02, o: [74, 2.3, 1.0, 0, 1.38, 0.14], fov: 43, r: -6, e: 'l' },
          { t: 3.18, o: [62, 3.5, 0.95, 0, 1.0, 0], fov: 52, r: 5, e: 'i2' },
          { t: 3.34, o: [56, 3.7, 0.9, 0, 1.0, 0], fov: 53, r: 5, e: 'l' },
          { t: 3.6, o: [54, 4.8, 0.42, 0, 1.35, 0.1], fov: 58, r: -3, e: 's' },
          { t: 3.92, o: [52, 6.4, 0.36, 0, 1.95, 0.4], fov: 59, r: 4, e: 's' },
          { t: 4.4, o: [38, 7.0, 0.4, 0, 2.0, 0.4], fov: 60, r: 2, e: 's' },
          { t: 4.84, o: [52, 4.9, 5.3, 0, 1.75, 0.9], fov: 58, r: -7, e: 's' },
          { t: 5.06, o: [36, 5.0, 2.4, 0, 1.1, 0.3], fov: 59, r: -4, e: 'i2' },
          { t: 5.2, o: [24, 5.0, 1.0, 0, 1.0, -0.4], fov: 58, r: 0, e: 'l' },
          { t: 5.62, o: [22, 7.4, 1.35, 0, 1.7, -1.0], fov: 60, e: 'o3' },
          { t: 6.2, o: [17, 7.3, 1.25, 0, 1.6, -1.0], fov: 58, e: 'l' },
          { t: 7.0, o: [4, 4.9, 1.1, 0, 1.15, -0.2], fov: 48, e: 's' },
          { t: 8, o: [-8, 4.5, 1.0, 0, 1.2, -0.1], fov: 44, e: 's' },
        ],
      },
    ],
    [
      [0.8, 0.6, 0.24],
      [1.0, 0.25, 0.15],
      [1.2, 0.6, 0.22],
      [1.4, 0.35, 0.16],
      [1.6, 1.0, 0.3],
      [2.4, 1.7, 0.35],
      [3.2, 1.1, 0.28],
      [3.6, 0.4, 0.18],
      [5.2, 2.6, 0.5],
      [5.6, 1.0, 0.35],
      [6.0, 1.5, 0.4],
      [4.05, 0.3, 0.9],
    ],
  );
  // loncat mendekat satu gambar tepat pada kena, lalu mundur pelan
  const DEKAT = [
      [0.8, 0.16],
      [1.2, 0.15],
      [1.6, 0.1],
      [3.2, 0.22],
    ],
    diAsli = kam.di.bind(kam);
  kam.di = (t) => {
    const s = diAsli(t);
    let k = 0;
    for (const [t0, d] of DEKAT) {
      const x = t - t0;
      if (x >= -1e-4 && x < 0.3) k += d * (x < 0.03 ? 1 : 0.42 * Math.pow(1 - (x - 0.03) / 0.27, 2));
    }
    if (k) s.p = s.p.map((v, i) => v + (s.l[i] - v) * k * (i === 1 ? 0.5 : 1));
    return s;
  };
  // ---- terjangan dan bayangan putih
  E.buat(Bayang, {
    tokoh: A,
    di: (t) => lakonA.di(t).akar,
    kapan: [0.1, 0.2, 0.3, 0.4, 0.5, 0.85, 1.65, 3.3, 3.567, 3.667, 5.0],
    lama: 0.15,
  });
  for (const x of [-0.28, 0.05, 0.3])
    E.buat(Tebasan, {
      t: 0.02 + Math.abs(x) * 0.2,
      lama: 0.5,
      pusat: [x, 1.1 + x, 60],
      sumbu: [1, 0.1 * x, 0],
      awal: [0, 0, -1],
      sapu: 0,
      R: 1,
      lebar: 0.01,
    });
  E.buat(Percikan, {
    t: 0.02,
    n: 70,
    pusat: [0, 1, 5],
    R: 0.9,
    arah: [0, 0.05, 1],
    sebar: 0.12,
    laju: [7, 16],
    lama: 0.35,
    besar: 0.018,
    berat: 0,
    warna: ES,
    tunda: 0.45,
    pj: 0.09,
    kuat: 1.3,
  });
  E.buat(Asap, {
    t: 0.02,
    n: 8,
    pusat: [0, 0, 7.2],
    R: 0.2,
    laju: [0.6, 2],
    besar: 0.7,
    lama: 0.7,
    w1: 0xf0d8c8,
    w2: 0xb08e88,
    w3: 0x6a525c,
    kuat: 0.6,
  });
  for (const [t, z] of [
    [0.17, 5.75],
    [0.33, 4.35],
    [0.48, 3.0],
  ])
    E.buat(Asap, {
      t,
      n: 4,
      pusat: [0, 0, z],
      R: 0.12,
      laju: [0.4, 1.3],
      besar: 0.45,
      lama: 0.45,
      w1: 0xf0d8c8,
      w2: 0xb08e88,
      w3: 0x6a525c,
      kuat: 0.5,
      seed: z,
    });
  // ---- kena: letusan berganti warna, bintang, percik searah tebasan, bara
  const kena = (t, p, arah, o = {}) => {
    const b = o.b ?? 1;
    E.buat(Letus, { t, pusat: p, besar: 3.0 * b, gambar: o.g ?? 13, seed: t * 5.3, paku: o.pk ?? 1 });
    E.buat(Bintang, {
      t,
      lama: 0.15,
      pusat: p,
      besar: 3.2 * b,
      warna: ES,
      lengan: [1, 0.4, 0.2, 0],
      putar: o.pt ?? 0.5,
      runcing: 70,
      kuat: 1.5,
      pendar: 0.12,
      maju: 0.15,
    });
    E.buat(Percikan, {
      t,
      n: Math.round(80 * b),
      pusat: p,
      arah,
      sebar: 0.6,
      laju: [4, 18],
      lama: 0.38,
      besar: 0.03,
      warna: ES,
      warna2: 0xd4ecff,
      kuat: 1.8,
    });
    E.buat(Percikan, {
      t: t + 0.17,
      n: Math.round(34 * b),
      pusat: p,
      arah,
      R: 0.25,
      sebar: 1,
      laju: [0.6, 3.4],
      lama: 0.75,
      besar: 0.026,
      warna: 0xff8a3a,
      warna2: 0xff4a18,
      kuat: 2,
      berat: 1.2,
      seret: 2.2,
      pj: 0.03,
      seed: t * 7,
    });
    E.buat(Lampu, { t, lama: 0.32, pusat: [p[0] + 0.3, p[1] + 0.2, p[2] + 0.4], kuat: 9 * b * b, warna: ES });
    if (o.sinar)
      E.buat(Semburat, {
        t,
        lama: 0.24,
        pusat: p,
        besar: o.sinar,
        palet: 'biru',
        rusuk: 1.7,
        terang: 1.9,
        gelap: 0.5,
        dingin: 12,
        mekar: 26,
        seed: t * 0.7,
        maju: 0.2,
      });
  };
  // sabit lahir di balik lawan (sisi jauh dari kamera), melewati lensa pada gambar berikutnya. arah 1 = kiri ke kanan di depan lensa
  const sabit = (t, sudut, arah, turun, miring, o) => {
    const a = (sudut * Math.PI) / 180,
      c = V(Math.sin(a), 0, Math.cos(a)),
      k = V(c.z, 0, -c.x),
      m = a + Math.PI - arah * (o.dini ?? 0.25);
    E.buat(Sabit, {
      t: t - 1 / 30,
      sumbu: V(0, 1, 0).addScaledVector(c, turun).addScaledVector(k, miring).toArray(),
      awal: [Math.sin(m), 0, Math.cos(m)],
      sapu: arah * (o.sapu ?? 262),
      ...o,
    });
  };
  const jejak = (a, b, o = {}) =>
    E.buat(Jejak, { t0: a, t1: b, sisa: 0.15, pj: 0.1, ulur: 1.1, sumber: bilah, kuat: 0.9, ...o });
  sabit(0.8, 37, 1, 0.24, 0.16, { pusat: [0.1, 1.12, 0.35], R: 2.15, lebar: 0.52 });
  jejak(0.67, 1.0);
  kena(0.8, [0, 1.22, 0.05], [0.2, 0.25, -1]);
  // luka kedua menyusul saat ia sudah di belakang: dua garis menyilang
  kena(1.0, [-0.02, 1.2, -0.36], [-0.6, 0.5, 0.3], { b: 0.62, g: 5, pk: 0.7, pt: -0.8 });
  E.buat(Sabit, {
    t: 0.967,
    pusat: [0.6, 1.0, -1.5],
    sumbu: [0.9, -0.25, 0.5],
    awal: [0, -1, 0.3],
    sapu: 120,
    R: 1.5,
    lebar: 0.16,
    emas: 0.6,
    nyala: 0.4,
    kuat: 0.9,
    lambat: 0.6,
  });
  E.buat(Asap, {
    t: 1.0,
    n: 9,
    pusat: [0.35, 0, -1.35],
    R: 0.3,
    laju: [0.6, 2],
    besar: 0.7,
    lama: 0.6,
    w1: 0xf0dccf,
    w2: 0xb3948f,
    w3: 0x6c5560,
    kuat: 0.55,
  });
  E.buat(Sabit, {
    t: 1.133,
    pusat: [0.1, 1.2, -0.55],
    sumbu: [-0.78, 0.6, -0.2],
    awal: [-0.2, -1, -0.75],
    sapu: 235,
    R: 1.95,
    lebar: 0.5,
    seed: 2.2,
  });
  jejak(1.08, 1.34);
  kena(1.2, [-0.02, 1.25, -0.28], [-0.1, 1, 0.25], { pt: -0.7 });
  sabit(1.4, 66, -1, -0.22, -0.3, { pusat: [0.15, 1.65, -0.2], R: 1.55, lebar: 0.3, emas: 0.7, nyala: 0.7, sapu: 300 });
  jejak(1.34, 1.52);
  kena(1.4, [0.05, 1.9, -0.22], [0.3, 0.6, 0.6], { b: 0.7, g: 5, pk: 0.75, pt: 0.2 });
  sabit(1.6, 75, 1, 0.26, -0.1, { pusat: [0.1, 0.95, 0.15], R: 2.35, lebar: 0.62, sapu: 290, seed: 3.7 });
  sabit(1.633, 75, 1, 0.1, 0.05, {
    pusat: [0.2, 0.35, 0.3],
    R: 1.7,
    lebar: 0.24,
    sapu: 320,
    muda: EMAS,
    tua: JGA,
    emas: 0.3,
    nyala: 0.5,
  });
  jejak(1.52, 1.8);
  kena(1.6, [0.1, 1.38, -0.36], [-0.2, -0.1, -1], { b: 1.25, sinar: 4.4 });
  E.buat(Cincin, { t: 1.6, lama: 0.45, pusat: [0.3, 0.04, 0.4], R: 3.6, tebal: 0.03, warna: ES, kuat: 1.2 });
  E.buat(Asap, {
    t: 1.6,
    n: 14,
    pusat: [0.3, 0.05, 0.5],
    R: 1.1,
    cincin: true,
    laju: [1.5, 3],
    besar: 0.6,
    lama: 0.45,
    w1: 0xf0dccf,
    w2: 0xb3948f,
    w3: 0x6c5560,
    kuat: 0.5,
  });
  E.buat(Gumpal, {
    t: 1.62,
    lama: 0.5,
    pusat: [0.3, 0.4, 0.4],
    ukuran: [3.0, 0.7, 3.0],
    bentuk: 'cincin',
    palet: 'debu',
    pendar: 0,
    suhu: () => 0.42,
    mekar: 5,
    terang: 1,
    rapat: 3,
    tonjol: 0.4,
    seed: 0.3,
    mulaiKikis: 0.1,
    tepi: 0,
  });
  // dua jalur seret di lantai: lawan mendarat, tokoh meluncur
  E.buat(Asap, {
    t: 1.88,
    n: 12,
    pusat: [-0.1, 0, -1.5],
    R: 0.35,
    laju: [0.8, 2.4],
    besar: 0.6,
    lama: 0.4,
    w1: 0xf0dccf,
    w2: 0xb3948f,
    w3: 0x6c5560,
    kuat: 0.5,
    seed: 4,
  });
  for (let i = 0; i < 4; i++)
    E.buat(Percikan, {
      t: 1.72 + i * 0.05,
      n: 16,
      pusat: [0.3 - 0.08 * i, 0.05, 1.2 + 0.25 * i],
      arah: [0, 0.35, 1],
      sebar: 0.35,
      laju: [1.5, 6],
      lama: 0.35,
      besar: 0.02,
      warna: EMAS,
      warna2: JGA,
      kuat: 1.8,
      berat: 9,
      seed: i + 11,
    });
  // ---- tangkisan
  E.buat(Bintang, {
    t: 2.1,
    lama: 0.28,
    pusat: (t) => bilahB(t).ujung,
    besar: 1.1,
    warna: 0xff5a2a,
    lengan: [1, 0.5, 0.2, 0],
    kuat: 1.7,
  });
  E.buat(Jejak, {
    t0: 2.27,
    t1: 2.42,
    sisa: 0.14,
    pj: 0.13,
    ulur: 1.15,
    sumber: bilahB,
    badan: JGA,
    ujung: 0xc02010,
    inti: 0xffe2b0,
    kuat: 1.5,
  });
  jejak(2.29, 2.5);
  E.buat(Sabit, {
    t: 2.333,
    pusat: [0, 1.25, 0.15],
    sumbu: [1, 0.12, 0],
    awal: [0, 0.8, -1],
    sapu: 165,
    R: 1.75,
    lebar: 0.55,
    muda: JGA,
    tua: 0xb01808,
    wEmas: 0xffe0a0,
    kuat: 1.2,
  });
  const TP = (t) => {
    const a = bilah(t),
      b = bilahB(t);
    return a.pangkal.clone().lerp(a.ujung, 0.42);
  };
  E.buat(Bintang, {
    t: 2.4,
    lama: 0.62,
    pusat: TP,
    besar: 4.4,
    warna: 0xffb060,
    lengan: [1, 0.7, 0.35, 0],
    putar: 0.28,
    runcing: 90,
    kuat: 1.9,
    pendar: 0.35,
    masuk: 0.05,
    pangkat: 1.5,
  });
  E.buat(Lampu, {
    t: 2.4,
    lama: 0.75,
    pusat: (t) => TP(t).add(V(0.5, 0.25, 0)),
    kuat: 17,
    warna: 0xffa050,
    pangkat: 1.2,
  });
  E.buat(Percikan, {
    t: 2.4,
    n: 170,
    pusat: TP(2.42).toArray(),
    laju: [1.5, 9],
    lama: 0.95,
    besar: 0.022,
    warna: 0xffb050,
    warna2: 0xff6a20,
    kuat: 2.2,
    seret: 4.2,
    berat: 2.6,
    pj: 0.05,
  });
  E.buat(Percikan, {
    t: 2.4,
    n: 60,
    pusat: TP(2.42).toArray(),
    laju: [1, 7],
    lama: 0.8,
    besar: 0.02,
    warna: ES,
    kuat: 2,
    seret: 4,
  });
  E.buat(Cincin, {
    t: 2.4,
    lama: 0.5,
    pusat: TP(2.42).toArray(),
    hadap: [1, 0.2, 0.3],
    R: 2.6,
    tebal: 0.025,
    warna: 0xffc890,
    kuat: 1.5,
  });
  for (let i = 0; i < 3; i++)
    E.buat(Kilat, {
      t: 2.4216 + i * 0.16,
      lama: 0.16,
      dari: (t) => TP(t),
      ke: (t) => TP(t).add(V(0.2 - i * 0.3, -0.7 + i * 0.5, (i - 1) * 0.8)),
      tebal: 0.012,
      cabang: 3,
      warna: 0xffb070,
      kuat: 1.5,
    });
  E.buat(Hitung, {
    t0: 1.95,
    t1: 2.367,
    pusat: (t) => {
      const b = lakonB.di(t).akar;
      return V(b[0], b[1] + 1.2, b[2]).lerp(TP(2.4), lembut(2.17, 2.36, t));
    },
  });
  E.buat(Letus, { t: 2.4, pusat: TP, besar: 3.4, gambar: 11, seed: 8.3, paku: 0.8, kuat: 0.9 });
  E.buat(Semburat, {
    t: 2.4,
    lama: 0.5,
    pusat: TP(2.42).toArray(),
    besar: 7.5,
    palet: 'api',
    rusuk: 1.4,
    terang: 2.4,
    gelap: 0.7,
    dingin: 6,
    seed: 0.9,
    maju: 0.2,
  });
  E.buat(Kubah, {
    t: 2.4216,
    lama: 0.62,
    pusat: [0, 1.2, 0.75],
    R0: 0.5,
    R: 3.4,
    palet: 'api',
    kuat: 0.75,
    terang: 1.7,
    lantai: 0.0,
  });
  // ---- balasan: sabit terbesar
  jejak(3.08, 3.42);
  sabit(3.2, 59, 1, 0.3, 0.14, { pusat: [0.1, 1.05, 0.1], R: 2.45, lebar: 0.72, sapu: 275, emas: 1.3, seed: 1.3 });
  sabit(3.233, 59, 1, 0.2, 0.3, {
    pusat: [0, 1.2, 0.0],
    R: 1.5,
    lebar: 0.26,
    sapu: 300,
    emas: 0.4,
    nyala: 0.4,
    muda: 0xb7a4ff,
    tua: 0x4a22c8,
  });
  kena(3.2, [0, 1.35, -0.16], [0.1, 0.4, -1], { b: 1.3, sinar: 4.6, g: 9 });
  E.buat(Cincin, { t: 3.2, lama: 0.4, pusat: [0, 0.04, 0], R: 3.2, tebal: 0.03, warna: ES, kuat: 1.1 });
  E.buat(Asap, {
    t: 3.45,
    n: 12,
    pusat: [0.62, 0, -1.72],
    R: 0.25,
    cincin: true,
    laju: [1.2, 2.8],
    besar: 0.7,
    lama: 0.6,
    w1: 0xf0dccf,
    w2: 0xb3948f,
    w3: 0x6c5560,
    kuat: 0.6,
  });
  E.buat(Cincin, { t: 3.5, lama: 0.35, pusat: [0.62, 0.04, -1.72], R: 1.8, tebal: 0.04, warna: ES, kuat: 1 });
  jejak(3.48, 3.9, { pj: 0.16, kuat: 1.2 });
  sabit(3.6, 54, -1, 0.16, 0.42, { pusat: [0, 1.75, -0.3], R: 1.7, lebar: 0.34, sapu: 330, seed: 4.4 });
  kena(3.6, [-0.02, 1.35, -0.42], [0.1, -0.6, 0.5], { b: 0.75, g: 8, pt: 0.1 });
  // ---- skill: tanda di lantai, bilah cahaya turun melingkar, lalu hantaman
  E.buat(Tanda, {
    t: 3.6658,
    lama: 1.75,
    pusat: [0, 0.035, -0.45],
    R: 3.5,
    masuk: 0.35,
    warna: 0x3f9dff,
    kuat: 1.05,
    laju: 1.2,
  });
  E.buat(Tanda, {
    t: 3.9089,
    lama: 1.2,
    pusat: [0, 4.4, -0.45],
    R: 2.2,
    masuk: 0.3,
    warna: 0x3f9dff,
    kuat: 0.8,
    laju: -1.4,
    isi: 0.2,
  });
  E.buat(Bintang, {
    t: 3.8076,
    lama: 0.8,
    pusat: (t) => ujung(t),
    besar: 1.7,
    warna: ES,
    lengan: [1, 0.6, 0.3, 0],
    kuat: 1.5,
    pangkat: 0.6,
    masuk: 0.3,
  });
  E.buat(Lampu, { t: 3.8076, lama: 0.95, pusat: (t) => ujung(t), kuat: 14, warna: ES, masuk: 0.3, pangkat: 0.5 });
  E.buat(Lampu, { t: 3.8481, lama: 1.2, pusat: [0, 0.7, -0.45], kuat: 14, warna: 0x4a9cff, masuk: 0.3, pangkat: 0.4 });
  E.buat(BilahCahaya, {
    t: 4,
    lama: 1.09,
    n: 14,
    pusat: [0, 0, -0.45],
    R: 2.5,
    jeda: 0.034,
    besar: 0.95,
    condong: 0.32,
    kuat: 0.95,
  });
  E.buat(BilahCahaya, {
    t: 4.1907,
    lama: 0.92,
    n: 7,
    pusat: [0, 0, -0.45],
    R: 1.35,
    jeda: 0.045,
    besar: 1.25,
    condong: -0.16,
    fase: 0.3,
    kuat: 0.9,
  });
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * 6.283;
    E.buat(Percikan, {
      t: 4.1458 + i * 0.034,
      n: 12,
      pusat: [Math.sin(a) * 2.5, 0.05, -0.45 + Math.cos(a) * 2.5],
      arah: [0, 1, 0],
      sebar: 0.6,
      laju: [2, 6],
      lama: 0.35,
      besar: 0.02,
      warna: ES,
      kuat: 1.6,
      seed: i + 3,
    });
  }
  E.buat(Sulur, {
    t: 3.8481,
    lama: 1.1,
    pusat: [0, 0.4, -0.45],
    n: 7,
    pj: 3.4,
    tebal: 0.07,
    seed: 6,
    warna: 0x3f8dff,
    kuat: 0.8,
    masuk: 0.3,
    sumbu: [0, 1, 0],
    dalam: 1.6,
  });

  const P = [0, 0.5, -0.55];
  E.buat(Bintang, {
    t: 5.2,
    lama: 0.42,
    pusat: P,
    besar: 10,
    warna: 0x4a9cff,
    lengan: [1, 0.7, 0.35, 0],
    runcing: 110,
    kuat: 1.5,
    pendar: 0.25,
    masuk: 0.06,
  });
  E.buat(Tiang, {
    t: 5.2,
    lama: 0.55,
    pusat: [0, 0, -0.55],
    R: 0.5,
    tinggi: 24,
    kuat: 0.9,
    masuk: 0.1,
    pangkat: 1.1,
    warna: 0x3f8dff,
  });
  E.buat(Lampu, { t: 5.2, lama: 0.9, pusat: [0, 1.2, -0.4], kuat: 85, warna: 0x4a9cff, masuk: 0.03 });
  E.buat(Cincin, { t: 5.2, lama: 0.6, pusat: [0, 0.05, -0.55], R: 7, tebal: 0.045, warna: 0x5ab0ff, kuat: 1.4 });
  E.buat(Pecahan, {
    t: 5.2,
    n: 80,
    pusat: [0, 0.1, -0.55],
    R: 1.6,
    arah: [0, 1, -0.3],
    sebar: 0.9,
    laju: [3, 11],
    besar: 0.27,
    lama: 1.3,
    berat: 12,
    warna: 0x7a6860,
  });
  E.buat(Pecahan, {
    t: 5.2,
    n: 60,
    kristal: true,
    pusat: [0, 0.8, -0.55],
    R: 2.2,
    laju: [4, 13],
    besar: 0.26,
    lama: 0.9,
    berat: 4,
    warna: 0x9fd4ff,
    pijar: 0x3f9dff,
    kPijar: 1.4,
  });
  E.buat(Percikan, {
    t: 5.2,
    n: 200,
    pusat: P,
    arah: [0, 1, -0.2],
    sebar: 1.1,
    laju: [4, 20],
    lama: 0.7,
    besar: 0.032,
    warna: 0x5ab0ff,
    warna2: 0xd4ecff,
    kuat: 1.7,
  });
  E.buat(Asap, {
    t: 5.2,
    n: 24,
    pusat: [0, 0.1, -0.55],
    R: 1,
    cincin: true,
    laju: [4, 7],
    besar: 1.6,
    lama: 1.1,
    naik: 0.7,
    w1: 0x9ccfff,
    w2: 0x3f6cc8,
    w3: 0x23286a,
    kuat: 0.85,
    seret: 2.6,
  });
  E.buat(Asap, {
    t: 5.4,
    n: 12,
    pusat: [0, 0.1, -0.8],
    R: 1.2,
    laju: [0.4, 1.2],
    besar: 1.8,
    lama: 1.8,
    naik: 0.5,
    w1: 0xf0d8c8,
    w2: 0xb08e88,
    w3: 0x6a525c,
    kuat: 0.45,
    seret: 0.8,
  });
  E.buat(Sulur, {
    t: 5.2,
    lama: 0.6,
    pusat: P,
    n: 10,
    pj: 4.6,
    tebal: 0.16,
    seed: 22,
    warna: 0x2f78ff,
    kuat: 0.8,
    masuk: 0.18,
    sumbu: [0, 1, 0.2],
    dalam: 2,
  });
  for (let i = 0; i < 4; i++) {
    const a = i * 1.6 + 0.3;
    E.buat(Kilat, {
      t: 5.2333 + i * 0.08,
      lama: 0.4,
      dari: [0, 0.6, -0.55],
      ke: [Math.sin(a) * 4, 0.05, -0.55 + Math.cos(a) * 3.4],
      tebal: 0.035,
      cabang: 3,
      warna: 0x7fb8ff,
      kuat: 1.5,
    });
  }
  E.buat(Percikan, {
    t: 5.9333,
    n: 80,
    pusat: [0, 0.1, -0.5],
    R: 3,
    arah: [0, 1, 0],
    sebar: 0.3,
    laju: [0.3, 1.4],
    lama: 1.8,
    besar: 0.014,
    berat: -0.2,
    seret: 0.4,
    warna: ES,
    warna2: EMAS,
    tunda: 0.8,
    pj: 0.03,
    kuat: 1.4,
  });
  jejak(5.0, 5.23, { pj: 0.2, sisa: 0.2, ulur: 1.15, kuat: 0.7 });
  E.buat(Sabit, {
    t: 4.967,
    pusat: [0, 1.75, 1.75],
    sumbu: [0.15, 0.9, 0.42],
    awal: [1, 0.2, -0.4],
    sapu: 330,
    naik: -0.9,
    R: 1.25,
    lebar: 0.26,
    kuat: 0.8,
    seed: 2.9,
  });
  E.buat(Sabit, {
    t: 5.133,
    pusat: [0, 1.35, 0.55],
    sumbu: [-1, 0.04, 0],
    awal: [0, 0.75, 0.65],
    sapu: 200,
    R: 2.3,
    lebar: 0.75,
    seed: 0.8,
    lambat: 0.9,
  });
  for (let i = 0; i < 5; i++)
    E.buat(Percikan, {
      t: 5.42 + i * 0.06,
      n: 16,
      pusat: [-0.1, 0.06, 1.4 + 0.2 * i],
      arah: [0, 0.4, 0.6],
      sebar: 0.6,
      laju: [1.5, 6],
      lama: 0.4,
      besar: 0.02,
      warna: EMAS,
      warna2: JGA,
      kuat: 1.8,
      berat: 9,
      seed: i + 31,
    });
  // ---- yang membuatnya lebih megah: lingkar bilah ketiga, ledakan bervolume, tiang belakang runtuh
  const R1 = E.buat(Runtuh, {
      t: 6,
      dunia: D,
      pusat: [-1.7, 0, -9],
      arah: [0.95, 0, 0.35],
      tinggi: 7,
      patah: 1.6,
      seed: 5,
    }),
    R2 = E.buat(Runtuh, { t: 99, dunia: D, pusat: [3.6, 0, -8.4], tinggi: 7, seed: 8 });
  E.buat(BilahCahaya, {
    t: 4.3701,
    lama: 0.76,
    n: 20,
    pusat: [0, 0, -0.45],
    R: 4.4,
    jeda: 0.018,
    besar: 1.7,
    condong: 0.22,
    fase: 0.1,
    kuat: 0.8,
    dari: 11,
  });
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * 6.283 + 0.1;
    E.buat(Asap, {
      t: 4.5159 + i * 0.036,
      n: 3,
      pusat: [Math.sin(a) * 4.4, 0.05, -0.45 + Math.cos(a) * 4.4],
      R: 0.15,
      laju: [0.6, 1.8],
      besar: 0.8,
      lama: 0.7,
      naik: 0.6,
      w1: 0xaed4ff,
      w2: 0x5a7ec8,
      w3: 0x2a3470,
      kuat: 0.6,
      seed: i,
    });
  }
  E.buat(Semburat, {
    t: 5.2,
    lama: 0.5,
    pusat: P,
    besar: 17,
    palet: 'biru',
    rusuk: 1.2,
    terang: 2.3,
    gelap: 0.8,
    dingin: 7,
    seed: 0.27,
    maju: 0.8,
  });
  E.buat(Gumpal, {
    t: 5.2,
    lama: 1.15,
    pusat: [0, 1.0, -1.0],
    R: 2.5,
    palet: [0x10164a, 0x2b2aa0, 0x2f86ff, 0x9fe6ff, 0xffffff],
    dingin: 3.4,
    mekar: 11,
    terang: 2.1,
    rapat: 1.1,
    seed: 0.37,
    mulaiKikis: 0.34,
  });
  E.buat(Gumpal, {
    t: 5.2333,
    lama: 1.8,
    pusat: [0, 0.95, -0.55],
    ukuran: [8.5, 1.8, 8.5],
    bentuk: 'cincin',
    palet: 'debu',
    pendar: 0.1,
    suhu: (um) => 0.46 - 0.2 * um,
    mekar: 2.6,
    terang: 1.1,
    rapat: 3.2,
    tonjol: 0.36,
    seed: 0.6,
    mulaiKikis: 0.35,
    tepi: 0,
  });
  E.buat(Kubah, { t: 5.2, lama: 0.6, pusat: [0, 0.4, -0.55], R: 8.5, palet: 'biru', kuat: 0.8, terang: 1.8 });
  E.buat(Kawah, {
    t: 5.2,
    bahan: D.mPuing,
    pusat: [0, 0, -0.75],
    R: 3.5,
    laju: 40,
    lewati: (x, z) => z > 0.9 && Math.abs(x) < 1.6,
  });
  // lingkar bilah pecah berurutan ke luar, satu tiap setengah ketukan
  for (const [t, R, n, b] of [
    [5.4, 2.5, 8, 1.05],
    [5.6, 4.4, 11, 1.25],
  ])
    for (let i = 0; i < n; i++) {
      const a = (i / n) * 6.283 + t,
        x = Math.sin(a) * R,
        z = -0.45 + Math.cos(a) * R;
      if (z > 0.6 && x > -3.4) continue;
      E.buat(Gumpal, {
        t: t + (i % 3) * 0.02,
        lama: 0.6,
        pusat: [x, 0.75, z],
        R: b,
        palet: 'biru',
        dingin: 6,
        mekar: 13,
        terang: 1.9,
        rapat: 1.2,
        seed: (i * 0.31 + t) % 1,
        mulaiKikis: 0.25,
      });
      if (i % 2)
        E.buat(Tiang, {
          t,
          lama: 0.4,
          pusat: [x, 0, z],
          R: 0.05,
          tinggi: 26,
          kuat: 1.3,
          masuk: 0.08,
          pangkat: 1.2,
          warna: 0x7fc4ff,
        });
    }
  E.buat(Pecahan, {
    t: 5.4,
    n: 120,
    kristal: true,
    pusat: [0, 1, -0.45],
    R: 3.4,
    tinggi: 1.4,
    arah: [0, 1, 0],
    sebar: 0.9,
    laju: [2, 9],
    besar: 0.3,
    lama: 1.3,
    berat: 5,
    warna: 0x9fd4ff,
    pijar: 0x3f9dff,
    kPijar: 1.0,
  });
  E.buat(Cincin, { t: 5.6, lama: 0.6, pusat: [0, 0.06, -0.55], R: 10, tebal: 0.03, warna: 0x9fd4ff, kuat: 1 });
  // lawan menghantam tiang belakang
  E.buat(Semburat, {
    t: 6,
    lama: 0.4,
    pusat: [-1.5, 1.9, -8.2],
    besar: 7,
    palet: 'emas',
    rusuk: 1.4,
    terang: 2.1,
    gelap: 0.6,
    dingin: 8,
    seed: 0.71,
    maju: 0.3,
  });
  E.buat(Percikan, {
    t: 6,
    n: 110,
    pusat: [-1.5, 1.9, -8.1],
    laju: [3, 14],
    lama: 0.7,
    besar: 0.045,
    berat: 9,
    warna: 0xffa04a,
    warna2: 0xffe0a0,
    kuat: 1.7,
  });
  E.buat(Pecahan, {
    t: 6,
    n: 60,
    pusat: [-1.6, 1.8, -8.4],
    R: 0.5,
    arah: [0.2, 0.5, 1],
    sebar: 0.8,
    laju: [2, 8],
    besar: 0.3,
    lama: 1.6,
    berat: 10,
    warna: 0x9a8a80,
  });
  E.buat(Gumpal, {
    t: 6,
    lama: 1.4,
    pusat: [-1.7, 1, -9],
    R: 2.4,
    palet: 'debu',
    pendar: 0,
    suhu: (um) => 0.5 - 0.18 * um,
    mekar: 4,
    terang: 1,
    rapat: 1.5,
    tonjol: 0.5,
    seed: 0.18,
    mulaiKikis: 0.25,
    tepi: 0,
  });
  E.buat(Lampu, { t: 6, lama: 0.6, pusat: [-1.2, 2, -7.4], kuat: 36, warna: 0xffb060 });
  for (const [i, l] of R1.L.entries())
    if (l.jatuh && i % 2 === 0) {
      const p = R1.di(i);
      E.buat(Asap, {
        t: R1.kapan(i),
        n: 8,
        pusat: [p.x, 0.1, p.z],
        R: 0.6,
        laju: [1.2, 3.2],
        besar: 1.4,
        lama: 1.1,
        naik: 0.8,
        w1: 0xf0dccf,
        w2: 0xb3948f,
        w3: 0x6c5560,
        kuat: 0.55,
        seret: 2.6,
        seed: i,
      });
    }
  // kibasan penutup: sabit tipis dan embun cahaya
  E.buat(Sabit, {
    t: 6.533,
    pusat: [0, 1.05, 2.36],
    sumbu: [0.42, 1, 0.25],
    awal: [0.9, 0, -0.1],
    sapu: -165,
    R: 1.4,
    lebar: 0.26,
    kuat: 0.95,
    nyala: 0.4,
    emas: 0.8,
  });
  const angin = (t, p, w) => {
    const g = Math.sin(p.y * 3.1 + t * 7 + p.x * 2) * 0.5 + Math.sin(p.z * 4.3 - t * 5) * 0.5;
    if (t < 0.7) w.set(g * 4, 2, 15 + g * 5);
    else if (t > 1.75 && t < 3.15) w.set(-2 + g * 2, -1, 8 + g * 3 + 12 * denyut(t, 2.4, 0.6));
    else if (t >= 3.5 && t < 4.65) w.set(2 + g * 4, -3 + 7 * lembut(3.75, 4.05, t), 5 + g * 3);
    else if (t >= 4.65 && t < 5.2) w.set(g * 3, 7, 4);
    else if (t >= 5.2 && t < 5.95) {
      const k = Math.exp(-(t - 5.2) * 4);
      w.set(g * 4, 8 * k, 15 * k + 2);
    } else w.set(1.8 + g * 1.6, 0, 1.6 + g * 1.4);
  };
  const tiap = (t, s) => {
    const HB = [0.8, 1.2, 1.6, 3.2],
      HK = [1.0, 1.4, 3.6];
    D.pilih('senja');
    D.uP.tiup.value = 1.2 * denyut(t, 5.26, 1, 1.4) + 0.4 * denyut(t, 1.6, 0.5) + 0.3 * denyut(t, 3.2, 0.5);
    const c = lembut(3.6, 4.0, t) * (1 - lembut(5.5, 6.3, t));
    const g = lembut(2.4, 2.48, t) * (1 - lembut(3.0, 3.14, t));
    // hampir hitam satu gambar tepat pada kena, kembali dalam 8 gambar; pukulan kecil cukup setengah gelap
    const gelap = HB.reduce((a, x) => {
        const d = t - x;
        return Math.max(a, d < -1e-4 || d > 0.34 ? 0 : d < 0.03 ? 0.97 : 0.82 * Math.pow(1 - d / 0.34, 1.2));
      }, 0),
      gelapK = HK.reduce((a, x) => Math.max(a, 0.5 * denyut(t + 1e-4, x, 0.2)), 0);
    D.cahaya(...CAHAYA.senja);
    D.surya.intensity *= 1 - 0.72 * c - 0.72 * g;
    D.hemi.intensity *= 1 - 0.5 * c - 0.5 * g;
    D.kLentera = 1;
    D.uF.ukir.value = 0.9 * c * (t < 5.2 ? 1 : Math.exp(-(t - 5.2) * 2));
    D.uF.wPijar.value.set(0.22, 0.6, 1.6);
    const kl = [0.8, 1.2, 1.6, 3.2].reduce((a, x) => a + denyut(t, x, 0.5), 0);
    D.uF.pijar.value.set(
      0,
      0.4,
      t < 5.18 ? 1.2 + 4 * (t % 1) : Math.max(0, t - 5.2) * 13,
      t < 5.18 ? kl * 0.4 : 2 * Math.exp(-(t - 5.2) * 2.6),
    );
    D.uF.retakP.value.set(
      0,
      -0.55,
      3.6 * (1 - Math.exp(-Math.max(0, t - 5.2) * 9)),
      t >= 5.2 ? 1.5 * Math.exp(-(t - 5.2) * 1.5) + 0.02 : 0,
    );
    D.uF.wRetak.value.set(0.35, 0.95, 2.3);
    {
      const e = t - 5.2,
        k = e < 0 ? 0 : Math.max(0, 1 - e / 1.5);
      D.uF.cat.value.set(
        0,
        -0.55,
        2 + 6.5 * (1 - Math.exp(-Math.max(0, e) * 6)),
        k * (0.5 + 0.5 * Math.exp(-Math.max(0, e) * 2)),
      );
      D.uF.wC1.value.set(0.01, 0.016, 0.075);
      D.uF.wC2.value.set(0.04, 0.13, 0.62);
      D.uF.wC3.value.set(0.3, 0.7, 1.7).multiplyScalar(Math.exp(-Math.max(0, e - 0.3) * 1.2));
    }
    D.uD.hembus.value.set(0, -0.5, t < 5.2 ? 1.1 : 2.6, t < 5.2 ? (t > 1.6 ? 1.6 : -1) : 5.2);
    const siluet =
      (t < 0.66 ? 0.7 * (1 - lembut(0.46, 0.66, t)) : 0) +
      0.55 * denyut(t, 0.93, 0.16, 1) +
      0.5 * denyut(t, 1.67, 0.2, 1) +
      0.6 * denyut(t, 3.3, 0.2, 1) +
      (t >= 3.5 && t < 4.0 ? 0.65 * (1 - lembut(3.75, 4.0, t)) : 0) +
      (t >= 4.9 && t < 5.2 ? 0.5 * lembut(4.9, 5.1, t) : 0);
    A.kilau(
      ES,
      0.35 + 1.6 * Math.max(siluet, denyut(t, 3.95, 0.6), denyut(t, 5.2, 0.6)) + 1.2 * g + 1.3 * gelap,
      siluet,
    );
    // tepi lawan menyala di tiap lipatan mengikuti warna letusan, padam satu gambar sebelum pukulan berikutnya
    const HS = [0.8, 1.0, 1.2, 1.4, 1.6, 3.2, 3.6],
      hk = HS.findLast((x) => x <= t + 1e-4),
      um = hk === undefined ? 9 : t - hk,
      mati = HS.some((x) => x > t + 1e-4 && x - t < 0.04),
      kb = mati || um > 0.36 ? 0 : Math.pow(1 - um / 0.36, 1.1);
    const wb = um < 0.07 ? 0x9fd8ff : um < 0.13 ? 0xb48aff : um < 0.2 ? 0xff7ac0 : 0xff7a30;
    B.kilau(
      kb > 0 ? wb : t < 2.2 || t > 3.05 ? 0xffe2c0 : 0xff8040,
      kb * 3.6 + 0.25 + g * 1.6 + denyut(t, 5.2, 0.5) * 5,
      kb * 0.32 + denyut(t, 5.2, 0.4) * 0.8,
    );
    B.lihat(t < 6.55);
    A.pedang.userData.garis.material.color
      .copy(A.pedang.userData.warna)
      .multiplyScalar(1.3 + 2 * c + denyut(t, 2.4, 0.6) * 2 + 1.5 * gelap);
    const ks = [0.8, 1.2, 1.6, 3.2].reduce((a, x) => Math.max(a, denyut(t + 1e-4, x, 0.16)), 0),
      pt = t >= 2.36 && t < 3.08 ? pg.layar(TP(t)) : pg.layar(new THREE.Vector3(...(t < 5.18 ? [0, 1.2, 0.1] : P)));
    const terj = t < 0.7 ? 1 - lembut(0.46, 0.7, t) : 0;
    const o = {
      vin: 0.33 + 0.35 * g + 0.12 * c,
      bias: 0.24,
      rana: 0.7,
      pusat: pt.slice(0, 2),
      pisah: 0.0025 + 0.005 * ks + 0.03 * denyut(t, 2.4, 0.3) + 0.028 * denyut(t, 5.2, 0.4),
      pusar:
        0.05 * terj +
        0.05 * ks +
        0.03 * denyut(t, 3.55, 0.3) +
        0.22 * denyut(t, 2.4, 0.22) +
        0.34 * denyut(t, 5.2, 0.28),
      redup: Math.min(
        0.97,
        Math.max(0.3 * (1 - lembut(3.5, 4.2, t)), 0.16, 0.8 * g, 0.6 * c, gelap, gelapK) + 0.3 * denyut(t, 5.2, 0.6),
      ),
      wRedup: g > 0.1 ? [0.015, 0.008, 0.02] : [0.012, 0.012, 0.05],
      kilat: 0.45 * denyut(t, 2.4, 0.07) + 0.6 * denyut(t, 5.2, 0.08),
      wKilat: t < 3 ? [1, 0.92, 0.8] : [0.85, 0.95, 1],
      jenuh: 1.12,
    };
    // dua gambar tinta pada tangkisan, dua pada hantaman skill
    if (t >= 2.4 - 1e-4 && t < 2.46)
      Object.assign(o, {
        kilat: 0,
        tinta: 1,
        balik: t < 2.43 ? 1 : 0,
        benih: 3,
        laju: 0,
        ambang: 0.3,
        wAksen: [1, 0.42, 0.08],
      });
    if (t >= 5.2 - 1e-4 && t < 5.26)
      Object.assign(o, {
        kilat: 0,
        tinta: 1,
        balik: 1,
        benih: t < 5.23 ? 21 : 33,
        laju: 0,
        ambang: 0.34,
        wTinta: t < 5.23 ? [0, 0, 0] : [0.006, 0.02, 0.11],
      });
    pg.atur(o);
  };
  return putar({
    ...X,
    kam,
    lakonA,
    lakonB,
    angin,
    anginB: (t, p, w) => w.set(1.5, 0, t < 5.18 ? 0.5 : -8),
    lompat: [],
    tiap,
  });
}
