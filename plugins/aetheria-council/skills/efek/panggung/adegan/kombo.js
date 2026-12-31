// Gerak main tanpa potongan, versi kedua: menerjang, tiga tebasan yang bersambung, tangkisan, lalu skill dengan hujan bilah.
// Waktu di dalam berkas ini waktu gerak. `ketuk` memetakannya ke ketukan 0,4 detik, jadi tiap kena jatuh tepat di ketukan musik.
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
export const AKHIR = 8,
  KENA = [0.8, 1.2, 1.6, 2.4, 3.2, 5.2],
  TANGKIS = 2.4;
// [waktu di video, waktu gerak]
const PETA = [
  [0, 0],
  [0.8, 0.74],
  [1.2, 1.14],
  [1.6, 1.62],
  [2.4, 2.42],
  [3.2, 3.16],
  [4, 3.95],
  [5.2, 5.02],
  [8, 7.6],
];
export const ketuk = (t) => {
  let i = 0;
  while (i < PETA.length - 2 && PETA[i + 1][0] <= t) i++;
  const [a, x] = PETA[i],
    [b, y] = PETA[i + 1];
  return x + ((y - x) * (t - a)) / (b - a);
};
const ES = 0x6fc4ff,
  EMAS = 0xffc060,
  JGA = 0xff7a28;
