// Gaya sinema tokoh balok: reruntuhan basah yang tenang, lima cincin jadi gelembung, dunia berganti, jam bulan dirakit berkelopak, gelap, langit robek, lalu pulih dari kaki.
import * as THREE from 'three';
import { Panggung, RISAU, lapisTokoh } from '../mesin/inti.js';
import { Dunia } from '../mesin/dunia.js';
import { Kamera, denyut } from '../mesin/kamera.js';
import { V, MUDAH } from '../mesin/gerak.js';
import { bahanKain } from '../mesin/tokoh.js';
import { ukiran, busur, roda } from '../mesin/hiasan.js';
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
import { Gumpal, Semburat, Kubah } from '../mesin/megah.js';
import { Meteor, Cakram } from '../mesin/kosmos.js';
import {
  lantaiGanda,
  bahanUbin,
  garisTepi,
  Reruntuhan,
  Gelembung,
  Kelopak,
  PilarDua,
  JaringRetak,
  JarumApi,
} from '../mesin/efek_studio.js';
export const AKHIR = 9.6;
// [waktu di video, waktu gerak]: kejadian besar jatuh di ketukan 0,4 detik
const PETA = [
  [0, 0],
  [1.6, 1.6],
  [2.8, 2.78],
  [4, 3.95],
  [5.2, 5.3],
  [5.9, 6.18],
  [6, 6.28],
  [6.8, 7.05],
  [7.6, 7.72],
  [8.4, 8.25],
  [9.6, 9.4],
];
export const ketuk = (t) => {
  let i = 0;
  while (i < PETA.length - 2 && PETA[i + 1][0] <= t) i++;
  const [a, x] = PETA[i],
    [b, y] = PETA[i + 1];
  return x + ((y - x) * (t - a)) / (b - a);
};
// kunci rakitan dan denyut (waktu gerak); jarak denyut 10, 8, 6 frame
const KUNCI = [3.17, 3.56, 3.95],
  DENYUT = [4.27, 4.605, 4.87, 5.07],
  PUKUL = 1.6,
  PULIH = 7.62;
