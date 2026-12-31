// Gaya giliran (HSR): pose diam, satu garis miring, pose ditahan sambil warna mendingin, lalu dunia robek dan berganti.
import * as THREE from 'three';
import { siapkan, putar } from './dasar.js';
import { Kamera, denyut } from '../mesin/kamera.js';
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
export const AKHIR = 6.4;
const M = 0xff4fb0,
  U = 0x8a5bff,
  BT = 0x3f4dff;
export async function buat({ w, h }) {
  const X = await siapkan({ w, h });
  const { pg, D, A, B, E } = X;
  const z0 = 2.6;
  const lakonA = new Lakon([
    {
      t: 0,
      akar: [0, 0, z0],
      hadap: 180,
      h: [0, -0.05, 0],
      p: [2, -22, 0],
      s: [2, -16, 0],
      k: [0, 30, 0],
      tR: [-0.4, -0.36, -0.06],
      b: [-0.35, -0.75, -0.55],
      tL: [0.2, 0.02, 0.36],
      eL: [0.9, -0.4, 0],
      jL: [-0.2, 0.95, 0.2],
      mL: [0, -0.3, -1],
      cL: 0.2,
      fR: [-0.16, 0, -0.2],
      yR: -30,
      fL: [0.12, 0, 0.2],
    },
    { t: 0.35, e: 'l' },
    {
      t: 0.78,
      e: 's',
      h: [0, -0.36, -0.12],
      p: [14, -52, 0],
      s: [14, -36, 6],
      k: [-14, 70, 0],
      tR: [-0.46, 0.06, -0.34],
      eR: [-0.7, 0.3, -0.6],
      b: [-0.62, 0.3, -0.72],
      tL: [0.1, -0.05, 0.5],
      jL: [0, 0, 1],
      mL: [-1, 0, 0],
      fR: [-0.24, 0, -0.44],
      yR: -60,
      fL: [0.12, 0, 0.34],
    },
    { t: 0.98, e: 'l', h: [0, -0.39, -0.14], s: [16, -40, 7] },
    {
      t: 1.08,
      e: 'i',
      akar: [0, 0, -1.9],
      h: [0, -0.46, 0.26],
      p: [22, 40, 0],
      s: [20, 42, -8],
      k: [-20, -60, 4],
      tR: [0.4, -0.12, -0.02],
      eR: [-0.1, -0.7, 0.4],
      b: [0.74, 0.2, -0.64],
      tL: [0.38, 0.1, -0.44],
      jL: [0.4, 0.3, -0.9],
      mL: [0, -1, 0],
      fR: [-0.3, 0.04, -0.72],
      nR: 44,
      yR: -20,
      fL: [0.15, 0, 0.7],
    },
    { t: 2.06, e: 'l', tR: [0.395, -0.125, -0.03] },
    { t: 2.5, e: 's', h: [0, -0.42, 0.24] },
    // ke atas: siluet di depan cakram
    {
      t: 2.9,
      e: 'd',
      akar: [0, 30, 0],
      hadap: 180,
      h: [0, 0, 0],
      p: [-10, 0, 0],
      s: [-14, 0, 0],
      k: [16, 0, 0],
      tR: [-0.4, 0.3, -0.05],
      eR: [-0.8, 0.3, -0.3],
      b: [-0.75, 0.65, 0],
      tL: [0.44, 0.22, -0.05],
      jL: [0.7, 0.6, 0.1],
      mL: [0, 0, 1],
      cL: 0.1,
      lR: 1,
      lL: 1,
      fR: [-0.09, 0.18, -0.1],
      fL: [0.1, 0.55, 0.1],
      nR: 0,
      mata: 0,
    },
    { t: 3.9, e: 's', s: [-20, 0, 0], h: [0, 0.12, 0], tR: [-0.44, 0.36, -0.1], tL: [0.5, 0.3, -0.1] },
    {
      t: 4.1,
      e: 'i',
      p: [16, 0, 0],
      s: [20, 0, 0],
      k: [-16, 0, 0],
      tR: [-0.05, 0.0, 0.55],
      b: [0.1, -0.8, 0.6],
      dua: 1,
    },
    { t: 4.3, e: 'l' },
    {
      t: 4.3,
      e: 'd',
      akar: [0, 0, -1.9],
      hadap: 180,
      h: [0, -0.32, 0.05],
      p: [10, 30, 0],
      s: [8, 26, 0],
      k: [-10, -50, 0],
      tR: [-0.34, -0.34, 0.12],
      b: [-0.5, -0.5, 0.7],
      tL: [0.4, -0.1, -0.2],
      dua: 0,
      lR: 0,
      lL: 0,
      fR: [-0.22, 0, -0.36],
      nR: 20,
      fL: [0.16, 0, 0.36],
    },
    { t: 5.3, e: 'l' },
    {
      t: 6.2,
      e: 's',
      h: [0, -0.05, 0],
      p: [0, 14, 0],
      s: [0, 10, 0],
      k: [2, -24, 0],
      tR: [-0.37, -0.38, 0.08],
      b: [-0.45, -0.75, 0.5],
      tL: [0.27, -0.45, 0.06],
      fR: [-0.14, 0, -0.1],
      nR: 0,
      fL: [0.12, 0, 0.16],
    },
    { t: 6.4, e: 'l' },
  ]);
  const lakonB = new Lakon([
    {
      t: 0,
      akar: [0, 0, -4.6],
      hadap: 0,
      h: [0, -0.12, 0],
      p: [4, 18, 0],
      s: [6, 10, 0],
      k: [-6, -20, 0],
      tR: [-0.36, -0.3, 0.2],
      b: [-0.2, 0.35, 0.9],
      tL: [0.34, -0.36, 0.18],
      fR: [-0.2, 0, -0.2],
      fL: [0.17, 0, 0.24],
      marah: 1,
    },
    { t: 1.1, e: 'l' },
    {
      t: 1.16,
      e: 'o2',
      h: [0, -0.1, -0.1],
      p: [-24, 20, 8],
      s: [-26, 16, 10],
      k: [-18, 8, 0],
      tR: [-0.5, 0.2, -0.1],
      b: [-0.7, 0.6, -0.2],
      tL: [0.52, 0.24, -0.1],
    },
    { t: 2.2, e: 'l', h: [0, -0.04, -0.12] },
    { t: 2.5, e: 's', h: [0, -0.3, 0], p: [20, 0, 0], s: [20, 0, 0], k: [10, 0, 0] },
    { t: 6.4, e: 'l' },
  ]);
  const bilah = (t) => A.bilahDi(lakonA, t),
    P = [0, 1.35, -4.55],
    J = [0, 30, 0];
  const kam = new Kamera(
    pg,
    [
      {
        t: 0,
        tangan: 0.004,
        k: [
          { t: 0, p: [-1.35, 1.55, z0 + 2.0], l: [0.75, 1.2, -3.6], fov: 46 },
          { t: 0.78, p: [-1.35, 1.5, z0 + 1.95], l: [0.72, 1.2, -3.6], fov: 46, e: 'l' },
          { t: 1.0, p: [-1.45, 1.25, z0 + 2.0], l: [0.7, 1.2, -3.6], fov: 44, r: -3, e: 's' },
        ],
      },
      {
        t: 1.0,
        tangan: 0.004,
        k: [
          { t: 1.0, p: [-2.9, 0.5, 0.3], l: [0.1, 0.95, -3.0], fov: 46, r: -9 },
          { t: 1.12, p: [-2.55, 0.48, -0.05], l: [0.15, 0.98, -3.1], fov: 43, r: -9, e: 'l' },
          { t: 2.06, p: [-2.4, 0.5, -0.15], l: [0.15, 1.0, -3.1], fov: 42, r: -8, e: 'l' },
          { t: 2.9, p: [-2.5, 0.8, -0.5], l: [0.1, 1.25, -3.4], fov: 44, r: -4, e: 'i2' },
        ],
      },
      {
        t: 2.9,
        tangan: 0.02,
        k: [
          { t: 2.9, p: [0, 29.6, -6.4], l: [0, 31.4, 0], fov: 42 },
          { t: 3.9, p: [0, 30.4, -9.6], l: [0, 31.9, 0], fov: 44, e: 'o2' },
          { t: 4.3, p: [0, 30.9, -4.2], l: [0, 31.1, 0], fov: 52, r: 8, e: 'i' },
        ],
      },
      {
        t: 4.3,
        tangan: 0.02,
        k: [
          { t: 4.3, p: [-2.4, 0.8, 1.9], l: [0.4, 1.5, -4], fov: 54, r: 5 },
          { t: 4.9, p: [-2.6, 1.1, 2.9], l: [0.4, 1.6, -4], fov: 56, r: 2, e: 'o3' },
          { t: 6.4, p: [-1.7, 1.35, 2.2], l: [0.25, 1.4, -4], fov: 48, r: 0, e: 's' },
        ],
      },
    ],
    [
      [1.1, 1.4, 0.3],
      [4.3, 2.6, 0.8],
    ],
  );
  E.buat(Bintang, {
    t: 0.55,
    lama: 0.5,
    pusat: (t) => bilah(t).ujung,
    besar: 1.5,
    warna: M,
    lengan: [1, 0.5, 0.2, 0],
    kuat: 1.4,
    masuk: 0.5,
  });
  E.buat(Lampu, { t: 0.5, lama: 0.6, pusat: (t) => bilah(t).ujung, kuat: 6, warna: M, masuk: 0.6 });
  E.buat(Percikan, {
    t: 0.4,
    n: 60,
    pusat: [-0.3, 1.2, z0 + 0.5],
    R: 0.9,
    arah: [0, 1, 0],
    sebar: 0.5,
    laju: [0.4, 1.8],
    lama: 0.7,
    besar: 0.012,
    berat: -1,
    seret: 0.8,
    warna: M,
    warna2: U,
    tunda: 0.3,
    pj: 0.04,
    kuat: 1.5,
  });
  // satu garis miring: badan, bilah, dan efek
  E.buat(Bintang, {
    t: 1.06,
    lama: 0.7,
    pusat: P,
    besar: 13,
    warna: M,
    lengan: [1, 0.0, 0.0, 0],
    putar: -0.34,
    runcing: 150,
    kuat: 1.6,
    pendar: 0.05,
    masuk: 0.05,
    pangkat: 1.1,
    maju: 0,
  });
  E.buat(Bintang, {
    t: 1.08,
    lama: 0.5,
    pusat: P,
    besar: 4.6,
    warna: M,
    lengan: [0.6, 1, 0.5, 0],
    putar: -0.34,
    runcing: 100,
    kuat: 1.3,
    pendar: 0.14,
  });
  E.buat(Tebasan, {
    t: 1.02,
    lama: 0.6,
    masuk: 0.14,
    pusat: [0, 1.2, -3.1],
    sumbu: [0.42, 0.9, 0],
    awal: [0, 0.1, 1],
    sapu: 200,
    R: 2.6,
    lebar: 0.8,
    kuat: 1.3,
    badan: M,
    ujung: U,
  });
  E.buat(Tebasan, {
    t: 1.1,
    lama: 0.95,
    masuk: 0.1,
    tahan: 0.5,
    pusat: P,
    sumbu: [0.9, 0.36, 0.1],
    awal: [0, 0.3, 1],
    sapu: -160,
    R: 1.7,
    lebar: 1.0,
    kuat: 1.1,
    badan: U,
    ujung: 0x1a1470,
  });
  // celah berbentuk mata: warna mendingin selama pose ditahan
  const celah = new THREE.Mesh(
    new THREE.PlaneGeometry(1, 1),
    new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.CustomBlending,
      blendSrc: THREE.OneFactor,
      blendDst: THREE.OneMinusSrcAlphaFactor,
      blendSrcAlpha: THREE.ZeroFactor,
      blendDstAlpha: THREE.OneFactor,
      uniforms: { t: { value: 0 }, x: { value: 0 } },
      vertexShader:
        'varying vec2 u;void main(){u=uv;vec4 c=viewMatrix*modelMatrix*vec4(0,0,0,1);float a=-.34;c.xy+=mat2(cos(a),sin(a),-sin(a),cos(a))*(position.xy*vec2(8.2,2.3));gl_Position=projectionMatrix*c;}',
      fragmentShader: `varying vec2 u;uniform float t,x;${RISAU}void main(){vec2 p=u*2.-1.;float buka=smoothstep(0.,.07,x)*(1.-smoothstep(.86,1.,x));float n=(fbm(vec2(p.x*5.,t*.6))-.5)*.35;float tp=(1.-p.x*p.x)*.42*buka*(1.+n);float d=abs(p.y)-tp;vec3 w=mix(vec3(1.6,1.3,1.6),vec3(1.9,.25,.95),smoothstep(0.,.22,x));w=mix(w,vec3(.62,.28,1.9),smoothstep(.2,.55,x));w=mix(w,vec3(.18,.24,1.5),smoothstep(.55,.95,x));float isi=smoothstep(.012,-.012,d);vec2 q=p*vec2(3.,2.2);float g=fbm(q+fbm3(q*1.4+t*.2)*1.2);vec3 dl=mix(vec3(.015,.004,.05),w*.5,smoothstep(.45,.85,g));vec2 id=floor(p*vec2(46.,22.));dl+=step(.93,h21(id))*smoothstep(.35,0.,length(fract(p*vec2(46.,22.))-.5))*1.4;float grs=exp(-abs(d)*42.)*1.8+exp(-max(d,0.)*9.)*.35;float ser=pow(fbm3(vec2(p.x*22.,sign(p.y)*3.+t)),3.)*exp(-max(d,0.)*5.)*1.1;vec3 c=dl*isi+(w*(grs+ser)+vec3(1.)*exp(-abs(d)*110.)*1.3)*buka*smoothstep(1.,.86,abs(p.x));gl_FragColor=vec4(c,isi);}`,
    }),
  );
  celah.position.set(...P);
  celah.position.z -= 0.3;
  celah.frustumCulled = false;
  E.tambah(celah);
  E.buat(Lampu, { t: 1.08, lama: 1.2, pusat: [-0.6, 1.7, -3.9], kuat: 13, warna: 0xd070ff, pangkat: 0.9, masuk: 0.03 });
  E.buat(Percikan, {
    t: 1.1,
    n: 150,
    pusat: P,
    arah: [0, 0.35, -1],
    sebar: 0.9,
    laju: [2, 16],
    lama: 0.9,
    besar: 0.028,
    warna: M,
    warna2: U,
    kuat: 1.7,
    berat: 1.5,
    seret: 3.4,
  });
  E.buat(Pecahan, {
    t: 1.12,
    n: 46,
    kristal: true,
    pusat: P,
    laju: [1.5, 8],
    besar: 0.2,
    lama: 1.6,
    berat: 0.6,
    seret: 3,
    warna: 0xc79bff,
    pijar: 0x8a3fff,
    kPijar: 1.3,
    lantai: false,
  });
  E.buat(Pecahan, {
    t: 2.42,
    n: 70,
    kristal: true,
    pusat: P,
    R: 1.6,
    laju: [1, 7],
    besar: 0.3,
    lama: 1.1,
    berat: 2,
    seret: 1.6,
    warna: 0x7f9bff,
    pijar: 0x3f4dff,
    kPijar: 1.4,
  });
  E.buat(Asap, {
    t: 2.3,
    n: 18,
    pusat: [0, 0.6, -4.6],
    R: 0.9,
    laju: [0.4, 1.6],
    besar: 1.7,
    lama: 1.3,
    naik: 1.1,
    w1: 0x8f7bff,
    w2: 0x3a2f9a,
    w3: 0x15103f,
    kuat: 0.8,
  });
  // cakram dan sayap sulur
  E.buat(Gerhana, {
    t: 2.9,
    lama: 1.42,
    pusat: [0, 33.4, 26],
    R: 8.6,
    masuk: 0.02,
    kuat: 0.95,
    warna: 0xa468ff,
    warna2: M,
    belakang: true,
    berlian: (um) => 0.5 + 0.9 * denyut(um, 0.0, 0.5),
    besar: (um) => 1 + 0.5 * Math.pow(Math.max(0, um - 1) / 0.4, 3),
    belah: (um) => lembut(1.0, 1.2, um),
  });
  for (const s of [-1, 1])
    E.buat(Sulur, {
      t: 2.95,
      lama: 1.35,
      pusat: [s * 0.1, 31.1, 0.25],
      n: 7,
      sudut: s > 0 ? [0.95, 0.62, 0.3, 0.02, -0.28, -0.55, -0.8] : [2.19, 2.52, 2.84, 3.12, 3.42, 3.69, 3.94],
      pj: 5.4,
      tebal: 0.42,
      seed: s + 5,
      warna: s > 0 ? M : 0x5a6bff,
      kuat: 0.85,
      masuk: 0.35,
      mekar: 1.1,
      ikal: 0.5,
    });
  E.buat(Bintang, {
    t: 3.62,
    lama: 0.7,
    pusat: [0, 31.25, -0.2],
    besar: 3.4,
    warna: 0xe0b0ff,
    lengan: [1, 1, 0.3, 0],
    runcing: 100,
    kuat: 1.4,
    pendar: 0.4,
    masuk: 0.5,
    pangkat: 0.8,
  });
  E.buat(Percikan, {
    t: 2.9,
    n: 200,
    pusat: [0, 31, 2],
    R: 9,
    laju: [0.2, 1.4],
    lama: 1.4,
    besar: 0.035,
    seret: 0.2,
    berat: -0.3,
    warna: M,
    warna2: 0x9fb0ff,
    tunda: 0.1,
    pj: 0.02,
    kuat: 1.4,
  });
  E.buat(Lampu, { t: 2.9, lama: 1.4, pusat: [0, 31.6, 1.6], kuat: 9, warna: 0xb070ff, pangkat: 0.1 });
  // hantaman akhir
  const Q = [0, 1.2, -4.6];
  E.buat(Bintang, {
    t: 4.3,
    lama: 0.5,
    pusat: Q,
    besar: 19,
    warna: M,
    lengan: [1, 0.7, 0.4, 0],
    putar: -0.2,
    runcing: 120,
    kuat: 1.4,
    pendar: 0.15,
  });
  E.buat(Tiang, {
    t: 4.3,
    lama: 0.9,
    pusat: [0, 0, -4.6],
    R: 0.8,
    tinggi: 40,
    kuat: 0.8,
    masuk: 0.1,
    pangkat: 1.3,
    warna: 0xa050ff,
  });
  E.buat(Lampu, { t: 4.3, lama: 1.3, pusat: [0, 1.8, -3.9], kuat: 90, warna: 0xb060ff, masuk: 0.03 });
  E.buat(Gerhana, {
    t: 4.34,
    lama: 1.2,
    pusat: [0, 2.8, -7],
    R: 3.2,
    masuk: 0.03,
    kuat: 0.8,
    warna: 0x9a5cff,
    warna2: M,
    belah: (um) => lembut(0.05, 0.2, um),
    besar: (um) => 0.6 + 0.5 * (1 - Math.exp(-um * 7)),
  });
  for (let i = 0; i < 3; i++)
    E.buat(Tebasan, {
      t: 4.3 + i * 0.1,
      lama: 0.75,
      masuk: 0.13,
      pusat: [0, 1.4, -4.6],
      sumbu: [
        [0.3, 0.95, 0],
        [-0.4, 0.9, 0.1],
        [0.1, 0.25, 1],
      ][i],
      awal: [
        [-1, 0.3, 0],
        [1, 0.3, 0],
        [-0.6, -1, 0],
      ][i],
      sapu: [-300, 260, 250][i],
      R: [3.8, 4.8, 3.2][i],
      lebar: 0.7,
      kuat: 0.95,
      badan: i === 1 ? M : U,
      ujung: BT,
    });
  E.buat(Percikan, {
    t: 4.3,
    n: 240,
    pusat: Q,
    laju: [5, 26],
    lama: 0.95,
    besar: 0.036,
    warna: M,
    warna2: 0xc8b0ff,
    kuat: 1.6,
    berat: 5,
  });
  E.buat(Pecahan, {
    t: 4.3,
    n: 70,
    kristal: true,
    pusat: Q,
    laju: [4, 15],
    besar: 0.32,
    lama: 1.3,
    berat: 3,
    warna: 0xd0a0ff,
    pijar: 0x9a3fff,
    kPijar: 1.5,
  });
  E.buat(Pecahan, {
    t: 4.3,
    n: 46,
    pusat: [0, 0.2, -4.6],
    R: 1.4,
    arah: [0, 1, 0.5],
    sebar: 0.8,
    laju: [4, 12],
    besar: 0.28,
    lama: 1.4,
    berat: 10,
    warna: 0x2a2238,
  });
  E.buat(Asap, {
    t: 4.32,
    n: 30,
    pusat: [0, 0.2, -4.8],
    R: 1,
    cincin: true,
    laju: [4, 8],
    besar: 2,
    lama: 1.4,
    naik: 0.9,
    w1: 0xe09cff,
    w2: 0x6b3fd0,
    w3: 0x241560,
    kuat: 0.9,
  });
  E.buat(Cincin, { t: 4.3, lama: 0.7, pusat: [0, 0.06, -4.6], R: 10, tebal: 0.045, warna: 0xc070ff, kuat: 1.3 });
  E.buat(Percikan, {
    t: 4.9,
    n: 140,
    pusat: [0, 0.1, -3],
    R: 5,
    arah: [0, 1, 0],
    sebar: 0.3,
    laju: [0.2, 1.2],
    lama: 1.5,
    besar: 0.016,
    berat: -0.3,
    seret: 0.4,
    warna: M,
    warna2: 0x9fb0ff,
    tunda: 0.7,
    pj: 0.02,
    kuat: 1.5,
  });
  const angin = (t, p, w) => {
    const g = Math.sin(p.y * 3.1 + t * 7 + p.x * 2) * 0.5 + Math.sin(p.z * 4.3 - t * 5) * 0.5;
    if (t < 1) w.set(2 + g * 2, 0.6, 1 + g);
    else if (t < 2.9) w.set(2 + g * 3, 3 + g * 3, 11 + g * 4);
    else if (t < 4.3) w.set(g * 5, 9 + g * 3, 6 + g * 3);
    else if (t < 5.2) {
      const k = Math.exp(-(t - 4.3) * 3);
      w.set(g * 2, 3 * k, 13 * k + 1);
    } else w.set(1.5 + g, 0, 1.2 + g);
  };
  const lunak = (t, k) => {
    D.pilih('hampa');
    const uL = D.uL;
    uL.atas.value.set(0.02, 0.008, 0.07);
    uL.tengah.value.set(0.14, 0.05, 0.3);
    uL.bawah.value.set(0.34, 0.12, 0.46);
    uL.awanT.value.set(0.55, 0.24, 0.75);
    uL.awanG.value.set(0.03, 0.012, 0.09);
    uL.surya.value.set(1.0, 0.5, 1.3);
    uL.awan.value = 0.5;
    uL.gunung.value = k ? 0 : 1;
    pg.S.fog.color.setRGB(0.13, 0.05, 0.24);
    pg.S.fog.density = 0.016;
  };
  const tiap = (t, s) => {
    const atas = t >= 2.9 && t < 4.3;
    lunak(t, atas);
    D.cahaya(0xd8c4ff, 2.0, 0x6a5cc8, 0x3a1a4a, 0.95, [-0.6, 0.55, 0.4], 0.6, 0xff8ad0);
    D.kLentera = 0.5;
    D.g.visible = !atas;
    B.lihat(t < 2.75);
    D.uD.w1.value.set(0x7a2f8a);
    D.uD.w2.value.set(0xf08ac8);
    D.uD.cah.value = 0.8;
    D.uD.hembus.value.set(0, -4.6, 2.6, t >= 4.3 ? 4.3 : -1);
    D.uF.ukir.value = 0.25 + (t > 4.3 ? 1.2 * Math.exp(-(t - 4.3) * 1.4) : 0);
    D.uF.wPijar.value.set(1.1, 0.35, 1.7);
    D.uF.retakP.value.set(
      0,
      -4.6,
      4.6 * (1 - Math.exp(-Math.max(0, t - 4.3) * 8)),
      t >= 4.3 ? 1.4 * Math.exp(-(t - 4.3) * 0.9) : 0,
    );
    D.uF.wRetak.value.set(1.6, 0.45, 2.2);
    celah.visible = t >= 1.09 && t < 2.55;
    celah.material.uniforms.t.value = t;
    celah.material.uniforms.x.value = (t - 1.09) / 1.46;
    const c = new THREE.Color(M).lerp(new THREE.Color(0x6a7bff), lembut(1.2, 2.2, t));
    A.kilau(
      t < 1 ? M : c.getHex(),
      t < 1 ? 0.5 + 1.2 * denyut(t, 0.6, 0.5, 1, 0.5) : atas ? 1.9 : t < 2.9 ? 1.7 : 0.4 + 2 * denyut(t, 4.3, 1),
      t >= 1.0 && t < 1.06 ? 0.8 : 0,
    );
    B.kilau(c.getHex(), 0.3 + 5 * denyut(t, 1.1, 1.5, 0.8), 0.5 * denyut(t, 1.1, 0.3));
    A.pedang.userData.garis.material.color.set(M).multiplyScalar(2.4);
    const gl = t >= 1.06 && t < 2.7 ? lembut(1.06, 1.12, t) * (1 - lembut(2.3, 2.7, t)) : 0;
    const o = {
      bias: 0.22,
      vin: 0.42,
      jenuh: 1.16,
      rana: 0.6,
      pisah: 0.003 + 0.02 * denyut(t, 1.1, 0.35) + 0.03 * denyut(t, 4.3, 0.45),
      redup: 0.74 * gl + 0.6 * (t >= 4.3 ? Math.exp(-(t - 4.3) * 1.8) : 0),
      wRedup: [0.015, 0.0, 0.05],
      pusar:
        0.14 * denyut(t, 1.0, 0.12, 0.5) +
        0.2 * denyut(t, 1.1, 0.2) +
        0.4 * denyut(t, 4.3, 0.3) +
        (atas ? 0.5 * Math.pow(Math.max(0, (t - 4.05) / 0.25), 2) : 0),
      kilat:
        0.7 * denyut(t, 1.1, 0.07) +
        (atas ? 0.7 * denyut(t, 2.9, 0.12) : 0) +
        0.5 * Math.pow(Math.max(0, Math.min(1, (t - 2.75) / 0.15)), 2) * (t < 2.9 ? 1 : 0),
      wKilat: [1, 0.86, 1],
      pantul: !atas,
      palang: atas ? 0.07 : 0,
      pusat: pg.layar(new THREE.Vector3(...(t < 2.9 ? P : atas ? J : Q))).slice(0, 2),
    };
    if (t >= 4.22 && t < 4.3)
      Object.assign(o, { tinta: 1, balik: 1, benih: t < 4.26 ? 11 : 11.02, ambang: 0.3, laju: 0 });
    pg.atur(o);
  };
  return putar({ ...X, kam, lakonA, lakonB, angin, lompat: [2.9, 4.3], tiap });
}
