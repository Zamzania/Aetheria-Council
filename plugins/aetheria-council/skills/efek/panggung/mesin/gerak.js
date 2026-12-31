// Pose dari niat, bukan dari sudut sendi: letak pinggul, kaki, tangan, dan arah bilah. Siku dan lutut dihitung (IK dua tulang).
import * as THREE from 'three';
export const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z),
  Qe = (d, o = 'YXZ') =>
    new THREE.Quaternion().setFromEuler(
      new THREE.Euler((d[0] * Math.PI) / 180, (d[1] * Math.PI) / 180, (d[2] * Math.PI) / 180, o),
    );
const jepit = (x, a, b) => Math.max(a, Math.min(b, x));
export const MUDAH = {
  l: (x) => x,
  d: () => 0,
  io: (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2),
  s: (x) => x * x * (3 - 2 * x),
  i: (x) => x * x * x,
  i2: (x) => x * x,
  o: (x) => (x >= 1 ? 1 : 1 - Math.pow(2, -9 * x)),
  o2: (x) => 1 - (1 - x) * (1 - x),
  o3: (x) => 1 - Math.pow(1 - x, 3),
  ob: (x) => 1 + 2.2 * Math.pow(x - 1, 3) + 1.2 * Math.pow(x - 1, 2),
};
// Nilai awal tiap bagian pose. Satuan meter dan derajat, tokoh menghadap +Z, kirinya +X.
export const DASAR = {
  akar: [0, 0, 0],
  hadap: 0,
  h: [0, -0.06, 0],
  p: [0, 0, 0],
  s: [4, 0, 0],
  k: [0, 0, 0],
  tR: [-0.26, -0.42, 0.16],
  eR: [-0.5, -0.3, -0.8],
  b: [-0.25, -0.55, 0.8],
  bu: [-1, 0, 0],
  tL: [0.27, -0.46, 0.08],
  eL: [0.5, -0.3, -0.8],
  jL: [0, -1, 0],
  mL: [-1, 0, 0],
  cL: 0.35,
  cR: 1,
  dua: 0,
  fR: [-0.13, 0, -0.1],
  yR: -22,
  nR: 0,
  fL: [0.12, 0, 0.14],
  yL: 14,
  nL: 0,
  lR: 0,
  lL: 0,
  mata: 0,
  marah: 0.35,
};
const ARAH = new Set(['tR', 'tL']),
  SATUAN = new Set(['b', 'bu', 'jL', 'mL', 'eR', 'eL']);
const antaraArah = (a, b, u, satuan) => {
  const A = V(...a),
    B = V(...b),
    ra = A.length() || 1e-6,
    rb = B.length() || 1e-6;
  A.divideScalar(ra);
  B.divideScalar(rb);
  const q = new THREE.Quaternion().setFromUnitVectors(A, B);
  const s = new THREE.Quaternion().slerp(q, u);
  if (u > 1 || u < 0) {
    s.set(q.x * u, q.y * u, q.z * u, 1 + (q.w - 1) * u).normalize();
  }
  A.applyQuaternion(s).multiplyScalar(satuan ? 1 : ra + (rb - ra) * u);
  return A.toArray();
};
export class Lakon {
  constructor(kunci) {
    let k = { ...DASAR };
    this.k = kunci.map((x) => {
      k = { ...k, ...x };
      delete k.e;
      return { ...k, e: x.e || 'io', t: x.t };
    });
  }
  di(t) {
    const K = this.k;
    if (t <= K[0].t) return K[0];
    if (t >= K[K.length - 1].t) return K[K.length - 1];
    let i = 0;
    while (K[i + 1].t <= t) i++;
    const a = K[i],
      b = K[i + 1],
      u = MUDAH[b.e]((t - a.t) / (b.t - a.t)),
      o = {};
    for (const n in DASAR) {
      const x = a[n],
        y = b[n];
      if (x === y || (Array.isArray(x) && x.every((v, j) => v === y[j]))) o[n] = x;
      else if (ARAH.has(n)) o[n] = antaraArah(x, y, u, false);
      else if (SATUAN.has(n)) o[n] = antaraArah(x, y, u, true);
      else if (Array.isArray(x)) o[n] = x.map((v, j) => v + (y[j] - v) * u);
      else o[n] = x + (y - x) * u;
    }
    return o;
  }
}
const X = V(1, 0, 0),
  Y = V(0, 1, 0),
  Z = V(0, 0, 1);