const depan = (t) => (t < PULIH ? 0 : 34 * Math.pow((t - PULIH) / 0.8, 1.7));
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
  const tepiU = garisTepi(gb);
  lapisTokoh(gb);
  S.add(gb);
  // lantai lapangan: lempeng yang bisa pecah
  const n = 26,
    u = 1.5,
    N = n * n,
    gl = new THREE.BoxGeometry(u * 0.995, 0.3, u * 0.995),
    mf = bahanUbin(pg, 0xffffff),
    mj = bahanUbin(pg, 0x8892a8);
  const L = new THREE.InstancedMesh(gl, mf, N);
  L.castShadow = L.receiveShadow = true;
  L.frustumCulled = false;
  S.add(L);
  const ub = new THREE.InstancedBufferAttribute(new Float32Array(N), 1);
  gl.setAttribute('ub', ub);
  const r = acak(9),
    lp = [];
  for (let i = 0; i < N; i++) {
    const x = ((i % n) - n / 2 + 0.5) * u,
      z = (Math.floor(i / n) - n / 2 + 0.5) * u;
    lp.push({ x, z, R: Math.hypot(x, z), a: V(r() - 0.5, (r() - 0.5) * 0.4, r() - 0.5).normalize(), w: r(), s: r() });
    L.setColorAt(i, new THREE.Color((i + Math.floor(i / n)) % 2 ? 0x8d97ad : 0x838da4));
  }
  const jauh = new THREE.Mesh(new THREE.RingGeometry(18, 420, 60, 1).rotateX(-Math.PI / 2), mj);
  jauh.position.y = 0.02;
  S.add(jauh);
  lantaiGanda(pg, [D.lantai, L, jauh]);
  const puing = new Reruntuhan(S);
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
      let nyala = 0;
      if (t >= 2.05 && t < 6.3) {
        // dibalik satu per satu dari kaki ke luar; begitu rebah, tinggal lantai ukir di bawahnya
        const a = (t - 2.08 - l.R * 0.026 - l.w * 0.13) / 0.36;
        if (a > 0) {
          const b = Math.min(1, a),
            e = b * b * (3 - 2 * b);
          p3.y += Math.sin(b * Math.PI) * (l.z > 0 ? 0.12 + l.s * 0.25 : 0.5 + l.s * 0.9);
          if (l.z > 5.5) p3.y -= a * 0.9;
          else if (l.z > 0 && Math.abs(l.x) < 2.4) p3.y -= Math.sin(b * Math.PI) * 0.6;
          q.setFromAxisAngle(s3.set(l.z, 0, -l.x).normalize(), e * Math.PI);
          nyala = Math.sin(b * Math.PI) * 0.55 + 0.1 * b;
          sk = a > 1 ? 0 : 1 - 0.12 * e;
        } else nyala = 0.3 * Math.max(0, 1 + a * 4);
      }
      if (t >= 6.3) {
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
          sk = (0.3 + 0.45 * l.s) * (1 - lembut(7.45, 7.95, t));
          nyala = 0.8 * Math.exp(-a * 2.2);
        }
      }
      if (t >= PULIH) {
        const a = (depan(t) - l.R) / (1.2 + 0.12 * l.R);
        if (a > 0) {
          const k = 1 - Math.pow(1 - Math.min(1, a), 3);
          sk = k;
          p3.set(l.x, -0.12 + (1 - k) * 0.5, l.z);
          q.setFromAxisAngle(l.a, (1 - k) * 1.2);
          nyala = (1 - k) * 1.6;
        }
      }
      ub.setX(i, nyala);
      s3.setScalar(Math.max(sk, 0.0001));
      M.compose(p3, q, s3);
      L.setMatrixAt(i, M);
    }
    L.instanceMatrix.needsUpdate = ub.needsUpdate = true;
  };
  // langit siang yang bisa disibak
  const siang = new THREE.Mesh(
    new THREE.SphereGeometry(560, 40, 24),
    new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      transparent: true,
      uniforms: { pagi: { value: 0 }, buka: { value: 0 }, t: { value: 0 }, pus: { value: V(0, 0.12, -1).normalize() } },
      vertexShader:
        'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);gl_Position.z=gl_Position.w*.9999;}',
      fragmentShader: `varying vec3 d;uniform float buka,t,pagi;uniform vec3 pus;${RISAU}void main(){vec3 n=normalize(d);float a=acos(clamp(dot(n,pus),-1.,1.));vec2 q=vec2(atan(n.x,-n.z),n.y);float g=a+(fbm(q*7.)-.5)*.55;float e=g-buka*4.;if(e<0.&&buka>0.)discard;vec3 c=mix(vec3(.62,.82,.95),vec3(.13,.38,.78),smoothstep(-.02,.6,n.y));vec2 p=n.xz/(max(n.y,0.)+.18);float f=smoothstep(.52,.8,fbm(p*1.3+t*.02));c=mix(c,vec3(.95,.97,1.),f*smoothstep(0.,.15,n.y)*.8);if(pagi<.5){vec3 m=mix(vec3(.040,.055,.080),vec3(.0035,.0055,.012),smoothstep(-.02,.42,n.y));m+=vec3(.075,.10,.135)*exp(-pow(abs(atan(n.x,n.z)+.12)*1.5,2.))*exp(-abs(n.y-.02)*7.);vec2 pa=p*1.15+vec2(t*.10,t*.03);float f1=smoothstep(.40,.66,fbm(pa)),f2=smoothstep(.40,.66,fbm(pa+vec2(.10,-.13)));vec2 s=vec2(atan(n.x,n.z),asin(n.y))*150.,id=floor(s);float hb=h21(id);m+=vec3(.75,.85,1.)*step(.972,hb)*smoothstep(.20+.16*h21(id+5.),.05,length(fract(s)-.5))*(.35+.65*sin(t*3.+hb*900.)*sin(t*3.+hb*900.))*(1.-f1)*smoothstep(.02,.2,n.y);float wa=smoothstep(.0,.16,n.y);m=mix(m,vec3(.012,.017,.028),f1*wa*.9);m+=vec3(.045,.058,.080)*f1*(1.-f2)*wa;c=m;}
 float tp=buka>0.?exp(-e*16.):0.;c+=mix(vec3(.5,.95,1.9),vec3(.8,.42,.12),pagi)*tp+vec3(2.-1.2*pagi)*exp(-max(e,0.)*70.)*step(.0001,buka);gl_FragColor=vec4(c,1.);}`,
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
      t: PUKUL + 0.02 + Math.pow(r(), 1.5) * 0.4,
      v: 0.6 + r() * 0.9,
      s: 0.1 + r() * 0.22,
      a: V(r() - 0.5, r() - 0.5, r() - 0.5).normalize(),
      w: r(),
    });
  }
  const kawanan = (t) => {
    ks.visible = t > PUKUL && t < 3.45;
    if (!ks.visible) return;
    kd.forEach((k, i) => {
      const a = t - k.t;
      if (a <= 0) {
        M.makeScale(0, 0, 0);
        ks.setMatrixAt(i, M);
        return;
      }
      const e = 1 - Math.exp(-a * 3.2),
        R = 0.5 + 11 * k.v * e,
        le = Math.floor(k.w * 3) * 2.094,
        f = le + R * 0.17 + (k.f - 3.14) * 0.24 + a * 1.5;
      const pb = 1 - e;
      p3.set(
        Math.cos(f) * R * 1.35 - 1.6 * pb,
        2.6 + Math.sin(f) * R * 0.66 + k.c * 1.1 + 1.5 * pb,
        -3 - R * 0.45 + Math.sin(k.f * 3 + a * 2) * 1.6 + (k.v > 1.38 ? a * 7 : 0),
      );
      if (p3.y < 0.15) p3.y = 0.15 + Math.abs(p3.y - 0.15) * 0.25;
      const hs = lembut(2.35 + k.w * 0.35, 2.95 + k.w * 0.35, t);
      if (hs > 0) {
        const g = k.f * 3 + t * 1.4,
          rr = i % 3 ? 5.75 : 2.75;
        s3.set(C0[0] + Math.cos(g) * rr, C0[1] + Math.sin(g) * rr, C0[2]);
        p3.lerp(s3, hs);
        p3.y += Math.sin(hs * Math.PI) * 1.6;
      }
      q.setFromAxisAngle(k.a, a * (3 + k.w * 5) + k.f);
      const s = k.s * Math.min(1, a * 5) * (1 - 0.45 * hs) * (1 - lembut(3.05, 3.4, t)) * (k.v > 1.38 ? 1.9 : 1);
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
      no: id++,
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
  // 12 rombongan, tiap rombongan mendarat bergiliran; tiap empat rombongan semuanya merenggang lalu terkunci
  const URUT = [8, 0, 1, 9, 2, 3, 10, 4, 5, 6, 7, 11];
  pot.forEach((p) => {
    const n = p.no,
      g =
        n < 12
          ? Math.floor(n / 3)
          : n < 22
            ? 4 + Math.floor((n - 12) / 5)
            : n < 30
              ? 6 + Math.floor((n - 22) / 4)
              : Math.min(11, 8 + n - 30),
      j = URUT.indexOf(g),
      dl = n < 12 ? n % 3 : n < 22 ? (n - 12) % 5 : n < 30 ? (n - 22) % 4 : 0;
    p.mendarat = KUNCI[Math.floor(j / 4)] - 0.33 + (j % 4) * 0.075;
    p.t = p.mendarat - 0.24 + dl * 0.022;
  });
  const renggang = (t) =>
      KUNCI.reduce((a, k) => a + (t >= k - 0.075 && t < k ? 1 : t >= k && t < k + 0.034 ? 0.4 : 0), 0),
    tingkat = (t) => KUNCI.reduce((a, k) => a + (t >= k ? 1 : 0), 0),
    denyutJam = (t) => DENYUT.reduce((a, k, i) => a + denyut(t, k, 0.34, 2) * (0.55 + 0.2 * i), 0);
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
    batu.visible = t < 8.2 && !(t >= 5.3 && t < 6.05);
    if (!batu.visible) return;
    bd.forEach((b, i) => {
      const aw = i < 30,
        a = aw ? t + 1.2 + b.w * 3 : t - 1.9 - b.w * 0.9,
        k = aw
          ? 0.1 + 0.9 * (1 - Math.exp(-a * (t < PUKUL ? 0.16 : 0.16 + 0.5 * (t - PUKUL))))
          : 1 - Math.exp(-Math.max(0, a) * 1.5),
        pc = Math.max(0, t - 6.3),
        f = b.f + t * 0.035,
        R = b.R * (1 + 0.5 * (1 - Math.exp(-pc * 2)));
      p3.set(
        Math.sin(f) * R,
        -2.5 + (b.y + 2.5) * k + 0.18 * Math.sin(t * 1.3 + b.w * 9) - pc * pc * 1.1,
        Math.cos(f) * R - 3,
      );
      if (p3.z > 1 && Math.abs(p3.x) < 10) p3.x = (p3.x < 0 ? -1 : 1) * (10 + b.w * 4);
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
    jam.visible = t > 2.55 && t < 8.1 && !(t >= 5.3 && t < 6.27);
    for (const p of pot) {
      const x = (t - p.t) / 0.24;
      p.o.visible = x > 0;
      p.cc.rotation.z = p.laju * Math.max(0, t - 3.4) * (1 + lembut(4.6, 5.3, t) * 2);
      if (pc <= 0) {
        const e = 1 - Math.pow(1 - Math.max(0, Math.min(1, x)), 3),
          k = e + (x > 1 ? 0.06 * Math.sin((x - 1) * 9) * Math.exp(-(x - 1) * 5) : 0);
        p.o.position.copy(p.dari).multiplyScalar(1 - k);
        p.o.position.y += Math.sin(e * Math.PI) * 1.6;
        const lg = x >= 1 ? renggang(t) : 0;
        p.o.position.x += Math.cos(p.am) * lg * (0.55 + 0.35 * p.w);
        p.o.position.y += Math.sin(p.am) * lg * (0.55 + 0.35 * p.w);
        p.o.position.z += lg * (p.w - 0.3) * 0.9;
        p.o.quaternion.setFromAxisAngle(p.ax, (1 - e) * 3.6);
        p.o.scale.setScalar(1);
        const tk = tingkat(t),
          kk = KUNCI.reduce((a, k) => a + (x > 1 ? denyut(t, k, 0.2) : 0), 0);
        p.o.material.userData.u.panas.value =
          (x > 1 ? 0.5 * Math.exp(-(x - 1) * 3) : 0) + 0.8 * kk + 0.55 * denyutJam(t);
        p.o.material.userData.u.nyala.value =
          [0.22, 0.4, 0.62, 0.85][tk] * (0.5 + 0.5 * lembut(0.8, 1.6, x)) + 0.35 * denyutJam(t);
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
    const mb = lembut(3.93, 4.16, t);
    bulan.scale.setScalar(Math.max(0.001, mb * 2.6 * (pc > 0 ? 1 - lembut(0, 0.12, pc) : 1)));
    bulan.rotation.z = 0.5 + t * 0.25;
    jarum.forEach((j, i) => {
      const x = lembut(4.02 + i * 0.1, 4.18 + i * 0.1, t);
      j.visible = x > 0 && pc <= 0;
      j.scale.setScalar(Math.max(0.001, x));
      j.rotation.z = -(i ? 1 : 0.16) * (Math.floor(t * 6) * 0.52 + 0.52 * Math.pow((t * 6) % 1, 0.3)) - 2;
    });
  };
  const mPaku = new THREE.MeshStandardMaterial({
      color: 0xffc060,
      metalness: 0.35,
      roughness: 0.4,
      emissive: 0xff8a18,
      emissiveIntensity: 1,
    }),
    paku = {
      o: new THREE.Group(),
      langkah(t) {
        this.o.visible = t >= 6.27;
        mPaku.emissiveIntensity =
          0.16 + 2.2 * Math.exp(-Math.max(0, t - 6.27) * 2.2) + 0.1 * lembut(8, 8.6, t) * (0.8 + 0.2 * Math.sin(t * 6));
      },
    };
  {
    const s = new THREE.Shape();
    for (const [i, [x, y]] of [
      [0, -0.4],
      [0.1, 0.5],
      [0.035, 1.2],
      [0.035, 1.42],
      [0.16, 1.52],
      [0.035, 1.62],
      [0.035, 2.1],
      [0.05, 2.72],
      [0.17, 2.86],
      [0, 3.6],
    ].entries())
      s[i ? 'lineTo' : 'moveTo'](x, y);
    for (const [x, y] of [
      [-0.17, 2.86],
      [-0.05, 2.72],
      [-0.035, 2.1],
      [-0.035, 1.62],
      [-0.16, 1.52],
      [-0.035, 1.42],
      [-0.035, 1.2],
      [-0.1, 0.5],
    ])
      s.lineTo(x, y);
    s.closePath();
    const a = new THREE.Mesh(
      new THREE.ExtrudeGeometry(s, {
        depth: 0.07,
        bevelEnabled: true,
        bevelThickness: 0.025,
        bevelSize: 0.02,
        bevelSegments: 1,
      }),
      mPaku,
    );
    a.position.z = -0.035;
    const b = new THREE.Mesh(
      new THREE.ExtrudeGeometry(sb, {
        depth: 0.08,
        bevelEnabled: true,
        bevelThickness: 0.02,
        bevelSize: 0.015,
        bevelSegments: 1,
        curveSegments: 24,
      }),
      mPaku,
    );
    b.scale.setScalar(0.74);
    b.position.set(0.02, 2.36, -0.03);
    b.rotation.z = 0.25;
    for (const m of [a, b]) {
      m.castShadow = true;
      paku.o.add(m);
    }
    paku.o.position.set(-1.8, 0, -0.3);
    paku.o.rotation.set(0.05, -0.38, 0.1);
    S.add(paku.o);
  }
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
  const SB = [-0.52, 0.8, -0.3],
    lahir = [0.8, 0.967, 1.133, 1.267, 1.4],
    pusB = [-1.75, 4.0, -1.05];
  E.buat(Gelembung, { lahir, pusat: tgn, sumbu: SB, pecah: PUKUL + 0.03, warna: 0xbfd6ff });
  for (const [i, t] of lahir.entries()) {
    E.buat(Bintang, {
      t: t - 0.02,
      lama: 0.26,
      pusat: tgn,
      besar: 1.1 + 0.3 * i,
      warna: ES,
      lengan: [1, 0.5, 0.3, 0],
      kuat: 1.5,
    });
    E.buat(Lampu, { t: t - 0.02, lama: 0.45, pusat: tgn, kuat: 5 + 2.5 * i, warna: 0x9fc8ff, masuk: 0.1 });
  }
  E.buat(Percikan, {
    t: -1.4,
    n: 150,
    pusat: [0, 0, 0],
    R: 9,
    arah: [0, 1, 0],
    sebar: 0.35,
    laju: [0.15, 0.7],
    lama: 3.4,
    besar: 0.022,
    berat: -0.05,
    seret: 0.2,
    warna: 0x8fc4ff,
    warna2: 0xe6f2ff,
    tunda: 1.6,
    pj: 0.03,
    kuat: 1.2,
    seed: 5,
  });
  E.buat(Percikan, {
    t: 0.8,
    n: 120,
    pusat: [0, 0.05, 0],
    R: 4.5,
    arah: [0, 1, 0],
    sebar: 0.2,
    laju: [0.8, 3],
    lama: 0.9,
    besar: 0.03,
    berat: -1,
    seret: 0.5,
    warna: ES,
    warna2: 0xffffff,
    tunda: 0.55,
    pj: 0.06,
    kuat: 1.5,
    seed: 6,
  });
  E.buat(Bintang, {
    t: PUKUL + 0.03,
    lama: 0.42,
    pusat: pusB,
    besar: 15,
    warna: ES,
    lengan: [1, 0.7, 0.35, 0],
    runcing: 90,
    kuat: 1.7,
    pendar: 0.5,
  });
  E.buat(Tiang, {
    t: PUKUL + 0.03,
    lama: 0.42,
    pusat: [-0.55, 2.35, -0.35],
    condong: SB,
    R: 0.16,
    tinggi: 70,
    kuat: 2,
    warna: ES,
  });
  E.buat(Cincin, {
    t: PUKUL + 0.03,
    lama: 0.6,
    pusat: pusB,
    hadap: SB,
    R: 13,
    tebal: 0.035,
    warna: ES,
    kuat: 1.5,
    gerigi: 0.12,
  });
  E.buat(Cincin, { t: PUKUL + 0.06, lama: 0.7, pusat: [0, 0.08, 0], R: 15, tebal: 0.05, warna: ES, kuat: 1.3 });
  E.buat(Lampu, {
    t: PUKUL + 0.03,
    lama: 1.3,
    pusat: [-1.4, 3.6, 0.6],
    kuat: 60,
    warna: 0x9fd0ff,
    masuk: 0.02,
    pangkat: 1.3,
  });
  E.buat(Tanda, {
    t: 2.15,
    lama: 3.15,
    pusat: [0, 0.03, 0],
    R: 4.6,
    masuk: 0.5,
    warna: 0x4a9cff,
    kuat: 0.7,
    laju: 0.8,
  });
  E.buat(Tanda, {
    t: 3.17,
    lama: 2.12,
    pusat: [0, 0.05, 0],
    R: 7.4,
    masuk: 0.4,
    warna: 0xff9a30,
    warna2: 0xffe2b0,
    kuat: 0.6,
    laju: 0.6,
    isi: 0.25,
  });
  // sambungan yang terkunci: kilat di beberapa sendi, percik jatuh, asap tipis
  KUNCI.forEach((k, j) => {
    for (let i = 0; i < 4; i++) {
      const a = 0.5 + i * 1.62 + j * 0.7,
        R = [5.75, 4.6, 3.2][j],
        p = [C0[0] + Math.cos(a) * R, C0[1] + Math.sin(a) * R, C0[2] + 1];
      E.buat(Bintang, {
        t: k - 0.01,
        lama: 0.26,
        pusat: p,
        besar: i ? 3.6 : 6.5,
        warna: 0xffb050,
        lengan: [1, 0.7, 0.4, 0],
        kuat: 1.7,
        maju: 0.4,
      });
      E.buat(Percikan, {
        t: k,
        n: 34,
        pusat: p,
        laju: [2, 9],
        lama: 0.75,
        besar: 0.05,
        berat: 7,
        seret: 1.6,
        warna: 0xffb050,
        warna2: 0xffffff,
        kuat: 1.8,
        seed: j * 7 + i,
      });
    }
    E.buat(Lampu, { t: k, lama: 0.4, pusat: [0, 6, -8], kuat: 120 + 60 * j, warna: 0xffb060 });
  });
  for (const p of pot.filter((p) => p.no % 3 === 0))
    E.buat(Bintang, {
      t: p.mendarat - 0.01,
      lama: 0.15,
      pusat: p.Rm
        ? [C0[0] + Math.cos(p.am) * p.Rm, C0[1] + Math.sin(p.am) * p.Rm, C0[2] + 0.6]
        : [C0[0] + p.cc.position.x, C0[1] + p.cc.position.y, C0[2]],
      besar: 2.2,
      warna: 0xffd9a0,
      lengan: [1, 0.6, 0.3, 0],
      kuat: 1.1,
      maju: 0.4,
    });
  // empat denyut yang makin rapat: sinar, garis tepi, isi, ujung tertutup
  E.buat(Kelopak, { pusat: [C0[0], C0[1], C0[2] - 1.6], w: DENYUT, habis: 5.3, denyut: denyutJam });
  DENYUT.forEach((k, i) => {
    E.buat(Cincin, {
      t: k,
      lama: 0.5,
      pusat: [C0[0], C0[1], C0[2] + 1],
      hadap: [0, 0, 1],
      R: 9 + 3 * i,
      R0: 2,
      tebal: 0.03,
      warna: 0xffc070,
      kuat: 0.7 + 0.2 * i,
    });
    E.buat(Cincin, { t: k, lama: 0.55, pusat: [0, 0.07, 0], R: 7 + 2 * i, tebal: 0.03, warna: 0xffb050, kuat: 1.1 });
    E.buat(Lampu, { t: k, lama: 0.32, pusat: [0, 5.6, -8], kuat: 110 + 50 * i, warna: 0xffc070 });
  });
  const ujung = (k, g) => V(C0[0] + Math.sin(g) * k, C0[1] + Math.cos(g) * k, C0[2] - 1);
  for (let i = 0; i < 12; i++)
    E.buat(Percikan, {
      t: 4.8,
      n: 26,
      pusat: ujung(12, (i / 12) * 6.283 - 0.03).toArray(),
      R: 1.1,
      laju: [0.3, 1.6],
      lama: 0.4,
      besar: 0.1,
      berat: 0,
      seret: 2,
      warna: 0x7fb8ff,
      warna2: 0xffe0a0,
      tunda: 0.25,
      pj: 0.02,
      kuat: 1.7,
      seed: i + 40,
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
    lama: 0.84,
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
  E.buat(Bintang, {
    t: 6.12,
    lama: 0.13,
    pusat: [0, 0.35, -0.6],
    besar: 12,
    warna: 0xdfe8ff,
    lengan: [1, 0.8, 0.5, 0],
    runcing: 120,
    pendar: 0.16,
    kuat: 1.5,
    masuk: 0.05,
    pangkat: 0.2,
  });
  E.buat(JaringRetak, { t: 6.12, lama: 0.13, pusat: [0, 0.05, -0.4], laju: 9 });
  E.buat(JaringRetak, { t: 6.2, lama: 1.25, pusat: [0, 0.06, -0.4], laju: 9 });
  E.buat(PilarDua, {
    t: 6.28,
    lama: 0.95,
    R: 5.0,
    tinggi: 46,
    pusat: [0, 0, -2.6],
    denyut: [
      [0, 0.6],
      [0.2, 0.35],
      [0.4, 0.45],
    ],
  });
  for (const [t, R, w] of [
    [6.48, 17, EM],
    [6.68, 12, ES],
    [7.32, 15, 0xffa040],
  ])
    E.buat(Cincin, { t, lama: 0.55, pusat: [0, 0.12, -1.5], R, tebal: 0.045, warna: w, kuat: 1.2 });
  E.buat(Percikan, {
    t: 6.85,
    n: 200,
    pusat: [0, 0.1, 0],
    R: 9,
    arah: [0, 1, 0],
    sebar: 0.4,
    laju: [0.8, 4],
    lama: 1.3,
    besar: 0.035,
    berat: -0.6,
    seret: 0.7,
    warna: 0xff8a30,
    warna2: 0xffe0a0,
    tunda: 0.7,
    pj: 0.03,
    kuat: 1.8,
    seed: 91,
  });
  E.buat(JarumApi, { R: depan, batas: 21 });
  E.buat(Lampu, { t: PULIH, lama: 0.7, pusat: [0, 1.2, 0], kuat: 26, warna: 0xffa040 });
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
    t: 8.1,
    n: 80,
    pusat: [-1.8, 0.2, -0.2],
    R: 0.9,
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
  // ---- yang membuatnya lebih megah: ledakan bervolume di pusat, jam yang meledak dua kali, dan hujan bara dari celah langit
  E.buat(Semburat, {
    t: 6.28,
    lama: 0.55,
    pusat: [0, 1.4, -1],
    besar: 22,
    palet: [0x07060f, 0x3a2a8a, 0x5f8fff, 0xffe0b0, 0xffffff],
    rusuk: 1.1,
    terang: 2.3,
    gelap: 0.85,
    dingin: 6,
    seed: 0.21,
    maju: 0.8,
  });
  E.buat(Gumpal, {
    t: 6.28,
    lama: 0.75,
    pusat: [0, 1.4, -3.2],
    R: 2.6,
    palet: [0x0c0a20, 0x3a2470, 0x4f86ff, 0xffd8a0, 0xffffff],
    dingin: 3.2,
    mekar: 9,
    terang: 2.2,
    rapat: 1.05,
    seed: 0.47,
    mulaiKikis: 0.36,
  });
  E.buat(Gumpal, {
    t: 6.32,
    lama: 1.9,
    pusat: [0, 1.2, -1],
    ukuran: [11, 2.3, 11],
    bentuk: 'cincin',
    palet: [0x1c1c34, 0x3c3c62, 0x767aa8, 0xc4cbe8, 0xffffff],
    suhu: (um) => 0.42 - 0.22 * um,
    pendar: 0.25,
    mekar: 2.4,
    terang: 0.62,
    rapat: 3,
    tonjol: 0.34,
    seed: 0.9,
    mulaiKikis: 0.4,
    tepi: 0,
  });
  E.buat(Kubah, { t: 6.28, lama: 0.42, pusat: [0, 0.4, -1], R: 14, palet: 'emas', kuat: 0.8, terang: 1.9 });
  for (const [t, x, y, z, R, pl] of [
    [6.66, -3.4, 8.2, -13, 3.0, 'api'],
    [6.85, 3.8, 5.4, -12.4, 2.6, 'api'],
    [7.05, 0, 6.6, -13, 4.2, 'emas'],
    [7.25, -6.6, 3.6, -12, 2.2, 'api'],
    [7.4, 6.2, 8.6, -13, 2.4, 'api'],
  ]) {
    E.buat(Gumpal, {
      t,
      lama: 0.72,
      pusat: [x, y, z],
      R,
      palet: pl,
      dingin: 3.8,
      mekar: 10,
      terang: 2.1,
      rapat: 1.1,
      seed: (t * 1.7) % 1,
      mulaiKikis: 0.32,
    });
    E.buat(Lampu, { t, lama: 0.5, pusat: [x * 0.7, y * 0.8, z + 3], kuat: 60, warna: 0xffa045 });
  }
  E.buat(Semburat, {
    t: 7.05,
    lama: 0.45,
    pusat: [0, 6.6, -12],
    besar: 22,
    palet: 'emas',
    rusuk: 1.3,
    terang: 2.0,
    gelap: 0.5,
    dingin: 7,
    seed: 0.66,
    maju: 1,
  });
  E.buat(Meteor, {
    t: 6.7,
    lama: 2.0,
    n: 34,
    sebar: 0.95,
    tempuh: 0.5,
    tebal: 0.55,
    pj: 0.42,
    kuat: 1.25,
    warna: 0xffb050,
    warna2: 0xc03a10,
    dari: { x: [-40, 50], y: [30, 46], z: [-52, -34] },
    ke: { x: [-13, 13], y: [0, 0.2], z: [-16, 2] },
    seed: 21,
  });
  E.buat(Cakram, {
    t: 4.55,
    lama: 0.76,
    pusat: [C0[0], C0[1], C0[2] - 7],
    R: 19,
    miring: [1.35, 0, 0.25],
    n: 2200,
    keping: 0.014,
    masuk: 0.5,
    laju: 1.6,
    w1: 0xfff0d0,
    w2: 0xffa040,
    w3: 0x9a2a10,
  });
  const dn = (i, x) =>
    [
      [-0.6 + 0.1 * i, 0.7 + 0.05 * i, 10.6 - 1.15 * i],
      [0, 5.2 - 0.12 * i, -6],
    ][x];
  const kam = new Kamera(
    pg,
    [
      {
        t: 0,
        tangan: 0.012,
        k: [
          { t: 0, p: [1.7, 1.75, -4.6], l: [-0.15, 1.65, 0], fov: 42 },
          { t: 0.8, p: [2.5, 0.42, -7.6], l: [-0.5, 2.35, 0], fov: 46, r: -1.5, e: 'l' },
        ],
      },
      {
        t: 0.8,
        tangan: 0.014,
        k: [
          { t: 0.8, p: [1.5, 0.62, 4.3], l: [-0.75, 2.55, -0.6], fov: 54, r: 3 },
          { t: 1.45, p: [1.1, 0.45, 5.6], l: [-0.95, 3.0, -0.8], fov: 56, r: 6, e: 's' },
          { t: 1.63, p: [0.95, 0.42, 5.2], l: [-0.9, 3.0, -0.8], fov: 53, r: 7, e: 'i2' },
          { t: 2.0, p: [0.1, 0.9, 9.4], l: [-0.1, 2.7, -3], fov: 56, r: 0, e: 'o3' },
          { t: 2.8, p: [0, 0.62, 9.6], l: [0, 3.5, -4.5], fov: 56, e: 's' },
          { t: 3.95, p: [-0.7, 0.55, 10.2], l: [0, 4.7, -6], fov: 55, e: 's' },
        ],
      },
      {
        t: 3.95,
        tangan: 0.012,
        k: [
          { t: 3.95, p: [1.25, 0.75, 2.3], l: [-0.15, 4.2, -9], fov: 52, r: -5 },
          { t: 4.27, p: [1.0, 0.95, 1.75], l: [-0.1, 4.5, -9], fov: 50, r: -2, e: 'l' },
        ],
      },
      {
        t: 4.27,
        tangan: 0.012,
        k: [
          ...DENYUT.flatMap((k, i) => [
            { t: k, p: dn(i, 0), l: dn(i, 1), fov: 60, e: 'l' },
            { t: k + 0.07, p: dn(i + 0.85, 0), l: dn(i + 0.85, 1), fov: 59, r: (i % 2 ? 1 : -1) * 0.8, e: 'o3' },
          ]),
          { t: 5.4, p: dn(4, 0), l: dn(4, 1), fov: 58, e: 'l' },
        ],
      },
      { t: 5.3, tangan: 0, k: [{ t: 5.3, p: [0, 1.6, 8], l: [0, 1.6, -1], fov: 50 }] },
      {
        t: 6.05,
        tangan: 0,
        k: [
          { t: 6.05, p: [-0.5, 0.95, 4.2], l: [0.1, 1.5, -3], fov: 54, r: 4 },
          { t: 6.27, p: [-0.45, 0.9, 3.9], l: [0.1, 1.5, -3], fov: 54, r: 4, e: 'l' },
        ],
      },
      {
        t: 6.27,
        tangan: 0.01,
        k: [
          { t: 6.27, p: [-0.4, 0.9, 3.6], l: [0.1, 2.3, -5], fov: 54, r: 4 },
          { t: 6.55, p: [-1.0, 0.95, 9.6], l: [0.3, 4.6, -7], fov: 60, r: 1.5, e: 'o3' },
          { t: 7.05, p: [-1.5, 0.85, 10.2], l: [0.5, 5.0, -8], fov: 60, r: 0, e: 'l' },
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
          { t: 7.72, p: [-1.3, 1.5, 7.9], l: [0.4, 3.6, -7], fov: 56, r: 0 },
          { t: 8.62, p: [0.2, 2.3, 8.6], l: [-0.4, 1.9, -4], fov: 54, r: 0, e: 's' },
        ],
      },
      {
        t: 8.62,
        tangan: 0.01,
        k: [
          { t: 8.62, p: [2.2, 0.85, -3.3], l: [-0.55, 1.65, 0], fov: 46 },
          { t: 9.4, p: [2.75, 1.15, -3.75], l: [-0.5, 1.7, 0], fov: 46, e: 'o2' },
        ],
      },
    ],
    [
      [PUKUL + 0.03, 1.8, 0.45],
      [2.1, 0.5, 0.5],
      [KUNCI[0], 0.35, 0.2],
      [KUNCI[1], 0.45, 0.2],
      [KUNCI[2], 0.7, 0.25],
      ...DENYUT.map((k, i) => [k, 0.35 + 0.2 * i, 0.22]),
      [6.12, 1.2, 0.12],
      [6.28, 2.6, 0.5],
      [6.48, 0.9, 0.25],
      [6.66, 0.8, 0.3],
      [7.05, 1.4, 0.4],
      [7.4, 0.7, 0.3],
    ],
  );
  const J = [
    [0, 0, 0, 0, 0, 0, 0],
    [0.35, 6, 2, 2, -3, 0, 0],
    [0.72, -158, 14, -7, 14, -6, 5],
    [0.8, -172, 16, -9, 17, -9, 7],
    [1.42, -166, 22, -13, 20, -14, 11],
    [1.54, -138, 30, 8, 4, -20, 16],
    [1.61, -178, -14, -12, 24, 10, -14, 'i2'],
    [2.0, -172, -20, -12, 20, 8, -10],
    [2.6, -70, -58, -9, 16, 0, 0],
    [3.95, -58, -58, -13, 20, 0, 0],
    [4.36, -80, -80, -10, 20, -4, 4],
    [5.26, -168, -168, -14, 26, -6, 6],
    [6.05, -172, -172, -16, 10, -8, 8],
    [6.13, -28, -28, 34, 20, -38, 30, 'i2'],
    [7.4, -26, -26, 30, 18, -36, 28],
    [8.1, 0, 0, 0, 0, 0, 0],
    [9.4, 0, 0, 0, 0, 0, 0],
  ];
  const pose = (t) => {
    let i = 0;
    while (i + 1 < J.length && J[i + 1][0] <= t) i++;
    const a = J[i],
      b = J[Math.min(i + 1, J.length - 1)],
      k = b === a ? 0 : MUDAH[b[7] || 'io']((t - a[0]) / (b[0] - a[0])),
      v = a.slice(0, 7).map((x, j) => x + (b[j] - x) * k);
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
      0.55 * lembut(5.3, 5.8, t) * (1 - lembut(6.05, 6.13, t)) +
      0.22 * lembut(1.55, 1.62, t) * (1 - lembut(1.7, 1.95, t));
    const tiup =
      0.35 +
      0.5 * lembut(0.8, 1.5, t) * (1 - lembut(7.9, 8.6, t)) +
      0.5 * denyut(t, PUKUL, 0.6) +
      0.5 * denyut(t, 6.28, 1);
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
    ke(t0) {
      const t = ketuk(t0);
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
      pg.kam.updateMatrixWorld();
      pg.kam.matrixWorldInverse.copy(pg.kam.matrixWorld).invert();
      pg.lalu = s0 === s.i ? vp : null;
      const pagi = t > 5 ? 1 : 0,
        malam = lembut(PUKUL, PUKUL + 0.3, t) * (1 - lembut(7.8, 8.5, t)),
        gelap = t >= 5.3 && t < 6.05;
      siang.material.uniforms.pagi.value = pagi;
      siang.material.uniforms.pus.value.set(...(pagi ? [0, 0.12, -1] : [-0.35, 0.55, -1])).normalize();
      siang.material.uniforms.buka.value =
        t < 5
          ? Math.pow(Math.max(0, (t - PUKUL - 0.02) / 0.62), 1.5)
          : t < 7.7
            ? 1
            : Math.max(0, 0.45 - (t - 7.7) * 0.62);
      siang.visible = siang.material.uniforms.buka.value < (t < 5 ? 0.79 : 0.9);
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
        ap(malam, pagi ? 0.62 : 0.04, ap(em, 0.02, 0.07)),
        ap(malam, pagi ? 0.76 : 0.055, ap(em, 0.035, 0.028)),
        ap(malam, pagi ? 0.9 : 0.08, ap(em, 0.1, 0.02)),
      );
      pg.S.fog.density = pagi || malam > 0.5 ? 0.004 : 0.016;
      const c1 = new THREE.Color(pagi ? 0xfff2dc : 0xa9c0ea).lerp(
          new THREE.Color(rb ? 0xb9b0ff : 0xa8c4ff).lerp(new THREE.Color(0xffa850), em),
          malam,
        ),
        c2 = new THREE.Color(pagi ? 0xbfd8ff : 0x3c4c6c).lerp(
          new THREE.Color(rb ? 0x4a4688 : 0x4a66c0).lerp(new THREE.Color(0x6a3a22), em),
          malam,
        ),
        c3 = new THREE.Color(pagi ? 0x8d93a0 : 0x10141f).lerp(new THREE.Color(0x141a38), malam);
      D.cahaya(
        c1.getHex(),
        ap(malam, pagi ? 2.5 : 0.85, ap(em, 1.0, 0.6)),
        c2.getHex(),
        c3.getHex(),
        ap(malam, pagi ? 1.05 : 0.5, ap(em, 0.42, 0.3)),
        malam > 0.5 && t > 2.9 && t < 7.9 ? [0.35, 0.55, -0.9] : pagi ? [0.5, 0.8, 0.45] : [-0.45, 0.5, 0.75],
        (pagi ? 0.4 : 0.34) + malam * (em ? 0.1 : 0.35),
        em > 0.5 ? 0xffb870 : 0x8fb8ff,
      );
      jauh.visible = t < 2.45 || depan(t) > 20;
      L.visible = !(t > 2.9 && t < 6.3);
      for (const m of [mf, mj]) {
        const u = m.userData.u;
        u.basah.value = pagi ? 0.12 : 1;
        u.wkt.value = t;
        u.rt.value.set(0, 0, 14 * lembut(1.98, 2.3, t), t < 3 ? lembut(1.98, 2.05, t) : 0);
        u.wG.value.set(...(pagi ? [2.2, 0.75, 0.12] : [0.4, 0.9, 2.4]));
      }
      puing.langkah(t, { naik: 2.05, ledak: 6.28, pulih: PULIH + 0.12, redam: t >= 5.3 && t < 6.27 });
      tepiU.w.value.set(
        ...(t < PUKUL
          ? [0.62, 0.74, 1]
          : em > 0.5
            ? [1.3, 0.62, 0.2]
            : pagi && t > 7.9
              ? [0.8, 0.9, 1]
              : [0.55, 0.8, 1.6]),
      );
      tepiU.k.value = (t > 8 ? 0.0 : 1) * (0.8 + 0.8 * denyut(t, PUKUL, 0.5) + denyutJam(t));
      paku.langkah(t);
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
        11 * (1 - Math.exp(-Math.max(0, t - 6.28) * 6)),
        t >= 6.28 ? 1.2 * Math.exp(-(t - 6.28) * 0.8) * (1 - lembut(7.7, 8.1, t)) : 0,
      );
      D.uF.wRetak.value.set(1.9, 0.6, 0.16);
      D.langkah(t, V(0, 0, -3));
      E.langkah(t);
      const o = {
        bias: 0.26,
        vin: 0.2 + 0.2 * malam,
        butir: 0.011,
        jenuh: 1.12,
        eks: t < PUKUL ? 1.15 : 1 - 0.6 * lembut(5.17, 5.3, t) * (t < 5.3 ? 1 : 0),
        pisah: 0.002 + 0.012 * denyut(t, PUKUL, 0.35) + 0.004 * denyutJam(t) + 0.03 * denyut(t, 6.28, 0.5),
        pusar: 0.16 * denyut(t, PUKUL + 0.03, 0.3) + 0.05 * denyutJam(t) + 0.4 * denyut(t, 6.28, 0.3),
        kilat: 0.35 * denyut(t, PUKUL + 0.03, 0.08) + 0.95 * denyut(t, 6.275, 0.085, 1.2),
        wKilat: t < 5 ? [0.8, 0.92, 1] : [1, 0.98, 0.94],
        redup: gelap ? 1 : 0.45 * (t >= 6.28 ? Math.exp(-(t - 6.28) * 2) : 0),
        wRedup: gelap ? [0, 0, 0] : [0.0, 0.01, 0.04],
        pusat: pg.layar(t < 2.2 ? V(...pusB) : t < 6 ? V(0, 5.6, -13) : V(0, 1, -1)).slice(0, 2),
        palang: 0.06 * (t < 0.8 ? 1 : 1 - lembut(8.2, 8.7, t)),
      };
      gb.visible = !gelap;
      if (gelap) o.pantul = false;
      const fr = Math.floor((t0 - 5.8) * 30 + 0.01);
      // tinta hitam, tinta putih, bintang dan retak tiga frame, satu frame nyaris hitam, baru putih
      if (Math.abs(t - PUKUL) < 0.016) Object.assign(o, { tinta: 1, balik: 1, benih: 9.3, ambang: 0.3, laju: 0 });
      if (fr === 0 || fr === 1) Object.assign(o, { tinta: 1, balik: 1 - fr, benih: 4 + fr * 23, laju: 0, ambang: 0.3 });
      if (fr >= 2 && fr <= 4) Object.assign(o, { redup: 0.93, wRedup: [0, 0, 0.004], pisah: 0 });
      if (fr === 5) Object.assign(o, { redup: 1, wRedup: [0, 0, 0], eks: 0.05, bias: 0.1, pantul: false, pisah: 0 });
      pg.atur(o);
      pg.gambar(t);
    },
  };
}
