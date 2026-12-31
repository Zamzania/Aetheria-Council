// Kain dan pita: titik-titik yang ditarik angin, ditahan jarak, dan didorong keluar dari badan (verlet).
import * as THREE from 'three';
export class Kain {
  constructor({ kolom, baris, letak, tutup = false, redam = 0.965, berat = -9.8, ulang = 7, kaku = 0.55, seret = 1 }) {
    Object.assign(this, { k: kolom, b: baris, letak, tutup, redam, berat, ulang, kaku, seret });
    const n = kolom * baris;
    this.p = new Float32Array(n * 3);
    this.o = new Float32Array(n * 3);
    this.g = new THREE.BufferGeometry();
    this.g.setAttribute('position', new THREE.BufferAttribute(this.p, 3));
    this.g.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(n * 3), 3));
    const uv = new Float32Array(n * 2),
      ix = [];
    for (let j = 0; j < baris; j++)
      for (let i = 0; i < kolom; i++) {
        uv[(j * kolom + i) * 2] = i / (kolom - 1);
        uv[(j * kolom + i) * 2 + 1] = 1 - j / (baris - 1);
      }
    for (let j = 0; j < baris - 1; j++)
      for (let i = 0; i < kolom - (tutup ? 0 : 1); i++) {
        const a = j * kolom + i,
          b = j * kolom + ((i + 1) % kolom),
          c = a + kolom,
          d = b + kolom;
        ix.push(a, c, b, b, c, d);
      }
    this.g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    this.g.setIndex(ix);
    this.siap = false;
  }
  // jangkar(i,j) memberi letak dunia sebuah titik pada bentuk rehatnya; baris 0 selalu menempel
  mulai(jangkar) {
    const v = new THREE.Vector3();
    for (let j = 0; j < this.b; j++)
      for (let i = 0; i < this.k; i++) {
        jangkar(i, j, v);
        v.toArray(this.p, (j * this.k + i) * 3);
      }
    this.o.set(this.p);
    this.S = [];
    const d = (a, b) =>
      Math.hypot(
        this.p[a * 3] - this.p[b * 3],
        this.p[a * 3 + 1] - this.p[b * 3 + 1],
        this.p[a * 3 + 2] - this.p[b * 3 + 2],
      );
    const s = (a, b, w) => this.S.push([a, b, d(a, b), w]);
    for (let j = 0; j < this.b; j++)
      for (let i = 0; i < this.k; i++) {
        const a = j * this.k + i;
        if (j + 1 < this.b) s(a, a + this.k, 1);
        if (i + 1 < this.k || this.tutup) s(a, j * this.k + ((i + 1) % this.k), 0.9);
        if (j + 2 < this.b) s(a, a + 2 * this.k, this.kaku);
        if (i + 2 < this.k) s(a, a + 2, this.kaku * 0.7);
        if (i + 1 < this.k && j + 1 < this.b) {
          s(a, a + this.k + 1, 0.35);
          s(a + 1, a + this.k, 0.35);
        }
      }
    this.siap = true;
  }
  langkah(dt, jangkar, angin, kapsul, lantai = 0) {
    if (!this.siap) this.mulai(jangkar);
    const { p, o, k, b } = this,
      v = new THREE.Vector3(),
      w = new THREE.Vector3();
    for (let i = 0; i < k; i++) {
      jangkar(i, 0, v);
      v.toArray(p, i * 3);
      v.toArray(o, i * 3);
    }
    for (let a = k; a < k * b; a++) {
      const x = a * 3;
      v.set(p[x], p[x + 1], p[x + 2]);
      angin(v, w, a);
      for (let c = 0; c < 3; c++) {
        const kini = p[x + c],
          vel = (kini - o[x + c]) * this.redam;
        o[x + c] = kini;
        p[x + c] = kini + vel + ((c === 1 ? this.berat : 0) + w.getComponent(c) * this.seret) * dt * dt;
      }
    }
    for (let n = 0; n < this.ulang; n++) {
      for (const [a, c, r, kk] of this.S) {
        const x = a * 3,
          y = c * 3,
          dx = p[y] - p[x],
          dy = p[y + 1] - p[x + 1],
          dz = p[y + 2] - p[x + 2],
          L = Math.hypot(dx, dy, dz) || 1e-6;
        const f = ((L - r) / L) * kk * 0.5;
        const wa = a < k ? 0 : c < k ? 2 : 1,
          wb = c < k ? 0 : a < k ? 2 : 1;
        p[x] += dx * f * wa;
        p[x + 1] += dy * f * wa;
        p[x + 2] += dz * f * wa;
        p[y] -= dx * f * wb;
        p[y + 1] -= dy * f * wb;
        p[y + 2] -= dz * f * wb;
      }
      if (n % 2 === 0 || n === this.ulang - 1)
        for (let a = k; a < k * b; a++) {
          const x = a * 3;
          for (const [A, B, R] of kapsul) {
            const ex = B.x - A.x,
              ey = B.y - A.y,
              ez = B.z - A.z,
              l2 = ex * ex + ey * ey + ez * ez || 1e-6;
            const u = Math.max(
              0,
              Math.min(1, ((p[x] - A.x) * ex + (p[x + 1] - A.y) * ey + (p[x + 2] - A.z) * ez) / l2),
            );
            const qx = p[x] - A.x - ex * u,
              qy = p[x + 1] - A.y - ey * u,
              qz = p[x + 2] - A.z - ez * u,
              L = Math.hypot(qx, qy, qz);
            if (L < R && L > 1e-6) {
              const f = (R - L) / L;
              p[x] += qx * f;
              p[x + 1] += qy * f;
              p[x + 2] += qz * f;
            }
          }
          if (p[x + 1] < lantai + 0.012) {
            p[x + 1] = lantai + 0.012;
            o[x] = p[x] - (p[x] - o[x]) * 0.5;
            o[x + 2] = p[x + 2] - (p[x + 2] - o[x + 2]) * 0.5;
          }
        }
    }
  }
  segarkan() {
    this.g.attributes.position.needsUpdate = true;
    this.g.computeVertexNormals();
    this.g.computeBoundingSphere();
  }
  pindah(d) {
    for (let i = 0; i < this.p.length; i += 3) {
      for (const a of [this.p, this.o]) {
        a[i] += d.x;
        a[i + 1] += d.y;
        a[i + 2] += d.z;
      }
    }
  }
}