export async function buat({ w, h }) {
  const X = await siapkan({ w, h });
  const { pg, D, A, B, E } = X;
  const SIAP = {
    h: [0, -0.16, 0],
    p: [8, -14, 0],
    s: [8, -10, 0],
    k: [-8, 24, 0],
    tR: [-0.34, -0.3, -0.12],
    eR: [-0.6, -0.2, -0.8],
    b: [-0.45, -0.35, -0.8],
    tL: [0.26, -0.24, 0.26],
    cL: 0.5,
    fR: [-0.18, 0, -0.26],
    yR: -30,
    nR: 10,
    fL: [0.13, 0, 0.24],
    yL: 0,
    dua: 0,
    lR: 0,
    lL: 0,
  };
  const lakonA = new Lakon([
    {
      t: 0,
      akar: [0, 0, 7.2],
      hadap: 180,
      ...SIAP,
      h: [0, -0.3, 0.12],
      p: [26, -22, 0],
      s: [18, -16, 0],
      k: [-28, 32, 0],
      fR: [-0.12, 0.28, -0.62],
      nR: 60,
      lR: 0.6,
      fL: [0.1, 0, 0.42],
    },
    {
      t: 0.34,
      e: 'i2',
      akar: [0, 0, 4.2],
      fR: [-0.12, 0, 0.44],
      lR: 0,
      nR: 0,
      fL: [0.12, 0.3, -0.58],
      nL: 60,
      lL: 0.6,
    },
    {
      t: 0.62,
      e: 'l',
      akar: [0, 0, 1.75],
      h: [0, -0.24, 0],
      p: [8, -46, 0],
      s: [10, -34, 6],
      k: [-8, 56, 0],
      tR: [-0.46, 0.16, -0.28],
      eR: [-0.8, 0.2, -0.5],
      b: [-0.6, 0.55, -0.6],
      tL: [0.02, -0.08, 0.5],
      fL: [0.12, 0, 0.42],
      nL: 0,
      lL: 0,
      fR: [-0.2, 0, -0.42],
      nR: 26,
    },
    // tebasan 1, mendatar dari kanan ke kiri
    {
      t: 0.74,
      e: 'i2',
      akar: [0, 0, 1.45],
      h: [0, -0.3, 0.12],
      p: [14, 14, 0],
      s: [12, 18, -4],
      k: [-12, -20, 0],
      tR: [-0.02, -0.1, 0.6],
      eR: [-0.7, -0.6, 0],
      b: [0.12, 0.02, 1],
      tL: [0.42, -0.18, -0.12],
    },
    { t: 0.8, e: 'l', tR: [0.03, -0.11, 0.6], b: [0.24, 0, 1] },
    {
      t: 0.88,
      e: 'l',
      p: [14, 40, 0],
      s: [12, 34, -6],
      k: [-12, -54, 0],
      tR: [0.46, -0.2, 0.24],
      eR: [-0.1, -0.7, 0.5],
      b: [0.94, -0.12, -0.1],
      tL: [0.46, -0.02, -0.3],
    },
    {
      t: 1.02,
      e: 'o2',
      h: [0, -0.34, 0.12],
      p: [16, 46, 0],
      s: [18, 38, -8],
      tR: [0.4, -0.42, 0.16],
      b: [0.72, -0.62, -0.32],
    },
    // tebasan 2, naik menyilang
    {
      t: 1.14,
      e: 'i2',
      akar: [0, 0, 1.25],
      h: [0, -0.18, 0.14],
      p: [4, 12, 0],
      s: [2, 8, 0],
      k: [-4, -14, 0],
      tR: [0.02, 0.06, 0.6],
      eR: [-0.7, -0.5, 0],
      b: [0.1, 0.35, 1],
      fR: [-0.16, 0, 0.3],
      nR: 0,
      fL: [0.16, 0, -0.3],
      nL: 28,
    },
    { t: 1.2, e: 'l', tR: [-0.04, 0.1, 0.6], b: [0, 0.45, 1] },
    {
      t: 1.28,
      e: 'l',
      h: [0, -0.02, 0.1],
      p: [-6, -26, 0],
      s: [-12, -24, 4],
      k: [4, 38, 0],
      tR: [-0.36, 0.46, 0.16],
      eR: [-0.9, 0, -0.4],
      b: [-0.62, 0.82, -0.1],
      tL: [0.4, -0.3, 0.1],
    },
    {
      t: 1.42,
      e: 'o2',
      h: [0, -0.1, 0.05],
      p: [4, -44, 0],
      s: [4, -36, 4],
      k: [-4, 60, 0],
      tR: [-0.44, 0.02, -0.3],
      b: [-0.55, -0.1, -0.85],
    },
    // tebasan 3, putaran penuh rendah
    {
      t: 1.62,
      e: 'i2',
      akar: [0, 0, 0.95],
      hadap: 180 + 200,
      h: [0, -0.36, 0],
      p: [10, 0, 0],
      s: [12, 10, -6],
      k: [-8, 0, 0],
      tR: [-0.42, -0.18, 0.36],
      eR: [-0.4, -0.7, -0.2],
      b: [-0.72, -0.05, 0.7],
      tL: [0.5, -0.06, -0.1],
      fR: [-0.24, 0, -0.1],
      fL: [0.24, 0, 0.16],
      nL: 0,
    },
    { t: 1.84, e: 'l', akar: [0, 0, 1.25], hadap: 180 + 350, tR: [-0.1, -0.22, 0.56], b: [0.1, -0.1, 1] },
    {
      t: 2.02,
      e: 'o2',
      akar: [0, 0, 1.7],
      hadap: 540,
      ...SIAP,
      h: [0, -0.26, 0],
      p: [10, 24, 0],
      s: [10, 20, 0],
      k: [-10, -38, 0],
      tR: [0.24, -0.26, 0.34],
      b: [0.86, -0.2, 0.3],
    },
    // tangkisan
    {
      t: 2.3,
      e: 's',
      akar: [0, 0, 1.75],
      h: [0, -0.22, -0.05],
      p: [2, -10, 0],
      s: [2, -14, 0],
      k: [-4, 20, 0],
      tR: [-0.3, -0.05, 0.36],
      b: [0.2, 0.1, 1],
    },
    {
      t: 2.4,
      e: 'i2',
      akar: [0, 0, 1.62],
      h: [0, -0.3, 0.08],
      p: [10, -24, 0],
      s: [6, -20, 4],
      k: [-12, 34, 0],
      tR: [-0.18, 0.24, 0.44],
      eR: [-0.9, -0.4, 0],
      b: [0.86, 0.44, 0.18],
      bu: [0, 1, 0.2],
      tL: [0.3, 0.34, 0.44],
      eL: [0.9, -0.3, 0],
      jL: [0, 0.6, 0.8],
      mL: [0, -0.6, 1],
      cL: 0.1,
      fR: [-0.24, 0, -0.38],
      nR: 20,
      fL: [0.16, 0, 0.34],
    },
    { t: 2.5, e: 'l', tR: [-0.17, 0.2, 0.42], h: [0, -0.33, 0.05] },
    { t: 3.02, e: 's', tR: [-0.16, 0.24, 0.45], h: [0, -0.3, 0.1], akar: [0, 0, 1.58] },
    // balasan cepat
    {
      t: 3.16,
      e: 'i2',
      akar: [0, 0, 1.4],
      h: [0, -0.24, 0.15],
      p: [8, 24, 0],
      s: [6, 28, 0],
      k: [-6, -40, 0],
      tR: [0.38, 0.16, 0.4],
      b: [0.75, 0.55, -0.35],
      tL: [0.4, -0.2, -0.2],
      cL: 0.6,
      bu: [-1, 0, 0],
    },
    // skill: melompat mundur ke udara
    {
      t: 3.36,
      e: 'o2',
      akar: [0, 0, 2.1],
      h: [0, -0.42, 0],
      p: [22, -10, 0],
      s: [22, -8, 0],
      k: [-24, 16, 0],
      tR: [-0.4, -0.36, -0.1],
      b: [-0.4, -0.3, -0.86],
      tL: [0.36, -0.3, 0.2],
      fR: [-0.16, 0, -0.12],
      nR: 0,
      fL: [0.16, 0, 0.14],
    },
    {
      t: 3.74,
      e: 'o2',
      akar: [0, 2.5, 2.9],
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
      lR: 1,
      lL: 1,
      fR: [-0.1, 0.34, -0.34],
      fL: [0.12, 0.62, 0.14],
    },
    {
      t: 4.52,
      e: 's',
      akar: [0, 2.75, 2.8],
      p: [-18, -20, 0],
      s: [-20, -16, 0],
      tR: [-0.14, 0.52, -0.14],
      b: [0.05, 0.75, -0.65],
      fL: [0.12, 0.7, 0.16],
    },
    {
      t: 4.9,
      e: 'i',
      akar: [0, 1.1, 1.35],
      p: [20, 8, 0],
      s: [24, 8, 0],
      k: [-26, -6, 0],
      tR: [-0.04, 0.2, 0.55],
      b: [0.02, 0.35, 1],
      dua: 1,
      fR: [-0.12, 0.36, -0.5],
      fL: [0.14, 0.3, 0.3],
    },
    {
      t: 5.02,
      e: 'l',
      akar: [0, 0, 0.95],
      h: [0, -0.44, 0.16],
      p: [30, 8, 0],
      s: [26, 6, 0],
      k: [-34, -8, 0],
      tR: [-0.02, -0.36, 0.46],
      b: [0.03, -0.48, 0.88],
      lR: 0,
      lL: 0,
      fR: [-0.18, 0, -0.46],
      nR: 36,
      fL: [0.18, 0, 0.46],
    },
    { t: 5.62, e: 'l', h: [0, -0.45, 0.16] },
    {
      t: 6.5,
      e: 'io',
      akar: [0, 0, 1.0],
      h: [0, -0.05, 0],
      p: [0, 20, 0],
      s: [2, 16, 0],
      k: [2, -30, 0],
      tR: [-0.38, -0.36, 0.08],
      b: [-0.55, -0.65, 0.5],
      dua: 0,
      tL: [0.27, -0.45, 0.06],
      jL: [0.1, -1, 0.1],
      cL: 0.4,
      fR: [-0.14, 0, -0.1],
      nR: 0,
      yR: -26,
      fL: [0.12, 0, 0.18],
      marah: 0.2,
    },
    { t: 7.7, e: 'l' },
  ]);
  const bS = {
    h: [0, -0.14, 0],
    p: [6, 16, 0],
    s: [8, 10, 0],
    k: [-8, -20, 0],
    tR: [-0.38, -0.28, 0.24],
    b: [-0.3, 0.25, 0.92],
    tL: [0.36, -0.34, 0.2],
    fR: [-0.22, 0, -0.24],
    fL: [0.18, 0, 0.26],
    lR: 0,
    lL: 0,
    dua: 0,
  };
  const kenaB = (t, z, s) => [
    { t, e: 'l' },
    {
      t: t + 0.05,
      e: 'o2',
      akar: [0, 0, z],
      h: [0, -0.16, -0.1],
      p: [-14, s * 22, s * 6],
      s: [-20, s * 20, s * 10],
      k: [-16, s * 14, 0],
      tR: [-0.5, 0.02, -0.05],
      b: [-0.8, 0.4, 0.2],
      tL: [0.5, 0.08, -0.1],
    },
  ];
  const lakonB = new Lakon([
    { t: 0, akar: [0, 0, 0], hadap: 0, ...bS, marah: 1 },
    { t: 0.5, e: 's', h: [0, -0.2, 0.05], tR: [-0.4, 0.06, 0.1], b: [-0.4, 0.9, 0.1] },
    ...kenaB(0.74, -0.25, 1),
    { t: 0.92, e: 'l' },
    { t: 1.1, e: 's', ...bS, akar: [0, 0, -0.3] },
    ...kenaB(1.14, -0.45, -1),
    { t: 1.34, e: 'l' },
    { t: 1.58, e: 's', ...bS, akar: [0, 0, -0.45] },
    ...kenaB(1.62, -1.15, 1),
    { t: 1.78, e: 'l' },
    // lawan membalas: tebasan atas
    {
      t: 2.04,
      e: 'io',
      ...bS,
      akar: [0, 0, -0.9],
      h: [0, -0.06, -0.1],
      p: [-10, -20, 0],
      s: [-16, -16, 0],
      k: [4, 20, 0],
      tR: [-0.16, 0.52, -0.14],
      eR: [-1, 0.1, -0.2],
      b: [-0.05, 0.7, -0.75],
      dua: 1,
    },
    { t: 2.28, e: 's', akar: [0, 0, -0.7] },
    {
      t: 2.41,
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
    { t: 2.5, e: 'l', tR: [-0.06, 0.27, 0.51] },
    { t: 3.02, e: 'l', akar: [0, 0, 0.06] },
    {
      t: 3.16,
      e: 'o2',
      akar: [0, 0, -0.3],
      h: [0, -0.1, -0.1],
      p: [-20, 26, 0],
      s: [-24, 20, 8],
      k: [-14, 10, 0],
      tR: [-0.5, 0.36, -0.2],
      b: [-0.7, 0.6, -0.4],
      tL: [0.5, 0.2, -0.1],
      dua: 0,
      fR: [-0.24, 0, -0.3],
      nR: 0,
      fL: [0.2, 0, 0.2],
    },
    { t: 3.36, e: 'l' },
    {
      t: 3.9,
      e: 's',
      ...bS,
      akar: [0, 0, -0.45],
      h: [0, -0.34, 0],
      p: [18, 10, 0],
      s: [24, 8, 0],
      k: [4, 0, 0],
      tR: [-0.26, -0.46, 0.3],
      b: [-0.2, -0.6, 0.75],
    },
    { t: 4.95, e: 'l' },
    { t: 5.02, e: 'l' },
    {
      t: 5.1,
      e: 'o2',
      akar: [0, 0, -1.2],
      h: [0, -0.05, -0.2],
      p: [-34, 0, 0],
      s: [-30, 0, 0],
      k: [-20, 0, 0],
      tR: [-0.5, 0.3, -0.2],
      b: [-0.8, 0.4, -0.4],
      tL: [0.5, 0.35, -0.2],
      lR: 1,
      lL: 1,
      fR: [-0.2, 0.25, 0.2],
      fL: [0.2, 0.4, 0.3],
    },
    { t: 5.38, e: 'o2', akar: [-0.6, 1.3, -4.6], p: [-70, 0, 20] },
    { t: 5.76, e: 'l', akar: [-1.35, 1.5, -7.9], p: [-96, 10, 30] },
    { t: 5.82, e: 'o2', p: [6, 0, 0], k: [24, 0, 0], akar: [-1.4, 1.5, -8.0] },
    { t: 7.7, e: 'l' },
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
            b = lakonB.di(Math.min(t, 5.02)).akar;
          const w = t < 0.6 ? 0.72 : 0.5;
          return [0, 0.5 * Math.min(1.2, a[1]), a[2] * w + b[2] * (1 - w)];
        },
        k: [
          { t: 0, o: [14, 4.3, 1.15, 0, 1.15, 0], fov: 52, r: 2 },
          { t: 0.5, o: [22, 4.6, 1.3, 0, 1.1, 0], fov: 58, r: 0, e: 's' },
          { t: 0.74, o: [34, 3.7, 1.25, 0, 1.1, 0], fov: 50, r: -2, e: 'i2' },
          { t: 0.86, o: [38, 3.5, 1.25, 0, 1.1, 0], fov: 49, r: -2, e: 'l' },
          { t: 1.14, o: [50, 3.6, 1.0, 0, 1.1, 0], fov: 50, r: 2, e: 's' },
          { t: 1.5, o: [62, 4.1, 1.5, 0, 1.0, 0], fov: 50, r: 0, e: 's' },
          { t: 1.62, o: [66, 3.9, 1.6, 0, 1.0, 0], fov: 48, e: 'i2' },
          { t: 2.0, o: [78, 4.5, 1.5, 0, 1.0, 0], fov: 50, e: 'o2' },
          { t: 2.36, o: [88, 3.9, 1.1, 0, 1.1, 0], fov: 48, e: 's' },
          { t: 2.52, o: [82, 2.55, 1.05, 0, 1.28, 0.12], fov: 44, r: -8, e: 'o3' },
          { t: 3.02, o: [74, 2.25, 1.0, 0, 1.32, 0.16], fov: 42, r: -6, e: 'l' },
          { t: 3.18, o: [70, 3.6, 1.2, 0, 1.1, 0], fov: 50, r: 0, e: 'o2' },
          { t: 3.72, o: [56, 6.4, 0.36, 0, 1.95, 0.4], fov: 58, r: 4, e: 's' },
          { t: 4.5, o: [36, 7.0, 0.4, 0, 1.85, 0.3], fov: 60, r: 2, e: 's' },
          { t: 4.9, o: [28, 6.0, 0.7, 0, 1.3, 0.1], fov: 58, r: 0, e: 'i2' },
          { t: 5.02, o: [24, 5.2, 1.0, 0, 1.0, -0.4], fov: 58, e: 'l' },
          { t: 5.4, o: [22, 7.4, 1.35, 0, 1.7, -1.0], fov: 60, e: 'o3' },
          { t: 5.95, o: [17, 7.6, 1.35, 0, 1.7, -1.0], fov: 59, e: 'l' },
          { t: 6.75, o: [4, 5.6, 1.2, 0, 1.2, 0], fov: 49, e: 's' },
          { t: 7.7, o: [-7, 4.9, 1.2, 0, 1.25, 0], fov: 45, e: 's' },
        ],
      },
    ],
    [
      [0.74, 0.55, 0.22],
      [1.14, 0.6, 0.22],
      [1.62, 0.9, 0.28],
      [2.42, 1.7, 0.35],
      [3.16, 0.6, 0.2],
      [5.02, 2.6, 0.5],
      [5.39, 1.0, 0.35],
      [5.76, 1.5, 0.4],
      [4.0, 0.3, 0.9],
    ],
  );
  // ---- terjangan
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
    tunda: 0.4,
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
  // ---- tebasan
  const kena = (t, p, arah, o = {}) => {
    E.buat(Bintang, {
      t,
      lama: 0.2,
      pusat: p,
      besar: o.b ?? 2.6,
      warna: ES,
      lengan: [1, 0.55, 0.3, 0],
      putar: o.pt ?? 0.5,
      runcing: 60,
      kuat: 1.9,
      pendar: o.pd ?? 0.28,
    });
    E.buat(Percikan, {
      t,
      n: o.n ?? 70,
      pusat: p,
      arah,
      sebar: 0.7,
      laju: [3, 15],
      lama: 0.42,
      besar: 0.03,
      warna: ES,
      warna2: 0xd4ecff,
      kuat: 1.8,
    });
    E.buat(Percikan, {
      t,
      n: 18,
      pusat: p,
      arah,
      sebar: 0.9,
      laju: [2, 8],
      lama: 0.6,
      besar: 0.035,
      warna: EMAS,
      warna2: JGA,
      kuat: 1.8,
      berat: 9,
      seed: t * 7,
    });
    E.buat(Lampu, { t, lama: 0.28, pusat: [p[0], p[1] + 0.2, p[2] + 0.4], kuat: o.l ?? 13, warna: ES });
  };
  E.buat(Tebasan, {
    t: 0.655,
    lama: 0.44,
    masuk: 0.2,
    pusat: [0, 1.18, 1.35],
    sumbu: [-0.16, 1, 0.1],
    awal: [1, 0.1, 0.55],
    sapu: 230,
    R: 2.05,
    lebar: 0.62,
    kuat: 1.15,
    badan: 0x3f9dff,
  });
  E.buat(Jejak, { t0: 0.64, t1: 0.88, sisa: 0.16, pj: 0.1, ulur: 1.1, sumber: bilah, kuat: 0.8 });
  kena(0.74, [-0.05, 1.25, 0.05], [-0.6, 0.3, -1], {});
  E.buat(Tebasan, {
    t: 1.06,
    lama: 0.44,
    masuk: 0.2,
    pusat: [0, 1.25, 1.05],
    sumbu: [0.72, 0.68, 0.1],
    awal: [-0.7, -0.7, 0.25],
    sapu: -215,
    R: 2.15,
    lebar: 0.66,
    kuat: 1.15,
    badan: 0x3f9dff,
  });
  E.buat(Jejak, { t0: 1.05, t1: 1.28, sisa: 0.16, pj: 0.1, ulur: 1.1, sumber: bilah, kuat: 0.8 });
  kena(1.14, [0, 1.35, -0.2], [0.4, 1, -0.7], { pt: -0.7 });
  E.buat(Tebasan, {
    t: 1.47,
    lama: 0.62,
    masuk: 0.3,
    pusat: [0, 0.85, 1.0],
    sumbu: [0.1, 1, -0.06],
    awal: [0.4, 0, 1],
    sapu: 470,
    R: 2.4,
    lebar: 0.8,
    kuat: 1.15,
    naik: 0.25,
    badan: 0x3f9dff,
    ujung: 0x2a34d8,
  });
  E.buat(Tebasan, {
    t: 1.53,
    lama: 0.55,
    masuk: 0.3,
    pusat: [0, 0.35, 1.0],
    sumbu: [-0.05, 1, 0.03],
    awal: [-0.4, 0, 1],
    sapu: 400,
    R: 1.8,
    lebar: 0.28,
    kuat: 0.9,
    badan: EMAS,
    ujung: JGA,
  });
  kena(1.62, [0, 1.1, -0.35], [0.3, 0.4, -1], { b: 3.4, n: 110, l: 34, pd: 0.5 });
  E.buat(Cincin, { t: 1.6, lama: 0.45, pusat: [0, 0.04, 0.95], R: 3.6, tebal: 0.03, warna: ES, kuat: 1.2 });
  E.buat(Asap, {
    t: 1.6,
    n: 14,
    pusat: [0, 0.05, 0.95],
    R: 1.4,
    cincin: true,
    laju: [1.5, 3],
    besar: 0.7,
    lama: 0.8,
    w1: 0xf0dccf,
    w2: 0xb3948f,
    w3: 0x6c5560,
    kuat: 0.55,
  });
  // ---- tangkisan
  E.buat(Bintang, {
    t: 2.12,
    lama: 0.26,
    pusat: (t) => bilahB(t).ujung,
    besar: 0.9,
    warna: 0xff5a2a,
    lengan: [1, 0.5, 0.2, 0],
    kuat: 1.6,
  });
  E.buat(Jejak, {
    t0: 2.26,
    t1: 2.44,
    sisa: 0.16,
    pj: 0.13,
    ulur: 1.15,
    sumber: bilahB,
    badan: JGA,
    ujung: 0xc02010,
    inti: 0xffe2b0,
    kuat: 1.5,
  });
  E.buat(Tebasan, {
    t: 2.3,
    lama: 0.4,
    masuk: 0.26,
    pusat: [0, 1.2, 0.2],
    sumbu: [1, 0.12, 0],
    awal: [0, 1, -0.5],
    sapu: 130,
    R: 1.75,
    lebar: 0.5,
    kuat: 1.3,
    badan: JGA,
    ujung: 0xb01808,
    inti: 0xfff0c8,
  });
  const TP = (t) => {
    const a = bilah(t),
      b = bilahB(t);
    return a.pangkal.clone().lerp(a.ujung, 0.42);
  };
  E.buat(Bintang, {
    t: 2.42,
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
    t: 2.42,
    lama: 0.75,
    pusat: (t) => TP(t).add(V(0.5, 0.25, 0)),
    kuat: 17,
    warna: 0xffa050,
    pangkat: 1.2,
  });
  E.buat(Percikan, {
    t: 2.42,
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
    t: 2.42,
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
    t: 2.42,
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
      t: 2.44 + i * 0.16,
      lama: 0.16,
      dari: (t) => TP(t),
      ke: (t) => TP(t).add(V(0.2 - i * 0.3, -0.7 + i * 0.5, (i - 1) * 0.8)),
      tebal: 0.012,
      cabang: 3,
      warna: 0xffb070,
      kuat: 1.5,
    });
  E.buat(Tebasan, {
    t: 3.08,
    lama: 0.4,
    masuk: 0.22,
    pusat: [0, 1.35, 1.1],
    sumbu: [-0.5, 0.8, 0.2],
    awal: [0.9, 0.3, 0.4],
    sapu: 230,
    R: 2.2,
    lebar: 0.6,
    kuat: 1.3,
    badan: 0x3f9dff,
  });
  kena(3.16, [0, 1.4, 0.05], [-0.3, 0.6, -1], { b: 3.2, l: 34 });
  // ---- skill: tanda di lantai, bilah cahaya turun melingkar, lalu hantaman
  E.buat(Tanda, {
    t: 3.62,
    lama: 1.75,
    pusat: [0, 0.035, -0.45],
    R: 3.5,
    masuk: 0.35,
    warna: 0x3f9dff,
    kuat: 1.05,
    laju: 1.2,
  });
  E.buat(Tanda, {
    t: 3.86,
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
    t: 3.76,
    lama: 0.8,
    pusat: (t) => ujung(t),
    besar: 1.7,
    warna: ES,
    lengan: [1, 0.6, 0.3, 0],
    kuat: 1.5,
    pangkat: 0.6,
    masuk: 0.3,
  });
  E.buat(Lampu, { t: 3.76, lama: 0.95, pusat: (t) => ujung(t), kuat: 14, warna: ES, masuk: 0.3, pangkat: 0.5 });
  E.buat(Lampu, { t: 3.8, lama: 1.2, pusat: [0, 0.7, -0.45], kuat: 14, warna: 0x4a9cff, masuk: 0.3, pangkat: 0.4 });
  E.buat(BilahCahaya, {
    t: 3.95,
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
    t: 4.12,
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
      t: 4.08 + i * 0.034,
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
    t: 3.8,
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
  E.buat(Jejak, { t0: 4.7, t1: 5.03, sisa: 0.2, pj: 0.2, ulur: 1.35, sumber: bilah, kuat: 1.5 });
  E.buat(Tebasan, {
    t: 4.86,
    lama: 0.5,
    masuk: 0.3,
    pusat: [0, 1.3, 0.6],
    sumbu: [-1, 0.04, 0],
    awal: [0, 0.75, 0.65],
    sapu: 215,
    R: 2.7,
    lebar: 0.9,
    kuat: 1.35,
    badan: 0x3f9dff,
  });
  const P = [0, 0.5, -0.55];
  E.buat(Bintang, {
    t: 5.02,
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
    t: 5.02,
    lama: 0.55,
    pusat: [0, 0, -0.55],
    R: 0.5,
    tinggi: 24,
    kuat: 0.9,
    masuk: 0.1,
    pangkat: 1.1,
    warna: 0x3f8dff,
  });
  E.buat(Lampu, { t: 5.02, lama: 0.9, pusat: [0, 1.2, -0.4], kuat: 85, warna: 0x4a9cff, masuk: 0.03 });
  E.buat(Cincin, { t: 5.02, lama: 0.6, pusat: [0, 0.05, -0.55], R: 7, tebal: 0.045, warna: 0x5ab0ff, kuat: 1.4 });
  E.buat(Pecahan, {
    t: 5.02,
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
    t: 5.02,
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
    t: 5.02,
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
    t: 5.03,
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
    t: 5.2,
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
    t: 5.03,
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
      t: 5.06 + i * 0.08,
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
    t: 5.7,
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
  // ---- yang membuatnya lebih megah: semburat di tiap kena, tameng api di tangkisan, lingkar bilah ketiga, ledakan bervolume, tiang belakang runtuh
  const R1 = E.buat(Runtuh, {
      t: 5.76,
      dunia: D,
      pusat: [-1.7, 0, -9],
      arah: [0.95, 0, 0.35],
      tinggi: 7,
      patah: 1.6,
      seed: 5,
    }),
    R2 = E.buat(Runtuh, { t: 99, dunia: D, pusat: [3.6, 0, -8.4], tinggi: 7, seed: 8 });
  for (const [t, p, b, pl] of [
    [0.74, [-0.05, 1.25, -0.05], 3.4, 'biru'],
    [1.14, [0, 1.35, -0.3], 3.6, 'biru'],
    [1.62, [0, 1.1, -0.45], 5.0, 'biru'],
    [3.16, [0, 1.4, -0.1], 4.6, 'biru'],
  ])
    E.buat(Semburat, {
      t,
      lama: 0.26,
      pusat: p,
      besar: b,
      palet: pl,
      rusuk: 1.7,
      terang: 2.2,
      gelap: 0.55,
      dingin: 12,
      mekar: 26,
      seed: t * 0.7,
      maju: 0.3,
    });
  E.buat(Gumpal, {
    t: 1.62,
    lama: 0.7,
    pusat: [0, 0.5, 0.6],
    ukuran: [3.4, 0.8, 3.4],
    bentuk: 'cincin',
    palet: 'debu',
    pendar: 0,
    suhu: () => 0.42,
    mekar: 5,
    terang: 1,
    rapat: 3,
    tonjol: 0.4,
    seed: 0.3,
    mulaiKikis: 0.2,
    tepi: 0,
  });
  E.buat(Semburat, {
    t: 2.42,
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
    t: 2.44,
    lama: 0.62,
    pusat: [0, 1.2, 0.75],
    R0: 0.5,
    R: 3.4,
    palet: 'api',
    kuat: 0.75,
    terang: 1.7,
    lantai: 0.0,
  });
  E.buat(BilahCahaya, {
    t: 4.28,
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
      t: 4.41 + i * 0.036,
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
    t: 5.02,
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
    t: 5.02,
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
    t: 5.05,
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
  E.buat(Kubah, { t: 5.02, lama: 0.6, pusat: [0, 0.4, -0.55], R: 8.5, palet: 'biru', kuat: 0.8, terang: 1.8 });
  E.buat(Kawah, { t: 5.02, pusat: [0, 0, -0.75], R: 3.5, laju: 40, lewati: (x, z) => z > 0.9 && Math.abs(x) < 1.6 });
  // lingkar bilah pecah berurutan ke luar, satu tiap setengah ketukan
  for (const [t, R, n, b] of [
    [5.2, 2.5, 8, 1.05],
    [5.39, 4.4, 11, 1.25],
  ])
    for (let i = 0; i < n; i++) {
      const a = (i / n) * 6.283 + t,
        x = Math.sin(a) * R,
        z = -0.45 + Math.cos(a) * R;
      if (z > 2.4) continue;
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
    t: 5.2,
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
  E.buat(Cincin, { t: 5.39, lama: 0.6, pusat: [0, 0.06, -0.55], R: 10, tebal: 0.03, warna: 0x9fd4ff, kuat: 1 });
  // lawan menghantam tiang belakang
  E.buat(Semburat, {
    t: 5.76,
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
    t: 5.76,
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
    t: 5.76,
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
    t: 5.76,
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
  E.buat(Lampu, { t: 5.76, lama: 0.6, pusat: [-1.2, 2, -7.4], kuat: 36, warna: 0xffb060 });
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
  const angin = (t, p, w) => {
    const g = Math.sin(p.y * 3.1 + t * 7 + p.x * 2) * 0.5 + Math.sin(p.z * 4.3 - t * 5) * 0.5;
    if (t < 0.62) w.set(g * 4, 2, 15 + g * 5);
    else if (t >= 3.4 && t < 4.55) w.set(2 + g * 4, -3 + 7 * lembut(3.7, 4, t), 5 + g * 3);
    else if (t >= 4.55 && t < 5.05) w.set(g * 3, 5, 5);
    else if (t >= 5.02 && t < 5.7) {
      const k = Math.exp(-(t - 5.02) * 4);
      w.set(g * 4, 8 * k, 15 * k + 2);
    } else w.set(1.8 + g * 1.6, 0, 1.6 + g * 1.4);
  };
  const tiap = (t, s) => {
    D.pilih('senja');
    D.uP.tiup.value = 1.2 * denyut(t, 5.08, 1, 1.4) + 0.4 * denyut(t, 1.62, 0.5);
    const c = lembut(3.5, 3.95, t) * (1 - lembut(5.3, 6.1, t));
    const g = lembut(2.42, 2.5, t) * (1 - lembut(3.0, 3.14, t));
    D.cahaya(...CAHAYA.senja);
    D.surya.intensity *= 1 - 0.72 * c - 0.72 * g;
    D.hemi.intensity *= 1 - 0.5 * c - 0.5 * g;
    D.kLentera = 1;
    D.uF.ukir.value = 0.9 * c * (t < 5.02 ? 1 : Math.exp(-(t - 5.02) * 2));
    D.uF.wPijar.value.set(0.22, 0.6, 1.6);
    const kl = [0.74, 1.14, 1.62].reduce((a, x) => a + denyut(t, x, 0.5), 0);
    D.uF.pijar.value.set(
      0,
      0.4,
      t < 5 ? 1.2 + 4 * ((t * 1.0) % 1) : Math.max(0, t - 5.02) * 13,
      t < 5 ? kl * 0.4 : 2 * Math.exp(-(t - 5.02) * 2.6),
    );
    D.uF.retakP.value.set(
      0,
      -0.55,
      3.6 * (1 - Math.exp(-Math.max(0, t - 5.02) * 9)),
      t >= 5.02 ? 1.5 * Math.exp(-(t - 5.02) * 1.5) + 0.02 : 0,
    );
    D.uF.wRetak.value.set(0.35, 0.95, 2.3);
    {
      const e = t - 5.02,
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
    D.uD.hembus.value.set(0, -0.5, t < 5.02 ? 1.1 : 2.6, t < 5.02 ? (t > 1.6 ? 1.6 : -1) : 5.02);
    const siluet =
      (t < 0.6 ? 0.85 * (1 - lembut(0.42, 0.6, t)) : 0) +
      (t >= 1.9 && t < 2.05 ? 0.5 : 0) +
      (t >= 3.3 && t < 3.6 ? 0.7 * (1 - lembut(3.42, 3.6, t)) : 0);
    A.kilau(ES, 0.35 + 1.6 * Math.max(siluet, denyut(t, 3.74, 0.6), denyut(t, 5.02, 0.6)) + 1.2 * g, siluet);
    const kb = [0.74, 1.14, 1.62, 3.16].reduce((a, x) => Math.max(a, denyut(t, x, 0.24, 1.2)), 0);
    B.kilau(
      t < 2.2 || t > 3.05 ? 0xffe2c0 : 0xff8040,
      kb * 4.5 + 0.25 + g * 1.6 + denyut(t, 5.02, 0.5) * 5,
      kb * 0.35 + denyut(t, 5.02, 0.4) * 0.8,
    );
    B.lihat(t < 6.3);
    A.pedang.userData.garis.material.color
      .copy(A.pedang.userData.warna)
      .multiplyScalar(1.3 + 2 * c + denyut(t, 2.42, 0.6) * 2);
    const ks = [0.74, 1.14, 1.62, 3.16].reduce((a, x) => Math.max(a, denyut(t, x, 0.16)), 0),
      pt = t >= 2.38 && t < 3.1 ? pg.layar(TP(t)) : pg.layar(new THREE.Vector3(...(t < 5 ? [0, 1.2, 0.1] : P)));
    const terj = t < 0.62 ? 1 - lembut(0.4, 0.62, t) : 0;
    const o = {
      vin: 0.33 + 0.35 * g + 0.12 * c,
      bias: 0.24,
      rana: 0.7,
      pusat: pt.slice(0, 2),
      pisah: 0.0025 + 0.005 * ks + 0.03 * denyut(t, 2.42, 0.3) + 0.028 * denyut(t, 5.02, 0.4),
      pusar: 0.04 * terj + 0.03 * ks + 0.22 * denyut(t, 2.42, 0.22) + 0.34 * denyut(t, 5.02, 0.28),
      redup: Math.max(0.3 * (1 - lembut(3.4, 4.2, t)), 0.16, 0.8 * g, 0.6 * c) + 0.3 * denyut(t, 5.02, 0.6),
      wRedup: g > 0.1 ? [0.015, 0.008, 0.02] : [0.012, 0.012, 0.05],
      kilat: 0.45 * denyut(t, 2.42, 0.07) + 0.6 * denyut(t, 5.02, 0.08),
      wKilat: t < 3 ? [1, 0.92, 0.8] : [0.85, 0.95, 1],
      jenuh: 1.12,
    };
    // dua gambar tinta pada tangkisan, dua pada hantaman skill
    if (t >= 2.42 && t < 2.485)
      Object.assign(o, {
        kilat: 0,
        tinta: 1,
        balik: t < 2.452 ? 1 : 0,
        benih: 3,
        laju: 0,
        ambang: 0.3,
        wAksen: [1, 0.42, 0.08],
      });
    if (t >= 5.02 && t < 5.085)
      Object.assign(o, {
        kilat: 0,
        tinta: 1,
        balik: 1,
        benih: t < 5.052 ? 21 : 33,
        laju: 0,
        ambang: 0.34,
        wTinta: t < 5.052 ? [0, 0, 0] : [0.006, 0.02, 0.11],
      });
    pg.atur(o);
  };
  const P2 = putar({
    ...X,
    kam,
    lakonA,
    lakonB,
    angin,
    anginB: (t, p, w) => w.set(1.5, 0, t < 5 ? 0.5 : -8),
    lompat: [],
    tiap,
  });
  return { ...P2, ke: (t) => P2.ke(ketuk(t)) };
}
