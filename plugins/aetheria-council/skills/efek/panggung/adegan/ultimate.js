// Ultimate "Gerhana Terbelah", versi kedua. Semua kejadian jatuh di ketukan 0,4 detik (150 ketukan per menit) atau setengahnya:
// tangan, bawah, mata, gerbang cincin, tinta, dunia terbalik, ledakan bervolume, susulan, tiang runtuh, sisa.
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
import { Gumpal, Semburat, Kubah, Runtuh, Kawah } from '../mesin/megah.js';
import { Gerbang } from '../mesin/kosmos.js';
import {
  Lukis,
  LAYAR_LUKIS,
  Ketupat,
  Pelangi,
  LangitSudut,
  DindingAsap,
  JalurCahaya,
  PetirLantai,
  BatuMeledak,
  PakuHitam,
  Berkas,
  GumpalNapas,
  duaNapas,
} from '../mesin/efek_ult.js';
export const KETUK = 0.4,
  POTONG = [0, 0.8, 2.0, 2.4, 3.2, 3.6, 4.0, 4.2, 4.4, 4.6, 4.8, 5.0, 5.5, 5.6, 6.4, 7.2, 8.0],
  AKHIR = 11.2;
const ES = 0x6fc4ff,
  BIRU = 0x2f7dff,
  MERAH = 0xff2436,
  EMAS = 0xffd9a0;
// tinta: nomor frame -> gambar. 4,0 biru; putih kabur; kelopak; sabit; 4,6 sabit terpotong; bilah berputar; hujan garis; cakram putih
const TINTA = (f) =>
  f < 2
    ? { m: 0, x: f }
    : f < 5
      ? { m: 1, x: f - 2 ? 1 : 0 }
      : f < 10
        ? { m: 2, x: [0, 0.12, 0.75, 1, 1][f - 5] }
        : f < 18
          ? { m: 3, x: [0.08, 0.2, 0.34, 0.48, 0.62, 0.76, 0.9, 1][f - 10] }
          : f < 20
            ? { m: 4, x: f - 18 }
            : f < 26
              ? { m: 5, x: (f - 20) / 5 }
              : { m: 6, x: [0, 0.42, 0.68, 0.93][f - 26] };
