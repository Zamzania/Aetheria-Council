// Adegan kosong untuk memulai: satu tebasan utuh, dari ancang-ancang sampai bekasnya hilang.
// Salin berkas ini, ganti namanya, lalu buka index.html?a=nama. Semua angka waktu dalam detik.
import * as THREE from 'three';
import { siapkan, putar, CAHAYA } from './dasar.js';
import { Kamera, denyut } from '../mesin/kamera.js';
import { Lakon } from '../mesin/gerak.js';
import { Tebasan, Jejak, Bintang, Percikan, Lampu, Asap } from '../mesin/efek.js';

export const AKHIR = 2.4;
const KENA = 0.9; // detik saat bilah menyentuh lawan. Efek, kamera, dan suara mengacu ke sini
const BIRU = 0x6fc4ff;

export async function buat({ w, h }) {
  const X = await siapkan({ w, h });
  const { pg, D, A, B, E } = X;

  // 1. Badan dulu. Tiap baris hanya menulis yang berubah dari baris sebelumnya.
  //    akar: letak di lantai. hadap: arah badan (180 = membelakangi +Z). h: pinggul. p, s, k: putaran pinggul, dada, kepala.
  //    tR, tL: letak tangan dari tengah bahu. b: arah bilah. fR, fL: letak kaki. e: cara bergerak menuju baris ini.
  const lakonA = new Lakon([
    { t: 0, akar: [0, 0, 2.4], hadap: 180 },
    {
      t: 0.55,
      e: 's',
      h: [0, -0.3, -0.05],
      p: [10, -46, 0],
      s: [10, -34, 6],
      k: [-8, 58, 0],
      tR: [-0.46, 0.14, -0.28],
      b: [-0.6, 0.5, -0.65],
      tL: [0.04, -0.08, 0.5],
      fR: [-0.2, 0, -0.42],
      nR: 26,
      fL: [0.12, 0, 0.42],
    },
    {
      t: KENA,
      e: 'i',
      akar: [0, 0, 1.45],
      h: [0, -0.32, 0.14],
      p: [14, 14, 0],
      s: [12, 18, -4],
      k: [-12, -20, 0],
      tR: [-0.02, -0.1, 0.6],
      b: [0.12, 0, 1],
      tL: [0.42, -0.18, -0.12],
    },
    { t: KENA + 0.07, e: 'l', tR: [0.02, -0.1, 0.6] }, // tertahan saat kena
    {
      t: KENA + 0.18,
      e: 'l',
      p: [14, 42, 0],
      s: [12, 36, -6],
      k: [-12, -56, 0],
      tR: [0.46, -0.2, 0.24],
      b: [0.94, -0.12, -0.1],
    },
    { t: 1.6, e: 'o2', h: [0, -0.34, 0.12], tR: [0.42, -0.3, 0.2], b: [0.8, -0.45, -0.3] },
    {
      t: 2.3,
      e: 's',
      h: [0, -0.06, 0],
      p: [0, 0, 0],
      s: [4, 0, 0],
      k: [0, 0, 0],
      tR: [-0.3, -0.42, 0.12],
      b: [-0.3, -0.6, 0.75],
      tL: [0.27, -0.46, 0.08],
    },
  ]);
  const lakonB = new Lakon([
    { t: 0, akar: [0, 0, 0], hadap: 0 },
    { t: KENA, e: 'l' },
    {
      t: KENA + 0.06,
      e: 'o2',
      akar: [0, 0, -0.3],
      p: [-14, 22, 6],
      s: [-20, 20, 10],
      k: [-16, 14, 0],
      tR: [-0.5, 0.02, -0.05],
      b: [-0.8, 0.4, 0.2],
    },
    { t: 2.3, e: 's', akar: [0, 0, -0.35], p: [0, 0, 0], s: [4, 0, 0], k: [0, 0, 0] },
  ]);

  // 2. Kamera. o: sudut mengitari, jarak, tinggi, lalu geseran titik pandang.
  const kam = new Kamera(
    pg,
    [
      {
        t: 0,
        tangan: 0.015,
        fokus: () => [0, 0, 0.8],
        k: [
          { t: 0, o: [28, 4.6, 1.3, 0, 1.1, 0], fov: 50 },
          { t: KENA, o: [44, 3.7, 1.2, 0, 1.1, 0], fov: 48, e: 's' },
          { t: 2.4, o: [58, 4.2, 1.3, 0, 1.1, 0], fov: 48, e: 's' },
        ],
      },
    ],
    [[KENA, 0.8, 0.25]],
  );

  // 3. Efek mengikuti badan. Tebasan mulai sedikit sebelum kena, sisanya tepat di kena.
  const P = [0, 1.25, 0.05];
  E.buat(Jejak, { t0: KENA - 0.12, t1: KENA + 0.16, pj: 0.12, sumber: (t) => A.bilahDi(lakonA, t) });
  E.buat(Tebasan, {
    t: KENA - 0.09,
    lama: 0.45,
    masuk: 0.2,
    pusat: [0, 1.18, 1.35],
    sumbu: [-0.16, 1, 0.1],
    awal: [1, 0.1, 0.5],
    sapu: 230,
    R: 2.05,
    lebar: 0.62,
    badan: 0x3f9dff,
  });
  E.buat(Bintang, {
    t: KENA,
    lama: 0.2,
    pusat: P,
    besar: 2.6,
    warna: BIRU,
    lengan: [1, 0.55, 0.3, 0],
    putar: 0.5,
    pendar: 0.6,
  });
  E.buat(Percikan, { t: KENA, n: 80, pusat: P, arah: [-0.6, 0.3, -1], laju: [3, 15], lama: 0.45, warna: BIRU });
  E.buat(Lampu, { t: KENA, lama: 0.3, pusat: [0, 1.5, 0.5], kuat: 28, warna: BIRU });
  E.buat(Asap, {
    t: KENA,
    n: 8,
    pusat: [0, 0.05, 1.2],
    R: 0.4,
    laju: [0.8, 2],
    besar: 0.6,
    lama: 0.8,
    w1: 0xf0dccf,
    w2: 0xb3948f,
    w3: 0x6c5560,
    kuat: 0.5,
  });

  // 4. Tiap gambar: cahaya dunia, kilau badan, lalu setelan layar.
  const tiap = (t) => {
    const k = denyut(t, KENA, 0.25);
    D.pilih('senja');
    D.cahaya(...CAHAYA.senja);
    A.kilau(BIRU, 0.3 + k);
    B.kilau(0xffe2c0, 0.25 + 4.5 * k, 0.35 * k);
    pg.atur({
      bias: 0.24,
      vin: 0.33,
      jenuh: 1.1,
      redup: 0.12 * k,
      pisah: 0.0025 + 0.01 * k,
      pusar: 0.05 * k,
      pusat: pg.layar(new THREE.Vector3(...P)).slice(0, 2),
    });
  };
  const angin = (t, p, w) => w.set(1.8 + Math.sin(p.y * 3 + t * 6), 0, 1.6);
  return putar({ ...X, kam, lakonA, lakonB, angin, tiap });
}
