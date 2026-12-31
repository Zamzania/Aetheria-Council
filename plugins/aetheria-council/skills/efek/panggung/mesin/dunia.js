// Panggung batu: lantai ukir basah, tiang patah, gerbang, lentera, langit yang bisa berganti, daun yang beterbangan.
import * as THREE from 'three';
import { RISAU, DUNIA, EFEK, lapisLampu } from './inti.js';
import { acak, kisi, ns, fbm, sm, tekstur, serat, bahanBatu, balokAus, tiangAus, cakramAus, tembok } from './hiasan.js';
// Lantai: medali dan pita ukir tetap di jari-jari yang sama (adegan menyalakannya), di antaranya pelat segitiga, segi empat, dan batu kecil yang tidak beraturan.
// rupa: warna | bentuk: rg kemiringan, b jarak ke nat (0..16 cm), a acak tiap pelat | sifat: r basah, g kasar, b ukiran, a tinggi
export function teksturLantai(N = 2048, L = 36) {
  const T = new Float32Array(N * N),
    W = new Float32Array(N * N),
    Jr = new Float32Array(N * N).fill(-1),
    Id = new Uint16Array(N * N),
    Gn = new Uint8Array(N * N),
    cincin = [0, 1.5, 2.05, 3.6, 4.3, 6.4, 7.2, 9.6, 10.6, 13.4, 16.4, 19.6, 26],
    r = acak(33),
    P = [{ c: 0, s: 0, x: 0, z: 0, k: 0 }];
  const pelat = (t, r0, r1, rt = 0) => {
    let cx = 0,
      cz = 0;
    for (const q of t) {
      cx += q[0] / t.length;
      cz += q[1] / t.length;
    }
    let l = 0;
    t.forEach((q, i) => {
      const n = t[(i + 1) % t.length];
      l += q[0] * n[1] - n[0] * q[1];
    });
    if (l < 0) t.reverse();
    const E = t.map((q, i) => {
      const n = t[(i + 1) % t.length],
        dx = n[0] - q[0],
        dz = n[1] - q[1],
        m = Math.hypot(dx, dz) || 1;
      return [-dz / m, dx / m, (dz * q[0] - dx * q[1]) / m];
    });
    const a = r() * 6.283,
      id =
        P.push({
          c: Math.cos(a),
          s: Math.sin(a),
          x: cx,
          z: cz,
          k: rt ? 2 : r() < 0.5 ? 1 : 0,
          kx: (r() - 0.5) * 0.11,
          kz: (r() - 0.5) * 0.11,
          w: r(),
          h: r(),
        }) - 1;
    const px = (v) => Math.max(0, Math.min(N - 1, Math.round((v / L + 0.5) * N)));
    for (let j = px(Math.min(...t.map((q) => q[1]))); j <= px(Math.max(...t.map((q) => q[1]))); j++)
      for (let i = px(Math.min(...t.map((q) => q[0]))); i <= px(Math.max(...t.map((q) => q[0]))); i++) {
        const x = ((i + 0.5) / N - 0.5) * L,
          z = ((j + 0.5) / N - 0.5) * L,
          R = Math.hypot(x, z);
        let d = Math.min(R - r0, r1 - R);
        for (const e of E) d = Math.min(d, e[0] * x + e[1] * z + e[2]);
        const k = j * N + i;
        if (d < 0 || d <= Jr[k]) continue;
        Jr[k] = d;
        Id[k] = id;
      }
  };
  for (let c = 2; c < 12; c++) {
    if ([1, 3, 5, 7].includes(c)) continue;
    const r0 = cincin[c],
      r1 = cincin[c + 1],
      n = Math.round(((r0 + r1) * Math.PI) / (1.75 + c * 0.13)),
      da = 6.2832 / n,
      A = Array.from({ length: n }, (_, i) => [(i + (r() - 0.5) * 0.42) * da, (i + (r() - 0.5) * 0.42) * da]),
      k0 = r0 * 0.985,
      k1 = (r1 / Math.cos(da * 0.75)) * 1.02,
      pt = (a, R) => [Math.cos(a) * R, Math.sin(a) * R];
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n,
        p = j ? 0 : 6.2832,
        a = pt(A[i][0], k0),
        b = pt(A[j][0] + p, k0),
        d = pt(A[j][1] + p, k1),
        e = pt(A[i][1], k1),
        q = r(),
        m = (x, y, u) => [x[0] + (y[0] - x[0]) * u, x[1] + (y[1] - x[1]) * u];
      if (q < 0.34) {
        r() < 0.5
          ? (pelat([a, b, d], r0, r1), pelat([a, d, e], r0, r1))
          : (pelat([a, b, e], r0, r1), pelat([b, d, e], r0, r1));
      } else if (q < 0.54) {
        const o = m(m(a, b, 0.3 + r() * 0.4), m(e, d, 0.3 + r() * 0.4), 0.35 + r() * 0.3);
        for (const [x, y] of [
          [a, b],
          [b, d],
          [d, e],
          [e, a],
        ])
          pelat([x, y, o], r0, r1);
      } else if (q < 0.7) pelat([a, b, d, e], r0, r1, 1);
      else if (q < 0.86) {
        const u = m(a, e, 0.3 + r() * 0.4),
          v = m(b, d, 0.3 + r() * 0.4);
        pelat([a, b, v, u], r0, r1);
        const w = m(u, v, 0.3 + r() * 0.4),
          y = m(e, d, 0.3 + r() * 0.4);
        pelat([u, w, y, e], r0, r1);
        pelat([w, v, d, y], r0, r1);
      } else pelat([a, b, d, e], r0, r1);
    }
  }
  const ker = (x, y) => {
    const a = Math.floor(x / 0.4),
      b = Math.floor(y / 0.4);
    let d1 = 9,
      d2 = 9,
      ax = 0,
      ay = 0,
      bx = 0,
      by = 0,
      id = 0;
    for (let j = -1; j < 2; j++)
      for (let i = -1; i < 2; i++) {
        const h = (((b + j) & 255) << 8) | ((a + i) & 255),
          u = (a + i + 0.12 + kisi[h] * 0.76) * 0.4,
          v = (b + j + 0.12 + kisi[(h * 7 + 13) & 65535] * 0.76) * 0.4,
          d = Math.hypot(x - u, y - v);
        if (d < d1) {
          d2 = d1;
          bx = ax;
          by = ay;
          d1 = d;
          ax = u;
          ay = v;
          id = h;
        } else if (d < d2) {
          d2 = d;
          bx = u;
          by = v;
        }
      }
    return [(d2 * d2 - d1 * d1) / (2 * (Math.hypot(ax - bx, ay - by) || 1)), kisi[(id * 3 + 5) & 65535]];
  };
  const D = new Uint8Array(N * N * 4),
    B = new Uint8Array(N * N * 4),
    S = new Uint8Array(N * N * 4),
    nada = [
      [224, 204, 180],
      [196, 192, 190],
      [216, 190, 172],
      [164, 158, 156],
      [208, 200, 186],
    ];
  for (let j = 0; j < N; j++)
    for (let i = 0; i < N; i++) {
      const k = j * N + i,
        q = k * 4,
        x = ((i + 0.5) / N - 0.5) * L,
        y = ((j + 0.5) / N - 0.5) * L,
        p = P[Id[k]],
        n1 = ns(x * 7.3 + 50, y * 7.3),
        n2 = ns(x * 2.6, y * 2.6 + 70),
        n3 = ns(x * 0.9 + 11, y * 0.9);
      let d = Jr[k],
        h = 0.86,
        w = 0.6,
        acakP = 0.5,
        nd = 0;
      if (Id[k]) {
        acakP = p.w;
        nd = Math.floor(p.h * 4.99);
        w = 0.44 + p.w * 0.44;
        d += (n1 - 0.5) * 0.022;
        h -= p.h * 0.16;
        if (p.k === 2) {
          const [e, id] = ker(x, y);
          d = Math.min(d, e + (n1 - 0.5) * 0.02);
          w = 0.4 + id * 0.46;
          acakP = id;
          nd = Math.floor(id * 4.99);
          h -= id * 0.14;
          h -= 0.22 * sm(0.13, 0.0, d);
        } else {
          if (p.k === 1) {
            const t = (x - p.x) * -p.s + (y - p.z) * p.c,
              e = Math.abs(
                (x - p.x) * p.c + (y - p.z) * p.s + (n3 - 0.5) * 0.8 + (n2 - 0.5) * 0.22 + (n1 - 0.5) * 0.05,
              );
            if (t > -0.35) {
              d = Math.min(d, e * 1.7 + Math.max(0, 0.012 - 0.02 * (t + 0.35)));
            }
          }
          const gp = sm(0.58, 0.72, n2 * 0.62 + n1 * 0.38) * sm(0.15, 0.05, d);
          h -= 0.34 * gp;
          w *= 1 + 0.16 * gp;
        }
        h *= sm(-0.01, 0.072, d);
        w *= 1 - 0.34 * sm(0.15, 0.02, d) * sm(0.35, 0.7, n3 + (n1 - 0.5) * 0.3);
      } else {
        const R = Math.hypot(x, y) + (n2 - 0.5) * 0.02,
          a = Math.atan2(y, x);
        let c = 0;
        while (c < 12 && R >= cincin[c + 1]) c++;
        const r0 = cincin[c],
          r1 = cincin[c + 1] ?? 99;
        d = Math.min(R - r0, r1 - R);
        if (c === 0) d = r1 - R;
        let gn = 0;
        if (c) {
          const n = c === 1 ? 16 : c === 3 ? 36 : c === 5 ? 60 : 84,
            s = (a / 6.2832 + 0.5) * n + (c % 2) * 0.5,
            f = s - Math.floor(s),
            id = Math.floor(s) + c * 131;
          d = Math.min(d, (Math.min(f, 1 - f) / n) * 6.2832 * R);
          acakP = kisi[(id * 37) & 65535];
          w = 0.46 + acakP * 0.26;
          h -= (acakP - 0.5) * 0.08;
          const u = (f - 0.5) * 2,
            v = ((R - r0) / (r1 - r0) - 0.5) * 2,
            p1 = Math.hypot(u * 0.95, v),
            p2 = Math.hypot(u * 0.95 - 0.42, v + 0.05),
            sab = sm(0.04, -0.04, p1 - 0.62) * sm(-0.04, 0.04, p2 - 0.52),
            tt = sm(0.04, -0.04, Math.hypot(u * 0.95 - 0.36, v) - 0.13),
            g2 = sm(0.07, 0.02, Math.abs(Math.abs(v) - 0.86));
          gn = Math.max(sab, tt, g2 * 0.7);
          h -= 0.58 * Math.max(sab, tt) + 0.4 * g2;
        } else {
          const s1 = Math.hypot(x - 0.18, y),
            b1 = sm(0.03, -0.03, Math.abs(R - 1.12) - 0.05),
            b2 = sm(0.03, -0.03, R - 0.86) * sm(-0.03, 0.03, s1 - 0.74),
            sr = Math.abs((((((a / 6.2832) * 24) % 1) + 1) % 1) - 0.5) * 2,
            b3 = sm(0.2, 0.1, sr) * sm(1.2, 1.24, R) * sm(1.46, 1.42, R),
            b4 = sm(0.02, -0.01, Math.abs(R - 0.94) - 0.012);
          gn = Math.max(b1, b2, b3, b4 * 0.7);
          h -= 0.62 * gn;
          w = 0.66;
        }
        Gn[k] = gn * 255;
        d += (n1 - 0.5) * 0.016;
        h -= 0.4 * sm(0.6, 0.74, n2 * 0.6 + n1 * 0.4) * sm(0.12, 0.03, d);
        h *= sm(0, 0.045, d);
      }
      h += (n1 - 0.5) * 0.05 + (n3 - 0.5) * 0.06;
      T[k] = h;
      const lu = 0.7 * sm(0.62, 0.84, n3 * 0.45 + n2 * 0.3 + 0.32 * sm(0.13, 0.02, d)),
        kt = 0.8 + 0.42 * fbm(x * 0.23 + 9, y * 0.23, 3);
      w *= kt * 1.12 * (0.52 + 0.48 * Math.max(0, Math.min(1, h / 0.86)));
      const wn = nada[nd] || nada[0];
      for (let o = 0; o < 3; o++)
        D[q + o] = Math.max(0, Math.min(255, w * wn[o] * [1 - lu * 0.3, 1 - lu * 0.16, 1 - lu * 0.42][o]));
      D[q + 3] = 255;
      B[q + 2] = Math.max(0, Math.min(255, (d / 0.16) * 255));
      B[q + 3] = acakP * 255;
      W[k] = sm(0.46, 0.6, fbm(x * 0.21 + 31, y * 0.21 + 3, 3) + (1 - Math.max(0, Math.min(1, h))) * 0.14);
    }
  for (let j = 0; j < N; j++)
    for (let i = 0; i < N; i++) {
      const k = j * N + i,
        q = k * 4,
        p = P[Id[k]],
        sk = 1.25,
        X = (o) => T[j * N + Math.max(0, Math.min(N - 1, i + o))],
        Y = (o) => T[Math.max(0, Math.min(N - 1, j + o)) * N + i],
        gx = (X(1) - X(-1) + X(2) - X(-2)) * sk * 0.42 + (p.kx || 0),
        gy = (Y(1) - Y(-1) + Y(2) - Y(-2)) * sk * 0.42 + (p.kz || 0);
      B[q] = Math.max(0, Math.min(255, 127.5 + gx * 127));
      B[q + 1] = Math.max(0, Math.min(255, 127.5 + gy * 127));
      S[q] = W[k] * 255;
      S[q + 1] = 255 * (0.9 - 0.62 * W[k]);
      S[q + 2] = Gn[k];
      S[q + 3] = Math.max(0, Math.min(255, T[k] * 255));
    }
  const o = [tekstur(D, N, true), tekstur(B, N), tekstur(S, N)];
  o.forEach((t) => (t.anisotropy = 4));
  return { warna: o[0], bentuk: o[1], sifat: o[2] };
}
const LANGIT = `varying vec3 d;uniform float t,badai,gunung,bintang;uniform vec3 atas,tengah,bawah,surya,awanT,awanG,arahS;uniform float kSurya,awan;${RISAU}
void main(){vec3 n=normalize(d);float y=n.y;vec3 c=mix(tengah,atas,smoothstep(.02,.62,y));c=mix(c,bawah,smoothstep(.16,-.02,y));float s=max(dot(n,normalize(arahS)),0.);c+=surya*(pow(s,6.)*.28+pow(s,40.)*.7+pow(s,900.)*6.)*kSurya;
 vec2 p=n.xz/(max(y,-.02)+.16)*.9;float w=t*.030;vec2 pw=p*1.1+vec2(w,w*.4)+fbm3(p*.7-w)*1.4;float f=fbm(pw),g=fbm3(pw+normalize(arahS.xz)*.20)*.97;float m=smoothstep(.52-awan*.2,.86-awan*.2,f)*smoothstep(-.03,.1,y);float tr=clamp((f-g)*4.+.45,0.,1.);tr=mix(tr,smoothstep(.34,.56,tr),.75);vec3 aw=mix(awanG,awanT,tr);aw+=surya*pow(s,5.)*tr*kSurya*.9;c=mix(c,aw,m*.92);
 if(bintang>0.){vec2 q=vec2(atan(n.x,n.z)*18.,n.y*30.);vec2 id=floor(q);float r=h21(id);float st=step(.86,r)*smoothstep(.09*r,.0,length(fract(q)-.5-(h22(id)-.5)*.7));c+=st*bintang*(.5+.5*sin(t*3.+r*60.))*(1.-m)*vec3(.8,.9,1.2)*2.;}
 if(gunung>0.){float ang=atan(n.x,n.z)*3.2;for(int i=0;i<3;i++){float fi=float(i);float hh=.17-fi*.045;vec2 gp=vec2(ang*(1.6+fi*.9)+fi*31.,fi*7.);float rg=1.-abs(fbm(gp)*2.-1.);float kk=(rg*.75+fbm(gp*5.)*.22)*hh+.0-fi*.01;float mk=smoothstep(kk+.0025,kk-.0025,y);vec3 gw=mix(tengah*.62+atas*.25,mix(bawah,tengah,.4)*.55+surya*pow(s,3.)*.35,1.-fi*.34);gw=mix(gw,c,.42-fi*.16);gw*=.8+.35*smoothstep(kk-.06,kk,y);c=mix(c,gw,mk*gunung);}}
 gl_FragColor=vec4(c,1.);}`;
