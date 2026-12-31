import * as THREE from 'three';
import { Panggung, lapisTokoh } from '../mesin/inti.js';
import { Dunia } from '../mesin/dunia.js';
import { Tokoh } from '../mesin/tokoh.js';
import { Efek } from '../mesin/efek.js';
import { Kamera } from '../mesin/kamera.js';
export const CAHAYA = {
  senja: [0xffb27a, 3.4, 0x9fb0ff, 0x8a5a48, 1.2, [0.62, 0.42, -0.75], 0.55, 0x90b4ff],
  badai: [0x9cc4ff, 2.3, 0x5f86e8, 0x1a2450, 0.95, [-0.5, 0.7, 0.6], 0.9, 0x6fb0ff],
  hampa: [0xa8ccff, 2.2, 0x3b5cc0, 0x0e1636, 0.7, [-0.4, 0.5, -0.8], 0.5, 0x6fb0ff],
};
export async function siapkan({ w, h, lawan = true, lampu = 5 }) {
  const pg = new Panggung(w, h);
  const D = new Dunia(pg);
  D.cahaya(...CAHAYA.senja);
  const A = await Tokoh.muat('model/Sakurada_Fumiriya.vrm', 'pahlawan');
  const B = lawan ? await Tokoh.muat('model/HairSample_Male.vrm', 'bayangan') : null;
  for (const T of [A, B])
    if (T) {
      lapisTokoh(T.grup);
      lapisTokoh(T.lain);
      pg.S.add(T.grup, T.lain);
    }
  const E = new Efek(pg, { lampu });
  return { pg, D, A, B, E };
}
// putar(adegan): menjalankan simulasi langkah demi langkah lalu menggambar tepat pada detik t
export function putar({ pg, D, A, B, E, kam, lakonA, lakonB, angin, anginB, lompat = [], tiap }) {
  let n = -1;
  const dt = 1 / 60;
  const maju = (t) => {
    if (t < n - 1 / 20) n = -1;
    if (n < 0) {
      n = 0;
      A.ulang(0, lakonA, (p, w) => angin(0, p, w));
      B?.ulang(0, lakonB, (p, w) => (anginB || angin)(0, p, w));
    }
    while (n < t - 1e-6) {
      n += dt;
      const l = lompat.find((x) => x > n - dt && x <= n + 1e-9);
      if (l !== undefined) {
        A.ulang(n, lakonA, (p, w) => angin(n, p, w));
        B?.ulang(n, lakonB, (p, w) => (anginB || angin)(n, p, w));
      } else {
        A.langkah(n, dt, lakonA, (p, w) => angin(n, p, w));
        B?.langkah(n, dt, lakonB, (p, w) => (anginB || angin)(n, p, w));
      }
    }
  };
  return {
    pg,
    X: { pg, D, A, B, E },
    ke(t) {
      maju(t);
      A.segarkan();
      B?.segarkan();
      const s0 = kam.di(Math.max(0, t - 1 / 30)).i;
      kam.terapkan(Math.max(0, t - 1 / 30));
      pg.kam.updateMatrixWorld();
      const vp = new THREE.Matrix4().multiplyMatrices(
        pg.kam.projectionMatrix,
        pg.kam.matrixWorldInverse.copy(pg.kam.matrixWorld).invert(),
      );
      const s = kam.terapkan(t);
      pg.kam.updateMatrixWorld();
      pg.kam.matrixWorldInverse.copy(pg.kam.matrixWorld).invert();
      pg.lalu = s0 === s.i ? vp : null;
      tiap(t, s);
      D.langkah(t, A.akar);
      E.langkah(t);
      pg.gambar(t);
    },
  };
}