const PADAM = (f) => (f < 2 ? { m: 8, x: 0, b: f + 1 } : { m: 7, x: [0, 0.35, 1][f - 2] });
export async function buat({ w, h }) {
  const X = await siapkan({ w, h });
  const { pg, D, A, B, E } = X;
  const L = -4.4; // letak lawan
  const T1 = [4.5, 0, 3.7],
    T2 = [-4.9, 0, 2.7],
    T3 = [6.9, 0, -2.2]; // tiang yang akan runtuh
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
    // 2. pedang diangkat, dilihat dari bawah; mata terbuka tepat di ketukan keempat
    {
      t: 0.8,
      e: 'd',
      h: [0, -0.03, 0],
      p: [-5, -16, 0],
      s: [-8, -14, 0],
      k: [10, 16, 2],
      tR: [-0.16, 0.36, 0.16],
      eR: [-1, 0.1, -0.1],
      b: [0.3, 1, 0.3],
      bu: [-0.4, 0, 1],
      tL: [0.4, -0.36, 0.2],
      eL: [0.8, -0.2, -0.5],
      jL: [0.62, -0.72, 0.3],
      mL: [-0.6, -0.6, 0.4],
      cL: 0.5,
      fR: [-0.17, 0, -0.16],
      yR: -30,
      fL: [0.15, 0, 0.17],
      yL: 16,
      mata: 1,
    },
    {
      t: 1.2,
      e: 'o3',
      h: [0, 0, 0],
      s: [-13, -16, 0],
      tR: [-0.09, 0.53, 0.04],
      b: [0.08, 1, 0.08],
      tL: [0.48, -0.28, 0.14],
      cL: 0.18,
    },
    { t: 1.56, e: 'l', tR: [-0.09, 0.535, 0.04] },
    { t: 1.6, e: 'l', mata: 0, marah: 0.8 },
    { t: 1.98, e: 'l', k: [2, 14, 0] },
    // 3. mata
    { t: 2.0, e: 'd', marah: 0.3 },
    { t: 2.38, e: 'l' },
    // 4. melayang di depan gerbang cincin
    {
      t: 2.4,
      e: 'd',
      akar: [0, 60, 0],
      hadap: 180,
      h: [0, 0, 0],
      p: [-6, -6, 2],
      s: [-8, -8, 0],
      k: [14, 8, 0],
      tR: [-0.34, 0.02, 0.22],
      eR: [-1, 0, -0.2],
      b: [-0.5, 0.5, 0.6],
      tL: [0.36, -0.12, 0.16],
      jL: [0.9, 0.1, -0.3],
      mL: [0, -1, 0],
      cL: 0.2,
      lR: 1,
      lL: 1,
      fR: [-0.1, 0.18, -0.22],
      fL: [0.13, 0.4, 0.08],
      marah: 0.8,
    },
    {
      t: 3.2,
      e: 's',
      p: [-16, -12, 5],
      s: [-18, -14, 0],
      tR: [-0.16, 0.54, -0.04],
      b: [-0.05, 1, -0.15],
      tL: [0.54, 0.06, -0.2],
      fL: [0.13, 0.62, 0.1],
    },
    { t: 3.58, e: 's', p: [-22, -16, 6], s: [-22, -18, 0], tR: [-0.13, 0.55, -0.14], b: [0, 0.85, -0.6] },
    {
      t: 3.6,
      e: 'd',
      akar: [0, 60, 0],
      p: [24, 10, 0],
      s: [24, 12, 0],
      k: [-20, -8, 0],
      tR: [-0.05, 0.1, 0.55],
      b: [0.05, -0.55, 1],
      dua: 1,
      fR: [-0.12, 0.75, -0.45],
      fL: [0.13, 0.95, 0.2],
    },
    { t: 4.0, e: 'i', akar: [0, 46, -9], p: [62, 24, 0] },
    // 5. tinta: menerjang menembus lawan
    {
      t: 4.0,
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
    { t: 4.2, e: 'l', akar: [0, 0, L + 2.2] },
    {
      t: 4.4,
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
      t: 4.6,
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
      t: 4.8,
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
    { t: 4.98, e: 'l', akar: [0, 0, L - 2.75] },
    // 6 dan 7. pose selesai, ditahan
    {
      t: 5.0,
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
    { t: 5.58, e: 'l', tR: [0.355, -0.265, 0.155] },
    { t: 5.6, e: 'd' },
    { t: 5.72, e: 'o2', h: [0, -0.46, 0.14], s: [20, 34, -6] },
    { t: 6.3, e: 's', h: [0, -0.41, 0.2], s: [14, 34, -6] },
    { t: 8.0, e: 'l', h: [0, -0.4, 0.2] },
    // 8. berdiri dan menurunkan pedang; bilahnya mengibas di 9,2
    {
      t: 8.7,
      e: 'io',
      h: [0, -0.06, 0],
      p: [2, 14, 0],
      s: [2, 14, 0],
      k: [2, -10, 0],
      tR: [-0.3, 0.1, 0.3],
      eR: [-0.9, -0.2, -0.3],
      b: [-0.2, 0.95, 0.25],
      tL: [0.28, -0.46, 0.06],
      jL: [0.1, -1, 0.1],
      fR: [-0.14, 0, -0.1],
      nR: 0,
      yR: -26,
      fL: [0.12, 0, 0.2],
      yL: 10,
      marah: 0.3,
    },
    { t: 9.08, e: 's', tR: [-0.26, 0.16, 0.3], b: [0.1, 0.98, 0.2] },
    { t: 9.2, e: 'i2', tR: [-0.52, -0.24, 0.1], b: [-0.86, -0.42, 0.28], s: [4, 2, 0] },
    { t: 9.6, e: 'o3', tR: [-0.4, -0.4, 0.06], b: [-0.5, -0.8, 0.34], s: [2, 6, 0], p: [0, 8, 0], k: [2, -30, 0] },
    { t: 11.2, e: 's', k: [0, -36, 0], p: [0, 4, 0], marah: 0.1 },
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
      t: 4.0,
      e: 'd',
      h: [0, -0.16, -0.05],
      p: [-6, 30, 0],
      s: [-4, 20, 0],
      k: [-4, -40, 0],
      tR: [-0.2, 0.16, 0.42],
      b: [0.7, 0.6, 0.35],
      tL: [0.24, 0.02, 0.42],
    },
    { t: 4.5, e: 'l' },
    {
      t: 4.64,
      e: 'o',
      p: [-20, -16, 0],
      s: [-22, -14, 8],
      k: [-18, 10, 0],
      tR: [-0.52, 0.12, -0.08],
      b: [-0.7, 0.4, -0.5],
      tL: [0.52, 0.18, -0.12],
    },
    {
      t: 5.0,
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
    { t: 5.6, e: 'l', h: [0, 0.24, 0] },
    // terlempar: badan melipat ke belakang, tangan dan kaki tertinggal, lalu menghantam tiang di 6,8
    {
      t: 5.74,
      e: 'o2',
      akar: [0.5, 0.5, L + 1.4],
      p: [-58, -10, 10],
      s: [-34, -8, 8],
      k: [-30, 0, 0],
      tR: [-0.42, 0.3, 0.34],
      b: [-0.6, 0.5, 0.6],
      tL: [0.4, 0.34, 0.36],
      fR: [-0.2, 0.55, 0.42],
      fL: [0.18, 0.78, 0.5],
    },
    {
      t: 6.8,
      e: 'l',
      akar: [T1[0] - 0.35, 1.7, T1[2] - 0.75],
      p: [-96, 20, 30],
      s: [-20, -10, 12],
      k: [-26, 10, 0],
      tR: [-0.52, 0.24, 0.2],
      tL: [0.52, 0.28, 0.22],
      fR: [-0.24, 0.5, 0.46],
      fL: [0.22, 0.7, 0.4],
    },
    {
      t: 6.88,
      e: 'o2',
      akar: [T1[0] - 0.25, 1.75, T1[2] - 0.55],
      p: [8, 10, 6],
      s: [-30, 0, 10],
      k: [26, 0, 0],
      tR: [-0.6, 0.02, -0.18],
      tL: [0.6, 0.06, -0.16],
      fR: [-0.26, 0.34, 0.3],
      fL: [0.24, 0.44, 0.22],
    },
    { t: 7.15, e: 'l' },
    {
      t: 7.6,
      e: 'i2',
      akar: [T1[0] - 0.6, 0, T1[2] - 1.0],
      h: [0, -0.72, 0],
      p: [24, 14, 0],
      s: [36, 6, 4],
      k: [30, 10, 0],
      tR: [-0.36, -0.4, 0.2],
      b: [-0.6, -0.2, 0.8],
      tL: [0.36, -0.42, 0.16],
      lR: 0,
      lL: 0,
      fR: [-0.24, 0.02, 0.35],
      fL: [0.2, 0.02, 0.42],
    },
    { t: 11.2, e: 'l' },
  ]);
  const bilah = (t) => A.bilahDi(lakonA, t),
    ujung = (t) => bilah(t).ujung,
    kep = (o) => A.titik('head', o);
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
          { t: 0.8, p: [-0.8, 0.52, -1.75], l: [0.1, 1.5, 0], fov: 54, r: -13 },
          { t: 1.6, p: [-0.46, 0.86, -1.24], l: [0.06, 1.72, 0], fov: 48, r: -6, e: 'o2' },
          { t: 2.0, p: [-0.34, 1.06, -1.06], l: [0.05, 1.75, 0], fov: 43, r: -4, e: 'i2' },
        ],
      },
      {
        t: 2.0,
        tangan: 0.002,
        k: [
          {
            t: 2.0,
            p: (t) => kep([0.1, 0.1, 0.6]).toArray(),
            l: (t) => kep([0.012, 0.062, 0.05]).toArray(),
            fov: 17,
            r: -8,
          },
          {
            t: 2.26,
            p: (t) => kep([0.08, 0.09, 0.565]).toArray(),
            l: (t) => kep([0.018, 0.064, 0.05]).toArray(),
            fov: 12.5,
            r: -5,
            e: 'l',
          },
          {
            t: 2.4,
            p: (t) => kep([0.036, 0.067, 0.4]).toArray(),
            l: (t) => kep([0.03, 0.064, 0.05]).toArray(),
            fov: 4.2,
            r: 2,
            e: 'i',
          },
        ],
      },
      {
        t: 2.4,
        tangan: 0.05,
        k: [
          { t: 2.4, p: [-1.3, 59.35, -6.3], l: [0.2, 64.6, 37], fov: 62, r: 8 },
          { t: 3.2, p: [-0.1, 59.55, -8.8], l: [0, 65.2, 37], fov: 62, r: 0, e: 'o2' },
        ],
      },
      {
        t: 3.2,
        tangan: 0.008,
        k: [
          { t: 3.2, p: [1.25, 59.9, -3.1], l: [0.35, 62.2, 0.2], fov: 56, r: -8 },
          { t: 3.6, p: [1.0, 60.1, -2.7], l: [0.35, 62.35, 0.2], fov: 52, r: -5, e: 'l' },
        ],
      },
      {
        t: 3.6,
        tangan: 0.02,
        k: [
          {
            t: 3.6,
            p: (t) => {
              const q = A.akar;
              return [q.x - 1.2, q.y + 3.6, q.z + 3.4];
            },
            l: (t) => {
              const q = A.akar;
              return [q.x, q.y + 0.2, q.z - 1.2];
            },
            fov: 58,
            r: 14,
          },
          {
            t: 4.0,
            p: (t) => {
              const q = A.akar;
              return [q.x + 0.3, q.y + 3.4, q.z + 2.6];
            },
            l: (t) => {
              const q = A.akar;
              return [q.x, q.y - 0.6, q.z - 1.6];
            },
            fov: 78,
            r: -12,
            e: 'i2',
          },
        ],
      },
      {
        t: 4.0,
        k: [
          { t: 4.0, p: [1.1, 0.55, L - 1.4], l: [0, 1.25, L + 2.6], fov: 62, r: 10 },
          { t: 4.2, p: [0.8, 0.5, L - 0.9], l: [0, 1.2, L + 2.2], fov: 66, r: 7, e: 'l' },
        ],
      },
      {
        t: 4.2,
        k: [
          { t: 4.2, p: [-4.4, 1.0, L + 1.7], l: [0, 1.1, L + 0.9], fov: 44, r: -12 },
          { t: 4.4, p: [-3.7, 0.95, L + 0.9], l: [0, 1.1, L + 0.1], fov: 44, r: -9, e: 'l' },
        ],
      },
      {
        t: 4.4,
        k: [
          { t: 4.4, p: [0.4, 6.2, L + 0.6], l: [0, 0, L], fov: 50, r: 30 },
          { t: 4.6, p: [0.2, 5.2, L + 0.3], l: [0, 0, L - 0.2], fov: 50, r: 52, e: 'l' },
        ],
      },
      {
        t: 4.6,
        k: [
          { t: 4.6, p: [2.6, 0.35, L - 5.2], l: [0, 1.1, L - 1.2], fov: 52, r: -8 },
          { t: 4.8, p: [2.3, 0.4, L - 5.4], l: [0, 1.1, L - 1.8], fov: 50, r: -6, e: 'l' },
        ],
      },
      {
        t: 4.8,
        k: [
          { t: 4.8, p: [-1.6, 0.8, L - 6.6], l: [0.2, 1.2, L], fov: 40, r: 6 },
          { t: 5.0, p: [-1.2, 0.8, L - 6.0], l: [0.2, 1.25, L], fov: 37, r: 4, e: 'l' },
        ],
      },
      {
        t: 5.0,
        tangan: 0.006,
        k: [
          { t: 5.0, p: [-3.9, 0.62, L - 5.0], l: [0.25, 1.55, L - 0.3], fov: 50, r: -5 },
          { t: 5.4333, p: [-3.7, 0.6, L - 4.9], l: [0.25, 1.55, L - 0.3], fov: 48, r: -4, e: 'l' },
        ],
      },
      {
        t: 5.4333,
        k: [
          { t: 5.4333, p: [-3.7, 0.6, L - 4.9], l: [0.25, 1.55, L - 0.3], fov: 47, r: -4 },
          { t: 5.6, p: [-3.6, 0.6, L - 4.8], l: [0.25, 1.6, L - 0.3], fov: 45, r: -3, e: 'l' },
        ],
      },
      {
        t: 5.6,
        tangan: 0.02,
        k: [
          { t: 5.6, p: [-3.5, 0.66, L - 4.9], l: [0.35, 1.75, L - 0.3], fov: 50, r: 5 },
          { t: 6.0, p: [-3.75, 0.74, L - 5.2], l: [0.4, 1.95, L - 0.3], fov: 55, r: 2, e: 'o3' },
          { t: 6.4, p: [-3.95, 0.8, L - 5.45], l: [0.42, 2.05, L - 0.3], fov: 56, r: 0, e: 'l' },
        ],
      },
      {
        t: 6.4,
        tangan: 0.03,
        k: [
          { t: 6.4, p: [-8.6, 3.1, -7.2], l: [1.6, 2.3, -0.4], fov: 56, r: -5 },
          { t: 6.8, p: [-8.9, 3.4, -7.6], l: [1.9, 2.4, 0], fov: 56, r: -3, e: 'l' },
          { t: 7.2, p: [-9.3, 3.7, -8.0], l: [1.5, 2.6, 0], fov: 57, r: -2, e: 'o2' },
        ],
      },
      {
        t: 7.2,
        tangan: 0.012,
        k: [
          { t: 7.2, p: [1.75, 0.42, L - 5.5], l: [-0.95, 1.75, L + 2], fov: 48, r: 5 },
          { t: 8.0, p: [1.35, 0.5, L - 5.9], l: [-0.75, 1.95, L + 2], fov: 50, r: 2, e: 'l' },
        ],
      },
      {
        t: 8.0,
        tangan: 0.012,
        k: [
          { t: 8.0, p: [-4.9, 5.2, L - 6.7], l: [0.6, 0.6, L + 1.6], fov: 54, r: -3 },
          { t: 9.2, p: [-2.7, 2.2, L - 6.9], l: [0.1, 1.15, L - 1.2], fov: 44, r: -1, e: 's' },
          { t: 11.2, p: [-1.35, 1.3, L - 6.6], l: [0.22, 1.32, L - 2.2], fov: 37, r: 0, e: 's' },
        ],
      },
    ],
    [
      [1.2, 0.35, 0.25],
      [1.6, 0.4, 0.3],
      [4.6, 1.2, 0.3],
      [5.6, 2.6, 0.5],
      [6.0, 0.9, 0.3],
      [6.4, 0.9, 0.35],
      [6.8, 2.0, 0.4],
      [7.2, 1.3, 0.4],
      [7.6, 1.6, 0.45],
      [8.0, 0.6, 0.3],
      [2.4, 0.6, 0.3],
      [2.8, 0.5, 0.25],
      [3.6, 0.8, 0.4],
    ],
  );
  // ---- tempat yang bisa hancur
  const tg = (t) => A.titik('leftHand', [0.12, 0.02, 0]);
  const R1 = E.buat(Runtuh, {
      t: 6.8,
      dunia: D,
      pusat: T1,
      arah: [-0.75, 0, -0.65],
      tinggi: 7.2,
      patah: 1.7,
      getar: 0.0,
    }),
    R2 = E.buat(Runtuh, {
      t: 7.2,
      dunia: D,
      pusat: T2,
      arah: [0.9, 0, -0.35],
      tinggi: 7.2,
      patah: 2.3,
      seed: 4,
      getar: 0.8,
    }),
    R3 = E.buat(Runtuh, {
      t: 7.6,
      dunia: D,
      pusat: T3,
      arah: [-0.35, 0, 0.9],
      tinggi: 6.4,
      patah: 1.4,
      seed: 9,
      getar: 1.0,
    });
  E.buat(Kawah, { t: 5.6, bahan: D.mPuing, pusat: [0, 0, L], R: 5.4, lewati: (x, z) => z < -1.5 && Math.abs(x) < 4.2 });
  // ---- 1. tangan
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
    t: 0.0,
    n: 90,
    pusat: [-0.05, 1.42, -0.48],
    R: 0.3,
    laju: [0.15, 0.9],
    lama: 0.8,
    besar: 0.008,
    seret: 1,
    berat: -0.6,
    warna: ES,
    warna2: EMAS,
    tunda: 0.55,
    pj: 0.02,
    kuat: 1.4,
  });
  E.buat(Tanda, {
    t: 0.0,
    lama: 0.82,
    pusat: [0.12, 1.42, -0.42],
    hadap: [-0.55, 0.35, -1],
    R: 0.21,
    masuk: 0.4,
    warna: ES,
    kuat: 0.9,
    laju: 2.4,
    isi: 0.1,
  });
  E.buat(Tanda, {
    t: 0.4,
    lama: 0.42,
    pusat: [0.12, 1.42, -0.4],
    hadap: [-0.55, 0.35, -1],
    R: 0.3,
    masuk: 0.16,
    warna: EMAS,
    kuat: 0.6,
    laju: -2,
    isi: 0,
  });
  // ---- 2. dari bawah: tiap ketukan ada yang baru (petir, gelombang ukiran, batu terangkat, mata)
  E.buat(Gerhana, {
    t: 0.8,
    lama: 1.6,
    pusat: [2.3, 9.2, 13],
    R: 3.4,
    masuk: 0.6,
    kuat: 0.95,
    warna: 0x5aa8ff,
    berlian: (um) => 1.25 * denyut(um, 0.78, 0.6, 1.5, 0.12),
    besar: (um) => 1 + 0.05 * um,
    belakang: true,
  });
  for (const [t, a, b, k] of [
    [0.8, [-9, 14, 16], [-5, 1, 13], 1.2],
    [1.2, [10, 15, 18], [7, 2, 15], 1.7],
    [1.4, [-13, 17, 20], [-9, 3, 17], 1],
    [1.6, [-4, 16, 17], [4, 9, 15], 2],
    [1.68, [12, 15, 18], [9, 3, 15], 1.5],
    [1.8, [5, 16, 16], [11, 3, 14], 1.4],
  ])
    E.buat(Kilat, { t, lama: 0.24, dari: a, ke: b, tebal: 0.1, cabang: 5, warna: 0x7fb6ff, kuat: k, kusut: 0.11 });
  E.buat(Percikan, {
    t: 0.8,
    n: 170,
    pusat: [0, 0.3, 0.2],
    R: 2.2,
    arah: [0, 1, 0],
    sebar: 0.3,
    laju: [1.2, 4.8],
    lama: 1.2,
    besar: 0.012,
    berat: -1.6,
    seret: 0.6,
    warna: ES,
    warna2: 0xbfe6ff,
    tunda: 0.9,
    pj: 0.05,
    kuat: 1.3,
  });
  E.buat(Pecahan, {
    t: 1.2,
    n: 46,
    pusat: [0, 0.05, 1.2],
    R: 3.2,
    arah: [0, 1, 0],
    sebar: 0.25,
    laju: [0.5, 1.9],
    besar: 0.13,
    lama: 1.6,
    berat: -1.2,
    seret: 0.7,
    putar: 3,
    warna: 0x4d5570,
  });
  for (const [t, k] of [
    [1.2, 0.8],
    [1.6, 1.2],
  ])
    E.buat(Cincin, { t, lama: 0.55, pusat: [0, 0.05, 0], R: 7, tebal: 0.04, warna: ES, kuat: k });
  E.buat(Tanda, {
    t: 1.2,
    lama: 1.1,
    pusat: [0, 0.04, 0],
    R: 2.6,
    masuk: 0.3,
    warna: ES,
    kuat: 0.8,
    laju: 1.2,
    isi: 0.3,
  });
  E.buat(Bintang, {
    t: 1.58,
    lama: 0.46,
    pusat: () => kep([0.03, 0.06, 0.11]),
    besar: 0.42,
    warna: ES,
    lengan: [1, 0.25, 0.1, 0],
    kuat: 0.85,
    maju: 0.05,
    masuk: 0.05,
  });
  E.buat(Lampu, { t: 1.58, lama: 0.5, pusat: [-0.5, 2.2, -0.8], kuat: 4, warna: ES });
  E.buat(Kubah, { t: 1.6, lama: 0.5, pusat: [0, 1.2, 0], R0: 0.6, R: 5, palet: 'biru', kuat: 0.55, terang: 1.6 });
  E.buat(Lampu, { t: 0.8, lama: 1.25, pusat: [1.2, 2.8, 1.4], kuat: 8, warna: 0x5aa8ff, masuk: 0.3, pangkat: 0.2 });
  E.buat(Bintang, {
    t: 2.02,
    lama: 0.3,
    pusat: () => kep([0.024, 0.062, 0.085]),
    besar: 0.16,
    warna: ES,
    lengan: [1, 0.3, 0.1, 0],
    kuat: 0.7,
    masuk: 0.5,
    runcing: 110,
    maju: 0.03,
  });
  // ---- 4. dunia lain: satu cincin tiap ketukan
  const J = [0, 60, 0],
    jt = (t) => ujung(t),
    G0 = [0, 66, 34];
  E.buat(Gerhana, {
    t: 2.4,
    lama: 1.62,
    pusat: [0, 66, 37],
    R: 9.4,
    masuk: 0.01,
    kuat: 0.95,
    warna: 0x4f9dff,
    besar: (um) => 1 + 0.05 * um,
    berlian: (um) => 0.5 + 0.7 * denyut(um, 0.0, 0.4) + 0.8 * denyut(um, 0.8, 0.4),
    belakang: true,
  });
  E.buat(Gerbang, {
    t: 2.4,
    lama: 1.62,
    pusat: G0,
    R: 2.55,
    jadwal: [-0.2, 0.12, 0.42, 0.62],
    warna: [0x9fd0ff, 0xffd9a0, 0x9fd0ff, 0xffcf8a],
    pusing: (um) => 1.5 * um,
    panas: (um) => 0.55 * denyut(um, 1.2, 0.4, 1, 0.5),
  });
  for (const [t, R] of [
    [2.4, 18],
    [2.8, 14],
    [3.2, 23],
  ])
    E.buat(Cincin, {
      t: t + 0.16,
      lama: 0.6,
      pusat: [0, 66, 33],
      hadap: [0, 0, -1],
      R: R * 1.9,
      R0: R * 0.8,
      tebal: 0.018,
      warna: t === 2.8 ? EMAS : ES,
      kuat: 0.8,
    });
  for (const [t, a, b] of [
    [2.8, [-26, 92, 40], [-16, 72, 36]],
    [3.0, [24, 94, 40], [14, 60, 36]],
    [3.2, [-34, 84, 42], [-20, 50, 38]],
    [3.4, [30, 80, 40], [18, 46, 38]],
    [3.7, [-20, 70, 20], [-4, 48, 4]],
    [3.8, [18, 72, 20], [5, 47, 2]],
  ])
    E.buat(Kilat, { t, lama: 0.26, dari: a, ke: b, tebal: 0.34, cabang: 5, warna: 0x8fc0ff, kuat: 1.5, kusut: 0.16 });
  E.buat(Sulur, {
    t: 2.44,
    lama: 1.2,
    pusat: (t) => jt(t).add(V(0, 0.4, 3.5)),
    n: 10,
    pj: 17,
    tebal: 0.62,
    seed: 4,
    warna: 0x2f7dff,
    kuat: 0.62,
    masuk: 0.42,
    mekar: 1.2,
    ikal: 1.1,
    tarik: (um) => (um < 0.8 ? 1 : Math.max(0.02, 1 - Math.pow((um - 0.8) / 0.34, 2))),
  });
  E.buat(Sulur, {
    t: 3.2,
    lama: 0.8,
    pusat: jt,
    n: 3,
    sudut: [-1.05, 2.3, 0.5],
    pj: 7,
    tebal: 0.34,
    seed: 9,
    warna: MERAH,
    inti: 0xffc0b0,
    kuat: 1.5,
    masuk: 0.22,
    mekar: 1.1,
  });
  E.buat(Bintang, {
    t: 2.42,
    lama: 0.8,
    pusat: jt,
    besar: 2.6,
    warna: ES,
    lengan: [1, 0.45, 0.2, 0],
    runcing: 120,
    kuat: 0.9,
    masuk: 0.12,
    pangkat: 0.4,
  });
  E.buat(Bintang, {
    t: 3.2,
    lama: 0.42,
    pusat: jt,
    besar: 2.6,
    warna: ES,
    lengan: [1, 0.6, 0.3, 0],
    runcing: 90,
    kuat: 1.2,
    masuk: 0.4,
    pangkat: 0.6,
    maju: 0.1,
  });
  E.buat(Lampu, { t: 2.4, lama: 1.7, pusat: (t) => jt(t).add(V(0, -0.3, -0.5)), kuat: 12, warna: ES, pangkat: 0.1 });
  E.buat(Percikan, {
    t: 2.4,
    n: 420,
    pusat: J,
    R: 20,
    laju: [0.4, 2.4],
    lama: 1.5,
    besar: 0.05,
    seret: 0.3,
    berat: 0,
    warna: ES,
    warna2: EMAS,
    tunda: 0.2,
    pj: 0.2,
    kuat: 1.2,
  });
  E.buat(Percikan, {
    t: 3.55,
    n: 190,
    pusat: [0, 50, -5],
    R: 9,
    arah: [0, 1, 0.2],
    sebar: 0.1,
    laju: [30, 70],
    lama: 0.45,
    besar: 0.05,
    seret: 0.1,
    berat: 0,
    warna: 0xcfe6ff,
    tunda: 0.3,
    pj: 0.05,
    kuat: 1.1,
  });
  E.buat(Pecahan, {
    t: 2.4,
    n: 70,
    pusat: [0, 50, 30],
    R: 26,
    tinggi: 12,
    arah: [0, 1, 0],
    sebar: 0.2,
    laju: [0.6, 4],
    besar: 1.3,
    lama: 2.4,
    berat: 0,
    seret: 0.2,
    putar: 1.5,
    lantai: false,
    warna: 0x2b3a66,
  });
  E.buat(Kubah, {
    t: 3.6,
    lama: 0.5,
    pusat: (t) => A.akar.clone().add(V(0, 1, 0)),
    R0: 0.8,
    R: 9,
    palet: 'biru',
    kuat: 0.7,
    terang: 1.8,
    lantai: -99,
  });
  // berkas: putih, lalu merah dalam satu frame di 3,4 dan menipis
  E.buat(Berkas, {
    t: 3.2333,
    lama: 0.7667,
    dari: jt,
    ke: (t) => jt(t).add(t < 3.6 ? V(4.2, 6.4, 1.6) : V(1.6, 3.4, 5.2)),
    setel: (um, t) => {
      const m = t >= 3.4 - 1e-4,
        x = m ? Math.min(1, (t - 3.4) / 0.34) : 0;
      const s = (m ? 0.62 - 0.5 * Math.pow(x, 0.7) : 0.2 + 0.9 * lembut(0, 0.14, um)) * (t < 3.6 ? 1 : 0.8);
      return {
        w0: 0.015 + 0.03 * s,
        w1: s * (t < 3.6 ? 1.55 : 0.5),
        w: m ? 0xff1230 : 0x6fc4ff,
        inti: m ? (x > 0.5 ? 0xff9ab0 : 0xff6a70) : 0xffffff,
        k: m ? 1.5 : 1.7,
      };
    },
  });
  for (const [t, k] of [
    [3.4, 1.5],
    [3.5, 1.1],
    [3.7, 1.1],
  ])
    E.buat(Kilat, {
      t,
      lama: 0.12,
      dari: jt,
      ke: (t) => jt(t).add(t < 3.6 ? V(3.6, 5.6, 1.4) : V(1.2, 2.6, 3.6)),
      tebal: 0.05,
      cabang: 4,
      warna: 0xffb0c0,
      kuat: k,
      kusut: 0.05,
    });
  // ---- 5. tinta
  E.buat(Jejak, { t0: 4.0, t1: 4.8, sisa: 0.12, pj: 0.16, ulur: 1.5, sumber: bilah, kuat: 2 });
  for (const [t, o] of [
    [4.0, { pusat: [0, 1.2, L + 2.4], sumbu: [0.25, 1, 0.2], awal: [-1, 0, 0.4], sapu: -200, R: 3.2, lebar: 1.3 }],
    [4.2, { pusat: [0, 1.2, L + 0.9], sumbu: [-0.15, 1, 0.35], awal: [-1, 0, 0.6], sapu: -220, R: 3.4, lebar: 0.7 }],
    [4.4, { pusat: [0, 1.1, L], sumbu: [0.05, 1, 0.1], awal: [-1, 0, 0.7], sapu: -330, R: 3.0, lebar: 0.42 }],
    [4.6, { pusat: [0, 1.1, L - 0.6], sumbu: [0.5, 1, 0.1], awal: [-1, 0, 0.2], sapu: -230, R: 4.0, lebar: 0.5 }],
  ])
    E.buat(Tebasan, { t, lama: 0.36, masuk: 0.2, ...o, kuat: 2.4, badan: 0xffffff, ujung: 0xffffff });
  E.buat(Tebasan, {
    t: 4.6,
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
    t: 4.6,
    n: 120,
    pusat: [0, 1.2, L],
    arah: [0.4, 0.2, -1],
    sebar: 0.8,
    laju: [6, 22],
    lama: 0.5,
    besar: 0.07,
    warna: 0xffffff,
    kuat: 2,
  });
  E.buat(Pecahan, { t: 4.6, n: 50, pusat: [0, 1, L], R: 0.6, laju: [4, 14], besar: 0.34, lama: 0.7, berat: 4 });
  // ---- 6. dunia terbalik, lalu satu ketukan hening
  E.buat(Bintang, {
    t: 5.0,
    lama: 0.62,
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
    t: 5.1,
    lama: 0.6,
    pusat: [0, 0, L],
    R: 0.09,
    tinggi: 40,
    kuat: 2.4,
    masuk: 0.1,
    pangkat: 0.1,
    warna: 0xffffff,
  });
  E.buat(Tanda, {
    t: 5.0,
    lama: 0.66,
    pusat: [0, 0.03, L],
    R: 4.2,
    masuk: 0.12,
    warna: 0xffffff,
    warna2: 0xffffff,
    kuat: 1.3,
    laju: 0.3,
    isi: 0.2,
  });
  // ---- 7. ledakan. 5,6 induk; 5,8 kilap depan; 6,0 susulan; 6,2 garis tegak; 6,4 jamur; 6,8 tiang
  const P = [0, 1.5, L];
  E.buat(Semburat, {
    t: 5.6,
    lama: 0.42,
    pusat: [0, 1.7, L + 0.6],
    besar: 17,
    palet: 'biru',
    rusuk: 1.1,
    terang: 2.4,
    gelap: 0.85,
    dingin: 7.5,
    seed: 0.31,
    maju: 0,
    urut: -1,
  });
  E.buat(Semburat, {
    t: 6.0,
    lama: 0.5,
    pusat: [-1.7, 3.1, L + 1.2],
    besar: 12,
    palet: 'merah',
    rusuk: 1.4,
    terang: 2.2,
    gelap: 0.7,
    dingin: 7,
    seed: 0.83,
    maju: 0.8,
    urut: 3,
  });
  E.buat(GumpalNapas, {
    napas: duaNapas,
    t: 5.6,
    lama: 1.5,
    pusat: (t) => V(0, 1.55 + 0.7 * Math.max(0, t - 5.6), L + 0.5),
    R: 2.7,
    palet: [0x10164a, 0x2b2aa0, 0x2f86ff, 0x9fe6ff, 0xffffff],
    dingin: 2.5,
    mekar: 9,
    terang: 2.3,
    rapat: 1.05,
    tonjol: 0.66,
    seed: 0.41,
    mulaiKikis: 0.42,
  });
  E.buat(Gumpal, {
    t: 6.0,
    lama: 0.8,
    pusat: [-1.9, 3.3, L + 1.4],
    R: 2.0,
    palet: [0x2a0a20, 0x8a1838, 0xff4a3a, 0xffc08a, 0xffffff],
    dingin: 3.4,
    mekar: 10,
    terang: 2.2,
    rapat: 1.1,
    seed: 0.77,
    mulaiKikis: 0.22,
  });
  E.buat(Gumpal, {
    t: 6.2,
    lama: 1.1,
    pusat: [2.5, 2.4, L + 0.6],
    R: 1.7,
    palet: 'biru',
    dingin: 4.5,
    mekar: 10,
    terang: 2.2,
    rapat: 1.1,
    seed: 0.13,
    mulaiKikis: 0.4,
  });
  E.buat(Gumpal, {
    t: 6.4,
    lama: 1.5,
    pusat: [0, 3.9, L + 0.2],
    ukuran: [4.6, 4.8, 4.6],
    bentuk: 'jamur',
    palet: [0x121850, 0x3a2aa0, 0x2f7dff, 0xa8e8ff, 0xffffff],
    dingin: 2.0,
    mekar: 4.5,
    awal: 0.35,
    terang: 2.2,
    rapat: 1.1,
    tonjol: 0.5,
    seed: 0.55,
    mulaiKikis: 0.5,
  });
  /* habis tepat di potongan 7,2: kamera berikutnya berdiri di dalam dindingnya */ E.buat(Gumpal, {
    t: 6.4,
    lama: 0.8,
    pusat: [0, 1.35, L],
    ukuran: [8.2, 1.5, 8.2],
    bentuk: 'cincin',
    palet: [0x141a3c, 0x3a4a8c, 0x7f9fdc, 0xd6ecff, 0xffffff],
    suhu: (um) => 0.38 - 0.2 * um,
    pendar: 0.3,
    mekar: 2.3,
    terang: 1.2,
    rapat: 3.0,
    tonjol: 0.34,
    seed: 0.2,
    mulaiKikis: 0.45,
    tepi: 0,
  });

  E.buat(Bintang, {
    t: 5.58,
    lama: 0.42,
    pusat: P,
    besar: 20,
    warna: 0x2f8dff,
    lengan: [1, 0.65, 0.4, 0],
    runcing: 130,
    kuat: 1.1,
    pendar: 0.1,
    masuk: 0.06,
  });
  E.buat(Bintang, {
    t: 5.8,
    lama: 0.38,
    pusat: (t) => {
      const c = pg.kam;
      return V(0.55, -0.3, -2.2).applyMatrix4(c.matrixWorld);
    },
    besar: 1.5,
    warna: 0xbfe4ff,
    lengan: [1, 0.8, 0.4, 0],
    putar: 0.2,
    runcing: 80,
    kuat: 1.5,
    pendar: 0.35,
    masuk: 0.15,
    maju: 0,
  });
  E.buat(Bintang, {
    t: 6.0,
    lama: 0.36,
    pusat: [-1.7, 3.1, L + 0.6],
    besar: 8,
    warna: 0xff6a5a,
    lengan: [0.8, 1, 0.5, 0],
    putar: 0.36,
    runcing: 130,
    kuat: 1.1,
    pendar: 0.1,
  });
  E.buat(Lampu, { t: 5.58, lama: 1.6, pusat: [0, 2.1, L - 0.6], kuat: 70, warna: 0x2f86ff, masuk: 0.03, pangkat: 1.6 });
  E.buat(Lampu, { t: 6.0, lama: 0.8, pusat: [-1.4, 3.4, L], kuat: 32, warna: 0xff6a5a });
  E.buat(Lampu, { t: 6.4, lama: 1.4, pusat: [0, 4.2, L], kuat: 60, warna: 0x5aa4ff, pangkat: 1.4 });
  E.buat(Lampu, { t: 6.8, lama: 0.8, pusat: [T1[0] - 1, 2, T1[2] - 1.4], kuat: 46, warna: 0xffb060 });
  for (const [t, x, z, R, k] of [
    [6.2, 1.6, L + 1.4, 0.05, 1.6],
    [6.27, -2.4, L + 2, 0.04, 1.3],
    [6.34, 3.4, L + 3, 0.05, 1.2],
    [6.4, 0, L, 0.34, 0.9],
    [6.6, -3.4, L - 1, 0.05, 1.3],
    [6.9, 2.7, L + 2.2, 0.05, 1.2],
  ])
    E.buat(Tiang, {
      t,
      lama: 0.5,
      pusat: [x, 0, z],
      R,
      tinggi: 46,
      kuat: k,
      masuk: 0.08,
      pangkat: 1.2,
      warna: 0x7fc4ff,
    });
  E.buat(Gerhana, {
    t: 6.1,
    lama: 0.75,
    pusat: [0.1, 3.6, L + 4.4],
    R: 3.3,
    masuk: 0.05,
    kuat: 0.8,
    warna: 0x4fa4ff,
    warna2: 0xff3048,
    belah: (um) => lembut(0.24, 0.32, um),
    besar: (um) => 0.55 + 0.62 * (1 - Math.exp(-um * 7)) + um * 0.05,
    berlian: (um) => 1.6 * denyut(um, 0, 0.5),
  });
  for (const [t, o] of [
    [6.0, { sumbu: [0.1, 0.2, 1], awal: [-0.6, -1, 0], sapu: 250, R: 4.0, lebar: 0.8 }],
    [6.2, { sumbu: [0.8, 0.6, 0.1], awal: [0, 0.2, -1], sapu: -240, R: 5.4, lebar: 0.6 }],
    [6.6, { sumbu: [0.1, 1, 0.1], awal: [-1, 0, 0.3], sapu: 300, R: 6.4, lebar: 0.8 }],
  ])
    E.buat(Tebasan, {
      t,
      lama: 0.62,
      masuk: 0.13,
      pusat: [0, 1.7, L],
      ...o,
      kuat: 0.95,
      badan: 0x2f8dff,
      ujung: 0x3a2fe0,
    });
  E.buat(Percikan, {
    t: 5.6,
    n: 300,
    pusat: P,
    laju: [6, 34],
    lama: 0.8,
    besar: 0.035,
    berat: 6,
    warna: 0x4aa6ff,
    warna2: 0xcdeaff,
    kuat: 1.5,
    pj: 0.05,
  });
  E.buat(Percikan, {
    t: 6.0,
    n: 170,
    pusat: [-1.8, 3.2, L + 1],
    laju: [4, 20],
    lama: 1.1,
    besar: 0.04,
    berat: 8,
    warna: 0xff5a4a,
    warna2: 0xffc27a,
    kuat: 2,
  });
  E.buat(Percikan, {
    t: 6.4,
    n: 260,
    pusat: [0, 1, L],
    arah: [0, 1, 0],
    sebar: 0.7,
    laju: [6, 28],
    lama: 1.2,
    besar: 0.045,
    berat: 9,
    warna: 0x4aa6ff,
    warna2: 0xffd9a0,
    kuat: 1.7,
    tunda: 0.12,
  });
  // tujuh lapis dari belakang ke depan: langit asli di sudut, dinding asap, pelangi, ketupat ganda, pilar, petir lantai, bongkah gelap
  E.buat(LangitSudut, {
    t: 5.6,
    lama: 0.8,
    pusat: [4, 37, L + 74],
    besar: 74,
    lebar: 1.5,
    kuat: (um) => 0.95 * Math.min(1, um * 12),
  });
  E.buat(LangitSudut, {
    t: 7.2,
    lama: 0.8,
    pusat: [-25, 24, L + 68],
    besar: 300,
    lebar: 1.7,
    seed: 3.1,
    kuat: (um) => 0.3 + 0.55 * lembut(0, 0.45, um),
  });
  E.buat(DindingAsap, { t: 5.6, lama: 0.8, pusat: [0.5, 0, L + 1], R: 6.6, tinggi: 6.4, sudut: [-80, 12], kuat: 1 });
  E.buat(DindingAsap, {
    t: 5.6,
    lama: 0.8,
    pusat: [1.5, 0, L + 3],
    R: 7.5,
    tinggi: 7,
    sudut: [20, 80],
    kuat: 0.8,
    w1: 0x0c1038,
    w2: 0x2a48b0,
    w3: 0x8fc4ff,
  });
  E.buat(Pelangi, {
    t: 5.63,
    lama: 0.8,
    pusat: [0, 1.9, L + 0.8],
    besar: (um) => 7.4 + 1.6 * (1 - Math.exp(-um * 8)),
    kuat: 0.55,
    urut: -9,
  });
  E.buat(Ketupat, {
    t: 5.6,
    lama: 0.8,
    pusat: [0, 2.1, L],
    besar: (um) => 8.6 * (0.5 + 0.5 * duaNapas(um)) - 1.2 * um,
    putar: 0.05,
    kuat: (um) => 2.0 * Math.min(1, 0.4 + um * 8),
    warna: 0x5fc0ff,
    urut: 6,
  });
  E.buat(Tiang, {
    t: 5.6,
    lama: 0.75,
    pusat: [0.9, 0, L + 1.6],
    R: 0.42,
    tinggi: 46,
    kuat: 1.5,
    masuk: 0.1,
    pangkat: 1,
    warna: 0x3fb0ff,
  });
  E.buat(Tiang, {
    t: 5.63,
    lama: 0.7,
    pusat: [2.4, 0, L + 2.6],
    R: 0.1,
    tinggi: 46,
    kuat: 1.4,
    masuk: 0.1,
    pangkat: 1,
    warna: 0x3fb0ff,
  });
  E.buat(PetirLantai, {
    t: 5.7,
    lama: 0.7,
    pusat: [0, 0, L],
    R: 5.2,
    R0: 1.2,
    arah: [-2.6, -1.9, 2.2, 0.6],
    tebal: 0.045,
    kuat: 1.3,
  });
  E.buat(PetirLantai, {
    t: 6.4,
    lama: 0.6,
    pusat: [0, 0, L],
    R: 6,
    R0: 1.6,
    arah: [-2.4, -1.2, 0.3, 1.6, 2.8],
    tebal: 0.06,
    kuat: 1.2,
  });
  E.buat(JalurCahaya, {
    t: 5.6,
    lama: 0.8,
    pusat: [0, 0, L],
    kaki: () => A.akar.clone().setY(0),
    arah: [-0.62, -1],
    lebar: 0.85,
    pj: 6,
    kuat: 1.15,
    warna: 0x2fb4ff,
  });
  E.buat(BatuMeledak, {
    asal: [0, 0.6, L],
    w1: 0xcfeaff,
    w2: 0xff3a50,
    w3: 0x3a0a2a,
    batu: [
      [6.1, 2.9, 3.4, L - 0.2, 0.42],
      [6.2333, -2.3, 3.6, L - 0.6, 0.5],
      [6.3, 1.2, 4.7, L + 1, 0.46],
      [6.4, -3.2, 2.2, L + 1.6, 0.62],
      [6.5333, 3.6, 1.5, L - 2.4, 0.66],
      [6.6, 0.6, 5.8, L - 1.6, 0.5],
      [6.7, -2.2, 4.4, L - 3.2, 0.72],
      [6.8667, 2.2, 3.0, L - 3.6, 0.6],
      [7.0, -3.9, 2.9, L - 0.8, 0.55],
      [7.1333, 4.4, 3.7, L + 0.6, 0.6],
    ],
  });
  E.buat(PakuHitam, {
    t: 6.7667,
    pusat: [T1[0] - 0.8, 1.75, T1[2] - 1.1],
    besar: 9,
    maju: 3,
    warna: 0xffb060,
    warna2: 0xff3040,
  });
  // gambar tinta: selalu paling atas
  const lk = (t, a, n) => {
      const f = Math.round((t - a) * 30);
      return f >= 0 && f < n && Math.abs(t - a - f / 30) < 0.018 ? f : -1;
    },
    layar = (v) => pg.layar(v).slice(0, 2);
  const tinta = (t) => {
    let f = lk(t, 4, 30);
    if (f >= 0 && t < 4.985) {
      const g = TINTA(f);
      return {
        ...g,
        b: f * 1.37 + 1,
        c: g.m < 4 ? [0.56 + 0.012 * Math.sin(f * 2.1), g.m < 2 ? 0.46 : 0.3] : [0.52, 0.4],
      };
    }
    f = lk(t, 5.4333, 5);
    if (f >= 0) {
      const g = PADAM(f);
      return { b: f * 2.3 + 1, c: layar(V(0, 1.7, L)), ...g };
    }
    if (lk(t, 3.2, 1) === 0) return { m: 9, b: 4, c: layar(ujung(t)) };
    return null;
  };
  E.buat(Lukis, { di: tinta, warna: 0x0a4fe0 });
  // asap di titik ledak, dua frame sebelum putih
  E.buat(GumpalNapas, {
    napas: (um) => 1 + um * 16,
    t: 5.3667,
    lama: 0.12,
    pusat: [0, 1.6, L],
    R: 1.15,
    palet: [0xffffff, 0xffffff, 0xffffff, 0xffffff, 0xffffff],
    terang: 4,
    seed: 0.3,
    rapat: 1.4,
    mulaiKikis: 0.9,
  });
  // batu gelap di depan cahaya: siluetnya yang membuat ledakan terasa dalam
  E.buat(Pecahan, {
    t: 5.6,
    n: 44,
    pusat: [0, 0.2, L],
    R: 2.2,
    arah: [-0.18, 0.8, -0.75],
    sebar: 0.8,
    laju: [4, 17],
    besar: 0.34,
    lama: 1.7,
    berat: 10,
    warna: 0x232236,
  });
  E.buat(Pecahan, {
    t: 5.62,
    n: 13,
    pusat: [-0.6, 0.6, L - 0.6],
    R: 1.4,
    arah: [-0.95, 0.75, -0.5],
    sebar: 0.6,
    laju: [5, 11],
    besar: 0.4,
    lama: 1.5,
    berat: 8,
    seret: 0.8,
    putar: 7,
    warna: 0x17172a,
  });
  E.buat(Pecahan, {
    t: 5.62,
    n: 34,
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
  E.buat(Pecahan, {
    t: 6.4,
    n: 110,
    pusat: [0, 0.2, L],
    R: 4,
    arah: [0, 1, 0],
    sebar: 0.6,
    laju: [5, 15],
    besar: 0.36,
    lama: 1.9,
    berat: 10,
    warna: 0x3a3648,
  });
  E.buat(Asap, {
    t: 5.7,
    n: 22,
    pusat: [0, 1.2, L + 2.6],
    R: 1.6,
    laju: [1.5, 6],
    tinggi: 3,
    besar: 3.6,
    lama: 1.7,
    naik: 5,
    w1: 0x4f9ff0,
    w2: 0x1d3fa0,
    w3: 0x120f44,
    kuat: 0.8,
    seret: 2.2,
    seed: 5,
  });
  E.buat(Cincin, { t: 5.6, lama: 0.7, pusat: [0, 0.06, L], R: 13, tebal: 0.05, warna: 0x4aa6ff, kuat: 1.2 });
  E.buat(Cincin, { t: 6.0, lama: 0.7, pusat: [0, 0.08, L], R: 9, tebal: 0.03, warna: 0xff8a7a, kuat: 1 });
  E.buat(Cincin, { t: 6.4, lama: 0.8, pusat: [0, 0.1, L], R: 16, tebal: 0.04, warna: 0x9fd4ff, kuat: 1 });
  for (let i = 0; i < 5; i++) {
    const a = i * 1.31 + 0.4;
    E.buat(Kilat, {
      t: 6.4 + i * 0.2,
      lama: 0.42,
      dari: [0, 1.2 + (i % 3), L],
      ke: [Math.sin(a) * (6 + (i % 3)), 0.05, L + Math.cos(a) * 5.5],
      tebal: 0.055,
      cabang: 4,
      warna: 0x7fb8ff,
      kuat: 1.7,
    });
  }
  // ---- lawan menghantam tiang, tiang kedua dan ketiga menyusul
  const H1 = [T1[0] - 0.4, 2.2, T1[2] - 0.8];
  E.buat(Semburat, {
    t: 6.8,
    lama: 0.45,
    pusat: H1,
    besar: 9,
    palet: 'emas',
    rusuk: 1.3,
    terang: 2.2,
    gelap: 0.6,
    dingin: 7,
    seed: 0.61,
    maju: 0.4,
  });
  E.buat(Percikan, {
    t: 5.7,
    n: 140,
    pusat: [0.6, 0.8, L + 1.6],
    R: 0.4,
    arah: [T1[0], 1.2, T1[2] - L],
    sebar: 0.12,
    laju: [6, 14],
    lama: 0.8,
    besar: 0.05,
    berat: 1,
    warna: MERAH,
    warna2: 0xffa070,
    tunda: 0.5,
    kuat: 1.6,
  });
  E.buat(Bintang, {
    t: 6.79,
    lama: 0.3,
    pusat: H1,
    besar: 6.5,
    warna: 0xffc080,
    lengan: [1, 0.7, 0.4, 0],
    putar: 0.5,
    runcing: 100,
    kuat: 1.3,
    pendar: 0.2,
  });
  E.buat(Percikan, {
    t: 6.8,
    n: 150,
    pusat: H1,
    laju: [4, 18],
    lama: 0.8,
    besar: 0.04,
    berat: 9,
    warna: 0xffa04a,
    warna2: 0xffe0a0,
    kuat: 1.8,
  });
  E.buat(Pecahan, {
    t: 6.8,
    n: 90,
    pusat: H1,
    R: 0.5,
    arah: [-0.5, 0.5, -0.7],
    sebar: 0.9,
    laju: [2, 10],
    besar: 0.34,
    lama: 1.8,
    berat: 10,
    warna: 0x9a8a80,
  });
  for (const [t, p, R] of [
    [6.8, [T1[0], 1.0, T1[2]], 2.6],
    [7.2, [T2[0], 1.6, T2[2]], 2.2],
    [7.6, [T3[0], 1.0, T3[2]], 2.4],
  ])
    E.buat(Gumpal, {
      t,
      lama: 1.5,
      pusat: p,
      ukuran: [R, R * 0.8, R],
      palet: 'debu',
      pendar: 0,
      suhu: (um) => 0.5 - 0.18 * um,
      mekar: 4,
      terang: 1,
      rapat: 1.5,
      tonjol: 0.5,
      seed: (t * 0.37) % 1,
      mulaiKikis: 0.25,
      tepi: 0,
    });
  for (const [t, p] of [
    [7.2, T2],
    [7.6, T3],
  ]) {
    E.buat(Pecahan, {
      t,
      n: 60,
      pusat: [p[0], 1.8, p[2]],
      R: 0.6,
      laju: [2, 8],
      besar: 0.32,
      lama: 1.8,
      berat: 10,
      warna: 0x8a7d78,
    });
  }
  // debu tiap potongan tiang jatuh: waktunya dibaca dari hitungan jatuhnya sendiri
  for (const R of [R1, R2, R3])
    for (const [i, l] of R.L.entries())
      if (l.jatuh && i % 2 === 0) {
        const t = R.kapan(i),
          p = R.di(i);
        if (t < 8.4)
          E.buat(Asap, {
            t,
            n: 9,
            pusat: [p.x, 0.1, p.z],
            R: 0.6,
            laju: [1.2, 3.4],
            besar: 1.5,
            lama: 1.1,
            naik: 0.8,
            w1: 0xd8c8c4,
            w2: 0x8a7a88,
            w3: 0x4a4058,
            kuat: 0.55,
            seret: 2.6,
            seed: i + R.t,
          });
      }
  // ---- sisa: senja kembali, tempatnya tetap rusak
  E.buat(Asap, {
    t: 7.8,
    n: 20,
    pusat: [0, 0.1, L + 0.6],
    R: 3.2,
    laju: [0.3, 0.9],
    besar: 2.4,
    lama: 3.2,
    naik: 0.35,
    w1: 0xe9cdbf,
    w2: 0x9c7c86,
    w3: 0x54445e,
    kuat: 0.36,
    seret: 0.6,
    tunda: 0.5,
  });
  E.buat(Percikan, {
    t: 7.7,
    n: 220,
    pusat: [0, 0.1, L],
    R: 5.5,
    arah: [0, 1, 0],
    sebar: 0.3,
    laju: [0.3, 1.7],
    lama: 3.2,
    besar: 0.016,
    berat: -0.25,
    seret: 0.4,
    warna: ES,
    warna2: 0xffc890,
    tunda: 1.6,
    pj: 0.03,
    kuat: 1.5,
  });
  E.buat(Tebasan, {
    t: 9.14,
    lama: 0.4,
    masuk: 0.3,
    pusat: [0, 1.05, L - 2.75],
    sumbu: [0.2, 0.25, 1],
    awal: [0.1, 1, 0],
    sapu: 150,
    R: 1.35,
    lebar: 0.34,
    kuat: 0.9,
    badan: 0xbfe0ff,
    ujung: 0x5a8cff,
  });
  E.buat(Bintang, {
    t: 9.6,
    lama: 0.42,
    pusat: (t) => ujung(t),
    besar: 1.2,
    warna: 0xcfeaff,
    lengan: [1, 0.5, 0.2, 0],
    kuat: 1.5,
    maju: 0.1,
  });
  E.buat(Cincin, { t: 9.2, lama: 0.8, pusat: [0, 0.05, L - 2.7], R: 4.5, tebal: 0.02, warna: 0xbfe0ff, kuat: 0.5 });
  // laut awan untuk bidikan sangat jauh
  const laut = new THREE.Mesh(
    new THREE.PlaneGeometry(900, 900).rotateX(-Math.PI / 2),
    new THREE.ShaderMaterial({
      uniforms: { t: { value: 0 }, pj: { value: 0 } },
      vertexShader:
        'varying vec3 p;void main(){p=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}',
      fragmentShader: `varying vec3 p;uniform float t,pj;${RISAU}void main(){vec2 q=p.xz*.045;float f=fbm(q+vec2(t*.15,0.)+fbm3(q*1.7)*1.1),g=fbm(q+vec2(t*.15,.16)+fbm3(q*1.7)*1.1);float l=clamp((f-g)*5.+.45,0.,1.);float d=length(p.xz-cameraPosition.xz);vec3 c=mix(vec3(.01,.02,.07),vec3(.16,.34,.78),l*smoothstep(.3,.75,f));float sil=exp(-abs(p.x)*.05)*smoothstep(-10.,70.,p.z);c+=vec3(.25,.6,1.4)*sil*(.25+l*.8);float R=length(p.xz-vec2(0.,34.));c+=vec3(.5,.9,1.6)*exp(-abs(R-pj)*.18)*step(.1,pj)*(.4+l);c=mix(c,vec3(.05,.12,.32),smoothstep(60.,330.,d));gl_FragColor=vec4(c,1.);}`,
    }),
  );
  laut.position.y = 44;
  pg.S.add(laut);
  const angin = (t, p, w) => {
    const g = Math.sin(p.y * 3.1 + t * 7 + p.x * 2) * 0.5 + Math.sin(p.z * 4.3 - t * 5) * 0.5;
    if (t < 0.8) w.set(0.3 + g * 0.8, 0.2, 0.8 + g * 0.6);
    else if (t < 2.4) w.set(-3 + g * 4, 11 + g * 4 + 10 * denyut(t, 1.6, 0.3), 7 + g * 3);
    else if (t < 3.6) w.set(5 + g * 5, 8 + g * 3, 9 + g * 3);
    else if (t < 4) w.set(g * 4, 26, 6);
    else if (t < 5.0) w.set(g * 3, 2, 9);
    else if (t < 5.6) w.set(1 + g * 0.6, 2, 2);
    else if (t < 8) {
      const k = Math.exp(-(t - 5.6) * 2) + 0.6 * denyut(t, 6.4, 0.6);
      w.set(-3 * k + g * 3, 4 * k + g, -16 * k - 2.5);
    } else w.set(2.2 + g * 1.6, 0.2, -1.2 + g);
  };
  const segar = () => {
    const c = pg.kam;
    c.updateMatrixWorld();
    c.matrixWorldInverse.copy(c.matrixWorld).invert();
  }; // pg.layar butuh kamera frame ini; tanpa ini titik pusat buram salah di frame pertama tiap potongan
  const tiap = (t, s) => {
    segar();
    const o = { pisah: 0.004, rana: 0.6 },
      U = D.uL;
    let suasana = t < 2.4 ? 'badai' : t < 4 ? 'hampa' : t < 5.5 ? 'badai' : 'senja';
    const dibangun = !(t >= 2.4 && t < 4);
    D.g.visible = dibangun;
    for (const R of [R1, R2, R3]) R.G.visible = dibangun && !(t >= 4 && t < 5.6);
    laut.visible = !dibangun;
    laut.material.uniforms.t.value = t + (t > 3.6 ? (t - 3.6) * 4 : 0);
    laut.material.uniforms.pj.value = t < 4 ? ((t - 2.4) % 0.4) * 150 * (t > 2.4 ? 1 : 0) : 0;
    // lawan bergetar melintang saat ditahan, getarannya mengecil
    B.lihat(t >= 4 && t < 8.6);
    if (t >= 4.6 && t < 5.6) {
      const g = 0.05 * Math.exp(-(t - 4.6) * 2.5) * Math.sin(t * 150);
      B.grup.position.x += g;
      B.lain.position.x = g;
    } else B.lain.position.x = 0;
    A.lihat(true);
    D.bunga.visible = D.perdu.visible = !(t >= 4 && t < 5.6);
    D.panji.visible = !(t >= 4 && t < 5.6);
    D.kLentera = t < 2.4 ? 0.15 : t < 5.6 ? 0 : t < 7.9 ? 0 : Math.min(0.75, (t - 7.9) / 1.6);
    D.uP.tiup.value = t < 2.4 ? 0.5 : t < 5.6 ? 0 : 1.6 * denyut(t, 5.7, 1.2, 1.4) + 1.0 * denyut(t, 6.5, 0.9, 1.4);
    if (t >= 5.6) {
      const k = lembut(7.0, 8.4, t);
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
      if ((t >= 4 && t < 5) || t >= 5.5)
        D.cahaya(
          0xffffff,
          3.2,
          0x222222,
          0x111111,
          0.25,
          t < 4.2 || (t >= 4.6 && t < 4.8) ? [-0.9, 0.45, -0.2] : [0.9, 0.5, 0.25],
          0.0,
        );
    }
    U.gunung.value = suasana === 'hampa' ? 0 : 1;
    D.uD.cah.value = t < 5.6 ? 0.25 : 0.35 + 0.65 * lembut(7.0, 8.2, t);
    D.mSorot.uniforms.k.value = 0.22 * lembut(7.9, 9, t);
    D.uD.hembus.value.set(0, L, 3.2, t >= 5.6 ? 5.6 : -1);
    // lantai: ukiran, gelombang tiap ketukan, retak, lukisan ledakan, lalu hangus
    const F = D.uF,
      kt = (t0, l) => denyut(t, t0, l, 1.5);
    F.ukir.value =
      t < 2.4
        ? 0.35 + 0.35 * Math.min(1, t) + 0.9 * kt(1.2, 0.5) + 1.1 * kt(1.6, 0.6)
        : t >= 5.6
          ? 1.7 * Math.exp(-(t - 5.6) * 0.8)
          : 0.0;
    F.wPijar.value.set(0.25, 0.65, 1.7);
    const gel =
      t < 2.4
        ? [0, 0, t < 1.6 ? 1.2 : 1.6, 1.4]
        : t < 6
          ? [0, L, 5.6, 2.4]
          : t < 6.4
            ? [0, L, 6.0, 1.8]
            : t < 6.8
              ? [0, L, 6.4, 2.4]
              : [T1[0], T1[2], 6.8, 1.4];
    F.pijar.value.set(
      gel[0],
      gel[1],
      Math.max(0, t - gel[2]) * 17,
      t >= gel[2] ? gel[3] * Math.exp(-(t - gel[2]) * 2) : 0,
    );
    const rk =
      t >= 5.0 && t < 5.6 ? 0.25 : t >= 5.6 ? 1.5 * Math.exp(-(t - 5.6) * 1.0) + 0.1 * denyut(t, 6.4, 1) + 0.03 : 0;
    F.retakP.value.set(0, L, t < 5.6 ? 3.5 : 3.5 + 5.5 * (1 - Math.exp(-(t - 5.6) * 7)), rk);
    F.wRetak.value.set(0.35, 0.95, 2.3);
    const kc = t < 5.6 ? 0 : t < 7.2 ? 1 : Math.max(0.0, 1 - (t - 7.2) / 1.3);
    if (kc > 0) {
      F.cat.value.set(0, L, 3 + 9 * (1 - Math.exp(-(t - 5.6) * 5)), kc * (0.55 + 0.45 * Math.exp(-(t - 5.6) * 1.4)));
      F.wC1.value.set(0.01, 0.016, 0.075);
      F.wC2.value.set(0.04, 0.13, 0.62);
      F.wC3.value.set(0.3, 0.7, 1.7);
      if (t > 6.0) F.wC3.value.multiplyScalar(Math.exp(-(t - 6) * 0.9));
    } else {
      F.cat.value.set(0, L, 6.4, t < 7 ? 0 : 0.55);
      F.wC1.value.set(0.035, 0.03, 0.04);
      F.wC2.value.set(0.05, 0.042, 0.05);
      F.wC3.value.set(0.07, 0.058, 0.06);
    }
    // badan
    const kA =
      t < 0.8
        ? [ES, 0.5, 0]
        : t < 2.4
          ? [0x86c6ff, 1.1 + 1.1 * denyut(t, 1.6, 0.5), 0]
          : t < 4
            ? [0x9fd4ff, 3.0, 0.05]
            : t < 5.6
              ? [0xffffff, 0.6, 0]
              : [
                  t < 7.4 ? ES : EMAS,
                  1.0 * Math.exp(-(t - 5.6) * 1.3) + 0.9 * denyut(t, 6.4, 0.7) + 0.9 * denyut(t, 6.8, 0.5) + 0.35,
                  0,
                ];
    A.kilau(...kA);
    B.kilau(t < 5 ? 0xffffff : 0xff4030, t < 5 ? 1 : 2.4, t > 5.6 ? 0.12 + 0.5 * denyut(t, 6.8, 0.4) : 0);
    A.pedang.userData.garis.material.color
      .copy(A.pedang.userData.warna)
      .multiplyScalar(t < 0.8 ? 1.6 : t < 8.8 ? 2.6 : 1.4 + 3 * denyut(t, 9.2, 0.5));
    // layar per bidikan
    if (tinta(t))
      Object.assign(o, LAYAR_LUKIS, {
        pusar: t < 4 ? 0.03 : t < 4.05 ? 0.1 : t < 4.16 ? 0.35 : 0,
        pusat: [0.55, 0.42],
      });
    else if (t < 0.8)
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
        kilat: denyut(t, 0.8, 0.08) * 0.5 + denyut(t, 1.6, 0.3) * 0.07,
        wKilat: [0.75, 0.9, 1],
        jenuh: 1.15,
        pisah: 0.004 + 0.02 * denyut(t, 1.6, 0.35),
        pusar: 0.1 * denyut(t, 1.6, 0.2),
        eks: 1.05 - 0.75 * Math.pow(Math.max(0, (t - 1.88) / 0.12), 2),
      });
    else if (t < 2.4)
      Object.assign(o, {
        vin: 0.8 * (1 - lembut(2.26, 2.4, t)),
        pisah: 0.02,
        jenuh: 1.1,
        pusar: (0.1 * (t - 2)) / 0.2 + 0.3 * lembut(2.26, 2.4, t),
        redup: 0.6 * (1 - lembut(2.2, 2.36, t)),
        kilat: 0.5 * lembut(2.34, 2.4, t),
        wKilat: [0.45, 0.7, 1],
      });
    else if (t < 4)
      Object.assign(o, {
        vin: 0.35,
        palang: 0.085,
        jenuh: 1.2,
        bias: 0.17,
        pisah:
          0.005 +
          0.012 * denyut(t, 2.8, 0.2) +
          0.004 * denyut(t, 3.2, 0.12) +
          0.03 * Math.pow(Math.max(0, (t - 3.6) / 0.4), 2),
        pusar:
          0.02 +
          0.25 * denyut(t, 2.4, 0.25) +
          0.1 * denyut(t, 2.8, 0.2) +
          (t > 3.6 ? 0.16 + 0.4 * Math.pow((t - 3.6) / 0.4, 2) : 0),
        pusat: t > 3.6 ? [0.5, 0.44] : pg.layar(t < 3.2 ? V(...G0) : ujung(t)).slice(0, 2),
        kilat: denyut(t, 2.4, 0.12) * 0.4,
        wKilat: [0.6, 0.8, 1],
        eks: 1 - 0.25 * Math.pow(Math.max(0, (t - 3.8) / 0.2), 2),
        pantul: false,
      });
    else if (t < 5.6)
      Object.assign(o, {
        balik: 1,
        kilat: 0.62 * denyut(t, 5.0, 0.06, 1),
        wKilat: [1, 1, 1],
        vin: 0.3,
        pisah: 0.006,
        pusar: 0.1 * denyut(t, 5.0, 0.25),
        butir: 0.03,
        bias: 0.2,
        pusat: pg.layar(V(0, 1.35, L)).slice(0, 2),
        eks: 1 - 0.25 * lembut(5.1, 5.36, t),
      });
    else if (t < 8) {
      const e = t - 5.6;
      Object.assign(o, {
        bias: 0.2,
        kilat: 0.16 * denyut(t, 5.6, 0.08, 1.4) + 0.16 * denyut(t, 6.8, 0.1),
        wKilat: [0.9, 0.97, 1],
        pisah:
          0.005 +
          0.024 * denyut(t, 5.6, 0.5) +
          0.014 * denyut(t, 6.0, 0.3) +
          0.016 * denyut(t, 6.8, 0.35) +
          0.01 * denyut(t, 7.6, 0.3),
        pusar:
          (t < 5.632 ? 0.1 : t < 5.72 ? 0.22 - (t - 5.633) * 1.6 : t > 5.798 && t < 5.802 ? 0.09 : 0) +
          0.06 * denyut(t, 6.0, 0.2) +
          0.04 * denyut(t, 6.4, 0.15) +
          0.05 * denyut(t, 6.8, 0.16) +
          0.06 * denyut(t, 7.6, 0.2),
        pusat: pg.layar(t < 6.7 ? V(0, 1.7, L) : V(...H1)).slice(0, 2),
        jenuh: 1.18,
        vin: 0.42,
        redup: t < 6.4 ? 0.78 * Math.exp(-e * 0.8) : 0.34 * (1 - lembut(6.9, 7.9, t)),
        wRedup: [0.0, 0.012, 0.06],
        eks: 1,
      });
    } else
      Object.assign(o, {
        vin: 0.36,
        jenuh: 1.08,
        kilat: denyut(t, 8.0, 0.12) * 0.35,
        wKilat: [1, 0.93, 0.85],
        pisah: 0.003 + 0.006 * denyut(t, 9.2, 0.3),
      });
    pg.atur(o);
  };
  return putar({ ...X, kam, lakonA, lakonB, angin, lompat: [0.8, 2.4, 3.6, 4.0, 5.0, 8.0], tiap });
}
