// Ultimate "Gerhana Terbelah": tangan, bawah, mata, sangat jauh, tinta, dunia terbalik, ledakan, sisa.
import * as THREE from 'three';
import { siapkan, putar, CAHAYA } from './dasar.js';
import { Kamera, denyut, rentang } from '../mesin/kamera.js';
import { Lakon, V } from '../mesin/gerak.js';
import { RISAU } from '../mesin/inti.js';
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
  Gerhana,
  Kilat,
  Lampu,
  lembut,
} from '../mesin/efek.js';
export const POTONG = [0, 0.8, 2.0, 2.2, 3.3, 3.46, 3.62, 3.8, 4.0, 4.3, 4.95, 5.12, 6.5],
  AKHIR = 9.2;
const ES = 0x6fc4ff,
  BIRU = 0x2f7dff,
  MERAH = 0xff2436;
export async function buat({ w, h }) {
  const X = await siapkan({ w, h });
  const { pg, D, A, B, E } = X;
  const L = -4.4; // letak lawan
  const lakonA = new Lakon([
    // 1. tangan menyusuri bilah
    {
      t: 0,
      akar: [0, 0, 0],
      hadap: 180,
      h: [0, -0.05, 0],
      p: [0, -24, 0],
      s: [2, -14, 0],
      k: [6, 30, 0],
      tR: [-0.12, -0.13, 0.4],
      eR: [-0.8, -0.5, -0.1],
      b: [1, 0.12, 0.05],
      bu: [0, -0.2, 1],
      tL: [0.16, -0.02, 0.5],
      eL: [0.9, -0.6, 0],
      jL: [-0.35, 0.75, 0.55],
      mL: [-0.2, -0.5, -0.85],
      cL: 0.12,
      mata: 1,
      marah: 0,
    },
    { t: 0.78, e: 's', tL: [0.47, 0.04, 0.42], p: [0, -20, 0] },
    // 2. pedang diangkat, dilihat dari bawah
    {
      t: 0.8,
      e: 'd',
      h: [0, 0, 0],
      p: [-5, -16, 0],
      s: [-10, -14, 0],
      k: [8, 16, 2],
      tR: [-0.1, 0.5, 0.06],
      eR: [-1, 0.1, -0.1],
      b: [0.1, 1, 0.1],
      bu: [-0.4, 0, 1],
      tL: [0.46, -0.3, 0.16],
      eL: [0.8, -0.2, -0.5],
      jL: [0.62, -0.72, 0.3],
      mL: [-0.6, -0.6, 0.4],
      cL: 0.22,
      fR: [-0.17, 0, -0.16],
      yR: -30,
      fL: [0.15, 0, 0.17],
      yL: 16,
      mata: 1,
    },
    { t: 1.42, e: 'l', s: [-13, -16, 0], tR: [-0.09, 0.53, 0.04] },
    { t: 1.5, e: 'l', mata: 0, marah: 0.8 },
    { t: 1.98, e: 'l', k: [2, 14, 0] },
    // 3. mata
    { t: 2.0, e: 'd', marah: 0.3 },
    { t: 2.18, e: 'l' },
    // 4. melayang di depan gerhana
    {
      t: 2.2,
      e: 'd',
      akar: [0, 60, 0],
      hadap: 180,
      h: [0, 0, 0],
      p: [-14, -10, 4],
      s: [-16, -12, 0],
      k: [16, 10, 0],
      tR: [-0.16, 0.52, -0.02],
      b: [-0.05, 1, -0.12],
      tL: [0.52, 0.02, -0.18],
      jL: [0.9, 0.1, -0.3],
      mL: [0, -1, 0],
      lR: 1,
      lL: 1,
      fR: [-0.1, 0.3, -0.3],
      fL: [0.13, 0.62, 0.1],
      marah: 0.8,
    },
    { t: 2.95, e: 's', p: [-20, -14, 6], s: [-20, -16, 0], tR: [-0.14, 0.55, -0.12], b: [0, 0.9, -0.5] },
    {
      t: 3.28,
      e: 'i',
      p: [24, 10, 0],
      s: [26, 12, 0],
      k: [-20, -8, 0],
      tR: [-0.05, 0.1, 0.55],
      b: [0.05, 0.25, 1],
      dua: 1,
      fR: [-0.12, 0.75, -0.45],
      fL: [0.13, 0.95, 0.2],
    },
    // 5. tinta: menerjang menembus lawan
    {
      t: 3.3,
      e: 'd',
      akar: [0, 0, L + 3.4],
      h: [0, -0.34, 0.1],
      p: [20, -34, 0],
      s: [18, -34, 4],
      k: [-20, 52, 0],
      tR: [-0.46, -0.02, -0.22],
      eR: [-0.7, 0.2, -0.6],
      b: [-0.55, 0.35, -0.75],
      tL: [0.05, -0.1, 0.5],
      jL: [0, 0, 1],
      mL: [-1, 0, 0],
      dua: 0,
      lR: 0,
      lL: 0,
      fR: [-0.2, 0.05, -0.62],
      nR: 40,
      yR: -30,
      fL: [0.12, 0, 0.52],
      yL: 0,
      cL: 0.6,
    },
    { t: 3.46, e: 'l', akar: [0, 0, L + 2.2] },
    {
      t: 3.62,
      e: 'l',
      akar: [0, 0, L + 1.0],
      h: [0, -0.38, 0.3],
      p: [22, 10, 0],
      s: [18, 10, -4],
      k: [-20, -10, 0],
      tR: [-0.14, -0.12, 0.56],
      b: [-0.1, -0.02, 1],
      fL: [0.12, 0, 0.7],
    },
    {
      t: 3.8,
      e: 'l',
      akar: [0, 0, L - 0.6],
      p: [22, 40, 0],
      s: [18, 40, -6],
      k: [-18, -50, 0],
      tR: [0.44, -0.16, 0.3],
      eR: [-0.1, -0.6, 0.5],
      b: [0.96, -0.05, 0.1],
      tL: [0.42, -0.1, -0.32],
    },
    {
      t: 4.0,
      e: 'o3',
      akar: [0, 0, L - 2.6],
      h: [0, -0.42, 0.34],
      p: [20, 52, 0],
      s: [16, 44, -8],
      k: [-16, -60, 4],
      tR: [0.4, -0.2, 0.02],
      b: [0.62, -0.18, -0.76],
      tL: [0.4, 0.04, -0.42],
    },
    { t: 4.28, e: 'l', akar: [0, 0, L - 2.75] },
    // 6 dan 7. pose selesai, ditahan
    {
      t: 4.3,
      e: 'd',
      akar: [0, 0, L - 2.8],
      h: [0, -0.4, 0.2],
      p: [14, 46, 0],
      s: [14, 34, -6],
      k: [-14, -64, 2],
      tR: [0.36, -0.26, 0.16],
      b: [0.7, -0.38, -0.6],
      tL: [0.44, -0.06, -0.4],
      fR: [-0.24, 0.03, -0.55],
      nR: 30,
      fL: [0.14, 0, 0.66],
    },
    { t: 5.1, e: 'l', tR: [0.355, -0.265, 0.155] },
    { t: 5.12, e: 'd' },
    { t: 5.9, e: 'l', h: [0, -0.41, 0.2] },
    { t: 6.5, e: 'l' },
    // 9. berdiri dan menurunkan pedang
    { t: 6.9, e: 's', h: [0, -0.36, 0.16] },
    {
      t: 7.8,
      e: 'io',
      h: [0, -0.05, 0],
      p: [0, 8, 0],
      s: [2, 6, 0],
      k: [4, -14, 0],
      tR: [-0.36, -0.4, 0.1],
      eR: [-0.5, -0.3, -0.8],
      b: [-0.45, -0.72, 0.52],
      tL: [0.28, -0.46, 0.06],
      jL: [0.1, -1, 0.1],
      fR: [-0.14, 0, -0.1],
      nR: 0,
      yR: -26,
      fL: [0.12, 0, 0.2],
      yL: 10,
      marah: 0.2,
    },
    { t: 9.2, e: 's', k: [2, -30, 0], p: [0, 4, 0] },
  ]);
  const lakonB = new Lakon([
    {
      t: 0,
      akar: [0, 0, L],
      hadap: 0,
      h: [0, -0.12, 0],
      p: [6, 20, 0],
      s: [8, 10, 0],
      k: [-8, -24, 0],
      tR: [-0.38, -0.3, 0.22],
      b: [-0.3, -0.3, 0.9],
      tL: [0.36, -0.34, 0.2],
      fR: [-0.22, 0, -0.22],
      fL: [0.18, 0, 0.26],
      marah: 1,
    },
    {
      t: 3.3,
      e: 'd',
      h: [0, -0.16, -0.05],
      p: [-6, 30, 0],
      s: [-4, 20, 0],
      k: [-4, -40, 0],
      tR: [-0.2, 0.16, 0.42],
      b: [0.7, 0.6, 0.35],
      tL: [0.24, 0.02, 0.42],
    },
    { t: 3.7, e: 'l' },
    {
      t: 3.84,
      e: 'o',
      p: [-20, -16, 0],
      s: [-22, -14, 8],
      k: [-18, 10, 0],
      tR: [-0.52, 0.12, -0.08],
      b: [-0.7, 0.4, -0.5],
      tL: [0.52, 0.18, -0.12],
    },
    {
      t: 4.3,
      e: 'd',
      h: [0, 0.18, 0],
      p: [-24, -14, 0],
      s: [-26, -10, 6],
      k: [-22, 6, 0],
      tR: [-0.5, 0.16, -0.2],
      b: [-0.8, 0.1, -0.5],
      tL: [0.5, 0.26, -0.16],
      lR: 1,
      lL: 1,
      fR: [-0.16, 0.1, -0.1],
      fL: [0.16, 0.24, 0.14],
    },
    { t: 5.12, e: 'l', h: [0, 0.24, 0] },
    { t: 9.2, e: 'l' },
  ]);
  const bilah = (t) => A.bilahDi(lakonA, t),
    ujung = (t) => bilah(t).ujung;
  // ---- kamera
  const kam = new Kamera(
    pg,
    [
      {
        t: 0,
        tangan: 0.004,
        k: [
          {
            t: 0,
            p: (t) => {
              const q = A.titik('leftHand', [0.1, 0, 0]);
              return [q.x + 0.1, q.y + 0.2, q.z - 0.74];
            },
            l: (t) => {
              const q = A.titik('leftHand', [0.07, 0, 0]);
              return [q.x + 0.03, q.y - 0.01, q.z];
            },
            fov: 27,
            r: -10,
          },
          {
            t: 0.8,
            p: (t) => {
              const q = A.titik('leftHand', [0.1, 0, 0]);
              return [q.x - 0.12, q.y + 0.15, q.z - 0.66];
            },
            l: (t) => {
              const q = A.titik('leftHand', [0.07, 0, 0]);
              return [q.x + 0.02, q.y - 0.005, q.z];
            },
            fov: 25,
            r: -4,
            e: 'o2',
          },
        ],
      },
      {
        t: 0.8,
        tangan: 0.012,
        k: [
          { t: 0.8, p: [-0.66, 0.8, -1.16], l: [0.04, 1.6, 0], fov: 48, r: -12 },
          { t: 1.45, p: [-0.42, 1.02, -1.12], l: [0.05, 1.72, 0], fov: 45, r: -6, e: 'o2' },
          { t: 2.0, p: [-0.34, 1.1, -1.06], l: [0.05, 1.75, 0], fov: 43, r: -4, e: 'l' },
        ],
      },
      {
        t: 2.0,
        tangan: 0.002,
        k: [
          {
            t: 2.0,
            p: (t) => A.titik('head', [0.1, 0.1, 0.6]).toArray(),
            l: (t) => A.titik('head', [0.012, 0.062, 0.05]).toArray(),
            fov: 17,
            r: -8,
          },
          {
            t: 2.2,
            p: (t) => A.titik('head', [0.075, 0.09, 0.56]).toArray(),
            l: (t) => A.titik('head', [0.018, 0.064, 0.05]).toArray(),
            fov: 11.5,
            r: -5,
            e: 'l',
          },
        ],
      },
      {
        t: 2.2,
        tangan: 0.05,
        k: [
          { t: 2.2, p: [-3.0, 58.9, -9.5], l: [0.6, 61.8, 0], fov: 46, r: 8 },
          { t: 3.0, p: [-1.2, 58.7, -13.5], l: [0.2, 62.2, 0], fov: 46, r: 2, e: 'o2' },
          { t: 3.3, p: [-0.3, 60.2, -8], l: [0, 61.2, 0], fov: 48, r: -4, e: 'i' },
        ],
      },
      {
        t: 3.3,
        k: [
          { t: 3.3, p: [1.1, 0.55, L - 1.4], l: [0, 1.25, L + 2.6], fov: 62, r: 10 },
          { t: 3.46, p: [0.8, 0.5, L - 0.9], l: [0, 1.2, L + 2.2], fov: 66, r: 7, e: 'l' },
        ],
      },
      {
        t: 3.46,
        k: [
          { t: 3.46, p: [-4.4, 1.0, L + 1.7], l: [0, 1.1, L + 0.9], fov: 44, r: -12 },
          { t: 3.62, p: [-3.7, 0.95, L + 0.9], l: [0, 1.1, L + 0.1], fov: 44, r: -9, e: 'l' },
        ],
      },
      {
        t: 3.62,
        k: [
          { t: 3.62, p: [0.4, 6.2, L + 0.6], l: [0, 0, L], fov: 50, r: 30 },
          { t: 3.8, p: [0.2, 5.2, L + 0.3], l: [0, 0, L - 0.2], fov: 50, r: 52, e: 'l' },
        ],
      },
      {
        t: 3.8,
        k: [
          { t: 3.8, p: [2.6, 0.35, L - 5.2], l: [0, 1.1, L - 1.2], fov: 52, r: -8 },
          { t: 4.0, p: [2.3, 0.4, L - 5.4], l: [0, 1.1, L - 1.8], fov: 50, r: -6, e: 'l' },
        ],
      },
      {
        t: 4.0,
        k: [
          { t: 4.0, p: [-1.6, 0.8, L - 6.6], l: [0.2, 1.2, L], fov: 40, r: 6 },
          { t: 4.3, p: [-1.2, 0.8, L - 6.0], l: [0.2, 1.25, L], fov: 37, r: 4, e: 'l' },
        ],
      },
      {
        t: 4.3,
        tangan: 0.006,
        k: [
          { t: 4.3, p: [-2.6, 0.62, L - 5.0], l: [0.75, 1.35, L + 1], fov: 44, r: -5 },
          { t: 4.95, p: [-2.15, 0.6, L - 5.2], l: [0.7, 1.38, L + 1], fov: 43, r: -4, e: 'l' },
        ],
      },
      {
        t: 4.95,
        k: [
          { t: 4.95, p: [-2.1, 0.6, L - 5.2], l: [0.7, 1.4, L + 1], fov: 43, r: -4 },
          { t: 5.12, p: [-2.0, 0.6, L - 5.1], l: [0.6, 1.4, L + 1], fov: 40, r: -3, e: 'l' },
        ],
      },
      {
        t: 5.12,
        tangan: 0.02,
        k: [
          { t: 5.12, p: [-1.75, 0.7, L - 5.0], l: [0.7, 1.55, L], fov: 50, r: 6 },
          { t: 5.6, p: [-2.0, 0.95, L - 5.9], l: [0.75, 1.75, L], fov: 54, r: 3, e: 'o3' },
          { t: 6.5, p: [-2.3, 1.15, L - 6.3], l: [0.7, 1.7, L], fov: 54, r: 0, e: 'l' },
        ],
      },
      {
        t: 6.5,
        tangan: 0.012,
        k: [
          { t: 6.5, p: [2.0, 0.72, L - 6.3], l: [-0.35, 1.05, L - 2.6], fov: 42, r: -3 },
          { t: 9.2, p: [1.0, 1.15, L - 6.5], l: [-0.25, 1.2, L - 2.6], fov: 38, r: 0, e: 's' },
        ],
      },
    ],
    [
      [3.72, 1.2, 0.3],
      [5.12, 2.3, 0.45],
      [5.38, 0.45, 0.4],
      [1.5, 0.25, 0.3],
    ],
  );
  // ---- efek
  const tg = (t) => {
    const h = A.hasil;
    return A.titik('leftHand', [0.12, 0.02, 0]);
  };
  E.buat(Bintang, {
    t: 0,
    lama: 0.86,
    pusat: tg,
    besar: 0.42,
    warna: ES,
    kuat: 0.55,
    lengan: [1, 0.35, 0.2, 0],
    runcing: 90,
    pangkat: 0.35,
    masuk: 0.2,
    maju: 0.05,
  });
  E.buat(Lampu, {
    t: 0,
    lama: 0.9,
    pusat: (t) => tg(t).add(V(0, 0.05, -0.1)),
    kuat: 0.22,
    warna: ES,
    pangkat: 0.2,
    masuk: 0.1,
  });
  E.buat(Percikan, {
    t: 0.05,
    n: 70,
    pusat: [-0.05, 1.42, -0.48],
    R: 0.3,
    laju: [0.15, 0.9],
    lama: 0.8,
    besar: 0.008,
    seret: 1,
    berat: -0.6,
    warna: ES,
    warna2: 0xffd9a0,
    tunda: 0.55,
    pj: 0.02,
    kuat: 1.4,
  });
  const tdKecil = E.buat(Tanda, {
    t: 0.12,
    lama: 0.7,
    pusat: [0.12, 1.42, -0.42],
    hadap: [-0.55, 0.35, -1],
    R: 0.21,
    masuk: 0.4,
    warna: ES,
    kuat: 0.9,
    laju: 2.4,
    isi: 0.1,
  });
  // gerhana di belakang kepala
  E.buat(Gerhana, {
    t: 0.8,
    lama: 1.4,
    pusat: [2.3, 8.6, 11],
    R: 3.0,
    masuk: 0.6,
    kuat: 0.95,
    warna: 0x5aa8ff,
    berlian: (um) => 1.25 * denyut(um, 0.68, 0.55, 1.5, 0.15),
    besar: (um) => 1 + 0.05 * um,
    belakang: true,
  });
  for (const [t, a, b] of [
    [0.92, [-9, 14, 16], [-5, 1, 13]],
    [1.18, [10, 15, 18], [7, 2, 15]],
    [1.5, [-4, 15, 17], [4, 8, 15]],
    [1.72, [5, 16, 16], [10, 3, 14]],
  ])
    E.buat(Kilat, { t, lama: 0.22, dari: a, ke: b, tebal: 0.09, cabang: 4, warna: 0x7fb6ff, kuat: 1.6, kusut: 0.1 });
  E.buat(Percikan, {
    t: 0.8,
    n: 110,
    pusat: [0, 0.4, 0.2],
    R: 1.6,
    arah: [0, 1, 0],
    sebar: 0.35,
    laju: [1.2, 4.2],
    lama: 1.2,
    besar: 0.012,
    berat: -1.5,
    seret: 0.6,
    warna: ES,
    warna2: 0xbfe6ff,
    tunda: 0.9,
    pj: 0.05,
    kuat: 1.3,
  });
  E.buat(Bintang, {
    t: 1.46,
    lama: 0.42,
    pusat: (t) => A.titik('head', [0.03, 0.06, 0.11]),
    besar: 0.35,
    warna: ES,
    lengan: [1, 0.25, 0.1, 0],
    kuat: 0.8,
    maju: 0.05,
  });
  E.buat(Lampu, { t: 1.46, lama: 0.5, pusat: [-0.5, 2.2, -0.8], kuat: 3.5, warna: ES });
  E.buat(Lampu, { t: 0.8, lama: 1.25, pusat: [1.2, 2.8, 1.4], kuat: 8, warna: 0x5aa8ff, masuk: 0.3, pangkat: 0.2 });
  E.buat(Bintang, {
    t: 2.02,
    lama: 0.2,
    pusat: (t) => A.titik('head', [0.024, 0.062, 0.085]),
    besar: 0.16,
    warna: ES,
    lengan: [1, 0.3, 0.1, 0],
    kuat: 0.7,
    masuk: 0.5,
    runcing: 110,
    maju: 0.03,
  });
  // sangat jauh
  const J = [0, 60, 0],
    jt = (t) => ujung(t);
  E.buat(Gerhana, {
    t: 2.2,
    lama: 1.12,
    pusat: [0, 64, 34],
    R: 11,
    masuk: 0.01,
    kuat: 0.9,
    warna: 0x4f9dff,
    besar: (um) => 1 + 0.16 * um + 0.5 * Math.pow(Math.max(0, um - 0.8) / 0.3, 3),
    berlian: (um) => 0.5 + 0.6 * denyut(um, 0.0, 0.4),
    belakang: true,
  });
  E.buat(Sulur, {
    t: 2.24,
    lama: 1.0,
    pusat: jt,
    n: 13,
    pj: 15,
    tebal: 0.8,
    seed: 4,
    warna: 0x2f7dff,
    kuat: 0.95,
    masuk: 0.42,
    mekar: 1.2,
    ikal: 1.1,
    tarik: (um) => (um < 0.74 ? 1 : Math.max(0.02, 1 - Math.pow((um - 0.74) / 0.26, 2))),
  });
  E.buat(Sulur, {
    t: 2.62,
    lama: 0.66,
    pusat: jt,
    n: 1,
    sudut: [-1.05],
    pj: 17,
    tebal: 1.0,
    seed: 9,
    warna: MERAH,
    inti: 0xffc0b0,
    kuat: 1.7,
    masuk: 0.3,
    mekar: 1.1,
    tarik: (um) => (um < 0.42 ? 1 : Math.max(0.02, 1 - Math.pow((um - 0.42) / 0.24, 2))),
  });
  E.buat(Bintang, {
    t: 2.22,
    lama: 1.06,
    pusat: jt,
    besar: 8,
    warna: ES,
    lengan: [1, 0.45, 0.2, 0],
    runcing: 120,
    kuat: 1.0,
    masuk: 0.12,
    pangkat: 0.4,
  });
  E.buat(Lampu, { t: 2.2, lama: 1.1, pusat: (t) => jt(t).add(V(0, -0.3, -0.5)), kuat: 20, warna: ES, pangkat: 0.1 });
  E.buat(Percikan, {
    t: 2.2,
    n: 260,
    pusat: J,
    R: 16,
    laju: [0.4, 2.2],
    lama: 1.1,
    besar: 0.05,
    seret: 0.3,
    berat: 0,
    warna: ES,
    warna2: 0xffffff,
    tunda: 0.2,
    pj: 0.2,
    kuat: 1.2,
  });
  E.buat(Cincin, {
    t: 2.24,
    lama: 0.8,
    pusat: [0, 61.6, 0],
    hadap: [0.25, 0.5, -1],
    R: 11,
    tebal: 0.02,
    warna: ES,
    kuat: 1.3,
  });
  E.buat(Cincin, {
    t: 2.62,
    lama: 0.6,
    pusat: [0, 61.6, 0],
    hadap: [-0.3, 0.3, -1],
    R: 9,
    tebal: 0.016,
    warna: MERAH,
    kuat: 1.4,
  });
  // tinta: tebasan raksasa
  E.buat(Jejak, { t0: 3.3, t1: 4.0, sisa: 0.12, pj: 0.16, ulur: 1.5, sumber: bilah, kuat: 2 });
  for (const [t, o] of [
    [3.3, { pusat: [0, 1.2, L + 2.4], sumbu: [0.25, 1, 0.2], awal: [-1, 0, 0.4], sapu: -200, R: 3.2, lebar: 1.3 }],
    [3.5, { pusat: [0, 1.2, L + 0.9], sumbu: [-0.15, 1, 0.35], awal: [-1, 0, 0.6], sapu: -220, R: 3.4, lebar: 0.7 }],
    [3.62, { pusat: [0, 1.1, L], sumbu: [0.05, 1, 0.1], awal: [-1, 0, 0.7], sapu: -330, R: 3.0, lebar: 0.42 }],
    [3.8, { pusat: [0, 1.1, L - 0.6], sumbu: [0.5, 1, 0.1], awal: [-1, 0, 0.2], sapu: -230, R: 4.0, lebar: 0.5 }],
  ])
    E.buat(Tebasan, { t, lama: 0.34, masuk: 0.2, ...o, kuat: 2.4, badan: 0xffffff, ujung: 0xffffff });
  E.buat(Tebasan, {
    t: 3.72,
    lama: 0.62,
    masuk: 0.12,
    pusat: [0, 1.25, L],
    sumbu: [0.35, 0.9, 0.1],
    awal: [-1, 0.2, 0.1],
    sapu: -185,
    R: 6.2,
    lebar: 0.8,
    kuat: 3,
    badan: MERAH,
    ujung: MERAH,
    inti: 0xff1020,
  });
  E.buat(Percikan, {
    t: 3.72,
    n: 90,
    pusat: [0, 1.2, L],
    arah: [0.4, 0.2, -1],
    sebar: 0.8,
    laju: [6, 22],
    lama: 0.5,
    besar: 0.07,
    warna: 0xffffff,
    kuat: 2,
  });
  E.buat(Pecahan, { t: 3.72, n: 34, pusat: [0, 1, L], R: 0.6, laju: [4, 12], besar: 0.3, lama: 0.7, berat: 4 });
  // dunia terbalik: garis belah dan tiang
  E.buat(Bintang, {
    t: 4.3,
    lama: 0.72,
    pusat: [0, 1.35, L],
    besar: 15,
    warna: 0xffffff,
    lengan: [1, 0.0, 0, 0],
    putar: 0.36,
    runcing: 150,
    kuat: 1.1,
    pendar: 0.03,
    masuk: 0.04,
    pangkat: 0.12,
    maju: 0,
  });
  E.buat(Tiang, {
    t: 4.42,
    lama: 0.7,
    pusat: [0, 0, L],
    R: 0.09,
    tinggi: 40,
    kuat: 2.4,
    masuk: 0.1,
    pangkat: 0.1,
    warna: 0xffffff,
  });
  E.buat(Tanda, {
    t: 4.32,
    lama: 0.8,
    pusat: [0, 0.03, L],
    R: 4.2,
    masuk: 0.12,
    warna: 0xffffff,
    warna2: 0xffffff,
    kuat: 1.3,
    laju: 0.3,
    isi: 0.2,
  });
  // ledakan
  const P = [0, 1.4, L];
  E.buat(Bintang, {
    t: 5.1,
    lama: 0.5,
    pusat: P,
    besar: 20,
    warna: 0x2f8dff,
    lengan: [1, 0.65, 0.4, 0],
    runcing: 130,
    kuat: 1.3,
    pendar: 0.12,
    masuk: 0.06,
  });
  E.buat(Bintang, {
    t: 5.36,
    lama: 0.45,
    pusat: P,
    besar: 12,
    warna: 0x6fb8ff,
    lengan: [0.8, 1, 0.5, 0],
    putar: 0.36,
    runcing: 150,
    kuat: 1.1,
    pendar: 0.08,
  });
  E.buat(Lampu, { t: 5.1, lama: 1.5, pusat: [0, 1.9, L - 0.6], kuat: 75, warna: 0x2f86ff, masuk: 0.03, pangkat: 1.7 });
  E.buat(Lampu, { t: 5.36, lama: 0.8, pusat: [0.8, 3.4, L - 1], kuat: 26, warna: 0x9fd0ff });
  E.buat(Tiang, {
    t: 5.12,
    lama: 1.05,
    pusat: [0, 0, L],
    R: 0.42,
    tinggi: 46,
    kuat: 0.7,
    masuk: 0.1,
    pangkat: 1.1,
    warna: 0x2f7dff,
  });
  E.buat(Tiang, {
    t: 5.36,
    lama: 0.7,
    pusat: [0, 0, L],
    condong: [-0.42, 1, 0.1],
    R: 0.14,
    tinggi: 30,
    kuat: 0.9,
    warna: 0x6fb8ff,
  });
  E.buat(Gerhana, {
    t: 5.14,
    lama: 1.3,
    pusat: [0.1, 2.7, L + 3.4],
    R: 3.1,
    masuk: 0.05,
    kuat: 0.85,
    warna: 0x4fa4ff,
    warna2: 0xff3048,
    belah: (um) => lembut(0.04, 0.16, um),
    besar: (um) => 0.55 + 0.62 * (1 - Math.exp(-um * 7)) + um * 0.05,
    berlian: (um) => 1.6 * denyut(um, 0, 0.5),
  });
  for (const [i, o] of [
    { sumbu: [0.3, 0.95, 0], awal: [-1, 0.3, 0], sapu: -300, R: 3.6, lebar: 0.7, naik: 0.4 },
    { sumbu: [-0.5, 0.85, 0.2], awal: [1, 0.4, 0], sapu: 230, R: 4.4, lebar: 0.5, naik: -0.3 },
    { sumbu: [0.1, 0.2, 1], awal: [-0.6, -1, 0], sapu: 250, R: 3.7, lebar: 0.8 },
  ].entries())
    E.buat(Tebasan, {
      t: 5.13 + i * 0.1,
      lama: 0.75 - i * 0.05,
      masuk: 0.13,
      pusat: [0, 1.6, L],
      ...o,
      kuat: 0.85,
      badan: 0x2f8dff,
      ujung: 0x3a2fe0,
    });
  E.buat(Sulur, {
    t: 5.14,
    lama: 0.9,
    pusat: P,
    n: 9,
    pj: 6.5,
    tebal: 0.2,
    seed: 12,
    warna: 0x2f6dff,
    kuat: 0.7,
    masuk: 0.16,
    sumbu: [0, 1, 0.15],
    dalam: 2.2,
  });
  E.buat(Percikan, {
    t: 5.12,
    n: 220,
    pusat: P,
    laju: [6, 30],
    lama: 0.8,
    besar: 0.035,
    berat: 6,
    warna: 0x4aa6ff,
    warna2: 0xcdeaff,
    kuat: 1.5,
    pj: 0.05,
  });
  E.buat(Percikan, {
    t: 5.36,
    n: 110,
    pusat: P,
    laju: [4, 17],
    lama: 1.1,
    besar: 0.04,
    berat: 8,
    warna: 0xff5a4a,
    warna2: 0xffc27a,
    kuat: 2,
  });
  E.buat(Pecahan, {
    t: 5.12,
    n: 90,
    pusat: [0, 0.2, L],
    R: 1.8,
    arah: [-0.25, 1, -0.45],
    sebar: 0.75,
    laju: [4, 15],
    besar: 0.26,
    lama: 1.6,
    berat: 10,
    warna: 0x4a4450,
  });
  E.buat(Pecahan, {
    t: 5.14,
    n: 60,
    kristal: true,
    pusat: P,
    R: 0.5,
    laju: [5, 17],
    besar: 0.34,
    lama: 1.2,
    berat: 3,
    warna: 0x9fd4ff,
    pijar: 0x3f9dff,
    kPijar: 1.6,
  });
  E.buat(Asap, {
    t: 5.14,
    n: 30,
    pusat: [0, 0.2, L + 0.6],
    R: 1.0,
    cincin: true,
    laju: [4, 8],
    besar: 2.0,
    lama: 1.4,
    naik: 0.8,
    w1: 0x86c8ff,
    w2: 0x2c63cf,
    w3: 0x1a1f66,
    kuat: 0.9,
    seret: 2.4,
  });
  E.buat(Asap, {
    t: 5.13,
    n: 26,
    pusat: [0, 1.2, L + 2.2],
    R: 1.2,
    laju: [1.5, 6],
    tinggi: 3,
    besar: 3.6,
    lama: 1.5,
    naik: 5,
    w1: 0x5fb4ff,
    w2: 0x2450c8,
    w3: 0x1c1560,
    kuat: 0.95,
    seret: 2.2,
    seed: 5,
  });
  E.buat(Cincin, { t: 5.12, lama: 0.7, pusat: [0, 0.06, L], R: 11, tebal: 0.05, warna: 0x4aa6ff, kuat: 1.2 });
  E.buat(Cincin, { t: 5.36, lama: 0.7, pusat: [0, 0.08, L], R: 8, tebal: 0.03, warna: 0x9fd4ff, kuat: 1 });
  for (let i = 0; i < 5; i++) {
    const a = i * 1.31 + 0.4;
    E.buat(Kilat, {
      t: 5.2 + i * 0.09,
      lama: 0.5,
      dari: [0, 1.2, L],
      ke: [Math.sin(a) * 6, 0.05, L + Math.cos(a) * 5],
      tebal: 0.05,
      cabang: 3,
      warna: 0x7fb8ff,
      kuat: 1.7,
    });
  }
  for (const [i, o] of [
    { R: 3.5, hadap: [0.25, 0.1, -1], warna: 0xbfe4ff },
    { R: 2.7, hadap: [-0.2, 0.15, -1], warna: 0x6fb8ff },
  ].entries())
    E.buat(Tanda, {
      t: 5.2 + i * 0.12,
      lama: 0.85,
      pusat: [0.2, 2.3, L + 0.4],
      masuk: 0.12,
      kuat: 0.36,
      isi: 0,
      laju: 0.9,
      ...o,
    });
  // sisa
  E.buat(Asap, {
    t: 6.35,
    n: 16,
    pusat: [0, 0.1, L + 0.4],
    R: 2.2,
    laju: [0.3, 0.9],
    besar: 2.2,
    lama: 2.6,
    naik: 0.35,
    w1: 0xe9cdbf,
    w2: 0x9c7c86,
    w3: 0x54445e,
    kuat: 0.38,
    seret: 0.6,
    tunda: 0.4,
  });
  E.buat(Percikan, {
    t: 6.3,
    n: 120,
    pusat: [0, 0.1, L],
    R: 4,
    arah: [0, 1, 0],
    sebar: 0.3,
    laju: [0.3, 1.5],
    lama: 2.6,
    besar: 0.016,
    berat: -0.25,
    seret: 0.4,
    warna: ES,
    warna2: 0xffc890,
    tunda: 1.2,
    pj: 0.03,
    kuat: 1.5,
  });
  E.buat(Bintang, {
    t: 7.72,
    lama: 0.4,
    pusat: (t) => ujung(t),
    besar: 1.1,
    warna: 0xcfeaff,
    lengan: [1, 0.5, 0.2, 0],
    kuat: 1.4,
    maju: 0.1,
  });
  // laut awan untuk bidikan sangat jauh
  const laut = new THREE.Mesh(
    new THREE.PlaneGeometry(700, 700).rotateX(-Math.PI / 2),
    new THREE.ShaderMaterial({
      uniforms: { t: { value: 0 } },
      vertexShader:
        'varying vec3 p;void main(){p=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}',
      fragmentShader: `varying vec3 p;uniform float t;${RISAU}void main(){vec2 q=p.xz*.045;float f=fbm(q+vec2(t*.15,0.)+fbm3(q*1.7)*1.1),g=fbm(q+vec2(t*.15,.16)+fbm3(q*1.7)*1.1);float l=clamp((f-g)*5.+.45,0.,1.);float d=length(p.xz-cameraPosition.xz);vec3 c=mix(vec3(.01,.02,.07),vec3(.16,.34,.78),l*smoothstep(.3,.75,f));float sil=exp(-abs(p.x)*.05)*smoothstep(-10.,70.,p.z);c+=vec3(.25,.6,1.4)*sil*(.25+l*.8);c=mix(c,vec3(.05,.12,.32),smoothstep(60.,330.,d));gl_FragColor=vec4(c,1.);}`,
    }),
  );
  laut.position.y = 44;
  pg.S.add(laut);
  const angin = (t, p, w) => {
    const g = Math.sin(p.y * 3.1 + t * 7 + p.x * 2) * 0.5 + Math.sin(p.z * 4.3 - t * 5) * 0.5;
    if (t < 0.8) w.set(0.3 + g * 0.8, 0.2, 0.8 + g * 0.6);
    else if (t < 2.2) w.set(-3 + g * 4, 11 + g * 4, 7 + g * 3);
    else if (t < 3.3) w.set(5 + g * 5, 8 + g * 3, 9 + g * 3);
    else if (t < 4.3) w.set(g * 3, 2, 9);
    else if (t < 5.12) w.set(1 + g * 0.6, 2, 2);
    else if (t < 6.5) {
      const k = Math.exp(-(t - 5.12) * 2.2);
      w.set(-3 * k + g * 2, 4 * k, -15 * k - 1);
    } else w.set(2.2 + g * 1.6, 0.2, -1.2 + g);
  };
  let kini = '';
  const tiap = (t, s) => {
    const o = { pisah: 0.004, rana: 0.6 },
      U = D.uL;
    let suasana = t < 2.2 ? 'badai' : t < 3.3 ? 'hampa' : t < 4.95 ? 'badai' : 'senja';
    const dibangun = !(t >= 2.2 && t < 3.3);
    D.g.visible = dibangun;
    laut.visible = !dibangun;
    laut.material.uniforms.t.value = t;
    B.lihat(t >= 3.3 && t < 5.13);
    A.lihat(true);
    D.bunga.visible = D.perdu.visible = !(t >= 3.3 && t < 5.12);
    D.kLentera = t < 2.2 ? 0.15 : t < 5.12 ? 0 : Math.min(1, 0.1 + Math.max(0, (t - 5.8) / 1.2));
    if (t >= 5.12) {
      const k = lembut(5.45, 6.35, t);
      D.pilih('badai', 'senja', k);
      const a = CAHAYA.badai,
        b = CAHAYA.senja,
        c = new THREE.Color(),
        m = (x, y) => c.set(x).lerp(new THREE.Color(y), k).getHex();
      D.cahaya(
        m(a[0], b[0]),
        a[1] + (b[1] - a[1]) * k,
        m(a[2], b[2]),
        m(a[3], b[3]),
        a[4] + (b[4] - a[4]) * k,
        b[5],
        a[6] + (b[6] - a[6]) * k,
        m(a[7], b[7]),
      );
    } else {
      D.pilih(suasana);
      D.cahaya(...CAHAYA[suasana]);
      if ((t >= 3.3 && t < 4.3) || t >= 4.95)
        D.cahaya(
          0xffffff,
          3.2,
          0x222222,
          0x111111,
          0.25,
          t < 3.46 || (t >= 3.8 && t < 4) ? [-0.9, 0.45, -0.2] : [0.9, 0.5, 0.25],
          0.0,
        );
    }
    U.gunung.value = suasana === 'hampa' ? 0 : 1;
    D.uD.cah.value = t < 5.12 ? 0.25 : 0.35 + 0.65 * lembut(5.6, 6.6, t);
    D.mSorot.uniforms.k.value = 0.16 * lembut(6, 7, t);
    D.uD.hembus.value.set(0, L, 3.2, t >= 5.12 ? 5.12 : -1);
    // lantai
    D.uF.ukir.value = t < 2.2 ? 0.5 + 0.5 * Math.min(1, t) : t >= 5.12 ? 1.7 * Math.exp(-(t - 5.12) * 0.95) : 0.0;
    D.uF.wPijar.value.set(0.25, 0.65, 1.7);
    D.uF.pijar.value.set(0, L, Math.max(0, t - 5.12) * 15, t > 5.12 ? 2.2 * Math.exp(-(t - 5.12) * 2) : 0);
    const rk = t >= 4.32 && t < 5.12 ? 0.25 : t >= 5.12 ? 1.5 * Math.exp(-(t - 5.12) * 1.05) + 0.02 : 0;
    D.uF.retakP.value.set(0, L, t < 5.12 ? 3.5 : 3.5 + 4.5 * (1 - Math.exp(-(t - 5.12) * 7)), rk);
    D.uF.wRetak.value.set(0.35 + 0.0 * t, 0.95, 2.3);
    // badan
    const kA =
      t < 0.8
        ? [ES, 0.5, 0]
        : t < 2.2
          ? [0x86c6ff, 1.1 + 0.9 * denyut(t, 1.46, 0.5), 0]
          : t < 3.3
            ? [0x7fc2ff, 2.2, 0]
            : t < 5.12
              ? [0xffffff, 0.6, 0]
              : [ES, 2.4 * Math.exp(-(t - 5.12) * 1.6) + 0.25, 0];
    A.kilau(...kA);
    B.kilau(t < 4.3 ? 0xffffff : 0xff4030, t < 4.3 ? 1 : 2.4, 0);
    A.pedang.userData.garis.material.color
      .copy(A.pedang.userData.warna)
      .multiplyScalar(t < 0.8 ? 1.6 : t < 7 ? 2.6 : 1.2);
    // layar per bidikan
    if (t < 0.8)
      Object.assign(o, {
        eks: 1.05,
        vin: 0.55,
        redup: 0.25,
        wRedup: [0.01, 0.02, 0.06],
        kilat: denyut(t, 0, 0.1) * 0.8,
        wKilat: [0.8, 0.93, 1],
        jenuh: 1.12,
      });
    else if (t < 2.0)
      Object.assign(o, {
        vin: 0.5,
        bias: 0.2,
        redup: 0.12,
        wRedup: [0.01, 0.02, 0.06],
        kilat: denyut(t, 0.8, 0.08) * 0.55 + denyut(t, 1.46, 0.3) * 0.07,
        wKilat: [0.75, 0.9, 1],
        jenuh: 1.15,
        pisah: 0.004 + 0.02 * denyut(t, 1.46, 0.35),
        eks: 1.05 - 0.75 * Math.pow(Math.max(0, (t - 1.86) / 0.14), 2),
      });
    else if (t < 2.2)
      Object.assign(o, { vin: 0.8, pisah: 0.02, jenuh: 1.1, pusar: (0.12 * (t - 2)) / 0.2, redup: 0.6 });
    else if (t < 3.3)
      Object.assign(o, {
        vin: 0.35,
        palang: 0.085,
        jenuh: 1.2,
        bias: 0.17,
        pisah: 0.006 + 0.05 * Math.pow(Math.max(0, (t - 3) / 0.3), 2),
        pusar: 0.02 + 0.5 * Math.pow(Math.max(0, (t - 3.02) / 0.28), 2) + 0.25 * denyut(t, 2.2, 0.25),
        pusat: pg.layar(ujung(t)).slice(0, 2),
        eks: 1 - 0.35 * lembut(3.02, 3.2, t) + 1.6 * Math.pow(Math.max(0, (t - 3.2) / 0.1), 2),
        pantul: false,
      });
    else if (t < 4.3) {
      const f = Math.floor((t - 3.3) * 12 + 1e-6),
        pola = [1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 1, 1][f % 12];
      Object.assign(o, {
        tinta: 1,
        balik: pola,
        benih: (f < 3 ? 2 : f < 10 ? 9 : 17) + f * 0.012,
        sudutT: 0.5,
        ambang: 0.34,
        laju: f < 10 ? 0 : 1,
        garis: 1,
        pusat: f < 3 ? [0.62, 0.5] : f < 10 ? [0.5, 0.46] : [0.52, 0.5],
        pusar: 0.06 + 0.2 * denyut(t, 3.72, 0.2),
        rana: 0.25,
        pisah: 0,
        vin: 0,
        butir: 0.01,
        bias: 1,
      });
      if (f === 5 || f === 9) Object.assign(o, { wTinta: [0.01, 0.04, 0.22], wKertas: [0.92, 0.97, 1] });
    } else if (t < 4.95)
      Object.assign(o, {
        balik: 1,
        vin: 0.3,
        pisah: 0.006,
        pusar: 0.1 * denyut(t, 4.3, 0.25),
        butir: 0.03,
        bias: 0.2,
        pusat: pg.layar(new THREE.Vector3(0, 1.35, L)).slice(0, 2),
      });
    else if (t < 5.12) {
      const f = Math.floor((t - 4.95) * 24 + 1e-6);
      Object.assign(o, {
        tinta: 1,
        balik: 1,
        benih: 50 + f * 0.012,
        laju: 0,
        ambang: 0.34,
        garis: 1,
        pusar: 0.4,
        pisah: 0,
        vin: 0,
        pusat: [0.55, 0.5],
      });
    } else if (t < 6.5)
      Object.assign(o, {
        bias: 0.2,
        kilat: 0.9 * denyut(t, 5.12, 0.15, 1.4),
        wKilat: [0.9, 0.97, 1],
        pisah: 0.006 + 0.022 * denyut(t, 5.12, 0.5) + 0.012 * denyut(t, 5.36, 0.3),
        pusar: 0.42 * denyut(t, 5.12, 0.3) + 0.06 * denyut(t, 5.36, 0.2),
        pusat: pg.layar(new THREE.Vector3(0, 1.5, L)).slice(0, 2),
        jenuh: 1.16,
        vin: 0.35,
        redup: 0.72 * Math.exp(-(t - 5.12) * 1.5),
        wRedup: [0.0, 0.02, 0.09],
        eks: 1,
      });
    else Object.assign(o, { vin: 0.36, jenuh: 1.08, kilat: denyut(t, 6.5, 0.12) * 0.5, wKilat: [1, 0.93, 0.85] });
    pg.atur(o);
  };
  return putar({ ...X, kam, lakonA, lakonB, angin, lompat: [0.8, 2.2, 3.3, 4.3, 6.5], tiap });
}
