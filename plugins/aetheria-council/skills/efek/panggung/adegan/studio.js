// Gaya klip Roblox Studio: lapangan kosong, dunia diganti kawanan sabit, jam bulan dirakit, gelap, langit robek, lalu pulih.
import * as THREE from 'three';
import { Panggung, RISAU, lapisTokoh } from '../mesin/inti.js';
import { Dunia } from '../mesin/dunia.js';
import { Kamera, denyut } from '../mesin/kamera.js';
import { V, MUDAH } from '../mesin/gerak.js';
import { bahanKain } from '../mesin/tokoh.js';
import {
  Efek,
  Bintang,
  Percikan,
  Pecahan,
  Asap,
  Cincin,
  Tanda,
  Tiang,
  Kilat,
  Lampu,
  lembut,
  acak,
} from '../mesin/efek.js';
export const AKHIR = 9.4;
const ES = 0x7fc8ff,
  EM = 0xffcf80,
  C0 = [0, 6.4, -13];
const sudut = (d) => (d * Math.PI) / 180,
  ap = (x, a, b) => a + (b - a) * x;
export async function buat({ w, h }) {
  const pg = new Panggung(w, h),
    D = new Dunia(pg),
    E = new Efek(pg, { lampu: 4 }),
    S = pg.S;
  D.g.children.forEach((o) => (o.visible = o === D.lantai));
  D.lentera.forEach((l) => (l.visible = false));
  D.kLentera = 0;
  // boneka balok
  const B = {},
    gb = new THREE.Group(),
    kulit = bahanKain({ terang: 0xd9b49c, gelap: 0x7d5f72 }),
    baju = bahanKain({ terang: 0xaeb6cc, gelap: 0x4c5480 }),
    biru = bahanKain({ terang: 0x232c66, gelap: 0x0e1236 }),
    hitam = bahanKain({ terang: 0x23263c, gelap: 0x0b0d1c }),
    emas = new THREE.MeshStandardMaterial({ color: 0xd9a441, metalness: 0.7, roughness: 0.35 });
  const kotak = (n, s, p, sendi, m) => {
    const j = new THREE.Group();
    j.position.set(...sendi);
    const o = new THREE.Mesh(new THREE.BoxGeometry(...s), m);
    o.position.set(p[0] - sendi[0], p[1] - sendi[1], p[2] - sendi[2]);
    o.castShadow = o.receiveShadow = true;
    j.add(o);
    B[n] = j;
    return j;
  };
  const badan = kotak('badan', [0.7, 0.7, 0.35], [0, 1.05, 0], [0, 0.7, 0], biru);
  gb.add(badan);
  for (const [n, s, p, q, m] of [
    ['kepala', [0.42, 0.42, 0.42], [0, 1.62, 0], [0, 1.4, 0], kulit],
    ['tKa', [0.34, 0.7, 0.34], [0.52, 1.05, 0], [0.44, 1.34, 0], baju],
    ['tKi', [0.34, 0.7, 0.34], [-0.52, 1.05, 0], [-0.44, 1.34, 0], baju],
  ]) {
    const j = kotak(n, s, p, q, m);
    j.position.y -= 0.7;
    badan.add(j);
  }
  for (const [n, x] of [
    ['kKa', 0.175],
    ['kKi', -0.175],
  ])
    gb.add(kotak(n, [0.34, 0.7, 0.34], [x, 0.35, 0], [x, 0.7, 0], hitam));
  const ik = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.09, 0.39), emas);
  ik.position.y = 0.06;
  badan.add(ik);
  const tan = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.028, 6, 24, Math.PI * 1.2), emas);
  tan.position.set(0, 0.3, 0);
  tan.rotation.z = -Math.PI * 0.1;
  B.kepala.add(tan);
  // rambut, mata, sarung tangan, dan selendang beruas: tetap balok, tapi ada wajah dan ada yang tertinggal saat bergerak
  const tempel = (ke, s, p, m, rz = 0, rx = 0) => {
    const o = new THREE.Mesh(new THREE.BoxGeometry(...s), m);
    o.position.set(...p);
    o.rotation.set(rx, 0, rz);
    o.castShadow = true;
    ke.add(o);
    return o;
  };
  [
    [[0.47, 0.15, 0.47], [0, 0.41, -0.01], 0, 0],
    [[0.47, 0.34, 0.12], [0, 0.27, -0.2], 0, 0.06],
    [[0.1, 0.26, 0.4], [0.215, 0.3, -0.02], 0.05, 0],
    [[0.1, 0.26, 0.4], [-0.215, 0.3, -0.02], -0.05, 0],
    [[0.16, 0.15, 0.07], [-0.13, 0.345, 0.225], 0.25, -0.1],
    [[0.16, 0.12, 0.07], [0.02, 0.36, 0.23], -0.2, -0.1],
    [[0.14, 0.17, 0.07], [0.15, 0.34, 0.225], -0.3, -0.1],
    [[0.15, 0.14, 0.16], [0.08, 0.5, -0.06], 0.6, 0.3],
    [[0.13, 0.13, 0.14], [-0.1, 0.5, -0.12], -0.5, 0.4],
    [[0.3, 0.16, 0.1], [0, 0.12, -0.24], 0, 0.3],
  ].forEach(([s, p, z, x]) => tempel(B.kepala, s, p, biru, z, x));
  const pijar = new THREE.MeshBasicMaterial({ color: new THREE.Color(ES).multiplyScalar(1.5) });
  for (const x of [-0.095, 0.095]) tempel(B.kepala, [0.055, 0.085, 0.01], [x, 0.2, 0.212], pijar);
  for (const j of [B.tKa, B.tKi]) {
    tempel(j, [0.36, 0.2, 0.36], [j === B.tKa ? 0.08 : -0.08, -0.55, 0], hitam);
    tempel(j, [0.37, 0.04, 0.37], [j === B.tKa ? 0.08 : -0.08, -0.43, 0], emas);
  }
  tempel(badan, [0.5, 0.17, 0.45], [0, 0.7, 0], biru);
  tempel(badan, [0.05, 0.5, 0.02], [0, 0.36, 0.18], emas);
  const ekor = [-0.13, 0.13].map((x, i) => {
    let ke = badan;
    return Array.from({ length: 6 }, (_, k) => {
      const j = new THREE.Group();
      j.position.set(k ? 0 : x, k ? -0.2 : 0.68, k ? 0 : -0.2);
      const o = new THREE.Mesh(new THREE.BoxGeometry(0.17 - 0.012 * k, 0.205, 0.035), biru);
      o.position.y = -0.1;
      o.castShadow = true;
      j.add(o);
      if (k === 5) tempel(j, [0.13, 0.03, 0.045], [0, -0.17, 0], emas);
      ke.add(j);
      ke = j;
      return j;
    });
  });
  lapisTokoh(gb);
  S.add(gb);
  // lantai lapangan: lempeng yang bisa pecah
  const n = 26,
    u = 1.5,
    N = n * n,
    gl = new THREE.BoxGeometry(u * 0.995, 0.3, u * 0.995),
    mf = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.85 });
  const L = new THREE.InstancedMesh(gl, mf, N);
  L.castShadow = L.receiveShadow = true;
  L.frustumCulled = false;
  S.add(L);
  const r = acak(9),
    lp = [];
  for (let i = 0; i < N; i++) {
    const x = ((i % n) - n / 2 + 0.5) * u,
      z = (Math.floor(i / n) - n / 2 + 0.5) * u;
    lp.push({ x, z, R: Math.hypot(x, z), a: V(r() - 0.5, (r() - 0.5) * 0.4, r() - 0.5).normalize(), w: r(), s: r() });
    L.setColorAt(i, new THREE.Color((i + Math.floor(i / n)) % 2 ? 0x8d97ad : 0x838da4));
  }
  const jauh = new THREE.Mesh(
    new THREE.RingGeometry(18, 420, 60, 1).rotateX(-Math.PI / 2),
    new THREE.MeshStandardMaterial({ color: 0x8892a8, roughness: 0.9 }),
  );
  jauh.position.y = -0.02;
  S.add(jauh);
  const M = new THREE.Matrix4(),
    q = new THREE.Quaternion(),
    q0 = new THREE.Quaternion(),
    p3 = V(),
    s3 = V(1, 1, 1);
  const lempeng = (t) => {
    for (let i = 0; i < N; i++) {
      const l = lp[i];
      p3.set(l.x, -0.12, l.z);
      q.copy(q0);
      let sk = 1;
      if (t >= 1.75 && t < 8.25) {
        const a = t - 1.75 - l.R * 0.045 - l.w * 0.12;
        if (a > 0) {
          const e = a * a;
          p3.y += 0.35 * Math.sin(Math.min(1, a * 3) * Math.PI) * (1 - l.R / 24) - 1.9 * e;
          q.setFromAxisAngle(l.a, (1 - Math.exp(-a * 2.5)) * 0.9 * (l.s - 0.3));
          sk = a > 1.25 ? 0 : 1;
        }
      }
      if (t >= 6.3 && t < 8.25) {
        // lempeng yang sama naik lagi, terangkat dari pusat hantaman
        const a = t - 6.3 - l.R * 0.028;
        sk = 0;
        if (a > 0 && l.R < 15 && !(l.z > 2.2 && Math.abs(l.x) < 4.6)) {
          const f = Math.exp(-l.R * 0.13);
          const y = (1 - Math.exp(-a * 3)) * (0.6 + l.w * 3.6) * f - (a > 0.9 ? 0 : 0);
          const gr = Math.max(0, a - 0.75);
          const pt = 0.7 * Math.exp(-l.R * 0.12) * (1 - Math.exp(-a * 1.3)),
            kx = 1 + 0.16 * f * (1 - Math.exp(-a * 3)),
            cp = Math.cos(pt) * kx,
            sp = Math.sin(pt) * kx;
          p3.set(l.x * cp - l.z * sp, -0.2 + y - gr * gr * 2.6, l.x * sp + l.z * cp);
          q.setFromAxisAngle(l.a, (l.s - 0.5) * 5 * (1 - Math.exp(-a * 1.6)));
          sk = (0.3 + 0.45 * l.s) * (1 - lembut(7.7, 8.25, t));
        }
      }
      if (t >= 8.25) {
        const a = (t - 8.25) / 0.55 - l.R * 0.022;
        const k = 1 - Math.pow(1 - Math.max(0, Math.min(1, a)), 3);
        sk = k;
        p3.y = -0.12 - (1 - k) * 0.2;
      }
      s3.setScalar(Math.max(sk, 0.0001));
      if (t >= 8.25) s3.y = 1;
      M.compose(p3, q, s3);
      L.setMatrixAt(i, M);
    }
    L.instanceMatrix.needsUpdate = true;
  };
  // langit siang yang bisa disibak
  const siang = new THREE.Mesh(
    new THREE.SphereGeometry(560, 40, 24),
    new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      transparent: true,
      uniforms: { buka: { value: 0 }, t: { value: 0 }, pus: { value: V(0, 0.12, -1).normalize() } },
      vertexShader:
        'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);gl_Position.z=gl_Position.w*.9999;}',
      fragmentShader: `varying vec3 d;uniform float buka,t;uniform vec3 pus;${RISAU}void main(){vec3 n=normalize(d);float a=acos(clamp(dot(n,pus),-1.,1.));vec2 q=vec2(atan(n.x,-n.z),n.y);float g=a+(fbm(q*7.)-.5)*.55;float e=g-buka*4.;if(e<0.&&buka>0.)discard;vec3 c=mix(vec3(.62,.82,.95),vec3(.13,.38,.78),smoothstep(-.02,.6,n.y));vec2 p=n.xz/(max(n.y,0.)+.18);float f=smoothstep(.52,.8,fbm(p*1.3+t*.02));c=mix(c,vec3(.95,.97,1.),f*smoothstep(0.,.15,n.y)*.8);float tp=buka>0.?exp(-e*16.):0.;c+=vec3(1.8,1.35,.6)*tp+vec3(2.)*exp(-max(e,0.)*70.)*step(.0001,buka);gl_FragColor=vec4(c,1.);}`,
    }),
  );
  siang.frustumCulled = false;
  siang.renderOrder = -8;
  S.add(siang);
  // kawanan sabit
  const sb = new THREE.Shape();
  sb.absarc(0, 0, 0.5, 0.55, -0.55 + Math.PI * 2, false);
  sb.absarc(0.2, 0, 0.36, -0.82 + Math.PI * 2, 0.82, true);
  const gs = new THREE.ExtrudeGeometry(sb, { depth: 0.05, bevelEnabled: false, curveSegments: 9 });
  const nk = 900,
    ks = new THREE.InstancedMesh(
      gs,
      new THREE.MeshStandardMaterial({
        color: 0xdfeaff,
        emissive: 0x4a8dff,
        emissiveIntensity: 0.7,
        metalness: 0.3,
        roughness: 0.3,
        side: THREE.DoubleSide,
      }),
      nk,
    );
  ks.frustumCulled = false;
  S.add(ks);
  const kd = [];
  for (let i = 0; i < nk; i++) {
    const f = r() * 6.283,
      c = r() * 2 - 1;
    kd.push({
      f,
      c,
      t: 0.85 + Math.pow(r(), 1.5) * 0.55,
      v: 0.6 + r() * 0.9,
      s: 0.1 + r() * 0.22,
      a: V(r() - 0.5, r() - 0.5, r() - 0.5).normalize(),
      w: r(),
    });
  }
  const kawanan = (t) => {
    ks.visible = t > 0.85 && t < 3.4;
    if (!ks.visible) return;
    kd.forEach((k, i) => {
      const a = t - k.t;
      if (a <= 0) {
        M.makeScale(0, 0, 0);
        ks.setMatrixAt(i, M);
        return;
      }
      const R = 0.3 + 9 * k.v * (1 - Math.exp(-a * 1.7)),
        f = k.f + a * (1.3 + k.w) * 0.8;
      p3.set(
        Math.cos(f) * R * 1.45,
        1.5 + Math.sin(f) * R * 0.62 + k.c * 0.8,
        -1.6 - R * 0.35 + Math.sin(k.f * 3 + a * 2) * 1.3 + (k.w > 0.93 ? a * 5 : 0),
      );
      if (p3.y < 0.15) p3.y = 0.15 + Math.abs(p3.y - 0.15) * 0.3;
      q.setFromAxisAngle(k.a, a * (3 + k.w * 5) + k.f);
      const s = k.s * Math.min(1, a * 5) * (1 - lembut(2.6, 3.35, t));
      s3.setScalar(s * 1.6);
      M.compose(p3, q, s3);
      ks.setMatrixAt(i, M);
    });
    ks.instanceMatrix.needsUpdate = true;
  };
  // jam bulan: logam gelap, dan yang menyala hanya garis tepi, takik, dan ukirannya
  const jam = new THREE.Group();
  S.add(jam);
  jam.position.set(...C0);
  const pot = [];
  const ukiran = (R0, R1, am, la, w = EM, ramai = 1) => {
    const m = new THREE.MeshStandardMaterial({ color: 0x2a1c16, metalness: 0.7, roughness: 0.42 }),
      U = (m.userData.u = {
        uk: { value: new THREE.Vector4(R0, R1, am, la) },
        w: { value: new THREE.Color(w) },
        panas: { value: 0 },
        nyala: { value: 1 },
        ramai: { value: ramai },
      });
    m.customProgramCacheKey = () => 'ukiran';
    m.onBeforeCompile = (c) => {
      Object.assign(c.uniforms, U);
      c.vertexShader = c.vertexShader
        .replace('#include <common>', '#include <common>\nvarying vec3 pL,nL;')
        .replace('#include <begin_vertex>', '#include <begin_vertex>\npL=position;nL=normal;');
      c.fragmentShader = c.fragmentShader
        .replace(
          '#include <common>',
          `#include <common>\nvarying vec3 pL,nL;uniform vec4 uk;uniform vec3 w;uniform float panas,nyala,ramai;${RISAU}`,
        )
        .replace(
          '#include <emissivemap_fragment>',
          `float r=length(pL.xy),a=atan(pL.y,pL.x)-uk.z;a=mod(a+3.14159265,6.2831853)-3.14159265;float l=uk.y-uk.x,d=min(min(r-uk.x,uk.y-r),(uk.w-abs(a))*r);
   float g1=smoothstep(.028,.008,abs(d-.075)),g2=smoothstep(.018,.004,abs(d-.15))*.7;float x=(r-uk.x)/l,b=a*uk.y;float tk=step(.5,fract(b*7.))*step(.78,x)*step(x,.86);vec2 s=vec2(b*3.4,x*5.);vec2 id=floor(s*vec2(3.,2.));float ak=step(.46,h21(id))*step(.16,fract(s.x))*step(fract(s.x),.84)*step(.30,x)*step(x,.70)*ramai;float muka=smoothstep(.55,.9,abs(nL.z));float bara=.55+.75*fbm3(pL.xy*1.7+uk.z*3.);
   float pg=muka*(g1*1.5+g2+tk*.8+ak*.62)*bara+(1.-muka)*.10*bara+.035;totalEmissiveRadiance+=w*(pg*2.3*nyala)+mix(w,vec3(1.),.45)*panas*(.35+.9*pg);`,
        );
    };
    return m;
  };
  const polar = (k, R, a, awal) => k[awal ? 'moveTo' : 'lineTo'](Math.cos(a) * R, Math.sin(a) * R);
  const jendela = (s, R0, R1, a0, a1) => {
    const l = new THREE.Path();
    for (let i = 0; i <= 8; i++) polar(l, R0, ap(i / 8, a0, a1), !i);
    for (let i = 8; i >= 0; i--) polar(l, R1, ap(i / 8, a0, a1));
    l.closePath();
    s.holes.push(l);
  };
  const cetak = (s, td) =>
    new THREE.ExtrudeGeometry(s, {
      depth: td,
      bevelEnabled: true,
      bevelThickness: 0.05,
      bevelSize: 0.03,
      bevelSegments: 1,
      curveSegments: 6,
    });
  const busur = (R0, R1, a0, a1, gigi, td, lubang = 0, m = 24) => {
    const s = new THREE.Shape();
    for (let i = 0; i <= m; i++) polar(s, R0, ap(i / m, a0, a1), !i);
    for (let i = m * 2; i >= 0; i--) polar(s, R1 + (gigi && i % 8 < 4 ? gigi : 0), ap(i / (m * 2), a0, a1));
    for (let i = 0; i < lubang; i++) {
      const u = (a1 - a0) / lubang,
        l = R1 - R0;
      jendela(s, R0 + l * 0.3, R0 + l * 0.68, a0 + u * (i + 0.2), a0 + u * (i + 0.8));
    }
    return cetak(s, td);
  };
  const roda = (R, ng, jari, td) => {
    const s = new THREE.Shape(),
      m = ng * 8;
    for (let i = 0; i < m; i++) polar(s, R + (i % 8 < 4 ? R * 0.12 : 0), (i / m) * 6.2832, !i);
    s.closePath();
    for (let i = 0; i < jari; i++) {
      const u = 6.2832 / jari;
      jendela(s, R * 0.3, R * 0.7, u * (i + 0.12), u * (i + 0.88));
    }
    const l = new THREE.Path();
    l.absarc(0, 0, R * 0.13, 0, 6.283, true);
    s.holes.push(l);
    return cetak(s, td);
  };
  let id = 0;
  const tambah = (o, cc, laju, am, Rm) => {
    const f = r() * 6.283;
    o.castShadow = true;
    cc.add(o);
    pot.push({
      o,
      cc,
      laju,
      am,
      Rm,
      t: 2.75 + (id++ % 31) * 0.066,
      dari: V(Math.cos(f) * (13 + r() * 8), Math.sin(f) * (8 + r() * 7), r() * 12 - 2),
      ax: V(r() - 0.5, r() - 0.5, r() - 0.5).normalize(),
      w: r(),
    });
  };
  for (const [a, b, n2, g, td, laju, lb, z, rm] of [
    [5.15, 6.35, 12, 0.34, 0.34, 0.1, 2, 0, 0.0],
    [3.75, 4.75, 10, 0, 0.22, -0.2, 0, 0.25, 1],
    [2.3, 3.2, 8, 0.22, 0.26, 0.34, 2, -0.1, 0.0],
  ]) {
    const cc = new THREE.Group();
    cc.position.z = z;
    jam.add(cc);
    for (let i = 0; i < n2; i++) {
      const u = 6.2832 / n2,
        am = (i + 0.5) * u;
      tambah(
        new THREE.Mesh(
          busur(a, b, i * u + 0.02, (i + 1) * u - 0.02, g, td, lb),
          ukiran(a, b, am, u / 2 - 0.02, n2 === 10 ? 0xffe0a0 : 0xffa63c, rm),
        ),
        cc,
        laju,
        am,
        (a + b) / 2,
      );
    }
  }
  // roda gigi samping yang saling menggigit, tiap roda berputar menurut ukurannya
  for (const [x, y, z, R, ng, j] of [
    [-7.0, 3.7, -1.4, 2.3, 14, 5],
    [-9.6, 0.9, -2.2, 1.5, 10, 4],
    [6.6, 4.6, -1.8, 1.8, 12, 5],
    [7.4, -1.4, -1.2, 2.0, 12, 6],
    [-6.6, -3.4, -1.0, 1.6, 10, 4],
  ]) {
    const cc = new THREE.Group();
    cc.position.set(x, y, z);
    jam.add(cc);
    tambah(
      new THREE.Mesh(roda(R, ng, j, 0.26), ukiran(R * 0.72, R, 0, 3.2, 0xff8a2a, 1)),
      cc,
      ((x * y > 0 ? -1 : 1) * 1.1) / R,
      Math.atan2(y, x),
      0,
    );
  }
  // dua pita besar yang mengitari jam dan lewat dekat kamera
  const pita = [
    [13.2, 14.5, 2.7, [1.18, 0.25, 0.0], 0.42, 2.2],
    [15.5, 16.5, 1.9, [1.32, -0.38, 0.0], -0.34, -0.4],
  ].map(([a, b, la, ro, v, f]) => {
    const k = new THREE.Group();
    k.rotation.set(...ro);
    const o = new THREE.Mesh(busur(a, b, -la / 2, la / 2, 0, 0.16, 9, 60), ukiran(a, b, 0, la / 2, 0xff9a34, 0));
    k.add(o);
    k.position.set(...C0);
    S.add(k);
    return { k, o, v, f };
  });
  // batu gelap yang melayang: siluetnya memberi jarak di depan langit yang terang
  const gb2 = new THREE.IcosahedronGeometry(1, 1);
  {
    const p = gb2.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i),
        y = p.getY(i),
        z = p.getZ(i),
        k = 0.72 + 0.55 * Math.abs(Math.sin(x * 3.1 + 1) * Math.cos(y * 2.7 + z * 3.9));
      p.setXYZ(i, x * k * 1.25, y * k * 0.8, z * k);
    }
    gb2.computeVertexNormals();
  }
  const nb = 74,
    batu = new THREE.InstancedMesh(
      gb2,
      new THREE.MeshStandardMaterial({ color: 0x40343a, roughness: 0.9, flatShading: true }),
      nb,
    );
  batu.castShadow = true;
  batu.frustumCulled = false;
  S.add(batu);
  const bd = [];
  for (let i = 0; i < nb; i++) {
    const f = r() * 6.283,
      R = 8.5 + r() * 15;
    bd.push({
      f,
      R,
      y: 0.4 + Math.pow(r(), 1.3) * 10,
      s: 0.2 + Math.pow(r(), 2.8) * 1.35,
      a: V(r() - 0.5, r() - 0.5, r() - 0.5).normalize(),
      w: r(),
    });
  }
  const melayang = (t) => {
    batu.visible = t > 1.9 && t < 8.2 && !(t >= 5.3 && t < 6.18);
    if (!batu.visible) return;
    bd.forEach((b, i) => {
      const a = t - 1.9 - b.w * 0.9,
        k = 1 - Math.exp(-Math.max(0, a) * 1.5),
        pc = Math.max(0, t - 6.3),
        f = b.f + t * 0.035,
        R = b.R * (1 + 0.5 * (1 - Math.exp(-pc * 2)));
      p3.set(
        Math.sin(f) * R,
        -2.5 + (b.y + 2.5) * k + 0.18 * Math.sin(t * 1.3 + b.w * 9) - pc * pc * 1.1,
        Math.cos(f) * R - 3,
      );
      if (p3.z > 3.5 && Math.abs(p3.x) < 5) p3.x = (p3.x < 0 ? -1 : 1) * (5 + b.w * 3);
      q.setFromAxisAngle(b.a, b.w * 6 + t * 0.25 + pc * (1 + b.w * 3));
      s3.setScalar(a > 0 ? b.s * (1 - lembut(7.5, 8.2, t)) : 0.0001);
      M.compose(p3, q, s3);
      batu.setMatrixAt(i, M);
    });
    batu.instanceMatrix.needsUpdate = true;
  };
  const bulan = new THREE.Mesh(
    new THREE.ExtrudeGeometry(sb, {
      depth: 0.12,
      bevelEnabled: true,
      bevelThickness: 0.03,
      bevelSize: 0.03,
      curveSegments: 24,
    }),
    new THREE.MeshStandardMaterial({
      color: 0xffe2a8,
      metalness: 0.5,
      roughness: 0.3,
      emissive: EM,
      emissiveIntensity: 1.2,
    }),
  );
  jam.add(bulan);
  const jarum = [3.1, 4.9].map((l, i) => {
    const s = new THREE.Shape();
    s.moveTo(-0.09, -0.7);
    s.lineTo(-0.13, l * 0.72);
    s.lineTo(0, l);
    s.lineTo(0.13, l * 0.72);
    s.lineTo(0.09, -0.7);
    const o = new THREE.Mesh(
      new THREE.ExtrudeGeometry(s, { depth: 0.06, bevelEnabled: false }),
      new THREE.MeshBasicMaterial({ color: new THREE.Color(EM).multiplyScalar(2.4) }),
    );
    o.position.z = 0.5 + i * 0.12;
    jam.add(o);
    return o;
  });
  const rakit = (t) => {
    const pc = t - 6.3;
    jam.visible = t > 2.7 && t < 8.1 && !(t >= 5.3 && t < 6.18);
    for (const p of pot) {
      const x = (t - p.t) / 0.42;
      p.o.visible = x > 0;
      p.cc.rotation.z = p.laju * Math.max(0, t - 3.4) * (1 + lembut(4.6, 5.3, t) * 2);
      if (pc <= 0) {
        const e = 1 - Math.pow(1 - Math.max(0, Math.min(1, x)), 3),
          k = e + (x > 1 ? 0.06 * Math.sin((x - 1) * 9) * Math.exp(-(x - 1) * 5) : 0);
        p.o.position.copy(p.dari).multiplyScalar(1 - k);
        p.o.position.y += Math.sin(e * Math.PI) * 2.2;
        p.o.quaternion.setFromAxisAngle(p.ax, (1 - e) * 3.6);
        p.o.scale.setScalar(1);
        p.o.material.userData.u.panas.value = (x > 1 ? 1.5 * Math.exp(-(x - 1) * 3) : 0) + 0.35 * lembut(4.7, 5.3, t);
        p.o.material.userData.u.nyala.value = 0.25 + 0.75 * lembut(0.8, 1.6, x);
      } else {
        const a = (1 - Math.exp(-pc * 1.7)) / 1.7;
        p.o.position.set(
          Math.cos(p.am) * a * (7 + p.w * 9),
          Math.sin(p.am) * a * (6 + p.w * 8) - pc * pc * 1.4,
          a * (p.w * 16 - 3),
        );
        p.o.quaternion.setFromAxisAngle(p.ax, a * (2 + p.w * 4));
        p.o.scale.setScalar(Math.max(0.001, 1 - lembut(1.0, 1.75, pc)));
        p.o.material.userData.u.panas.value = 1.6 * Math.exp(-pc * 2.4);
        p.o.material.userData.u.nyala.value = 0.35 + 0.65 * Math.exp(-pc);
      }
    }
    pita.forEach((p, i) => {
      const a = t - 3.3 - i * 0.25;
      p.k.visible = jam.visible && a > 0 && pc <= 0;
      p.o.rotation.z = p.f + p.v * a * 2 + (i ? -1 : 1) * 2.6 * Math.exp(-Math.max(0, a) * 1.7);
      p.o.material.userData.u.nyala.value = lembut(0, 0.5, a);
    });
    const mb = lembut(3.9, 4.3, t);
    bulan.scale.setScalar(Math.max(0.001, mb * 2.6 * (pc > 0 ? 1 - lembut(0, 0.12, pc) : 1)));
    bulan.rotation.z = 0.5 + t * 0.25;
    jarum.forEach((j, i) => {
      const x = lembut(4.25 + i * 0.15, 4.5 + i * 0.15, t);
      j.visible = x > 0 && pc <= 0;
      j.scale.setScalar(Math.max(0.001, x));
      j.rotation.z = -(i ? 1 : 0.16) * (t < 5.3 ? Math.floor(t * 6) * 0.52 + 0.52 * Math.pow((t * 6) % 1, 0.3) : 0) - 2;
    });
  };
  // celah langit
  const cel = new THREE.Mesh(
    new THREE.PlaneGeometry(1, 1),
    new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.CustomBlending,
      blendSrc: THREE.OneFactor,
      blendDst: THREE.OneMinusSrcAlphaFactor,
      uniforms: { t: { value: 0 }, x: { value: 0 }, gs: { value: new THREE.Vector2() } },
      vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: `varying vec2 u;uniform float t,x;uniform vec2 gs;${RISAU}void main(){vec2 p=(u*2.-1.);p=vec2(p.x*1.25,p.y*1.5);float a=.60;p=mat2(cos(a),-sin(a),sin(a),cos(a))*p;float n=(fbm(vec2(p.x*5.,3.))-.5)*.34+(vor(vec2(p.x*9.,2.)).x-.4)*.2;float tp=max(0.,1.-p.x*p.x)*.46*x+n*.35*x*step(abs(p.x),1.);float d=abs(p.y+ (fbm3(vec2(p.x*3.,9.))-.5)*.22)-tp;float ada=step(.002,x)*smoothstep(1.02,.94,abs(p.x));float isi=smoothstep(.006,-.006,d)*ada;vec2 q=p*1.1+gs;float g=fbm(q*3.+fbm3(q*4.+t*.12)*1.3);vec3 c=mix(vec3(.012,.008,.03),vec3(.20,.055,.12),smoothstep(.42,.86,g));c=mix(c,vec3(.03,.05,.17),smoothstep(.55,.2,g));vec2 id=floor(q*42.);c+=step(.94,h21(id))*smoothstep(.3,0.,length(fract(q*42.)-.5))*1.6;vec2 m=q-vec2(.02,0.);float r=length(m*vec2(1.,1.06));float cin=smoothstep(.235,.225,r);vec3 mt=mix(vec3(2.2,1.1,.25),vec3(1.1,.35,.08),smoothstep(.09,.23,r));mt*=.75+.45*sin(r*150.)*smoothstep(.06,.1,r);mt=mix(mt,vec3(.01),smoothstep(.095,.085,r)*smoothstep(.075,.085,length(m-vec2(.035,0.))+.02));c=mix(c,mt,cin);c+=vec3(1.8,.9,.3)*exp(-abs(r-.232)*60.);float tpi=(exp(-abs(d)*95.)*1.9+exp(-max(d,0.)*16.)*.22)*ada*step(.001,x);float ak=smoothstep(.06,.0,abs(vor(p*vec2(8.,8.)+3.).y-vor(p*vec2(8.,8.)+3.).x))*exp(-max(d,0.)*11.)*step(0.,d)*ada;vec3 o=c*isi*.9+vec3(.75,.88,1.25)*(tpi+ak*1.2);gl_FragColor=vec4(o,isi);}`,
    }),
  );
  cel.position.set(3, 19, -46);
  cel.scale.set(92, 64, 1);
  cel.frustumCulled = false;
  cel.renderOrder = -4;
  S.add(cel);
  // ---- efek
  const tgn = (t) => {
    const v = V(0, -0.62, 0);
    B.tKa.updateWorldMatrix(true, false);
    return v.applyMatrix4(B.tKa.matrixWorld);
  };
  E.buat(Bintang, {
    t: 0.35,
    lama: 0.7,
    pusat: tgn,
    besar: 1.3,
    warna: ES,
    lengan: [1, 0.6, 0.3, 0],
    kuat: 1.4,
    masuk: 0.4,
    pangkat: 0.8,
  });
  E.buat(Lampu, { t: 0.35, lama: 1.1, pusat: tgn, kuat: 7, warna: ES, masuk: 0.5 });
  E.buat(Cincin, {
    t: 0.85,
    lama: 0.6,
    pusat: [0, 1.6, -0.4],
    hadap: [0, 0, 1],
    R: 8,
    tebal: 0.03,
    warna: ES,
    kuat: 1.3,
  });
  E.buat(Tanda, { t: 2.1, lama: 3.2, pusat: [0, 0.03, 0], R: 4.6, masuk: 0.5, warna: 0x4a9cff, kuat: 0.8, laju: 0.8 });
  E.buat(Tanda, {
    t: 3.05,
    lama: 2.24,
    pusat: [0, 0.05, 0],
    R: 7.4,
    masuk: 0.7,
    warna: 0xff9a30,
    warna2: 0xffe2b0,
    kuat: 0.75,
    laju: 0.6,
    isi: 0.25,
  });
  for (const p of pot.filter((_, i) => i % 2 === 0))
    E.buat(Bintang, {
      t: p.t + 0.4,
      lama: 0.2,
      pusat: [C0[0] + Math.cos(p.am) * p.Rm, C0[1] + Math.sin(p.am) * p.Rm, C0[2] + 0.6],
      besar: 2.4,
      warna: 0x9fd0ff,
      lengan: [1, 0.6, 0.3, 0],
      kuat: 1.2,
      maju: 0.4,
    });
  E.buat(Lampu, { t: 2.9, lama: 2.4, pusat: [0, 5.2, -8], kuat: 130, warna: 0xffa045, masuk: 0.5, pangkat: 0.2 });
  E.buat(Lampu, { t: 3.2, lama: 2.1, pusat: [-2.6, 3.0, -2.2], kuat: 16, warna: 0xffb060, masuk: 0.5, pangkat: 0.2 });
  E.buat(Percikan, {
    t: 2.9,
    n: 240,
    pusat: [0, 0, -4],
    R: 9,
    arah: [0, 1, 0],
    sebar: 0.3,
    laju: [0.4, 2.2],
    lama: 2.4,
    besar: 0.028,
    berat: -0.3,
    seret: 0.4,
    warna: 0xff9a3a,
    warna2: 0xffe0a0,
    tunda: 1.4,
    pj: 0.03,
    kuat: 1.8,
  });
  E.buat(Tiang, {
    t: 5.32,
    lama: 1.0,
    pusat: [0, -40, -3],
    R: 0.035,
    tinggi: 200,
    kuat: 2,
    masuk: 0.1,
    pangkat: 0.05,
    warna: EM,
  });
  E.buat(Bintang, {
    t: 6.28,
    lama: 0.5,
    pusat: [0, 1, -1],
    besar: 22,
    warna: ES,
    lengan: [1, 0.8, 0.4, 0],
    runcing: 120,
    kuat: 1.5,
    pendar: 0.2,
  });
  E.buat(Lampu, { t: 6.28, lama: 1.2, pusat: [0, 2.6, -1.6], kuat: 120, warna: 0x9fd0ff });
  E.buat(Cincin, { t: 6.3, lama: 0.8, pusat: [0, 0.1, -1], R: 14, tebal: 0.05, warna: ES, kuat: 1.4 });
  for (let i = 0; i < 7; i++)
    E.buat(Kilat, {
      t: 6.42 + i * 0.19,
      lama: 0.42,
      dari: [-15 + i * 5.2, 24 - i * 2.1, -40],
      ke: [-19 + i * 6.4 + (i % 2) * 3, i % 2 ? 2 : 32, -38],
      tebal: 0.2,
      cabang: 6,
      warna: 0xb9a4ff,
      kuat: 1.7,
      kusut: 0.2,
    });
  for (const [t, x, z] of [
    [7.08, 2.4, 1.6],
    [7.3, -2.8, 0.4],
    [7.52, 1.6, -1.8],
  ])
    E.buat(Kilat, {
      t,
      lama: 0.3,
      dari: [x + 0.8, 9, z + 1],
      ke: [x, 0, z],
      tebal: 0.06,
      cabang: 5,
      warna: 0xb9a4ff,
      kuat: 1.9,
      kusut: 0.14,
    });
  for (let i = 0; i < 9; i++) {
    const a = i * 0.9;
    E.buat(Kilat, {
      t: 6.3 + i * 0.1,
      lama: 0.34,
      dari: [Math.sin(a) * 5 + 1, 13, -15],
      ke: [Math.sin(a * 1.7) * 7, 0, -2 - Math.cos(a) * 4],
      tebal: 0.07,
      cabang: 4,
      warna: 0x9a8cff,
      kuat: 1.6,
      kusut: 0.12,
    });
  }
  E.buat(Asap, {
    t: 6.3,
    n: 26,
    pusat: [0, 0.2, -1],
    R: 1.4,
    cincin: true,
    laju: [5, 9],
    besar: 2.6,
    lama: 1.5,
    w1: 0x8f96b8,
    w2: 0x3a3f66,
    w3: 0x14162c,
    kuat: 0.6,
  });
  E.buat(Percikan, {
    t: 6.3,
    n: 220,
    pusat: [0, 0.8, -1],
    arah: [0, 1, 0],
    sebar: 1.2,
    laju: [5, 24],
    lama: 0.9,
    besar: 0.04,
    warna: ES,
    warna2: EM,
    kuat: 1.6,
  });
  E.buat(Percikan, {
    t: 7.0,
    n: 260,
    pusat: C0,
    R: 6,
    laju: [0.6, 3],
    lama: 1.7,
    besar: 0.06,
    berat: -0.4,
    seret: 0.7,
    warna: EM,
    warna2: ES,
    tunda: 0.4,
    pj: 0.02,
    kuat: 1.7,
  });
  E.buat(Percikan, {
    t: 8.2,
    n: 90,
    pusat: [0, 0.2, 0],
    R: 3,
    arah: [0, 1, 0],
    sebar: 0.4,
    laju: [0.4, 2],
    lama: 1,
    besar: 0.02,
    berat: -0.2,
    warna: EM,
    pj: 0.02,
    kuat: 1.4,
  });
  const kam = new Kamera(
    pg,
    [
      {
        t: 0,
        tangan: 0.01,
        k: [
          { t: 0, p: [1.5, 1.45, -2.7], l: [0, 1.2, 0], fov: 44 },
          { t: 0.85, p: [2.5, 1.3, 0.5], l: [0.1, 1.5, -0.1], fov: 42, e: 's' },
          { t: 1.2, p: [0.5, 1.1, 6.2], l: [0, 1.7, -1], fov: 52, e: 'o3' },
          { t: 2.6, p: [0, 0.75, 8.4], l: [0, 2.5, -3], fov: 52, e: 's' },
          { t: 4.6, p: [-1.1, 0.55, 8.9], l: [-0.1, 4.0, -6], fov: 52, e: 's' },
          { t: 5.3, p: [0.55, 1.5, 2.5], l: [0.1, 3.1, -6], fov: 54, e: 'i2' },
        ],
      },
      { t: 5.3, tangan: 0, k: [{ t: 5.3, p: [0, 1.6, 8], l: [0, 1.6, -1], fov: 50 }] },
      {
        t: 6.18,
        tangan: 0.01,
        k: [
          { t: 6.18, p: [-0.9, 0.9, 5.4], l: [0.2, 3.2, -6], fov: 58, r: 4 },
          { t: 7.05, p: [-1.4, 0.8, 7.6], l: [0.5, 5.2, -8], fov: 60, r: 1, e: 'o3' },
        ],
      },
      {
        t: 7.05,
        tangan: 0.03,
        k: [
          { t: 7.05, p: [3.6, 7.2, 5.0], l: [-0.2, 0.3, -1.4], fov: 52, r: -9 },
          { t: 7.72, p: [2.5, 6.0, 5.4], l: [-0.1, 0.5, -1.2], fov: 50, r: -5, e: 'l' },
        ],
      },
      {
        t: 7.72,
        tangan: 0.01,
        k: [
          { t: 7.72, p: [-1.3, 1.1, 7.7], l: [0.4, 4.2, -7], fov: 56, r: 0 },
          { t: 8.2, p: [-0.9, 1.4, 7.6], l: [0.2, 2.7, -6], fov: 52, r: 0, e: 's' },
          { t: 8.8, p: [3.3, 1.45, 3.2], l: [0, 1.5, -1], fov: 48, e: 'i' },
          { t: 9.4, p: [2.5, 1.4, -1.9], l: [0, 1.25, 0], fov: 42, e: 'o' },
        ],
      },
    ],
    [
      [0.85, 0.7, 0.4],
      [6.28, 2.6, 0.9],
      [1.8, 0.7, 0.6],
    ],
  );
  const J = [
    [0, 0, 0, 0, 0, 0, 0],
    [0.35, 0, 0, 0, 0, 0, 0],
    [0.75, -165, -12, -4, 10, 0, 0],
    [1.2, -170, -14, -8, 14, -10, 8],
    [1.6, -60, -24, -6, 8, 0, 0],
    [2.6, -52, -52, -10, 16, 0, 0],
    [4.6, -55, -55, -14, 20, 0, 0],
    [5.3, -165, -165, -14, 26, -6, 6],
    [6.18, -172, -172, -16, 10, -8, 8],
    [6.28, -28, -28, 34, 20, -38, 30],
    [7.6, -26, -26, 30, 18, -36, 28],
    [8.3, 0, 0, 0, 0, 0, 0],
    [9.4, 0, 0, 0, 0, 0, 0],
  ];
  const pose = (t) => {
    let i = 0;
    while (i + 1 < J.length && J[i + 1][0] <= t) i++;
    const a = J[i],
      b = J[Math.min(i + 1, J.length - 1)],
      k = b === a ? 0 : (i === 8 ? MUDAH.i : MUDAH.io)((t - a[0]) / (b[0] - a[0])),
      v = a.map((x, j) => x + (b[j] - x) * k);
    B.tKa.rotation.x = sudut(v[1]);
    B.tKi.rotation.x = sudut(v[2]);
    B.tKa.rotation.z = sudut(9);
    B.tKi.rotation.z = sudut(-9);
    badan.rotation.x = sudut(-v[3]);
    B.kepala.rotation.x = sudut(v[4]);
    B.kKa.rotation.x = sudut(v[5]);
    B.kKi.rotation.x = sudut(v[6]);
    gb.position.y =
      (-0.1 * Math.abs(v[5])) / 36 +
      0.015 * Math.sin(t * 2.4) +
      0.55 * lembut(5.3, 5.8, t) * (1 - lembut(6.18, 6.28, t));
    const tiup = 0.35 + 0.5 * lembut(0.8, 1.3, t) + 0.5 * denyut(t, 6.28, 1);
    ekor.forEach((e, i) =>
      e.forEach((j, k) => {
        j.rotation.x = (k ? 0.1 : 0.25 + v[3] * 0.0175) + tiup * (0.16 + 0.13 * Math.sin(t * 5.2 - k * 0.85 + i * 1.3));
        j.rotation.z = (i ? 1 : -1) * 0.035 + 0.09 * tiup * Math.sin(t * 3.7 - k * 0.7 + i);
      }),
    );
    gb.rotation.y = Math.PI;
    gb.updateMatrixWorld(true);
  };
  return {
    pg,
    X: { pg, D, E },
    ke(t) {
      pose(t);
      lempeng(t);
      kawanan(t);
      rakit(t);
      melayang(t);
      const s0 = kam.di(Math.max(0, t - 1 / 30)).i;
      kam.terapkan(Math.max(0, t - 1 / 30));
      pg.kam.updateMatrixWorld();
      const vp = new THREE.Matrix4().multiplyMatrices(
        pg.kam.projectionMatrix,
        pg.kam.matrixWorldInverse.copy(pg.kam.matrixWorld).invert(),
      );
      const s = kam.terapkan(t);
      pg.lalu = s0 === s.i ? vp : null;
      const malam = lembut(1.0, 1.9, t) * (1 - lembut(7.9, 8.6, t)),
        gelap = t >= 5.3 && t < 6.18;
      siang.material.uniforms.buka.value =
        t < 5 ? Math.pow(Math.max(0, (t - 0.9) / 1.15), 1.6) : t < 7.7 ? 1 : Math.max(0, 1 - (t - 7.7) / 0.8);
      siang.visible = siang.material.uniforms.buka.value < 0.98;
      siang.material.uniforms.t.value = t;
      D.pilih('hampa');
      const em = lembut(2.75, 3.5, t) * (t < 6 ? 1 : 0),
        rb = t >= 6 ? 1 : 0;
      const cat = (k, a, b, c) => {
        const v = a.map((x, i) => ap(rb, ap(em, x, b[i]), c[i]));
        D.uL[k].value.set(...v);
        return v;
      };
      D.uL.awan.value = 0.8 + 0.2 * em + 0.25 * rb;
      D.uL.kSurya.value = ap(rb, ap(em, 0.1, 0.1), 0.04);
      D.uL.bintang.value = 1 - em * 0.9 - rb;
      cat('atas', [0.002, 0.005, 0.02], [0.003, 0.002, 0.003], [0.005, 0.005, 0.012]);
      cat('tengah', [0.01, 0.022, 0.075], [0.022, 0.008, 0.004], [0.022, 0.019, 0.045]);
      cat('bawah', [0.022, 0.05, 0.15], [0.2, 0.065, 0.014], [0.045, 0.038, 0.09]);
      cat('surya', [0.3, 0.6, 1.3], [1.5, 0.62, 0.18], [0.5, 0.4, 0.9]);
      cat('awanT', [0.07, 0.115, 0.26], [0.15, 0.055, 0.016], [0.15, 0.135, 0.24]);
      cat('awanG', [0.012, 0.018, 0.05], [0.018, 0.008, 0.007], [0.012, 0.011, 0.026]);
      D.uL.gunung.value = 0.8;
      pg.S.fog.color.setRGB(
        ap(malam, 0.62, ap(em, 0.02, 0.07)),
        ap(malam, 0.76, ap(em, 0.035, 0.028)),
        ap(malam, 0.9, ap(em, 0.1, 0.02)),
      );
      pg.S.fog.density = 0.004;
      const c1 = new THREE.Color(0xfff2dc).lerp(
          new THREE.Color(rb ? 0xb9b0ff : 0xa8c4ff).lerp(new THREE.Color(0xffa850), em),
          malam,
        ),
        c2 = new THREE.Color(0xbfd8ff).lerp(
          new THREE.Color(rb ? 0x4a4688 : 0x4a66c0).lerp(new THREE.Color(0x6a3a22), em),
          malam,
        ),
        c3 = new THREE.Color(0x8d93a0).lerp(new THREE.Color(0x141a38), malam);
      D.cahaya(
        c1.getHex(),
        ap(malam, 2.5, ap(em, 1.0, 0.6)),
        c2.getHex(),
        c3.getHex(),
        ap(malam, 1.05, ap(em, 0.42, 0.3)),
        malam > 0.5 && t > 2.9 && t < 7.9 ? [0.35, 0.55, -0.9] : [0.5, 0.8, 0.45],
        0.4 + malam * (em ? 0.1 : 0.35),
        em > 0.5 ? 0xffb870 : 0x8fb8ff,
      );
      jauh.visible = t < 2.1 || t > 8.45;
      L.visible = !(t > 3.6 && t < 6.3);
      cel.material.uniforms.t.value = t;
      cel.material.uniforms.x.value =
        t < 6.3 ? 0 : (1 - Math.exp(-(t - 6.3) * 3.4)) * (1 - lembut(7.75, 8.15, t)) + 0.002;
      cel.visible = t >= 6.3 && t < 8.2;
      cel.material.uniforms.gs.value.set(-pg.kam.position.x * 0.03, pg.kam.position.y * 0.02);
      D.uF.ukir.value = malam * (0.25 + 0.45 * em);
      D.uF.wPijar.value.set(ap(em, 0.4, 1.9), ap(em, 0.8, 0.75), ap(em, 2, 0.18));
      D.uF.retakP.value.set(
        0,
        -1,
        9 * (1 - Math.exp(-Math.max(0, t - 6.28) * 6)),
        t >= 6.28 ? 1.5 * Math.exp(-(t - 6.28) * 0.8) * (1 - lembut(7.9, 8.3, t)) : 0,
      );
      D.uF.wRetak.value.set(1.9, 0.75, 0.3);
      D.langkah(t, V(0, 0, -3));
      E.langkah(t);
      const o = {
        bias: 0.26,
        vin: 0.2 + 0.2 * malam,
        jenuh: 1.12,
        pisah: 0.002 + 0.012 * denyut(t, 0.85, 0.3) + 0.03 * denyut(t, 6.28, 0.5),
        pusar: 0.1 * denyut(t, 0.85, 0.25) + 0.4 * denyut(t, 6.28, 0.35),
        kilat: 0.5 * denyut(t, 0.87, 0.08) + 0.6 * denyut(t, 6.3, 0.09) + 0.35 * denyut(t, 8.2, 0.25),
        wKilat: [0.9, 0.96, 1],
        redup: gelap ? 1 : 0.45 * (t >= 6.28 ? Math.exp(-(t - 6.28) * 2) : 0),
        wRedup: gelap ? [0, 0, 0] : [0.0, 0.01, 0.04],
        pusat: pg.layar(V(0, 1, -1)).slice(0, 2),
        palang: 0.06 * malam,
      };
      gb.visible = !gelap;
      if (gelap) o.pantul = false;
      if (t >= 6.18 && t < 6.3)
        Object.assign(o, {
          tinta: 1,
          balik: [1, 1, 0][Math.floor((t - 6.18) / 0.04 + 1e-6)],
          benih: [4, 4.02, 27][Math.floor((t - 6.18) / 0.04 + 1e-6)],
          laju: 0,
          ambang: 0.3,
          wTinta: t > 6.255 ? [0.05, 0.1, 0.4] : [0, 0, 0],
        });
      pg.atur(o);
      pg.gambar(t);
    },
  };
}
