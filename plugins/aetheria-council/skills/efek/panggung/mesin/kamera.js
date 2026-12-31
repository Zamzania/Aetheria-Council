// Kamera: daftar bidikan. Tiap bidikan punya kunci sendiri; pergantian bidikan adalah potongan.
import * as THREE from 'three';
import { MUDAH } from './gerak.js';
const V = (a) => new THREE.Vector3(...a),
  n1 = (x) => {
    const s = Math.sin(x * 127.1) * 43758.5453;
    return s - Math.floor(s);
  },
  halus = (x) => {
    const a = Math.floor(x),
      f = x - a,
      u = f * f * (3 - 2 * f);
    return (n1(a) * (1 - u) + n1(a + 1) * u) * 2 - 1;
  };
export class Kamera {
  constructor(pg, bidikan, guncang = []) {
    this.pg = pg;
    this.b = bidikan;
    this.g = guncang;
  }
  di(t) {
    let i = 0;
    while (i + 1 < this.b.length && this.b[i + 1].t <= t + 1e-6) i++;
    const b = this.b[i],
      K = b.k;
    let j = 0;
    while (j + 1 < K.length && K[j + 1].t <= t) j++;
    const a = K[j],
      c = K[j + 1] || a;
    const u = c === a ? 0 : MUDAH[c.e || 's'](Math.min(1, (t - a.t) / (c.t - a.t)));
    const L = (x, y) => (Array.isArray(x) ? x.map((v, q) => v + (y[q] - v) * u) : x + (y - x) * u);
    const f = (x) => (typeof x === 'function' ? x(t) : x);
    if (a.o) {
      const o = L(a.o, c.o),
        w = b.fokus ? b.fokus(t) : [0, 0, 0],
        r = (o[0] * Math.PI) / 180,
        l = [w[0] + o[3], w[1] + o[4], w[2] + o[5]];
      return {
        i,
        b,
        l,
        p: [l[0] + Math.sin(r) * o[1], Math.max(0.12, o[2]), l[2] + Math.cos(r) * o[1]],
        fov: L(a.fov ?? 45, c.fov ?? a.fov ?? 45),
        r: L(a.r ?? 0, c.r ?? a.r ?? 0),
      };
    }
    return {
      i,
      b,
      p: L(f(a.p), f(c.p)),
      l: L(f(a.l), f(c.l)),
      fov: L(a.fov ?? 45, c.fov ?? a.fov ?? 45),
      r: L(a.r ?? 0, c.r ?? a.r ?? 0),
    };
  }
  terapkan(t) {
    const s = this.di(t),
      k = this.pg.kam;
    if (s.i !== this.lalu) {
      this.pg.potong();
      this.lalu = s.i;
    }
    const tg = s.b.tangan ?? 0.012;
    const p = V(s.p),
      l = V(s.l);
    p.x += halus(t * 1.3 + 3) * tg;
    p.y += halus(t * 1.1 + 9) * tg;
    l.x += halus(t * 0.9 + 20) * tg * 1.4;
    l.y += halus(t * 1.2 + 31) * tg * 1.4;
    let gx = 0,
      gy = 0,
      gr = 0;
    for (const [t0, kuat, lama] of this.g) {
      const um = t - t0;
      if (um < 0 || um > lama) continue;
      const e = kuat * Math.pow(1 - um / lama, 2);
      gx += halus(um * 38 + t0 * 7) * e;
      gy += halus(um * 41 + t0 * 13) * e;
      gr += halus(um * 29 + t0 * 3) * e * 1.6;
    }
    k.position.copy(p);
    k.fov = s.fov;
    k.up.set(0, 1, 0);
    k.lookAt(l);
    const d = p.distanceTo(l);
    k.rotateX(gy * 0.03);
    k.rotateY(gx * 0.03);
    k.rotateZ(((s.r + gr) * Math.PI) / 180);
    k.updateProjectionMatrix();
    return s;
  }
}
// denyut: naik cepat lalu turun
export const denyut = (t, t0, lama, p = 2, naik = 0.0) => {
  const x = (t - t0) / lama;
  return x < 0 || x >= 1 ? 0 : x < naik ? x / naik : Math.pow(1 - (x - naik) / (1 - naik), p);
};
export const rentang = (t, a, b, m = 0.05, k = 0.05) =>
  Math.max(0, Math.min(1, (t - a) / m)) * Math.max(0, Math.min(1, (b - t) / k));
