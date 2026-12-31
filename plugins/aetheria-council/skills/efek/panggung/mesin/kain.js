// Kain dan pita: titik-titik yang ditarik angin, ditahan jarak, dan didorong keluar dari badan (verlet).
// Yang digambar adalah permukaan licin di atas titik simulasi, dengan lipit halus dan catatan cekungannya untuk garis lipatan.
import * as THREE from 'three';
const licin = (n, s) => {
  const m = (n - 1) * s + 1,
    L = [];
  for (let i = 0; i < m; i++) {
    const x = i / s,
      a = Math.min(n - 2, Math.floor(x)),
      f = x - a,
      f2 = f * f,
      f3 = f2 * f;
    L.push([
      Math.max(0, a - 1),
      a,
      a + 1,
      Math.min(n - 1, a + 2),
      (-f3 + 2 * f2 - f) / 2,
      (3 * f3 - 5 * f2 + 2) / 2,
      (-3 * f3 + 4 * f2 + f) / 2,
      (f3 - f2) / 2,
    ]);
  }
  return L;
};
export class Kain {
  // bentuk: seberapa kuat pangkal kain menahan bentuk rehatnya; ombak: gelombang yang berjalan dari pangkal ke ujung selama `jalan` detik; lipit: [tinggi meter, banyak]
  constructor({
    kolom,
    baris,
    redam = 0.965,
    berat = -9.8,
    ulang = 7,
    kaku = 0.55,
    seret = 1,
    bentuk = 0,
    ombak = 0,
    irama = 0.8,
    jalan = 0.23,
    benih = 0,
    halus = [3, 2],
    lipit = [0, 0],
    lebar = 1,
  }) {
    Object.assign(this, {
      k: kolom,
      b: baris,
      redam,
      berat,
      ulang,
      kaku,
      seret,
      bentuk,
      ombak,
      irama,
      jalan,
      benih,
      lipit,
      lebar,
    });
    const n = kolom * baris;
    this.p = new Float32Array(n * 3);
    this.o = new Float32Array(n * 3);
    this.U = licin(kolom, halus[0]);
    this.W = licin(baris, halus[1]);
    const K = (this.K = this.U.length),
      B = (this.B = this.W.length),
      m = K * B;
    this.x = new Float32Array(m * 3);
    this.sm = new Float32Array(K * baris * 3);
    this.g = new THREE.BufferGeometry();
    this.g.setAttribute('position', new THREE.BufferAttribute(this.x, 3));
    this.g.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(m * 3), 3));
    this.g.setAttribute('lip', new THREE.BufferAttribute(new Float32Array(m), 1));
    const uv = new Float32Array(m * 2),
      ix = [];
    for (let j = 0; j < B; j++)
      for (let i = 0; i < K; i++) {
        uv[(j * K + i) * 2] = i / (K - 1);
        uv[(j * K + i) * 2 + 1] = 1 - j / (B - 1);
      }
    for (let j = 0; j < B - 1; j++)
      for (let i = 0; i < K - 1; i++) {
        const a = j * K + i,
          b = a + 1,
          c = a + K,
          d = b + K;
        ix.push(a, c, b, b, c, d);
      }
    this.g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    this.g.setIndex(ix);
    this.siap = false;
  }
  // jangkar(i,j) memberi letak dunia sebuah titik pada bentuk rehatnya; baris 0 selalu menempel
  mulai(jangkar) {
    const v = new THREE.Vector3(),
      { k, b, p } = this;
    for (let j = 0; j < b; j++)
      for (let i = 0; i < k; i++) {
        jangkar(i, j, v);
        v.toArray(p, (j * k + i) * 3);
      }
    this.o.set(p);
    const A = [],
      R = [];
    const s = (a, c, w) => {
      A.push(a * 3, c * 3);
      R.push(Math.hypot(p[a * 3] - p[c * 3], p[a * 3 + 1] - p[c * 3 + 1], p[a * 3 + 2] - p[c * 3 + 2]), w);
    };
    for (let j = 0; j < b; j++)
      for (let i = 0; i < k; i++) {
        const a = j * k + i;
        if (j + 1 < b) s(a, a + k, 1);
        if (i + 1 < k) s(a, a + 1, 0.9);
        if (j + 2 < b) s(a, a + 2 * k, this.kaku);
        if (i + 2 < k) s(a, a + 2, this.kaku * 0.7);
        if (i + 1 < k && j + 1 < b) {
          s(a, a + k + 1, 0.35);
          s(a + 1, a + k, 0.35);
        }
      }
    this.A = Int32Array.from(A);
    this.R = Float32Array.from(R);
    this.siap = true;
  }
  langkah(dt, jangkar, angin, kapsul, lantai = 0, t = 0) {
    if (!this.siap) this.mulai(jangkar);
    const { p, o, k, b, A, R } = this,
      v = new THREE.Vector3(),
      w = new THREE.Vector3(),
      k3 = k * 3;
    for (let i = 0; i < k; i++) {
      jangkar(i, 0, v);
      v.toArray(p, i * 3);
      v.toArray(o, i * 3);
    }
    // arah ombak: tegak lurus bidang kain di pangkalnya
    const ex = p[(k - 1) * 3] - p[0],
      ez = p[(k - 1) * 3 + 2] - p[2],
      el = Math.hypot(ex, ez) || 1,
      nx = -ez / el,
      nz = ex / el,
      om = 6.2832 / this.irama;
    for (let a = k; a < k * b; a++) {
      const x = a * 3,
        wj = Math.floor(a / k) / (b - 1),
        u = (a % k) / (k - 1) - 0.5,
        f = om * (t - wj * this.jalan) + this.benih,
        g =
          this.ombak *
          Math.pow(wj, 1.25) *
          (Math.sin(f + u * 1.3) + 0.45 * Math.sin(f * 1.73 + this.benih * 2.1 - u * 2)),
        sp = g * 0.45 * Math.sin(f * 0.61 + this.benih);
      v.set(p[x], p[x + 1], p[x + 2]);
      angin(v, w, a);
      w.multiplyScalar(this.seret);
      w.x += nx * g + nz * sp;
      w.y += this.berat + Math.abs(g) * 0.25;
      w.z += nz * g - nx * sp;
      for (let c = 0; c < 3; c++) {
        const kini = p[x + c],
          vel = (kini - o[x + c]) * this.redam;
        o[x + c] = kini;
        p[x + c] = kini + vel + w.getComponent(c) * dt * dt;
      }
    }
    if (this.bentuk)
      for (let j = 1; j < b; j++) {
        const s = this.bentuk * Math.pow(1 - j / (b - 1), 1.7);
        if (s < 0.004) break;
        for (let i = 0; i < k; i++) {
          const x = (j * k + i) * 3;
          jangkar(i, j, v);
          p[x] += (v.x - p[x]) * s;
          p[x + 1] += (v.y - p[x + 1]) * s;
          p[x + 2] += (v.z - p[x + 2]) * s;
        }
      }
    for (let n = 0; n < this.ulang; n++) {
      for (let e = 0; e < A.length; e += 2) {
        const x = A[e],
          y = A[e + 1],
          dx = p[y] - p[x],
          dy = p[y + 1] - p[x + 1],
          dz = p[y + 2] - p[x + 2],
          L = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1e-6,
          f = ((L - R[e]) / L) * R[e + 1] * 0.5,
          wa = x < k3 ? 0 : y < k3 ? 2 * f : f,
          wb = y < k3 ? 0 : x < k3 ? 2 * f : f;
        p[x] += dx * wa;
        p[x + 1] += dy * wa;
        p[x + 2] += dz * wa;
        p[y] -= dx * wb;
        p[y + 1] -= dy * wb;
        p[y + 2] -= dz * wb;
      }
      if (n % 2 === 0 || n === this.ulang - 1)
        for (let a = k; a < k * b; a++) {
          const x = a * 3;
          for (const [P, Q, r] of kapsul) {
            const ex = Q.x - P.x,
              ey = Q.y - P.y,
              ez = Q.z - P.z,
              l2 = ex * ex + ey * ey + ez * ez || 1e-6;
            const u = Math.max(
              0,
              Math.min(1, ((p[x] - P.x) * ex + (p[x + 1] - P.y) * ey + (p[x + 2] - P.z) * ez) / l2),
            );
            const qx = p[x] - P.x - ex * u,
              qy = p[x + 1] - P.y - ey * u,
              qz = p[x + 2] - P.z - ez * u,
              L = Math.sqrt(qx * qx + qy * qy + qz * qz);
            if (L < r && L > 1e-6) {
              const f = (r - L) / L;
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
    const { p, k, b, K, B, U, W, sm, x } = this;
    for (let j = 0; j < b; j++)
      for (let i = 0; i < K; i++) {
        const [a, c, d, e, wa, wc, wd, we] = U[i],
          y = j * k;
        for (let q = 0; q < 3; q++)
          sm[(j * K + i) * 3 + q] =
            p[(y + a) * 3 + q] * wa + p[(y + c) * 3 + q] * wc + p[(y + d) * 3 + q] * wd + p[(y + e) * 3 + q] * we;
      }
    for (let j = 0; j < B; j++) {
      const [a, c, d, e, wa, wc, wd, we] = W[j];
      for (let i = 0; i < K * 3; i++)
        x[j * K * 3 + i] =
          sm[a * K * 3 + i] * wa + sm[c * K * 3 + i] * wc + sm[d * K * 3 + i] * wd + sm[e * K * 3 + i] * we;
    }
    const g = this.g,
      N = g.attributes.normal.array,
      l = g.attributes.lip.array,
      [tg, ny] = this.lipit;
    g.computeVertexNormals();
    for (let j = 0; j < B; j++) {
      const v = j / (B - 1);
      for (let i = 0; i < K; i++) {
        const n = j * K + i,
          u = i / (K - 1),
          a = n - (i > 0 ? 1 : 0),
          c = n + (i < K - 1 ? 1 : 0);
        let cek = 0;
        for (let q = 0; q < 3; q++) cek += (x[a * 3 + q] + x[c * 3 + q] - 2 * x[n * 3 + q]) * N[n * 3 + q];
        const s = Math.sin(u * 6.2832 * ny + this.benih + v * 1.4);
        l[n] = (i > 0 && i < K - 1 ? ((cek * (K - 1)) / this.lebar) * 3 : 0) - s * 0.5 * Math.min(1, v * 3);
      }
    }
    if (tg)
      for (let j = 0; j < B; j++) {
        const v = j / (B - 1);
        for (let i = 0; i < K; i++) {
          const n = (j * K + i) * 3,
            s = tg * Math.sin((i / (K - 1)) * 6.2832 * ny + this.benih + v * 1.4) * Math.min(1, 0.25 + v * 1.5);
          x[n] += N[n] * s;
          x[n + 1] += N[n + 1] * s;
          x[n + 2] += N[n + 2] * s;
        }
      }
    if (tg) g.computeVertexNormals();
    for (const n of ['position', 'normal', 'lip']) g.attributes[n].needsUpdate = true;
    g.computeBoundingSphere();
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