const basis = (d, n) => {
  const a = d.clone().normalize(),
    c = n.clone().addScaledVector(a, -n.dot(a));
  if (c.lengthSq() < 1e-8) c.set(0, 0, 1).addScaledVector(a, -a.z);
  c.normalize();
  return new THREE.Matrix4().makeBasis(a, c, a.clone().cross(c));
};
// putaran yang membawa pasangan arah (d0,n0) ke (d1,n1)
const pasangArah = (d0, n0, d1, n1) =>
  new THREE.Quaternion().setFromRotationMatrix(basis(d1, n1).multiply(basis(d0, n0).transpose()));
export function ik(akar, sasaran, kutub, l1, l2) {
  const d = sasaran.clone().sub(akar);
  let L = d.length();
  const m = (l1 + l2) * 0.9985;
  const s = L > m ? akar.clone().addScaledVector(d, m / L) : sasaran.clone();
  L = Math.min(Math.max(L, Math.abs(l1 - l2) + 0.02), m);
  d.normalize();
  const p = kutub.clone().addScaledVector(d, -kutub.dot(d));
  if (p.lengthSq() < 1e-6) p.set(0, 0, 1).addScaledVector(d, -d.z);
  p.normalize();
  const c = jepit((l1 * l1 + L * L - l2 * l2) / (2 * l1 * L), -1, 1),
    si = Math.sqrt(1 - c * c);
  return {
    sendi: akar
      .clone()
      .addScaledVector(d, l1 * c)
      .addScaledVector(p, l1 * si),
    ujung: s,
  };
}
export class Rangka {
  constructor(rehat) {
    this.r = rehat;
    const j = (a, b) => rehat[a].distanceTo(rehat[b]);
    this.lengan = [j('leftUpperArm', 'leftLowerArm'), j('leftLowerArm', 'leftHand')];
    this.kaki = [j('leftUpperLeg', 'leftLowerLeg'), j('leftLowerLeg', 'leftFoot')];
    this.of = (a, b) => rehat[b].clone().sub(rehat[a]);
  }
  // hasil di ruang tokoh: q = putaran dunia tiap tulang terhadap pose T, p = letak sendi
  hitung(P) {
    const r = this.r,
      q = {},
      p = {},
      of = this.of;
    const qh = Qe(P.p);
    q.hips = qh;
    const pasang = (anak, induk) => {
      p[anak] = p[induk].clone().add(of(induk, anak).applyQuaternion(q[induk]));
    };
    let hp = r.hips.clone().add(V(...P.h));
    const sasK = {};
    for (const S of ['R', 'L']) {
      const f = P['f' + S];
      sasK[S] = V(f[0], r.leftFoot.y + f[1], f[2]);
    }
    // pinggul turun sendiri kalau kaki tidak sampai
    for (let n = 0; n < 3; n++)
      for (const S of ['R', 'L']) {
        const nm = S === 'R' ? 'right' : 'left';
        const ul = hp.clone().add(of('hips', nm + 'UpperLeg').applyQuaternion(qh));
        const m = (this.kaki[0] + this.kaki[1]) * 0.995,
          dx = ul.x - sasK[S].x,
          dz = ul.z - sasK[S].z,
          dh = Math.sqrt(Math.max(0, m * m - dx * dx - dz * dz)),
          lebih = ul.y - sasK[S].y - dh;
        if (lebih > 0 && !P['l' + S]) hp.y -= lebih;
      }
    p.hips = hp;
    const qs = Qe(P.s),
      sebagian = (w) => new THREE.Quaternion().slerp(qs, w);
    pasang('spine', 'hips');
    q.spine = qh.clone().multiply(sebagian(0.3));
    pasang('chest', 'spine');
    q.chest = qh.clone().multiply(sebagian(0.65));
    pasang('upperChest', 'chest');
    q.upperChest = qh.clone().multiply(qs);
    pasang('neck', 'upperChest');
    const qk = Qe(P.k);
    q.neck = q.upperChest.clone().multiply(new THREE.Quaternion().slerp(qk, 0.4));
    pasang('head', 'neck');
    q.head = q.upperChest.clone().multiply(qk);
    const tengah = p.upperChest.clone().add(of('upperChest', 'leftUpperArm').setX(0).applyQuaternion(q.upperChest));
    p.tengah = tengah;
    const b = V(...P.b).normalize();
    let tangan = { R: tengah.clone().add(V(...P.tR)), L: tengah.clone().add(V(...P.tL)) };
    if (P.dua > 0) tangan.L.lerp(tangan.R.clone().addScaledVector(b, -0.13), P.dua);
    for (const S of ['R', 'L']) {
      const nm = S === 'R' ? 'right' : 'left',
        s = S === 'R' ? -1 : 1;
      // bahu ikut naik dan maju ke arah tangan
      pasang(nm + 'Shoulder', 'upperChest');
      const b0 = p[nm + 'Shoulder'].clone().add(of(nm + 'Shoulder', nm + 'UpperArm').applyQuaternion(q.upperChest));
      const ar = tangan[S].clone().sub(b0).normalize();
      const netral = V(s * 0.55, -0.8, 0)
        .applyQuaternion(q.upperChest)
        .normalize();
      const qb = new THREE.Quaternion().slerp(new THREE.Quaternion().setFromUnitVectors(netral, ar), 0.16);
      q[nm + 'Shoulder'] = qb.multiply(q.upperChest);
      pasang(nm + 'UpperArm', nm + 'Shoulder');
      const kut = V(...P['e' + S]);
      const { sendi, ujung } = ik(p[nm + 'UpperArm'], tangan[S], kut, ...this.lengan);
      p[nm + 'LowerArm'] = sendi;
      p[nm + 'Hand'] = ujung;
      const d1 = sendi
          .clone()
          .sub(p[nm + 'UpperArm'])
          .normalize(),
        d2 = ujung.clone().sub(sendi).normalize();
      let ns = d1.clone().cross(d2);
      if (ns.lengthSq() < 1e-5) ns = kut.clone().cross(d1);
      ns.normalize();
      const d0 = V(s, 0, 0),
        n0 = V(0, -s, 0); // pose T: siku menekuk ke depan (+Z), sumbu engselnya Y
      q[nm + 'UpperArm'] = pasangArah(d0, n0, d1, ns);
      const qL = pasangArah(d0, n0, d2, ns);
      if (S === 'R') {
        let e = V(...P.bu);
        const f = d2.clone().addScaledVector(b, -d2.dot(b));
        if (f.lengthSq() > 0.05) e = f.normalize().lerp(e, 0.12);
        q.rightHand = pasangArah(Z, V(-1, 0, 0), b, e);
      } else {
        let j = V(...P.jL),
          m = V(...P.mL);
        let qt = pasangArah(X, V(0, -1, 0), j, m);
        if (P.dua > 0.5) {
          const f = d2.clone().addScaledVector(b, -d2.dot(b)).normalize();
          qt = pasangArah(Z, X, b, f);
        }
        q.leftHand = qt;
      }
      // lengan bawah ikut berputar separuh dari pergelangan
      const rel = qL
        .clone()
        .invert()
        .multiply(q[nm + 'Hand']);
      const tw = new THREE.Quaternion(rel.x, 0, 0, rel.w).normalize();
      q[nm + 'LowerArm'] = qL.multiply(new THREE.Quaternion().slerp(tw, 0.5));
    }
    for (const S of ['R', 'L']) {
      const nm = S === 'R' ? 'right' : 'left';
      pasang(nm + 'UpperLeg', 'hips');
      const yaw = (P['y' + S] * Math.PI) / 180;
      const maju = V(Math.sin(yaw), 0, Math.cos(yaw)),
        kut = maju
          .clone()
          .multiplyScalar(1.2)
          .add(Z.clone().applyQuaternion(qh).multiplyScalar(0.7))
          .add(V(S === 'R' ? -0.18 : 0.18, 0.12, 0));
      const { sendi, ujung } = ik(p[nm + 'UpperLeg'], sasK[S], kut, ...this.kaki);
      p[nm + 'LowerLeg'] = sendi;
      p[nm + 'Foot'] = ujung;
      const d1 = sendi
          .clone()
          .sub(p[nm + 'UpperLeg'])
          .normalize(),
        d2 = ujung.clone().sub(sendi).normalize();
      let ns = d2.clone().cross(d1);
      if (ns.lengthSq() < 1e-5) ns = d1.clone().cross(kut).negate();
      ns.normalize();
      const d0 = V(0, -1, 0),
        n0 = V(-1, 0, 0);
      q[nm + 'UpperLeg'] = pasangArah(d0, n0, d1, ns);
      q[nm + 'LowerLeg'] = pasangArah(d0, n0, d2, ns);
      q[nm + 'Foot'] = new THREE.Quaternion()
        .setFromAxisAngle(Y, yaw)
        .multiply(new THREE.Quaternion().setFromAxisAngle(X, (P['n' + S] * Math.PI) / 180));
      if (P['l' + S]) {
        q[nm + 'Foot'].slerp(
          q[nm + 'LowerLeg'].clone().multiply(new THREE.Quaternion().setFromAxisAngle(X, 0.75)),
          P['l' + S],
        );
      }
      q[nm + 'Toes'] = q[nm + 'Foot']
        .clone()
        .multiply(new THREE.Quaternion().setFromAxisAngle(X, (-Math.max(0, P['n' + S]) * 0.8 * Math.PI) / 180));
    }
    // pusat genggaman
    p.genggam = p.rightHand.clone().add(V(-0.075, -0.03, 0).applyQuaternion(q.rightHand));
    q.bilah = q.rightHand;
    p.bilah = b;
    return { q, p };
  }
}
const JARI = ['Thumb', 'Index', 'Middle', 'Ring', 'Little'];
export function terapkan(vrm, hasil, P, rehat) {
  const H = vrm.humanoid,
    v0 = vrm.meta.metaVersion === '0';
  const kon = (q) => (v0 ? new THREE.Quaternion(-q.x, q.y, -q.z, q.w) : q.clone());
  const INDUK = { spine: 'hips', chest: 'spine', upperChest: 'chest', neck: 'upperChest', head: 'neck' };
  for (const s of ['left', 'right'])
    Object.assign(INDUK, {
      [s + 'Shoulder']: 'upperChest',
      [s + 'UpperArm']: s + 'Shoulder',
      [s + 'LowerArm']: s + 'UpperArm',
      [s + 'Hand']: s + 'LowerArm',
      [s + 'UpperLeg']: 'hips',
      [s + 'LowerLeg']: s + 'UpperLeg',
      [s + 'Foot']: s + 'LowerLeg',
      [s + 'Toes']: s + 'Foot',
    });
  const h = H.getNormalizedBoneNode('hips');
  h.quaternion.copy(kon(hasil.q.hips));
  const d = hasil.p.hips;
  h.position.set(v0 ? -d.x : d.x, d.y, v0 ? -d.z : d.z);
  for (const n in INDUK) {
    const o = H.getNormalizedBoneNode(n);
    if (o) o.quaternion.copy(kon(hasil.q[INDUK[n]].clone().invert().multiply(hasil.q[n])));
  }
  for (const [s, c, t] of [
    ['left', P.cL, 1],
    ['right', P.cR, -1],
  ])
    for (const j of JARI)
      ['Proximal', 'Intermediate', 'Distal'].forEach((r, i) => {
        let o = H.getNormalizedBoneNode(s + j + (j === 'Thumb' ? ['Metacarpal', 'Proximal', 'Distal'][i] : r));
        if (!o) return;
        const g =
          j === 'Thumb'
            ? [0, 0.5, 0.45][i] * c
            : [1.25, 1.55, 0.9][i] * c * (j === 'Little' ? 1.05 : 1) + (i === 0 ? (1 - c) * 0.05 : 0);
        const q =
          j === 'Thumb'
            ? new THREE.Quaternion().setFromAxisAngle(Y, -t * g)
            : new THREE.Quaternion().setFromAxisAngle(Z, -t * g);
        o.quaternion.copy(kon(q));
      });
}