export const LANGIT_PILIHAN = {
  senja: {
    atas: [0.13, 0.17, 0.36],
    tengah: [0.78, 0.42, 0.33],
    bawah: [0.98, 0.62, 0.36],
    surya: [1.5, 0.72, 0.3],
    awanT: [1.05, 0.6, 0.42],
    awanG: [0.3, 0.23, 0.4],
    arahS: [0.62, 0.13, -1],
    kSurya: 1,
    awan: 0.55,
    bintang: 0,
    kabut: [0.62, 0.4, 0.38],
    kKabut: 0.011,
  },
  badai: {
    atas: [0.012, 0.02, 0.06],
    tengah: [0.05, 0.1, 0.26],
    bawah: [0.03, 0.06, 0.17],
    surya: [0.35, 0.75, 1.5],
    awanT: [0.2, 0.42, 0.85],
    awanG: [0.012, 0.022, 0.07],
    arahS: [0.0, 0.55, -1],
    kSurya: 0.5,
    awan: 1.05,
    bintang: 0,
    kabut: [0.03, 0.06, 0.16],
    kKabut: 0.012,
  },
  hampa: {
    atas: [0.004, 0.008, 0.03],
    tengah: [0.02, 0.045, 0.14],
    bawah: [0.05, 0.12, 0.32],
    surya: [0.3, 0.6, 1.3],
    awanT: [0.1, 0.24, 0.6],
    awanG: [0.006, 0.012, 0.045],
    arahS: [0, 0.3, -1],
    kSurya: 0.35,
    awan: 0.35,
    bintang: 1,
    kabut: [0.02, 0.05, 0.15],
    kKabut: 0.004,
  },
};
export class Dunia {
  constructor(pg, { megah = true } = {}) {
    this.pg = pg;
    const S = pg.S;
    this.g = new THREE.Group();
    S.add(this.g);
    const u = (this.uL = {
      t: { value: 0 },
      badai: { value: 0 },
      gunung: { value: 1 },
      bintang: { value: 0 },
      kSurya: { value: 1 },
      awan: { value: 0.5 },
    });
    for (const k of ['atas', 'tengah', 'bawah', 'surya', 'awanT', 'awanG', 'arahS'])
      u[k] = { value: new THREE.Vector3() };
    this.langit = new THREE.Mesh(
      new THREE.SphereGeometry(600, 32, 20),
      new THREE.ShaderMaterial({
        vertexShader:
          'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);gl_Position.z=gl_Position.w*.99999;}',
        fragmentShader: LANGIT,
        uniforms: u,
        side: THREE.BackSide,
        depthWrite: false,
      }),
    );
    this.langit.frustumCulled = false;
    this.langit.renderOrder = -10;
    S.add(this.langit);
    S.fog = new THREE.FogExp2(0x9a6a60, 0.011);
    this.surya = lapisLampu(new THREE.DirectionalLight(0xffb27a, 3.4));
    this.surya.castShadow = true;
    const sc = this.surya.shadow;
    sc.mapSize.set(2048, 2048);
    Object.assign(sc.camera, { left: -9, right: 9, top: 9, bottom: -9, near: 1, far: 60 });
    sc.bias = -0.0006;
    sc.normalBias = 0.02;
    S.add(this.surya, this.surya.target);
    this.hemi = lapisLampu(new THREE.HemisphereLight(0x8f9ee0, 0x7a4c3c, 1.15));
    S.add(this.hemi);
    this.isi = lapisLampu(new THREE.DirectionalLight(0x90b4ff, 0.55));
    S.add(this.isi, this.isi.target);
    this.uSurya = { value: new THREE.Vector3(0.6, 0.4, -0.7) };
    this._lantai();
    this._bangunan();
    this._daun();
    if (megah) this._megah();
    this.pilih('senja');
  }
  pilih(n, n2, w = 0) {
    const a = LANGIT_PILIHAN[n],
      b = LANGIT_PILIHAN[n2] || a,
      c = (x, y) => (Array.isArray(x) ? x.map((v, i) => v + (y[i] - v) * w) : x + (y - x) * w);
    for (const k in this.uL)
      if (k in a) {
        const v = c(a[k], b[k]);
        Array.isArray(v) ? this.uL[k].value.set(...v) : (this.uL[k].value = v);
      }
    this.pg.S.fog.color.setRGB(...c(a.kabut, b.kabut));
    this.pg.S.fog.density = c(a.kKabut, b.kKabut);
    this.kini = n;
    const d = c(a.arahS, b.arahS);
    this.arahS = new THREE.Vector3(...d).normalize();
  }
  cahaya(warna, kuat, hW, hB, hK, arah, isi = 0.55, wIsi = 0x90b4ff) {
    this.surya.color.set(warna);
    this.surya.intensity = kuat;
    this.hemi.color.set(hW);
    this.hemi.groundColor.set(hB);
    this.hemi.intensity = hK;
    this.arahL = new THREE.Vector3(...arah).normalize();
    this.isi.intensity = isi;
    this.isi.color.set(wIsi);
  }
  _lantai() {
    const t = teksturLantai();
    const m = new THREE.MeshStandardMaterial({ roughness: 1, metalness: 0 });
    this.uF = {
      tP: { value: this.pg.pantul.texture },
      tS: { value: t.sifat },
      tW: { value: t.warna },
      tN: { value: t.bentuk },
      tD: { value: serat() },
      mP: { value: this.pg.tMat },
      kP: { value: 1 },
      pijar: { value: new THREE.Vector4(0, 0, 0, 0) },
      wPijar: { value: new THREE.Vector3(0.4, 0.8, 2) },
      ukir: { value: 0 },
      wkt: { value: 0 },
      retakP: { value: new THREE.Vector4(0, 0, 0, 0) },
      wRetak: { value: new THREE.Vector3(0.5, 1, 2.4) },
      cat: { value: new THREE.Vector4(0, 0, 1, 0) },
      wC1: { value: new THREE.Vector3(0.01, 0.02, 0.1) },
      wC2: { value: new THREE.Vector3(0.05, 0.16, 0.75) },
      wC3: { value: new THREE.Vector3(0.35, 0.75, 1.7) },
    };
    m.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, this.uF);
      s.vertexShader = s.vertexShader
        .replace('#include <common>', '#include <common>\nvarying vec3 vW;')
        .replace('#include <fog_vertex>', '#include <fog_vertex>\nvW=(modelMatrix*vec4(position,1.)).xyz;');
      s.fragmentShader = s.fragmentShader
        .replace(
          '#include <common>',
          `#include <common>\nvarying vec3 vW;uniform sampler2D tP,tS,tW,tN,tD;uniform mat4 mP;uniform float kP,ukir,wkt;uniform vec4 pijar,retakP,cat;uniform vec3 wPijar,wRetak,wC1,wC2,wC3;${RISAU}`,
        )
        .replace(
          '#include <map_fragment>',
          `vec3 vv=normalize(cameraPosition-vW);vec2 uq=vW.xz;uq+=vv.xz/max(vv.y,.35)*(texture2D(tS,uq/36.+.5,2.).a-1.)*.024;vec4 sf=texture2D(tS,uq/36.+.5),nb=texture2D(tN,uq/36.+.5),d1=texture2D(tD,uq*.71),d2=texture2D(tD,mat2(.8,.6,-.6,.8)*uq*2.9+nb.a);
      float dj=nb.b*.16+(d1.a-.5)*.014+(d2.b-.5)*.012,nat=smoothstep(.026,.010,dj),bibir=smoothstep(.075,.030,dj)*(1.-nat);diffuseColor.rgb*=texture2D(tW,uq/36.+.5).rgb*(.22+.86*d1.b+.70*d2.b)*(1.+.42*bibir*d1.b);diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.030,.026,.028),vec3(.050,.062,.026),smoothstep(.45,.65,d1.a)),nat*.92);
      vec2 gs=(nb.rg-.5)*2.*1.15+(d1.rg-.5)*1.7+(d2.rg-.5)*1.0;`,
        )
        .replace('#include <normal_fragment_maps>', 'normal=normalize((viewMatrix*vec4(-gs.x,1.,-gs.y,0.)).xyz);')
        .replace(
          '#include <roughnessmap_fragment>',
          'float roughnessFactor=mix(clamp(sf.g+(d2.b-.5)*.25,.1,1.),1.,nat);',
        )
        .replace(
          '#include <opaque_fragment>',
          `vec4 rp=mP*vec4(vW,1.);vec3 nw=inverseTransformDirection(normal,viewMatrix);vec2 rj=nw.xz*(.035+.05*(1.-sf.r));float gl=(texture2D(tD,vW.xz*.55+wkt*.02).a-.5)*.018*sf.r;vec2 ru=rp.xy/rp.w+rj+vec2(gl,gl*.5);vec3 rf=vec3(0.);for(int i=0;i<4;i++)rf+=min(texture2D(tP,ru+vec2(0.,(float(i)-1.5)*.006*(1.4-sf.r))).rgb,vec3(6.));rf*=.25;rf*=mix(.45,1.35,smoothstep(.55,2.,dot(rf,vec3(.3,.5,.2))))*(1.-.8*nat);float fr=.06+.94*pow(1.-clamp(dot(vv,mix(vec3(0,1,0),nw,.35)),0.,1.),4.);outgoingLight*=1.-.30*sf.r;outgoingLight+=rf*fr*mix(.16,1.,sf.r)*kP;
      float dr=length(vW.xz-pijar.xy);float cm=exp(-abs(dr-pijar.z)*1.3)*pijar.w;outgoingLight+=wPijar*sf.b*(cm+ukir)*1.6;
      if(cat.w>0.){vec2 q=vW.xz-cat.xy;float R=length(q);float n=fbm(q*.62+wkt*.25)*1.05+.42*fbm3(q*2.1-wkt*.5)-.12;float m=smoothstep(cat.z,cat.z*.62,R+(n-.55)*cat.z*.9);float T=n*1.15+(1.-R/cat.z)*.80-.42;vec3 w=mix(wC1,wC2,smoothstep(.30,.38,T));w=mix(w,wC3,smoothstep(.60,.67,T));w=mix(w,wC3*2.2+1.2,smoothstep(.95,1.02,T)*step(.6,cat.w));outgoingLight=mix(outgoingLight,w*(.75+.5*sf.r),m*min(1.,cat.w));}
      if(retakP.w>0.){vec2 q=vW.xz-retakP.xy;float R=length(q);if(R<retakP.z*1.15){vec2 vr=vor(q*.95+(d1.rg-.5)*.10+(vec2(d1.a,d2.a)-.5)*.16+R*.04);float g=vr.y-vr.x;float lb=mix(.095,.014,clamp(R/retakP.z,0.,1.));float k=smoothstep(lb,0.,g)*smoothstep(retakP.z*1.1,retakP.z*.7,R+fbm3(q*1.3)*retakP.z*.35);float ln=smoothstep(.040,.0,dj)*smoothstep(retakP.z,retakP.z*.3,R);k=max(k,ln*.55);float hl=smoothstep(lb*3.2,0.,g)*smoothstep(retakP.z,0.,R)*.32;outgoingLight*=1.-k*.85*min(1.,retakP.w*4.);outgoingLight+=wRetak*(k*2.6+hl*.28)*retakP.w;}}
      #include <opaque_fragment>`,
        );
    };
    this.lantai = new THREE.Mesh(new THREE.PlaneGeometry(36, 36).rotateX(-Math.PI / 2), m);
    this.lantai.receiveShadow = true;
    this.g.add(this.lantai);
    this.pg.lantai = this.lantai;
  }
  _bangunan() {
    const r = acak(21),
      bt = [];
    const r2 = acak(77),
      M3 = [0xb7a596, 0xa39c9c, 0xc4ad94, 0x8f8580].map((w) => bahanBatu(w)),
      m = M3[0];
    this.mBatu = m;
    this.mPuing = bahanBatu(0x94867e);
    const alur = {},
      kotak = {},
      cakram = cakramAus();
    let no = 0;
    // alur dan kotak dibuat satu per satu dalam ukuran meter; pengacaknya terpisah supaya letak lama tidak bergeser
    const tambah = (g, p, ry = 0, s = [1, 1, 1], rx = 0, rz = 0, o2 = {}) => {
      no++;
      const geo =
          g === alur
            ? tiangAus(s[0], s[1], no % 97, o2.patah)
            : g === kotak
              ? balokAus(...s, no % 89, o2.jenis ?? 2)
              : g,
        o = new THREE.Mesh(geo, o2.m ?? M3[Math.floor(r2() * 3.99)]);
      o.position.set(...p);
      o.rotation.set(rx, ry, rz);
      if (geo === g) o.scale.set(...s);
      o.castShadow = o.receiveShadow = true;
      this.g.add(o);
      return o;
    };
    // dua lingkar tiang, sebagian patah
    for (const [R, n, h0, off] of [
      [13.2, 14, 6.4, 0.12],
      [19.5, 18, 8.5, 0.3],
    ])
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2 + off,
          x = Math.sin(a) * R,
          z = Math.cos(a) * R;
        if (Math.abs(Math.sin(a)) < 0.2) continue;
        const ph = r() < 0.42,
          h = ph ? h0 * (0.25 + r() * 0.45) : h0;
        tambah(kotak, [x, 0.18, z], a, [1.7, 0.36, 1.7]);
        tambah(cakram, [x, 0.52, z]);
        tambah(alur, [x, 0.68 + h / 2, z], r() * 6, [1, h, 1], 0, 0, { patah: ph });
        if (!ph) {
          tambah(cakram, [x, 0.7 + h, z], 0, [1.05, 1, 1.05]);
          tambah(kotak, [x, 1.02 + h, z], a, [1.7, 0.34, 1.7]);
          if (r() < 0.7)
            tambah(kotak, [Math.sin(a + Math.PI / n) * R, 1.4 + h, Math.cos(a + Math.PI / n) * R], a + Math.PI / n, [
              ((2 * Math.PI * R) / n) * 1.02,
              0.7,
              1.15,
            ]);
        } else {
          tambah(
            alur,
            [x + r() * 2 - 1, 0.46, z + r() * 2.6 - 1.3],
            r() * 3,
            [0.95, 1.6 + r(), 0.95],
            Math.PI / 2,
            r() * 3,
            { patah: true },
          );
          for (let q = 0; q < 4; q++)
            tambah(
              new THREE.DodecahedronGeometry(0.18 + r() * 0.35),
              [x + r() * 3 - 1.5, 0.15, z + r() * 3 - 1.5],
              r() * 6,
            );
        }
      }
    // gerbang jauh dengan lingkaran terbuka, di dua ujung
    for (const s of [-1, 1]) {
      const z = s * 27;
      for (const x of [-4.4, 4.4]) {
        tambah(kotak, [x, 5.2, z], 0, [2.1, 10.4, 2.1]);
        tambah(kotak, [x, 0.5, z], 0, [2.9, 1, 2.9]);
        tambah(kotak, [x, 10.6, z], 0, [2.7, 0.6, 2.7]);
      }
      const c = new THREE.TorusGeometry(4.6, 0.55, 8, 48, Math.PI * 1.62);
      const o = tambah(c, [0, 11.4, z], 0);
      o.rotation.z = -0.36;
      tambah(kotak, [0, 10.95, z], 0, [8.8, 0.7, 1.4]);
    }
    // anak tangga pinggir dan jembatan ke cakrawala
    for (let i = 0; i < 4; i++)
      tambah(new THREE.TorusGeometry(16.6 + i * 0.9, 0.42, 4, 72).rotateX(Math.PI / 2).rotateY(0.1), [
        0,
        -0.05 + i * 0.16,
        0,
      ]);
    for (const s of [-1, 1]) tambah(kotak, [0, -0.4, s * 70], 0, [9.5, 0.8, 92], 0, 0, { jenis: 3 });
    for (const s of [-1, 1])
      for (let i = 0; i < 9; i++)
        for (const x of [-4.6, 4.6]) tambah(kotak, [x, 0.9, s * (32 + i * 8)], 0, [0.7, 2.4 + (i % 2) * 0.9, 0.7]);
    // lapis tengah: tembok reruntuhan berlubang lengkung di luar lingkar tiang, sedikit berkabut supaya terpisah dari tiang yang dekat
    const mt = [bahanBatu(0xa8968a, 0.2), bahanBatu(0x988c8e, 0.26)];
    for (let i = 0; i < 14; i++) {
      const a = ((i + 0.5) / 14) * 6.2832,
        sa = Math.sin(a);
      if (Math.abs(sa) < 0.3) continue;
      const R = 23.2 + r2() * 2.4,
        o = new THREE.Mesh(tembok(6.4 + r2() * 2.6, 3.4 + r2() * 3.6, r2, 2 + (i % 2)), mt[i % 2]);
      o.position.set(sa * R, -0.2, Math.cos(a) * R);
      o.rotation.y = a + (r2() - 0.5) * 0.25;
      o.receiveShadow = true;
      this.g.add(o);
    }
    // pecahan batu kecil di kaki tiang dan tangga
    const pk = new THREE.DodecahedronGeometry(1, 0),
      bp = pk.attributes.position;
    for (let i = 0; i < bp.count; i++) {
      const k = 0.72 + 0.5 * ns(bp.getX(i) * 3 + 7, bp.getY(i) * 3 + bp.getZ(i) * 5);
      bp.setXYZ(i, bp.getX(i) * k * 1.25, bp.getY(i) * k * 0.72, bp.getZ(i) * k);
    }
    pk.computeVertexNormals();
    const PK = new THREE.InstancedMesh(pk, this.mPuing, 150),
      mk = new THREE.Matrix4(),
      qk = new THREE.Quaternion();
    for (let i = 0; i < 150; i++) {
      const a = ((Math.floor(r2() * 14) + 0.5 * (r2() - 0.5)) / 14) * 6.2832 + 0.12,
        R = 11.0 + r2() * r2() * 6.5,
        b = 0.05 + Math.pow(r2(), 3) * 0.3;
      mk.compose(
        new THREE.Vector3(Math.sin(a) * R + (r2() - 0.5) * 1.4, b * 0.35, Math.cos(a) * R + (r2() - 0.5) * 1.4),
        qk.setFromEuler(new THREE.Euler(r2() * 0.6, r2() * 6, r2() * 0.6)),
        new THREE.Vector3(b, b, b),
      );
      PK.setMatrixAt(i, mk);
    }
    PK.castShadow = PK.receiveShadow = true;
    this.g.add(PK);
    // lentera hangat
    this.lentera = [];
    const bara = new THREE.MeshBasicMaterial({ color: new THREE.Color(5, 2.1, 0.6) });
    this.mBara = bara;
    for (const [x, z] of [
      [-7.4, -5.5],
      [7.4, -5.5],
      [-7.4, 6],
      [7.4, 6],
    ]) {
      tambah(kotak, [x, 0.16, z], 0, [0.8, 0.32, 0.8]);
      tambah(alur, [x, 0.85, z], 0, [0.36, 1.2, 0.36]);
      tambah(cakram, [x, 1.52, z], 0, [0.55, 0.5, 0.55]);
      const o = new THREE.Mesh(new THREE.OctahedronGeometry(0.17), bara);
      o.position.set(x, 1.92, z);
      o.scale.y = 1.6;
      this.g.add(o);
      for (const q of [0, 1, 2, 3]) {
        tambah(
          kotak,
          [x + Math.cos(q * 1.571 + 0.785) * 0.25, 1.95, z + Math.sin(q * 1.571 + 0.785) * 0.25],
          0,
          [0.04, 0.75, 0.04],
        );
      }
      tambah(new THREE.ConeGeometry(0.42, 0.32, 4), [x, 2.48, z], 0.785);
      const l = lapisLampu(new THREE.PointLight(0xff9a4a, 9, 9, 1.8));
      l.position.set(x, 1.95, z);
      this.lentera.push(l);
      this.pg.S.add(l);
    }
    // rumpun bunga putih kecil di pinggir
    const bg = new THREE.BufferGeometry(),
      vv = [],
      nn = [];
    for (let k = 0; k < 5; k++) {
      const a = (k / 5) * Math.PI * 2,
        b = a + 0.55,
        c = a - 0.55;
      vv.push(
        0,
        0.0,
        0,
        Math.cos(c) * 0.045,
        0.012,
        Math.sin(c) * 0.045,
        Math.cos(a) * 0.085,
        0.02,
        Math.sin(a) * 0.085,
        0,
        0,
        0,
        Math.cos(a) * 0.085,
        0.02,
        Math.sin(a) * 0.085,
        Math.cos(b) * 0.045,
        0.012,
        Math.sin(b) * 0.045,
      );
      for (let q = 0; q < 6; q++) nn.push(0, 1, 0);
    }
    bg.setAttribute('position', new THREE.Float32BufferAttribute(vv, 3));
    bg.setAttribute('normal', new THREE.Float32BufferAttribute(nn, 3));
    const bn = new THREE.InstancedMesh(
      bg,
      new THREE.MeshStandardMaterial({
        color: 0xf6f0ff,
        emissive: 0x8a93c8,
        emissiveIntensity: 0.35,
        side: THREE.DoubleSide,
        roughness: 0.8,
      }),
      420,
    );
    const M = new THREE.Matrix4(),
      q = new THREE.Quaternion(),
      e = new THREE.Euler();
    for (let i = 0; i < 420; i++) {
      const c = Math.floor(r() * 13),
        a = (c / 13) * 6.283 + kisi[c] * 0.5 + (r() - 0.5) * 0.34,
        R = 5.4 + kisi[c + 50] * 7 + (r() - 0.5) * 2.2;
      e.set((r() - 0.5) * 0.9, r() * 6, (r() - 0.5) * 0.9);
      const s = 0.7 + r() * 0.9;
      M.compose(
        new THREE.Vector3(Math.sin(a) * R, 0.03 + r() * 0.1, Math.cos(a) * R),
        q.setFromEuler(e),
        new THREE.Vector3(s, s, s),
      );
      bn.setMatrixAt(i, M);
    }
    bn.receiveShadow = true;
    this.bunga = bn;
    this.g.add(bn);
    // perdu daun gugur: gumpalan bidang kecil yang menghadap ke luar
    const dp = new THREE.ShapeGeometry(
      new THREE.Shape(
        [
          [-0.2, 0],
          [-0.09, -0.085],
          [0.05, -0.09],
          [0.21, 0.0],
          [0.05, 0.09],
          [-0.09, 0.085],
        ].map((q) => new THREE.Vector2(...q)),
      ),
    );
    {
      const p = dp.attributes.position;
      for (let i = 0; i < p.count; i++) p.setZ(i, Math.abs(p.getY(i)) * 0.35);
      dp.computeVertexNormals();
    }
    const pd = new THREE.InstancedMesh(
      dp,
      new THREE.MeshStandardMaterial({ color: 0xffffff, side: THREE.DoubleSide, roughness: 0.95 }),
      2600,
    );
    const wn = [0xb5451f, 0xd8792c, 0x8c2f1e, 0xe0a040, 0x6d4a26].map((x) => new THREE.Color(x));
    let id = 0;
    for (let b = 0; b < 26; b++) {
      const a = (b / 26) * 6.283 + kisi[b + 90] * 0.3,
        R = 11.4 + kisi[b + 120] * 3.6,
        bx = Math.sin(a) * R,
        bz = Math.cos(a) * R,
        br = 0.55 + kisi[b + 150] * 0.9;
      if (Math.abs(bx) < 3.6) continue;
      for (let i = 0; i < 112 && id < 2600; i++) {
        const u = r() * 2 - 1,
          f = r() * 6.283,
          q2 = Math.sqrt(1 - u * u);
        const n = new THREE.Vector3(q2 * Math.cos(f), Math.abs(u) * 0.75, q2 * Math.sin(f)),
          rr = br * (0.72 + r() * 0.34);
        const pp = new THREE.Vector3(bx, 0.1, bz).addScaledVector(n, rr);
        q.setFromUnitVectors(
          new THREE.Vector3(0, 0, 1),
          n
            .clone()
            .add(new THREE.Vector3(r() - 0.5, r() - 0.5, r() - 0.5))
            .normalize(),
        );
        const s = 0.7 + r() * 0.8;
        M.compose(pp, q, new THREE.Vector3(s, s, s));
        pd.setMatrixAt(id, M);
        pd.setColorAt(id, wn[Math.floor(r() * 5)].clone().multiplyScalar(0.55 + 0.6 * n.y + r() * 0.2));
        id++;
      }
    }
    pd.count = id;
    pd.castShadow = pd.receiveShadow = true;
    this.perdu = pd;
    this.g.add(pd);
    // sorot cahaya: bidang tegak sepanjang arah surya yang selalu menghadap kamera. Alfanya tidak ikut dijumlah, karena alfa mengatur kuat buram gerak
    const n7 = 9,
      sa = new Float32Array(n7 * 4);
    for (let i = 0; i < n7; i++) {
      const a = 2.2 + i * 0.7 + r2() * 0.4,
        R = 4.5 + r2() * 8;
      sa.set([Math.sin(a) * R, Math.cos(a) * R, 0.45 + r2() * 1.1, r2() * 9], i * 4);
    }
    const sg = new THREE.InstancedBufferGeometry().copy(new THREE.PlaneGeometry(2, 1));
    sg.instanceCount = n7;
    sg.setAttribute('a', new THREE.InstancedBufferAttribute(sa, 4));
    const sm2 = (this.mSorot = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.CustomBlending,
      blendSrc: THREE.OneFactor,
      blendDst: THREE.OneFactor,
      blendSrcAlpha: THREE.ZeroFactor,
      blendDstAlpha: THREE.OneFactor,
      uniforms: {
        w: { value: new THREE.Vector3(1, 0.6, 0.35) },
        k: { value: 0.16 },
        t: this.uL.t,
        tD: { value: serat() },
        srya: this.uSurya,
      },
      vertexShader:
        'attribute vec4 a;uniform vec3 srya;varying vec2 u;varying float s,f;void main(){u=uv;s=a.w;vec3 b=vec3(a.x,0.,a.y),x=normalize(vec3(srya.x,max(srya.y,.5),srya.z)),c=b+x*uv.y*13.;vec3 sd=normalize(cross(x,c-cameraPosition));f=smoothstep(2.5,7.,distance(c,cameraPosition));gl_Position=projectionMatrix*viewMatrix*vec4(c+sd*position.x*a.z*(1.+uv.y*.7),1.);}',
      fragmentShader:
        'varying vec2 u;varying float s,f;uniform vec3 w;uniform float k,t;uniform sampler2D tD;void main(){float x=abs(u.x*2.-1.),a=(1.-x*x);a*=a*smoothstep(0.,.10,u.y)*smoothstep(1.,.35,u.y);float n=texture2D(tD,vec2(u.x*.22+s,u.y*.10-t*.008)).a;gl_FragColor=vec4(w*a*k*f*.85*smoothstep(.10,.95,n),1.);}',
    }));
    const so = new THREE.Mesh(sg, sm2);
    so.frustumCulled = false;
    this.sorot = [so];
    this.g.add(so);
  }
  // daun, bayangannya di lantai, debu, burung, dan bentuk buram dekat lensa. b.z>.32 = daun yang rebah di lantai sampai ada hembusan
  _daun() {
    const n = 1200,
      g = new THREE.PlaneGeometry(0.085, 0.155, 2, 3),
      p = g.attributes.position;
    for (let i = 0; i < p.count; i++) p.setZ(i, Math.abs(p.getX(i)) * 0.45 + (Math.abs(p.getY(i)) > 0.05 ? 0.022 : 0));
    const inst = (g, n, isi) => {
        const G = new THREE.InstancedBufferGeometry();
        G.index = g.index;
        G.attributes = { ...g.attributes };
        const a = new Float32Array(n * 4),
          b = new Float32Array(n * 3);
        for (let i = 0; i < n; i++) isi(i, a, b);
        G.setAttribute('a', new THREE.InstancedBufferAttribute(a, 4));
        G.setAttribute('b', new THREE.InstancedBufferAttribute(b, 3));
        G.instanceCount = n;
        return G;
      },
      r = acak(5);
    const ig = inst(g, n, (i, a, b) => {
      let x = (r() - 0.5) * 24,
        z = (r() - 0.5) * 24;
      b.set([r(), r(), r()], i * 3);
      if (b[i * 3 + 2] > 0.32 && r() < 0.62) {
        const c = Math.floor(r() * 26),
          q = r() * 6.283,
          R = r() * (0.6 + kisi[c + 400] * 1.7),
          w = (c / 26) * 6.283,
          jj = 4.2 + kisi[c + 300] * 7.6;
        x = Math.sin(w) * jj + Math.cos(q) * R;
        z = Math.cos(w) * jj + Math.sin(q) * R;
      }
      a.set([x, r() * 7, z, r()], i * 4);
    });
    this.hb = [];
    this.uD = {
      t: { value: 0 },
      hembus: { value: new THREE.Vector4(0, 0, 0, -1) },
      hb: { value: [new THREE.Vector4(0, 0, 0, -1), new THREE.Vector4(0, 0, 0, -1)] },
      w1: { value: new THREE.Color(0x9c2f1c) },
      w2: { value: new THREE.Color(0xe08a34) },
      cah: { value: 1 },
      angin: { value: new THREE.Vector3(1.1, -0.42, 0.55) },
      srya: this.uSurya,
    };
    const TIUP =
      'uniform float t;uniform vec4 hembus,hb[2];float tiup(inout vec3 p,vec4 h,vec4 a,vec3 b,float r){float um=t-h.w;if(h.w<0.||um<=0.)return 0.;vec2 q=p.xz-h.xy;float R=length(q)+.4;um=max(0.,um-R*.035);float k=h.z*exp(-R*.16)*(1.-exp(-um*3.2));p.xz+=q/R*k*(1.6+b.x*1.8);p.y+=k*r*(1.2+b.y*2.6)*exp(-um*.55)*min(1.,um*3.);p.xz+=min(r,1.)*vec2(sin(um*2.+a.w*20.),cos(um*1.7+a.w*9.))*k*.3;return k;}';
    const DV = `attribute vec4 a;attribute vec3 b;uniform vec3 angin,srya;varying float v,l;varying vec2 uvd;${TIUP}void main(){bool rb=b.z>.32;vec3 p=a.xyz+angin*t*(.55+b.x*.9);p.x+=sin(t*1.7+a.w*40.)*.35;p.z+=cos(t*1.3+a.w*31.)*.35;p.x=mod(p.x+12.,24.)-12.;p.z=mod(p.z+12.,24.)-12.;p.y=mod(p.y,7.);
      // hembusan kecil yang berjalan: daun rebah terseret sebentar, bergantian
      float gs=0.;if(rb){p=vec3(a.x,.018+b.y*.02,a.z);gs=smoothstep(.72,1.,sin(t*.9-dot(a.xz,vec2(.32,.18))+a.w*.7));p.xz+=angin.xz*gs*.22*(.4+b.x);p.y+=gs*.05*b.x;}
      float r=rb?step(.62,b.x):.6;float k=tiup(p,hembus,a,b,r)+tiup(p,hb[0],a,b,r)+tiup(p,hb[1],a,b,r);bool dm=rb&&k<.02;
      float w=dm?a.w*30.+gs*.8:t*(2.+b.y*3.)+a.w*30.,e=dm?1.38+gs*.25*sin(t*9.+a.w*40.)+(b.x-.5)*.3:w*.7,c=cos(w),s=sin(w);vec3 q=position*(.8+b.y*.8)*(rb?1.4:1.);q.xy=mat2(c,s,-s,c)*q.xy;float ce=cos(e),se=sin(e);q.yz=mat2(ce,se,-se,ce)*q.yz;uvd=uv*2.-1.;q*=smoothstep(.7,1.8,distance(p,cameraPosition));v=b.y;l=dm?.62+.38*b.x:.55+.45*abs(ce);vec3 P=p+q;P.y=max(P.y,.006);
      #ifdef BAYANG
      l=.55*smoothstep(3.2,.0,P.y)*step(length(P.xz),16.)*step(0.,cameraPosition.y);P.xz-=srya.xz/max(srya.y,.2)*(P.y+.012);P.y=.009;if(l<.01)P=vec3(0.,-9.,0.);
      #endif
      gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);}`,
      DF =
        'uniform vec3 w1,w2;uniform float cah;varying float v,l;varying vec2 uvd;void main(){float x=abs(uvd.x);if(x>(1.-uvd.y*uvd.y)*(.95-.35*uvd.y))discard;\n#ifdef BAYANG\ngl_FragColor=vec4(0.,0.,.01,l);\n#else\nfloat ur=smoothstep(.0,.09,x)*.25+.75;ur*=.86+.14*step(.35,fract(uvd.y*3.2-x*1.6));gl_FragColor=vec4(mix(w1,w2,v)*l*cah*ur*(uvd.x>0.?1.:.78),1.);\n#endif\n}';
    const bd = (ex) =>
      new THREE.ShaderMaterial({
        side: THREE.DoubleSide,
        uniforms: this.uD,
        vertexShader: DV,
        fragmentShader: DF,
        ...ex,
      });
    this.daun = new THREE.Mesh(ig, bd({}));
    const by = new THREE.Mesh(
      ig,
      bd({
        transparent: true,
        depthWrite: false,
        defines: { BAYANG: 1 },
        polygonOffset: true,
        polygonOffsetFactor: -2,
        polygonOffsetUnits: -2,
      }),
    );
    by.renderOrder = -1;
    // debu: butir melayang di udara, dan gumpal tipis di lantai yang naik saat ada hembusan
    const dg = inst(new THREE.PlaneGeometry(1, 1), 300, (i, a, b) => {
      a.set([(r() - 0.5) * 20, r() * 5, (r() - 0.5) * 20, r()], i * 4);
      b.set([r(), r(), i < 70 ? 1 : 0], i * 3);
    });
    const uB = (this.uB = { ...this.uD, surya: this.uL.surya, tengah: this.uL.tengah });
    const db = new THREE.Mesh(
      dg,
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        uniforms: uB,
        vertexShader: `attribute vec4 a;attribute vec3 b;varying vec2 u;varying float k,g;${TIUP}void main(){u=uv*2.-1.;g=b.z;vec3 p=a.xyz;float s,kk;if(b.z<.5){p+=vec3(.22,.06,.12)*t*(.4+b.x)+vec3(sin(t*.8+a.w*40.),sin(t*.6+a.w*70.),cos(t*.7+a.w*50.))*.18;p.xz=mod(p.xz+10.,20.)-10.;p.y=mod(p.y,5.);kk=tiup(p,hembus,a,b,1.)+tiup(p,hb[0],a,b,1.)+tiup(p,hb[1],a,b,1.);s=.012+.022*b.y*b.y;k=(.35+.65*pow(.5+.5*sin(t*(1.+b.x*2.)+a.w*60.),3.));}
      else{p.y=.10;kk=tiup(p,hembus,a,b,.16)+tiup(p,hb[0],a,b,.16)+tiup(p,hb[1],a,b,.16);float u1=max(max(t-hembus.w,0.)*step(0.,hembus.w)*step(t,hembus.w+3.),max(max(t-hb[0].w,0.)*step(0.,hb[0].w)*step(t,hb[0].w+3.),max(t-hb[1].w,0.)*step(0.,hb[1].w)*step(t,hb[1].w+3.)));s=.35+.5*b.x+u1*.5;k=min(1.,kk*.7)*exp(-u1*1.3)*.30;}
      vec4 q=viewMatrix*vec4(p,1.);k*=smoothstep(.5,2.,-q.z);if(k<.004)s=0.;q.xy+=position.xy*s;gl_Position=projectionMatrix*q;}`,
        fragmentShader:
          'varying vec2 u;varying float k,g;uniform vec3 surya,tengah;uniform float cah;void main(){float d=dot(u,u);if(d>1.)discard;float a=(1.-d);a*=a;gl_FragColor=g>.5?vec4((tengah*.9+vec3(.16,.14,.13))*(.4+.6*cah),a*k):vec4(surya*1.5+tengah*.4,a*k*.85);}',
      }),
    );
    // kawanan burung jauh: dua sayap yang mengepak, terbang melingkar lebar
    const bu = new THREE.BufferGeometry();
    bu.setAttribute(
      'position',
      new THREE.Float32BufferAttribute(
        [0, 0, 0.32, 1, 0.0, -0.18, 0, 0, -0.22, 0, 0, 0.32, 0, 0, -0.22, -1, 0, -0.18],
        3,
      ),
    );
    const bg = inst(bu, 26, (i, a, b) => {
      const c = i % 3;
      a.set([c * 2.1 + (r() - 0.5) * 0.34, 13 + c * 5 + r() * 4, 58 + c * 16 + (r() - 0.5) * 13, r()], i * 4);
      b.set([r(), r(), c], i * 3);
    });
    const bb = (this.burung = new THREE.Mesh(
      bg,
      new THREE.ShaderMaterial({
        side: THREE.DoubleSide,
        uniforms: { ...uB, atas: this.uL.atas },
        vertexShader:
          'attribute vec4 a;attribute vec3 b;uniform float t;void main(){float w=a.x+t*(.028+.006*b.z)*(b.z==1.?-1.:1.);vec3 q=position*(1.0+.6*b.x);float kp=sin(t*(7.+b.y*3.)+a.w*40.)*smoothstep(-.4,.5,sin(t*.9+a.w*20.));q.y+=abs(position.x)*(.12+.55*kp);float s=b.z==1.?-1.:1.,c=cos(w),e=sin(w);vec3 f=vec3(c,0.,-e)*s,sd=vec3(e,0.,c);gl_Position=projectionMatrix*viewMatrix*vec4(vec3(e,0.,c)*a.z+vec3(0.,a.y+sin(t*.5+a.w*9.)*1.2,0.)+f*q.z+sd*q.x+vec3(0.,q.y,0.),1.);}',
        fragmentShader: 'uniform vec3 atas,tengah;void main(){gl_FragColor=vec4(mix(atas,tengah,.30)*.55,1.);}',
      }),
    ));
    // dekat lensa: satu daun buram tiap 48 frame lewat di pojok, dan ranting gelap yang bergeser mengikuti arah kamera
    const lg = new THREE.InstancedBufferGeometry().copy(new THREE.PlaneGeometry(2, 2));
    lg.instanceCount = 3;
    lg.setAttribute('no', new THREE.InstancedBufferAttribute(new Float32Array([0, 1, 2]), 1));
    const uK = (this.uK = {
      letak: { value: [new THREE.Vector4(), new THREE.Vector4(), new THREE.Vector4()] },
      putar: { value: new THREE.Vector3() },
      w1: this.uD.w1,
      w2: this.uD.w2,
      cah: this.uD.cah,
      tengah: this.uL.tengah,
      rs: { value: 1 },
    });
    const ln = (this.lensa = new THREE.Mesh(
      lg,
      new THREE.ShaderMaterial({
        transparent: true,
        depthTest: false,
        depthWrite: false,
        blending: THREE.CustomBlending,
        blendSrc: THREE.SrcAlphaFactor,
        blendDst: THREE.OneMinusSrcAlphaFactor,
        blendSrcAlpha: THREE.ZeroFactor,
        blendDstAlpha: THREE.OneFactor,
        uniforms: uK,
        vertexShader:
          'attribute float no;uniform vec4 letak[3];uniform vec3 putar;uniform float rs;varying vec2 u;varying float n,k;void main(){int i=int(no);vec4 l=letak[i];u=position.xy;n=no;k=l.w;float a=no<.5?putar.x:no<1.5?putar.y:putar.z,c=cos(a),s=sin(a);vec2 q=mat2(c,s,-s,c)*(position.xy*l.z);gl_Position=l.w<.01||cameraPosition.y<0.?vec4(9.,9.,9.,1.):vec4(l.xy+q*vec2(1./rs,1.),0.,1.);}',
        fragmentShader:
          'varying vec2 u;varying float n,k;uniform vec3 w1,w2,tengah;uniform float cah;float dn(vec2 p,vec2 c,float a,float s,float b){p-=c;float x=cos(a),y=sin(a);p=mat2(x,-y,y,x)*p/s;return smoothstep(b,-b,abs(p.x)-(1.-p.y*p.y)*.42)*step(abs(p.y),1.);}void main(){float a;vec3 w;if(n<.5){a=dn(u,vec2(0.),.3,.92,.26);w=(mix(w1,w2,.30)*.26+tengah*.05)*cah*(.45+.6*smoothstep(-.4,.5,u.x));}else{float b=.15;float cb=.10*sin(u.x*2.4+n);a=smoothstep(.10,-.04,abs(u.y-cb)-.02)*smoothstep(1.,.75,abs(u.x));for(int i=0;i<6;i++){float f=float(i),x=-.72+f*.29;a=max(a,dn(u,vec2(x,.10*sin(x*2.4+n)+(mod(f,2.)*2.-1.)*.24),(mod(f,2.)*2.-1.)*-.55+f*.13,.34,b));}w=(w1*.05+tengah*.03)*cah;}gl_FragColor=vec4(w,a*k);if(a*k<.004)discard;}',
      }),
    ));
    ln.renderOrder = 90;
    ln.layers.set(EFEK);
    for (const o of [this.daun, by, db, bb, ln]) {
      o.frustumCulled = false;
      this.g.add(o);
    }
    this.bayangDaun = by;
    this.debu = db;
  }
  // hembusan tambahan dari adegan: boleh dipanggil sekali saat menyusun atau berulang tiap gambar dengan t0 yang sama
  hembus(t0, pos, kuat = 2) {
    if (!this.hb.some((h) => Math.abs(h.w - t0) < 1e-3))
      this.hb.push(new THREE.Vector4(pos.x ?? pos[0], pos.z ?? pos[2] ?? pos[1], kuat, t0));
  }
  _hidup(t) {
    const ada = this.hb.filter((h) => h.w <= t).sort((a, b) => b.w - a.w);
    this.uD.hb.value.forEach((v, i) => (ada[i] ? v.copy(ada[i]) : v.set(0, 0, 0, -1)));
    const K = this.pg.kam,
      U = this.uK,
      d = new THREE.Vector3(0, 0, -1).applyQuaternion(K.quaternion),
      yw = Math.atan2(d.x, d.z);
    U.rs.value = this.pg.w / this.pg.h;
    const i = Math.floor((t + 0.55) / 1.6),
      e = (t + 0.55 - i * 1.6 - kisi[i + 700] * 0.1) / (0.22 + 0.1 * kisi[i + 720]),
      s = kisi[i + 740] < 0.5 ? -1 : 1,
      y = kisi[i + 760] < 0.55 ? -1 : 1;
    // lewat memotong pojok, tidak pernah menutup tengah layar
    const u = e * 2 - 1;
    U.letak.value[0].set(
      s * (1.02 - 0.3 * (1 - u * u) + 0.1 * u),
      y * (1.0 - 0.25 * (1 - u * u)) + u * 0.75 * (kisi[i + 780] < 0.5 ? -1 : 1),
      0.4 + 0.16 * kisi[i + 800],
      e > 0 && e < 1 ? 0.86 * Math.min(1, (1 - Math.abs(u)) * 5) : 0,
    );
    U.putar.value.set(i * 2.1 + e * 1.5, 0.35 + Math.sin(t * 0.8) * 0.03, 2.75 + Math.sin(t * 0.7 + 2) * 0.03);
    const jr = Math.max(0, 1 - Math.abs(d.y) * 2.2) * (K.fov > 30 ? 1 : 0),
      g1 = Math.sin(yw * 1.7 + K.position.x * 0.1 + 0.6),
      g2 = Math.sin(yw * 1.3 - K.position.z * 0.1 + 2.4);
    U.letak.value[1].set(
      -1.02 - 0.25 * g1,
      1.02 + 0.05 * Math.sin(t * 0.6),
      0.5,
      jr * 0.92 * Math.max(0, Math.min(1, (0.75 - g1) * 3)),
    );
    U.letak.value[2].set(1.04 + 0.25 * g2, -1.06, 0.42, jr * 0.9 * Math.max(0, Math.min(1, (0.55 - g2) * 3)));
    this.bayangDaun.visible = this.daun.visible;
  }
  // yang membuat tempatnya terasa raksasa: cincin langit yang patah, menara di kejauhan, pulau batu melayang, dan panji panjang di antara tiang
  _megah() {
    const r = acak(63),
      u = this.uL,
      J = new THREE.Group();
    this.jauh = J;
    this.g.add(J);
    this.uJ = { kabut: { value: 0.42 }, pijar: { value: 0 }, wPijar: { value: new THREE.Vector3(1.4, 0.8, 0.35) } };
    const mj = (kab, pulau = 0) =>
      new THREE.ShaderMaterial({
        uniforms: { ...u, ...this.uJ, kab: { value: kab }, pulau: { value: pulau } },
        vertexShader:
          'varying vec3 n,w,q;void main(){q=position;mat4 m=modelMatrix;\n#ifdef USE_INSTANCING\nm=modelMatrix*instanceMatrix;\n#endif\nn=normalize(mat3(m)*normal);vec4 p=m*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}',
        fragmentShader: `varying vec3 n,w,q;uniform vec3 atas,tengah,bawah,surya,arahS,wPijar;uniform float kSurya,kab,pijar,badai,pulau;${RISAU}void main(){vec3 nn=normalize(n),v=normalize(cameraPosition-w);vec3 L=normalize(arahS+vec3(0.,.25,0.));float b=fbm(vec2(w.x*.11+w.z*.13,w.y*.16))*.6+fbm3(vec2(w.x+w.z,w.y)*.5)*.4;float l=max(0.,dot(nn,L));float tp=pow(1.-abs(dot(nn,v)),2.5)*max(0.,dot(-v,normalize(arahS)))*1.4;vec3 dasar=mix(atas,tengah,.45)*(.30+.35*b)+vec3(.012,.012,.02);if(pulau>.5){float la=smoothstep(.22,.78,ns(vec2(w.y*1.05+b*4.,(w.x+w.z)*.10))*.62+ns(vec2(w.y*.30,(w.x-w.z)*.85))*.38);dasar*=mix(.35,1.35,la)*mix(1.,.55,smoothstep(.2,-.7,nn.y));l*=mix(.2,1.3,la);tp*=.4;dasar=mix(dasar,vec3(.17,.13,.05)*(.5+b)+tengah*.10,smoothstep(.55,.8,nn.y));}else if(abs(nn.y)<.5){vec3 tt=normalize(vec3(nn.z,0.,-nn.x));float sb=dot(w,tt)/2.3,ly=w.y/3.6;vec2 q=vec2(fract(sb)-.5,fract(ly));float lk=smoothstep(.20,.17,abs(q.x))*smoothstep(.16,.20,q.y)*(1.-smoothstep(.62,.68,q.y+q.x*q.x*4.));lk*=step(.28,h21(floor(vec2(sb,ly))));float bb=smoothstep(.10,.05,abs(q.y-.02));dasar*=(1.-.62*lk)*(1.+.5*bb)*(.75+.5*b);l*=1.-.8*lk;}
vec3 c=dasar*(.75+.35*max(0.,nn.y))+surya*kSurya*(l*.34*(.5+b)+tp*.5);float y=clamp(w.y/90.,0.,1.);vec3 ud=mix(mix(bawah,tengah,.55),mix(tengah,atas,.6),smoothstep(0.,.6,y));c=mix(c,ud,kab*(1.-.35*y));c+=wPijar*pijar*smoothstep(.60,.75,b)*.9;gl_FragColor=vec4(c,1.);}`,
      });
    const tb = (g, p, rt, m) => {
      const o = new THREE.Mesh(g, m);
      o.position.set(...p);
      o.rotation.set(...rt);
      J.add(o);
      return o;
    };
    // cincin langit patah: tiga lapis balok melengkung yang tidak penuh
    const cincin = (R, td, l, a0, a1) => {
      const sh = new THREE.Shape(),
        n = 90;
      for (let i = 0; i <= n; i++) {
        const a = a0 + ((a1 - a0) * i) / n,
          k = R + (i % 6 < 3 ? td * 0.1 : 0);
        sh[i ? 'lineTo' : 'moveTo'](Math.cos(a) * k, Math.sin(a) * k);
      }
      for (let i = n; i >= 0; i--) {
        const a = a0 + ((a1 - a0) * i) / n,
          k = R - td + (i % 10 < 2 ? td * 0.16 : 0);
        sh.lineTo(Math.cos(a) * k, Math.sin(a) * k);
      }
      return new THREE.ExtrudeGeometry(sh, {
        depth: l,
        bevelEnabled: true,
        bevelSize: 0.5,
        bevelThickness: 0.5,
        bevelSegments: 1,
      });
    };
    this.cl = [];
    for (const s of [-1, 1]) {
      const m1 = mj(0.34),
        m2 = mj(0.46);
      this.cl.push(
        tb(cincin(62, 7, 6, -0.25, 3.72), [s * 14, 16, s * 165], [0, s > 0 ? Math.PI : 0, s * 0.16], m1),
        tb(cincin(49, 2.6, 4, 0.35, 5.2), [s * 14, 16, s * 168], [0, s > 0 ? Math.PI : 0, 0], m2),
      );
      for (let i = 0; i < 11; i++) {
        const x = (i - 5) * 24 + (r() - 0.5) * 14,
          z = s * (105 + r() * 85),
          h = 22 + r() * 46,
          m = mj(0.28 + Math.abs(z) * 0.0014);
        const w = 3 + r() * 4;
        tb(new THREE.CylinderGeometry(w * 0.62, w, h, 8), [x, h / 2 - 14, z], [0, r() * 3, 0], m);
        tb(new THREE.CylinderGeometry(w * 0.95, w * 0.7, 2.2, 8), [x, h - 14, z], [0, r() * 3, 0], m);
        if (r() < 0.65) tb(new THREE.ConeGeometry(w * 0.72, h * 0.42, 8), [x, h - 13 + h * 0.21, z], [0, 0, 0], m);
        if (r() < 0.5)
          tb(new THREE.BoxGeometry(24, 2.4, 2.2), [x + 12, h * 0.62 - 14, z], [0, 0, (r() - 0.5) * 0.12], m);
      }
    }
    // pulau batu melayang
    const gp = new THREE.IcosahedronGeometry(1, 3),
      p = gp.attributes.position;
    for (let i = 0; i < p.count; i++) {
      let x = p.getX(i),
        y = p.getY(i),
        z = p.getZ(i);
      const k = 0.82 + 0.4 * ns(x * 2.1 + 7, z * 2.1 + y * 1.7 + 3);
      if (y > 0.12) y = 0.12 + (y - 0.12) * 0.12;
      else y *= 1.5 + 0.9 * ns(x * 3 + 20, z * 3 + 9);
      p.setXYZ(i, x * k, y, z * k);
    }
    gp.computeVertexNormals();
    const np = 26,
      mp = mj(0.24, 1),
      I = new THREE.InstancedMesh(gp, mp, np);
    I.frustumCulled = false;
    J.add(I);
    this.pulau = { I, d: [] };
    for (let i = 0; i < np; i++) {
      const a = r() * 6.283,
        R = 34 + r() * 88,
        b = 1.4 + Math.pow(r(), 2.2) * 8.5;
      const x = Math.sin(a) * R * 1.15,
        z = Math.cos(a) * R;
      this.pulau.d.push({ x, z, y: 5 + r() * 34, b, w: r() * 6.28, p: r() * 0.5 });
      if (b > 4.5) {
        const k = new THREE.Group();
        k.position.set(x, 0, z);
        k.userData = this.pulau.d[i];
        for (let q = 0; q < 4; q++) {
          const h = (0.4 + r() * 0.8) * b * 0.55;
          const o = new THREE.Mesh(new THREE.CylinderGeometry(b * 0.07, b * 0.08, h, 8), mp);
          o.position.set((r() - 0.5) * b, h / 2 + b * 0.1, (r() - 0.5) * b);
          k.add(o);
        }
        J.add(k);
        (this.pulau.k ??= []).push(k);
      }
    }
    // panji: kain panjang bermotif gerhana, digoyang di vertex shader
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 768;
    const x = c.getContext('2d');
    x.fillStyle = '#1b2558';
    x.beginPath();
    x.moveTo(0, 0);
    x.lineTo(256, 0);
    x.lineTo(256, 690);
    for (let i = 8; i >= 0; i--) x.lineTo(i * 32, 690 + (i % 2 ? 66 : -10) + r() * 14);
    x.closePath();
    x.fill();
    x.globalCompositeOperation = 'source-atop';
    for (let i = 0; i < 70; i++) {
      x.fillStyle = `rgba(${r() < 0.5 ? '8,10,34' : '70,88,170'},.10)`;
      x.fillRect(r() * 256, 0, 3 + r() * 14, 768);
    }
    x.strokeStyle = '#d9a441';
    x.lineWidth = 9;
    x.strokeRect(14, -20, 228, 680);
    x.lineWidth = 2.5;
    x.strokeRect(27, -20, 202, 655);
    x.fillStyle = '#e4b75c';
    x.beginPath();
    x.arc(128, 250, 62, 0, 7);
    x.fill();
    x.fillStyle = '#1b2558';
    x.beginPath();
    x.arc(142, 244, 50, 0, 7);
    x.fill();
    x.strokeStyle = '#e4b75c';
    x.lineWidth = 3;
    x.beginPath();
    x.arc(128, 250, 78, 0, 7);
    x.stroke();
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * 6.283;
      x.beginPath();
      x.moveTo(128 + Math.cos(a) * 84, 250 + Math.sin(a) * 84);
      x.lineTo(128 + Math.cos(a) * (i % 2 ? 96 : 108), 250 + Math.sin(a) * (i % 2 ? 96 : 108));
      x.stroke();
    }
    for (let k = 0; k < 4; k++) {
      x.save();
      x.translate(128, 420 + k * 52);
      x.rotate(0.785);
      x.strokeRect(-13 + k * 1.6, -13 + k * 1.6, 26 - k * 3.2, 26 - k * 3.2);
      x.restore();
    }
    const tx = new THREE.CanvasTexture(c);
    tx.colorSpace = THREE.SRGBColorSpace;
    tx.anisotropy = 4;
    const mk = new THREE.MeshStandardMaterial({ map: tx, side: THREE.DoubleSide, roughness: 0.85, alphaTest: 0.5 });
    const ut = (this.uP = { t: u.t, tiup: { value: 0 } });
    mk.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, ut);
      s.vertexShader = s.vertexShader
        .replace('#include <common>', '#include <common>\nuniform float t,tiup;')
        .replace(
          '#include <begin_vertex>',
          'float yb=1.-uv.y;float fz=instanceMatrix[3][0]*.7+instanceMatrix[3][2]*.4;vec3 transformed=position;float g=sin(t*1.9+fz-yb*4.2)*.22+sin(t*3.3+fz*2.-yb*8.+uv.x*2.)*.07;transformed.z+=(g*(1.+tiup*2.)+tiup*1.6)*yb*yb*1.9;transformed.x+=sin(t*1.3+fz-yb*3.)*.10*yb;',
        );
    };
    const nk = [];
    for (let i = 0; i < 14; i++) {
      const a = ((i + 0.5) / 14) * Math.PI * 2 + 0.12;
      if (Math.abs(Math.sin(a)) < 0.2) continue;
      nk.push([Math.sin(a) * 12.75, Math.cos(a) * 12.75, a]);
    }
    for (const s of [-1, 1]) for (const x of [-4.4, 4.4]) nk.push([x, s * 25.85, s > 0 ? 0 : Math.PI, 1.6]);
    const K = new THREE.InstancedMesh(new THREE.PlaneGeometry(1.45, 4.3, 6, 22).translate(0, -2.15, 0), mk, nk.length),
      M = new THREE.Matrix4();
    nk.forEach(([x, z, a, b = 1], i) => {
      M.compose(
        new THREE.Vector3(x, b > 1 ? 9.8 : 6.5 + (i % 3) * 0.25, z),
        new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), a),
        new THREE.Vector3(b, b, b),
      );
      K.setMatrixAt(i, M);
    });
    for (const [x, z, a, b = 1] of nk) {
      if (b > 1) continue;
      const i = nk.findIndex((q) => q[0] === x && q[1] === z),
        y = 6.55 + (i % 3) * 0.25;
      for (const [w, h, yy] of [
        [0.1, y, y / 2],
        [1.75, 0.09, y],
      ]) {
        const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.09), this.mBatu);
        o.position.set(x * 1.006, yy, z * 1.006);
        o.rotation.y = a;
        o.castShadow = true;
        this.g.add(o);
      }
    }
    K.castShadow = K.receiveShadow = true;
    K.frustumCulled = false;
    this.panji = K;
    this.g.add(K);
  }
  langkah(t, fokus) {
    this.uSurya.value.copy(this.arahL);
    this._hidup(t);
    if (this.pulau) {
      const M = new THREE.Matrix4(),
        q = new THREE.Quaternion(),
        Y = new THREE.Vector3(0, 1, 0);
      this.pulau.d.forEach((d, i) => {
        const y = d.y + Math.sin(t * 0.35 + d.w) * 0.8;
        M.compose(
          new THREE.Vector3(d.x, y, d.z),
          q.setFromAxisAngle(Y, d.w + t * 0.01),
          new THREE.Vector3(d.b, d.b, d.b),
        );
        this.pulau.I.setMatrixAt(i, M);
      });
      this.pulau.I.instanceMatrix.needsUpdate = true;
      for (const k of this.pulau.k || []) {
        k.position.y = k.userData.y + Math.sin(t * 0.35 + k.userData.w) * 0.8;
      }
    }
    this.uL.t.value = t;
    this.uD.t.value = t;
    this.uF.wkt.value = t;
    const f = fokus || new THREE.Vector3();
    this.surya.target.position.copy(f);
    this.surya.position.copy(f).addScaledVector(this.arahL, 28);
    this.isi.target.position.copy(f);
    this.isi.position.copy(f).add(new THREE.Vector3(-this.arahL.x * 6, 5, -this.arahL.z * 6));
    this.lentera.forEach(
      (l, i) =>
        (l.intensity = this.kLentera * (8.5 + 1.6 * Math.sin(t * 11 + i * 2.1) + 1.1 * Math.sin(t * 23 + i * 5))),
    );
  }
  kLentera = 1;
}
