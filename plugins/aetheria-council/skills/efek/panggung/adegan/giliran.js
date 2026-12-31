// Giliran, versi kedua (gaya HSR): pose diam, satu garis miring, warna mendingin, lalu dunia benar-benar berganti:
// galaksi, penjaga langit yang bangkit, planet diremas, meteor menuju cakrawala, kristal, pecah. Ketukan 0,4 detik.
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
  Kilat,
  Lampu,
  lembut,
} from '../mesin/efek.js';
import { Gumpal, Semburat, Kubah, Kawah } from '../mesin/megah.js';
import { Planet, Cakram, Meteor, KristalBesar, Gerbang, Raksasa } from '../mesin/kosmos.js';
import {
  Lukis,
  LAYAR_LUKIS,
  PakuHitam,
  NyalaCabang,
  PitaSilang,
  BolaPutih,
  SapuanKristal,
  CakramKabut,
  BatuMeledak,
} from '../mesin/efek_ult.js';
export const AKHIR = 9.6,
  POTONG = [0, 1.12, 2.4, 3.2, 4.0, 4.4, 5.2, 6.4, 7.2, 8.0];
const M = 0xff4fb0,
  U = 0x8a5bff,
  BT = 0x3f4dff,
  EM = 0xffd9a0;
const jepit = (x) => Math.max(0, Math.min(1, x)),
  keluar = (x) => 1 - Math.pow(1 - jepit(x), 3);
export async function buat({ w, h }) {
  const X = await siapkan({ w, h });
  const { pg, D, A, B, E } = X;
  const z0 = 2.6,
    Y0 = 200,
    zB = -4.6;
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
    { t: 0.4, e: 'l' },
    {
      t: 0.8,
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
    { t: 1.1, e: 'l', h: [0, -0.39, -0.14], s: [16, -40, 7] },
    {
      t: 1.2,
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
    { t: 2.1, e: 'l', tR: [0.395, -0.125, -0.03] },
    { t: 2.4, e: 's', h: [0, -0.42, 0.24] },
    // di pulau batu, menghadap galaksi dan penjaga langit
    {
      t: 2.4,
      e: 'd',
      akar: [0, Y0, 0],
      hadap: 0,
      h: [0, -0.04, 0],
      p: [0, 14, 0],
      s: [-2, 10, 0],
      k: [-8, -10, 0],
      tR: [-0.4, -0.38, 0.02],
      eR: [-0.5, -0.3, -0.8],
      b: [-0.55, -0.8, 0.2],
      tL: [0.3, -0.44, 0.02],
      jL: [0.1, -1, 0.1],
      fR: [-0.18, 0, -0.16],
      nR: 0,
      yR: -26,
      fL: [0.14, 0, 0.18],
      yL: 10,
      cL: 0.35,
    },
    { t: 3.9, e: 'l', k: [-16, -6, 0] },
    {
      t: 4.4,
      e: 's',
      tL: [0.1, 0.3, 0.44],
      eL: [0.9, -0.2, 0.1],
      jL: [0, 0.75, 0.65],
      mL: [0, -0.6, 0.8],
      cL: 0.05,
      p: [-2, -8, 0],
      s: [-4, -14, 0],
    },
    { t: 5.0, e: 'l', tL: [0.08, 0.33, 0.46] },
    { t: 5.12, e: 'i2', tL: [0.06, 0.22, 0.5], cL: 1 },
    // kembali ke halaman
    {
      t: 5.2,
      e: 'd',
      akar: [0, 0, -1.9],
      hadap: 180,
      h: [0, -0.05, 0],
      p: [0, 20, 0],
      s: [0, 12, 0],
      k: [0, -20, 0],
      tR: [-0.38, -0.36, 0.06],
      b: [-0.45, -0.8, 0.4],
      tL: [0.3, 0.4, 0.3],
      eL: [0.8, -0.2, -0.2],
      jL: [0.2, 0.9, 0.3],
      mL: [0, -0.3, 1],
      cL: 0.15,
      fR: [-0.16, 0, -0.14],
      fL: [0.13, 0, 0.18],
    },
    { t: 6.2, e: 's', tL: [0.32, 0.46, 0.26] },
    {
      t: 6.4,
      e: 'i',
      tL: [0.36, -0.1, 0.44],
      jL: [0.2, -0.5, 0.85],
      h: [0, -0.22, 0.06],
      p: [10, 26, 0],
      s: [14, 24, 0],
      k: [-14, -40, 0],
    },
    {
      t: 6.9,
      e: 'o2',
      h: [0, -0.3, 0.05],
      p: [12, 30, 0],
      s: [8, 26, 0],
      k: [-10, -50, 0],
      tR: [-0.34, -0.34, 0.12],
      b: [-0.5, -0.5, 0.7],
      tL: [0.4, -0.1, -0.2],
      jL: [0.5, -0.6, -0.6],
      fR: [-0.22, 0, -0.36],
      nR: 20,
      fL: [0.16, 0, 0.36],
    },
    { t: 8.0, e: 'l' },
    { t: 8.0, e: 'd', hadap: 180 },
    {
      t: 8.7,
      e: 'io',
      hadap: 332,
      h: [0, -0.05, 0],
      p: [0, 8, 0],
      s: [0, 8, 0],
      k: [4, 8, 0],
      tR: [-0.37, -0.38, 0.08],
      b: [-0.45, -0.75, 0.5],
      tL: [0.27, -0.45, 0.06],
      jL: [0.1, -1, 0.1],
      fR: [-0.14, 0, -0.1],
      nR: 0,
      fL: [0.12, 0, 0.16],
      cL: 0.35,
    },
    { t: 9.6, e: 's', k: [2, 12, 0], s: [2, 6, 0] },
  ]);
  const lakonB = new Lakon([
    {
      t: 0,
      akar: [0, 0, zB],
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
    { t: 1.2, e: 'l' },
    {
      t: 1.26,
      e: 'o2',
      h: [0, -0.1, -0.1],
      p: [-24, 20, 8],
      s: [-26, 16, 10],
      k: [-18, 8, 0],
      tR: [-0.5, 0.2, -0.1],
      b: [-0.7, 0.6, -0.2],
      tL: [0.52, 0.24, -0.1],
    },
    { t: 2.4, e: 'l', h: [0, -0.04, -0.12] },
    // melihat ke langit saat cakrawala menyala
    {
      t: 5.2,
      e: 'd',
      h: [0, -0.24, 0],
      p: [-8, -10, 0],
      s: [-18, -10, 0],
      k: [-26, -8, 0],
      tR: [-0.42, -0.3, 0.16],
      b: [-0.4, -0.5, 0.75],
      tL: [0.4, 0.34, 0.34],
      eL: [0.9, -0.1, -0.2],
      jL: [-0.3, 0.9, 0.2],
      mL: [0, -0.2, -1],
      fR: [-0.26, 0, -0.3],
      fL: [0.22, 0, 0.24],
    },
    { t: 6.4, e: 's', h: [0, -0.36, -0.06], s: [-24, -10, 0], tL: [0.34, 0.42, 0.3] },
    { t: 9.6, e: 'l' },
  ]);
  const bilah = (t) => A.bilahDi(lakonA, t),
    P = [0, 1.35, zB + 0.05],
    Pl = [0, Y0 + 11.6, 30];
  const kam = new Kamera(
    pg,
    [
      {
        t: 0,
        tangan: 0.004,
        k: [
          { t: 0, p: [-1.35, 1.55, z0 + 2.0], l: [0.75, 1.2, -3.6], fov: 46 },
          { t: 0.8, p: [-1.35, 1.5, z0 + 1.95], l: [0.72, 1.2, -3.6], fov: 46, e: 'l' },
          { t: 1.12, p: [-1.45, 1.25, z0 + 2.0], l: [0.7, 1.2, -3.6], fov: 44, r: -3, e: 's' },
        ],
      },
      {
        t: 1.12,
        tangan: 0.004,
        k: [
          { t: 1.12, p: [-2.9, 0.5, 0.3], l: [0.1, 0.95, -3.0], fov: 46, r: -9 },
          { t: 1.24, p: [-2.55, 0.48, -0.05], l: [0.15, 0.98, -3.1], fov: 43, r: -9, e: 'l' },
          { t: 2.0, p: [-2.4, 0.5, -0.15], l: [0.15, 1.0, -3.1], fov: 42, r: -8, e: 'l' },
          { t: 2.4, p: [-0.6, 1.3, -2.6], l: [0, 1.35, -4.8], fov: 62, r: 6, e: 'i' },
        ],
      },
      {
        t: 2.4,
        tangan: 0.03,
        k: [
          { t: 2.4, p: [-1.2, Y0 + 0.55, -3.2], l: [0.4, Y0 + 3.2, 10], fov: 62, r: 7 },
          { t: 3.2, p: [-1.6, Y0 + 0.75, -5.6], l: [0.2, Y0 + 4.4, 14], fov: 58, r: 2, e: 'o2' },
        ],
      },
      {
        t: 3.2,
        tangan: 0.03,
        k: [
          { t: 3.2, p: [2.2, Y0 + 7.4, 13.4], l: [0.2, Y0 + 6.3, 24.6], fov: 48, r: -9 },
          { t: 3.4, p: [2.3, Y0 + 7.0, 10.4], l: [0.1, Y0 + 6.4, 24.6], fov: 48, r: -7, e: 'l' },
          { t: 4.0, p: [2.5, Y0 + 0.75, -9.4], l: [-0.9, Y0 + 10.4, 24], fov: 62, r: -1, e: 's' },
        ],
      },
      {
        t: 4.0,
        tangan: 0.06,
        k: [
          { t: 4.0, p: [-6.2, Y0 + 17.5, 15], l: [0.4, Y0 + 27.6, 38], fov: 30, r: 11 },
          { t: 4.4, p: [-7.2, Y0 + 15.0, 10.5], l: [0.3, Y0 + 26.6, 38], fov: 46, r: 5, e: 'o2' },
        ],
      },
      {
        t: 4.4,
        tangan: 0.03,
        k: [
          { t: 4.4, p: [0, Y0 + 3.5, -4.0], l: [0, Y0 + 13.5, 34], fov: 58, r: 0 },
          { t: 5.0, p: [0, Y0 + 5.5, 2.0], l: [0, Y0 + 12.8, 34], fov: 54, r: 0, e: 's' },
          { t: 5.2, p: [0, Y0 + 8.4, 12], l: [0, Y0 + 11.8, 32], fov: 50, r: 0, e: 'i2' },
        ],
      },
      {
        t: 5.2,
        tangan: 0.02,
        k: [
          { t: 5.2, p: [-1.5, 0.42, -9.2], l: [0.6, 4.9, 12], fov: 60, r: -6 },
          { t: 6.2, p: [-1.1, 0.46, -8.4], l: [0.4, 4.2, 12], fov: 58, r: -2, e: 'l' },
          { t: 6.4, p: [-0.7, 0.55, -7.4], l: [0.2, 2.6, 10], fov: 54, r: 0, e: 'i2' },
        ],
      },
      {
        t: 6.4,
        tangan: 0.02,
        k: [
          { t: 6.4, p: [-2.4, 0.62, 1.7], l: [0.5, 2.4, -5], fov: 58, r: 6 },
          { t: 6.8, p: [-2.7, 0.85, 3.3], l: [0.5, 3.2, -5], fov: 62, r: 3, e: 'o3' },
          { t: 7.2, p: [-2.8, 0.9, 3.7], l: [0.5, 3.3, -5], fov: 62, r: 2, e: 'l' },
        ],
      },
      {
        t: 7.2,
        tangan: 0.03,
        k: [
          { t: 7.2, p: [10.5, 6.2, 5.2], l: [-1.4, 2.2, -4.2], fov: 54, r: 5 },
          { t: 8.0, p: [9.2, 5.4, 6.4], l: [-1.2, 2.4, -4.2], fov: 52, r: 2, e: 'l' },
        ],
      },
      {
        t: 8.0,
        tangan: 0.012,
        k: [
          { t: 8.0, p: [2.1, 0.75, 1.3], l: [-0.1, 1.7, -3.0], fov: 52, r: -5 },
          { t: 8.8, p: [1.05, 1.02, 0.85], l: [0.02, 1.36, -2.0], fov: 42, r: -1, e: 's' },
          { t: 9.6, p: [0.8, 1.18, 0.55], l: [0.05, 1.4, -2.0], fov: 38, r: 0, e: 'l' },
        ],
      },
    ],
    [
      [1.2, 1.4, 0.35],
      [2.4, 0.6, 0.3],
      [3.2, 0.7, 0.8],
      [4.0, 0.5, 0.3],
      [4.8, 0.6, 0.2],
      [5.0, 0.8, 0.2],
      [5.2, 0.7, 0.4],
      [5.6, 0.4, 0.2],
      [6.0, 0.6, 0.2],
      [6.4, 2.6, 0.5],
      [6.8, 1.0, 0.35],
      [7.2, 1.4, 0.4],
      [7.6, 1.0, 0.3],
      [8.0, 1.4, 0.4],
    ],
  );
  // ---- 1. giliran di halaman
  E.buat(Bintang, {
    t: 0.6,
    lama: 0.5,
    pusat: (t) => bilah(t).ujung,
    besar: 1.5,
    warna: M,
    lengan: [1, 0.5, 0.2, 0],
    kuat: 1.4,
    masuk: 0.5,
  });
  E.buat(Lampu, { t: 0.5, lama: 0.7, pusat: (t) => bilah(t).ujung, kuat: 6, warna: M, masuk: 0.6 });
  E.buat(Percikan, {
    t: 0.4,
    n: 80,
    pusat: [-0.3, 1.2, z0 + 0.5],
    R: 0.9,
    arah: [0, 1, 0],
    sebar: 0.5,
    laju: [0.4, 1.8],
    lama: 0.8,
    besar: 0.012,
    berat: -1,
    seret: 0.8,
    warna: M,
    warna2: U,
    tunda: 0.4,
    pj: 0.04,
    kuat: 1.5,
  });
  E.buat(Tanda, {
    t: 0.4,
    lama: 0.8,
    pusat: [0, 0.04, z0],
    R: 1.7,
    masuk: 0.4,
    warna: M,
    kuat: 0.7,
    laju: 1.4,
    isi: 0.3,
  });
  E.buat(Bintang, {
    t: 1.18,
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
    t: 1.2,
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
  E.buat(PakuHitam, { t: 1.2, pusat: P, besar: 6.4, warna: 0xd060ff, warna2: 0xff2f70 });
  E.buat(Semburat, {
    t: 1.2333,
    lama: 0.4,
    pusat: P,
    besar: 6,
    palet: 'mawar',
    rusuk: 1.5,
    pipih: 0.45,
    putar: -0.34,
    terang: 2,
    gelap: 0.6,
    dingin: 7,
    seed: 0.44,
    maju: 0.2,
  });
  E.buat(Tebasan, {
    t: 1.14,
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
    t: 1.22,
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
  E.buat(Lampu, { t: 1.2, lama: 1.2, pusat: [-0.6, 1.7, -3.9], kuat: 13, warna: 0xd070ff, pangkat: 0.9, masuk: 0.03 });
  E.buat(Percikan, {
    t: 1.2,
    n: 190,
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
    t: 1.24,
    n: 56,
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
  // ---- 2. galaksi: dunia di balik celah
  const pulau = new THREE.Mesh(
    (() => {
      const g = new THREE.IcosahedronGeometry(1, 4),
        p = g.attributes.position;
      for (let i = 0; i < p.count; i++) {
        let x = p.getX(i),
          y = p.getY(i),
          z = p.getZ(i);
        const k = 0.86 + 0.12 * Math.sin(x * 7 + z * 3) + 0.09 * Math.sin(z * 11 + y * 5);
        if (y > 0) y *= 0.02;
        else y *= 1.1 + 0.5 * Math.sin(x * 5 + 1) * Math.sin(z * 6);
        p.setXYZ(i, x * k, y, z * k);
      }
      g.computeVertexNormals();
      return g;
    })(),
    new THREE.MeshStandardMaterial({ color: 0x6a5a80, roughness: 0.95, flatShading: true }),
  );
  pulau.scale.set(5.2, 3.4, 4.4);
  pulau.position.set(0, Y0 - 0.06, 0.6);
  pulau.receiveShadow = true;
  pg.S.add(pulau);
  E.buat(Cakram, {
    t: 2.36,
    lama: 0.86,
    pusat: [2, Y0 + 7, 46],
    R: 42,
    miring: [0.5, 0, 0.2],
    n: 3200,
    keping: 0.016,
    masuk: 0.62,
    laju: 1.4,
    w1: 0xfff2ff,
    w2: 0xff6fc8,
    w3: 0x5a7bff,
  });
  E.buat(Planet, {
    t: 2.38,
    lama: 0.84,
    pusat: [-9, Y0 + 1.5, 16],
    R: 3.6,
    sabuk: 0.3,
    w1: 0x140a2c,
    w2: 0x3a1c66,
    w3: 0x7a4ab0,
    tepi: 0xffa0e0,
    surya: [0.8, 0.55, -0.1],
    putar: 0.3,
  });
  E.buat(Planet, {
    t: 2.38,
    lama: 0.84,
    pusat: [12, Y0 + 9, 30],
    R: 2.6,
    sabuk: 0.8,
    w1: 0x3a1a20,
    w2: 0xa85a48,
    w3: 0xffd0a0,
    tepi: 0xffc0a0,
    surya: [-0.8, 0.4, -0.2],
    cincin: 0.5,
  });
  E.buat(Planet, {
    t: 2.38,
    lama: 0.84,
    pusat: [5.5, Y0 - 2.5, 11],
    R: 1.1,
    sabuk: 0,
    w1: 0x101830,
    w2: 0x3a5a9a,
    w3: 0xb0d8ff,
    tepi: 0x9fc4ff,
    surya: [0.3, 0.9, -0.1],
  });
  const batuL = (t, la, pz, n, b) =>
    E.buat(Pecahan, {
      t,
      n,
      pusat: [0, Y0 - 4, pz],
      R: 34,
      tinggi: 14,
      arah: [1, 0.05, 0],
      sebar: 0.1,
      laju: [1.5, 5],
      besar: b,
      lama: la,
      berat: 0,
      seret: 0.05,
      putar: 2,
      lantai: false,
      warna: 0x2a1c40,
    });
  batuL(2.3, 1.4, 22, 80, 1.1);
  batuL(3.0, 3.4, 70, 110, 2.6);
  E.buat(Pecahan, {
    t: 3.1,
    n: 16,
    pusat: [0, Y0 + 1, -2],
    R: 7,
    tinggi: 5,
    arah: [1, 0.05, 0],
    sebar: 0.1,
    laju: [0.6, 1.6],
    besar: 0.34,
    lama: 2.1,
    berat: 0,
    seret: 0.05,
    putar: 1.4,
    lantai: false,
    warna: 0x140c20,
  });
  E.buat(CakramKabut, {
    t: 2.4,
    lama: 0.7,
    pusat: [2, Y0 + 7, 46],
    miring: [0.5, 0, 0.2],
    besar: (um) => 12 + 40 * (1 - Math.exp(-um * 5)),
    robek: (um) => 0.1 + um * 1.2,
    warna: 0x9a6fe0,
    kuat: 0.42,
  });
  E.buat(CakramKabut, {
    t: 2.6,
    lama: 0.6,
    pusat: [2, Y0 + 6.4, 46],
    miring: [0.5, 0, 0.2],
    besar: (um) => 6 + 30 * um + 260 * um * um * um,
    robek: (um) => um * 0.35,
    warna: 0xe070c8,
    kuat: 0.75,
  });
  E.buat(Bintang, {
    t: 2.4,
    lama: 0.6,
    pusat: [2, Y0 + 7, 46],
    besar: 46,
    warna: 0xff9ae0,
    lengan: [1, 0.35, 0.2, 0],
    runcing: 140,
    kuat: 0.9,
    pendar: 0.16,
    masuk: 0.1,
  });
  E.buat(Percikan, {
    t: 2.4,
    n: 240,
    pusat: [0, Y0 + 1, 2],
    R: 12,
    laju: [0.2, 1.6],
    lama: 1.5,
    besar: 0.03,
    seret: 0.2,
    berat: -0.3,
    warna: M,
    warna2: 0x9fb0ff,
    tunda: 1.6,
    pj: 0.02,
    kuat: 1.4,
    lantai: false,
  });
  E.buat(Lampu, { t: 2.4, lama: 3, pusat: [0.8, Y0 + 2.6, 2.2], kuat: 9, warna: 0xff8ad0, pangkat: 0.05 });
  // ---- 3. penjaga langit bangkit, memegang planet
  const naik = (t) => Y0 + 12 + 0.35 * Math.sin(t * 2);
  E.buat(Raksasa, {
    t: 3.2,
    lama: 2.0,
    pusat: (t) => [0, naik(t), 40],
    R: 7.2,
    tepi: 0xff7fd0,
    ukir: 0xffca80,
    mata: EM,
    cahaya: [-0.4, 0.9, 0.5],
    pose: (um, t) => {
      const c = 1,
        d = 1 - lembut(3.7, 3.95, t),
        g = lembut(5.0, 5.07, t),
        b = lembut(4.67, 4.73, t) * (1 - g),
        k = t < 4.03 ? 0 : t < 4.07 ? 1.6 : 1;
      return {
        kepala: [0.3 - 0.34 * k + 0.1 * Math.sin(t * 1.7) * 0.3, 0, 0.06 * (1 - k)],
        badan: [0, Math.PI, 0],
        panas: 0.0 + 0.1 * denyut(t, 4.0, 0.5) + 0.35 * g,
        nyala: 0.05 + 1.3 * k,
        kanan: {
          letak: [-1.05 + 0.08 * d - 0.42 * b + 0.22 * g, -1.35 - 0.42 * d, 1.95 + 0.55 * d],
          arah: [-0.1 + 0.3 * g, 0.62, 0.42],
          telapak: [0.86, 0.18, 0.05],
          tekuk: 0.34 + 0.1 * d - 0.3 * b + 0.62 * g,
        },
        kiri: {
          letak: [1.05 - 0.08 * d + 0.42 * b - 0.22 * g, -1.35 - 0.42 * d, 1.95 + 0.55 * d],
          arah: [0.1 - 0.3 * g, 0.62, 0.42],
          telapak: [-0.86, 0.18, 0.05],
          tekuk: 0.34 + 0.1 * d - 0.3 * b + 0.62 * g,
        },
      };
    },
  });
  E.buat(Planet, {
    t: 3.2,
    lama: 2.0,
    pusat: (t) => [0, naik(t) - 6.0 + 0.2 * Math.sin(t * 2.2), 40 - 15.4],
    R: 4.7,
    sabuk: 0.55,
    w1: 0x231452,
    w2: 0x8a55c8,
    w3: 0xffd0ee,
    tepi: 0xffa0e0,
    surya: [-0.5, 0.7, -0.8],
    cincin: 0.5,
    wRetak: 0xffb070,
    besar: (um) => 1 - 0.34 * lembut(1.8, 1.87, um) + 0.02 * Math.sin(um * 90) * lembut(1.2, 1.8, um),
    retak: (um) => {
      const q = um - 1.2;
      return q < 0
        ? 0
        : Math.min(1, 0.28 * lembut(0, 0.1, q) + 0.17 * lembut(0.4, 0.48, q) + 0.6 * lembut(0.6, 0.67, q));
    },
  });
  E.buat(Gerbang, {
    t: 3.2,
    lama: 2.0,
    pusat: (t) => [0, naik(t) + 14, 52],
    R: 2.7,
    jadwal: [0.18, 0.55, 0.95, 1.3],
    warna: [0xffb0e0, 0xffd9a0, 0xffb0e0, 0xffcf8a],
    pusing: (um) => 0.8 * um,
    panas: (um) => 0.4 * denyut(um, 0.8, 0.4) + 0.8 * lembut(1.4, 2, um),
  });
  for (const [t, k] of [
    [4.0, 1],
    [4.4, 0.7],
    [4.8, 1.2],
    [5.0, 1.4],
  ])
    E.buat(Bintang, {
      t,
      lama: 0.34,
      pusat: t < 4.4 ? [0, Y0 + 30.6, 37] : [0, Y0 + 6, 30],
      besar: t < 4.4 ? 20 : 30,
      warna: t < 4.4 ? EM : 0xffa0c0,
      lengan: [1, 0.25, 0.1, 0],
      runcing: 150,
      kuat: k,
      pendar: 0.06,
      masuk: 0.15,
    });
  for (const [t, a, b] of [
    [3.4, [-34, 30, 50], [-18, 2, 46]],
    [3.6, [36, 34, 52], [20, 4, 46]],
    [4.05, [-30, 44, 50], [-13, 22, 44]],
    [4.2, [32, 46, 50], [14, 24, 44]],
    [4.6, [-16, 26, 30], [-4, 8, 26]],
    [4.8, [16, 24, 30], [4, 7, 26]],
    [5.0, [-18, 18, 30], [3, 6, 25]],
  ])
    E.buat(Kilat, {
      t,
      lama: 0.26,
      dari: [a[0], Y0 + a[1], a[2]],
      ke: [b[0], Y0 + b[1], b[2]],
      tebal: 0.24,
      cabang: 5,
      warna: 0xff9ae0,
      kuat: 1.6,
      kusut: 0.17,
    });
  E.buat(Percikan, {
    t: 4.4,
    n: 260,
    pusat: [0, Y0 + 5.6, 25],
    R: 9,
    kulit: true,
    laju: [-9, -3],
    lama: 0.7,
    besar: 0.1,
    seret: 0.2,
    berat: 0,
    warna: 0xffb0d8,
    warna2: EM,
    tunda: 0.5,
    pj: 0.08,
    kuat: 1.5,
    lantai: false,
  });
  E.buat(Semburat, {
    t: 5.08,
    lama: 0.3,
    pusat: [0, Y0 + 7, 24],
    besar: 50,
    palet: 'mawar',
    rusuk: 1.2,
    terang: 2.6,
    gelap: 0.4,
    dingin: 4,
    seed: 0.2,
    maju: 2,
  });
  // ---- 4. meteor menuju cakrawala; langitnya merah, jingga, lalu putih
  E.buat(Meteor, {
    t: 5.0,
    lama: 2.2,
    n: 90,
    sebar: 1.05,
    tempuh: 0.55,
    tebal: 1.5,
    pj: 0.4,
    kuat: 1.3,
    warna: 0xffa060,
    warna2: 0xff3f90,
    dari: { x: [-85, 85], y: [55, 110], z: [70, 130] },
    ke: { x: [-26, 26], y: [-2, 3], z: [36, 80] },
    seed: 12,
  });
  E.buat(Meteor, {
    t: 5.2,
    lama: 1.8,
    n: 16,
    sebar: 0.95,
    tempuh: 0.42,
    tebal: 0.42,
    pj: 0.45,
    kuat: 1.4,
    warna: 0xffb080,
    warna2: 0xff4fa0,
    dari: { x: [-24, 24], y: [20, 34], z: [24, 40] },
    ke: { x: [-7, 7], y: [0, 0.3], z: [2, 11] },
    seed: 33,
  });
  for (let i = 0; i < 9; i++) {
    const t = 5.42 + i * 0.1,
      a = i * 2.4,
      x = Math.sin(a) * (3 + i * 0.45),
      z = 6 + Math.cos(a) * 3.6;
    E.buat(Gumpal, {
      t,
      lama: 0.8,
      pusat: [x, 0.7, z],
      R: 1.25 + (i % 3) * 0.35,
      palet: 'mawar',
      dingin: 4.5,
      mekar: 10,
      terang: 2,
      rapat: 1.2,
      seed: (i * 0.27) % 1,
      mulaiKikis: 0.3,
    });
  }
  E.buat(Lampu, { t: 5.3, lama: 1.15, pusat: [0, 3, 8], kuat: 42, warna: 0xff7a60, masuk: 0.9, pangkat: 0.4 });
  // ---- 5. kristal: puncak di 6,4, lingkar kedua di 6,8 dan 7,2, pecah bersama di 8,0
  const Q = [0, 1.4, zB];
  E.buat(KristalBesar, {
    t: 6.4,
    lama: 1.6,
    pusat: [0, 0, zB],
    n: 19,
    pj: 7.8,
    R: 1.3,
    gemuk: 1.45,
    sapu: [0.4, 0.8, 1.2],
    depan: 0.12,
    jeda: 0.22,
    seed: 41,
    pijar: (um) => 0.9 * Math.exp(-um * 4) + 0.1 + 0.9 * lembut(1.35, 1.6, um),
  });
  E.buat(KristalBesar, {
    t: 6.8,
    lama: 1.2,
    pusat: [-5.0, 0, zB - 1.6],
    n: 9,
    pj: 4.6,
    R: 0.8,
    gemuk: 1.35,
    sapu: [0.4, 0.8],
    jeda: 0.16,
    seed: 7,
    w2: 0xb060ff,
    w4: 0x4f6bff,
    pijar: (um) => 0.7 * Math.exp(-um * 4) + 0.1 + 0.9 * lembut(0.95, 1.2, um),
  });
  E.buat(KristalBesar, {
    t: 7.0,
    lama: 1.0,
    pusat: [4.8, 0, zB - 2.4],
    n: 9,
    pj: 5.0,
    R: 0.8,
    gemuk: 1.35,
    sapu: [0.2, 0.6],
    jeda: 0.16,
    seed: 19,
    pijar: (um) => 0.7 * Math.exp(-um * 4) + 0.1 + 0.9 * lembut(0.75, 1.0, um),
  });
  for (let i = 0; i < 9; i++) {
    const a = 2.1 + i * 0.52,
      t = 7.2 + i * 0.05;
    E.buat(KristalBesar, {
      t,
      lama: 8.0 - t,
      pusat: [Math.sin(a) * 8.4, 0, zB - 1 + Math.cos(a) * 6.6],
      n: 5,
      pj: 3.2 + (i % 3),
      R: 0.5,
      gemuk: 1.3,
      sapu: [0.25, 0.55],
      jeda: 0.08,
      seed: 60 + i,
      w2: i % 2 ? 0xff4fb0 : 0x9a6bff,
      pijar: (um) => 0.6 * Math.exp(-um * 5) + 0.1 + 0.9 * lembut(8.0 - t - 0.25, 8.0 - t, um),
    });
  }
  E.buat(Semburat, {
    t: 6.4,
    lama: 0.6,
    pusat: Q,
    besar: 24,
    palet: 'mawar',
    rusuk: 1.1,
    terang: 2.3,
    gelap: 0.8,
    dingin: 6,
    seed: 0.52,
    maju: 1,
  });
  E.buat(Gumpal, {
    t: 6.4,
    lama: 1.4,
    pusat: [0, 1.4, zB - 0.6],
    R: 3.6,
    palet: [0x2a0f4a, 0x7a1f9a, 0xff5fb8, 0xffd0ee, 0xffffff],
    dingin: 3,
    mekar: 9,
    terang: 2.1,
    rapat: 1.05,
    seed: 0.63,
    mulaiKikis: 0.34,
  });
  E.buat(Gumpal, {
    t: 6.45,
    lama: 2.0,
    pusat: [0, 1.2, zB],
    ukuran: [11, 2.4, 11],
    bentuk: 'cincin',
    palet: [0x3a1c5a, 0x7a4aa8, 0xd08ad8, 0xffd8f2, 0xffffff],
    suhu: (um) => 0.4 - 0.2 * um,
    pendar: 0.3,
    mekar: 2.4,
    terang: 1.2,
    rapat: 3,
    tonjol: 0.34,
    seed: 0.8,
    mulaiKikis: 0.4,
    tepi: 0,
  });
  E.buat(Kubah, { t: 6.4, lama: 0.42, pusat: [0, 0.6, zB], R: 13, palet: 'mawar', kuat: 0.9, terang: 1.9 });
  E.buat(Kawah, {
    t: 6.4,
    pusat: [0, 0, zB],
    R: 4.6,
    lewati: (x, z) => z > 1.4 && Math.abs(x) < 3.4,
    bahan: new THREE.MeshStandardMaterial({ color: 0x8d7f8f, roughness: 0.8, flatShading: true }),
  });
  E.buat(Bintang, {
    t: 6.38,
    lama: 0.45,
    pusat: Q,
    besar: 20,
    warna: M,
    lengan: [1, 0.7, 0.4, 0],
    putar: -0.2,
    runcing: 120,
    kuat: 1.2,
    pendar: 0.12,
  });
  E.buat(Lampu, { t: 6.38, lama: 1.5, pusat: [0, 2.2, zB + 1], kuat: 80, warna: 0xff60c0, masuk: 0.03 });
  E.buat(Lampu, { t: 7.2, lama: 1, pusat: [0, 4, zB], kuat: 50, warna: 0xc070ff });
  for (const [t, o] of [
    [6.42, { sumbu: [0.3, 0.95, 0], awal: [-1, 0.3, 0], sapu: -300, R: 4.0 }],
    [6.6, { sumbu: [-0.4, 0.9, 0.1], awal: [1, 0.3, 0], sapu: 260, R: 5.0 }],
    [6.8, { sumbu: [0.1, 0.25, 1], awal: [-0.6, -1, 0], sapu: 250, R: 3.6 }],
    [7.2, { sumbu: [0.1, 1, 0], awal: [-1, 0, 0.4], sapu: 320, R: 7 }],
  ])
    E.buat(Tebasan, {
      t,
      lama: 0.7,
      masuk: 0.13,
      pusat: [0, 1.6, zB],
      ...o,
      lebar: 0.75,
      kuat: 0.95,
      badan: M,
      ujung: BT,
    });
  for (const [t, x, z] of [
    [6.6, -5, zB - 1.6],
    [6.8, 4.8, zB - 2.4],
    [7.0, -2.6, zB - 4],
    [7.4, 7, zB + 2],
    [7.6, -7.4, zB + 2],
  ])
    E.buat(Tiang, {
      t,
      lama: 0.55,
      pusat: [x, 0, z],
      R: 0.07,
      tinggi: 44,
      kuat: 1.3,
      masuk: 0.08,
      pangkat: 1.2,
      warna: 0xff9ae0,
    });
  E.buat(Percikan, {
    t: 6.4,
    n: 300,
    pusat: Q,
    laju: [5, 28],
    lama: 0.95,
    besar: 0.036,
    warna: M,
    warna2: 0xffe0f4,
    kuat: 1.6,
    berat: 5,
  });
  E.buat(Pecahan, {
    t: 6.4,
    n: 90,
    pusat: [0, 0.2, zB],
    R: 1.8,
    arah: [0, 0.9, 0.6],
    sebar: 0.8,
    laju: [4, 14],
    besar: 0.32,
    lama: 1.5,
    berat: 10,
    warna: 0x2a2038,
  });
  E.buat(Pecahan, {
    t: 6.42,
    n: 80,
    kristal: true,
    pusat: Q,
    laju: [4, 16],
    besar: 0.36,
    lama: 1.3,
    berat: 3,
    warna: 0xffb0e0,
    pijar: 0xff3f9f,
    kPijar: 1.3,
  });
  for (const [t, R] of [
    [6.4, 12],
    [6.8, 9],
    [7.2, 15],
  ])
    E.buat(Cincin, { t, lama: 0.75, pusat: [0, 0.06, zB], R, tebal: 0.04, warna: 0xff80d0, kuat: 1.1 });
  for (const [x, z, n, b] of [
    [0, zB - 0.2, 15, 0.95],
    [-5, zB - 1.6, 8, 0.7],
    [4.8, zB - 2.4, 8, 0.7],
    [0, zB - 3, 34, 0.22],
  ])
    E.buat(Pecahan, {
      t: 8.0,
      n,
      kristal: true,
      pusat: [x, 1.6, z],
      R: 2.2,
      tinggi: 4.5,
      arah: [0, 0.8, -0.25],
      sebar: 0.9,
      laju: [2.5, 9],
      besar: b,
      lama: 1.9,
      berat: 3.4,
      seret: 1.1,
      putar: 6,
      warna: 0xb79cff,
      pijar: 0x9a4fff,
      kPijar: 0.55,
    });
  E.buat(Percikan, {
    t: 8.0,
    n: 260,
    pusat: [0, 2, zB],
    R: 5,
    laju: [1, 9],
    lama: 1.6,
    besar: 0.03,
    berat: 1.4,
    seret: 1.6,
    warna: 0xffb0e0,
    warna2: EM,
    tunda: 0.1,
    pj: 0.03,
    kuat: 1.7,
  });
  E.buat(Lampu, { t: 7.98, lama: 1.0, pusat: [0, 3, zB + 0.6], kuat: 34, warna: 0xffa0d8 });
  // pecahnya: nyala bercabang, bola putih, pita asap yang menajam jadi silang selayar
  for (const [x, z, b, sd] of [
    [0, zB + 0.3, 9.5, 1.3],
    [-4.6, zB - 1.2, 6, 4.1],
    [4.4, zB - 2, 6, 7.7],
  ])
    E.buat(NyalaCabang, {
      t: 8.0,
      pusat: [x, b * 0.46, z],
      besar: b,
      lebar: 0.9,
      seed: sd,
      warna: 0xff80e0,
      kuat: 1.3,
    });
  E.buat(BolaPutih, {
    t: 8.1667,
    lama: 0.2333,
    pusat: [0, 2.3, zB + 1],
    besar: (um) => 0.6 + 15 * um,
    warna: 0xd890ff,
    urut: 5,
  });
  E.buat(PitaSilang, {
    t: 8.3333,
    lama: 0.6,
    pusat: [0, 2.0, zB + 1.4],
    besar: 7.6,
    lebar: 1.8,
    warna: 0xffa8e8,
    warna2: 0x6a48ff,
    urut: 6,
  });
  E.buat(Lampu, { t: 8.36, lama: 0.5, pusat: [0, 2.2, zB + 2], kuat: 26, warna: 0xffb0f0 });
  E.buat(SapuanKristal, { t: 7.2 });
  const lk = (t) => {
    const f = Math.round((t - 6.2667) * 30);
    return f >= 0 && f < 4 && t < 6.399
      ? {
          b: f * 2.3 + 3,
          c: pg.layar(V(0, 1.6, 10)).slice(0, 2),
          ...(f < 1 ? { m: 2, x: 1, c: [0.5, 0.42] } : { m: 7, x: [0, 0.4, 1][f - 1] }),
        }
      : null;
  };
  E.buat(Lukis, { di: lk });
  E.buat(Percikan, {
    t: 8.1,
    n: 200,
    pusat: [0, 0.1, -3],
    R: 5,
    arah: [0, 1, 0],
    sebar: 0.3,
    laju: [0.2, 1.2],
    lama: 1.7,
    besar: 0.016,
    berat: -0.3,
    seret: 0.4,
    warna: M,
    warna2: 0x9fb0ff,
    tunda: 0.9,
    pj: 0.02,
    kuat: 1.5,
  });
  const angin = (t, p, w) => {
    const g = Math.sin(p.y * 3.1 + t * 7 + p.x * 2) * 0.5 + Math.sin(p.z * 4.3 - t * 5) * 0.5;
    if (t < 1.1) w.set(2 + g * 2, 0.6, 1 + g);
    else if (t < 2.4) w.set(2 + g * 3, 3 + g * 3, 11 + g * 4);
    else if (t < 3.2) w.set(4 + g * 3, 2 + g * 2, -7 + g * 3);
    else if (t < 5.2) w.set(3 + g * 4, 4 + g * 3 + 5 * denyut(t, 4, 0.5), -9 - 8 * denyut(t, 3.3, 0.7) + g * 3);
    else if (t < 6.4) w.set(1.5 + g * 2, 1 + g, 3 + g * 2);
    else if (t < 7.6) {
      const k = Math.exp(-(t - 6.4) * 2.4);
      w.set(g * 2, 4 * k, 15 * k + 1);
    } else w.set(1.5 + g, 0, 1.2 + g + 6 * denyut(t, 8, 0.5));
  };
  const setl = (n, ...c) => D.uL[n].value.set(...c),
    lp = (a, b, k) => a.map((x, i) => x + (b[i] - x) * k);
  const langit = (t, atas) => {
    D.pilih('hampa');
    const uL = D.uL,
      m = t >= 5.2 && t < 6.4 ? (t - 5.2) / 1.2 : 0;
    setl('atas', 0.02, 0.008, 0.07);
    setl('tengah', 0.14, 0.05, 0.3);
    setl('bawah', 0.34, 0.12, 0.46);
    setl('awanT', 0.55, 0.24, 0.75);
    setl('awanG', 0.03, 0.012, 0.09);
    setl('surya', 1.0, 0.5, 1.3);
    uL.awan.value = 0.5;
    uL.gunung.value = atas ? 0 : 1;
    uL.bintang.value = atas ? 1.5 : 0.8;
    pg.S.fog.color.setRGB(0.13, 0.05, 0.24);
    pg.S.fog.density = 0.016;
    if (atas) {
      setl('atas', 0.008, 0.004, 0.03);
      setl('tengah', 0.03, 0.012, 0.09);
      setl('bawah', 0.11, 0.03, 0.2);
      setl('awanT', 0.26, 0.085, 0.36);
      setl('awanG', 0.012, 0.005, 0.045);
      uL.awan.value = 0.42;
      pg.S.fog.density = 0.0035;
    }
    if (m > 0) {
      const k1 = lembut(0, 0.55, m),
        k2 = lembut(0.5, 1, m);
      setl('bawah', ...lp(lp([0.55, 0.05, 0.16], [1.5, 0.42, 0.1], k1), [2.6, 2.0, 1.6], k2));
      setl('tengah', ...lp(lp([0.22, 0.03, 0.16], [0.75, 0.16, 0.12], k1), [1.5, 0.7, 0.5], k2));
      setl('surya', 2.2, 0.9, 0.5);
      D.uL.arahS.value.set(0, 0.02, 1);
      uL.kSurya.value = 0.3 + 1.5 * k1 + 1.6 * k2;
      setl('awanT', ...lp([0.6, 0.12, 0.3], [1.6, 0.6, 0.3], k1));
      pg.S.fog.color.setRGB(...lp([0.2, 0.03, 0.12], [0.6, 0.22, 0.14], k1));
      pg.S.fog.density = 0.012;
    }
  };
  const segar = () => {
    const c = pg.kam;
    c.updateMatrixWorld();
    c.matrixWorldInverse.copy(c.matrixWorld).invert();
  }; // pg.layar butuh kamera frame ini; tanpa ini titik pusat buram salah di frame pertama tiap potongan
  const tiap = (t, s) => {
    segar();
    const atas = t >= 2.4 && t < 5.2,
      met = t >= 5.2 && t < 6.4;
    langit(t, atas);
    const mk = met ? lembut(5.2, 6.3, t) : 0;
    if (met) D.cahaya(0xffa070, 0.6 + 3.2 * mk, 0xa04a70, 0x3a1020, 0.6 + 0.5 * mk, [0.1, 0.22, 1], 0.4, 0xff5a90);
    else if (atas) D.cahaya(0xffd0f0, 2.4, 0x6a4cb8, 0x2a1040, 0.8, [-0.5, 0.7, -0.5], 0.9, 0xff8ad0);
    else D.cahaya(0xd8c4ff, 2.0, 0x6a5cc8, 0x3a1a4a, 0.95, [-0.6, 0.55, 0.4], 0.6, 0xff8ad0);
    D.kLentera = met ? 0.2 : 0.5;
    D.g.visible = !atas;
    pulau.visible = atas;
    B.lihat(t < 2.4 || met);
    A.lihat(!met);
    D.uD.w1.value.set(t >= 8 ? 0xc0508a : 0x7a2f8a);
    D.uD.w2.value.set(t >= 8 ? 0xffc0e4 : 0xf08ac8);
    D.uD.cah.value = t >= 8 ? 1 : 0.8;
    D.uD.hembus.value.set(0, zB, 2.6, t >= 6.4 ? 6.4 : -1);
    D.uP.tiup.value = 1.6 * denyut(t, 6.5, 1.1, 1.4) + 0.8 * denyut(t, 8.05, 0.7, 1.4);
    const F = D.uF;
    F.ukir.value = 0.25 + 0.5 * denyut(t, 0.4, 0.5) + (t > 6.4 ? 1.3 * Math.exp(-(t - 6.4) * 1.0) : 0);
    F.wPijar.value.set(1.3, 0.35, 1.5);
    const g0 = t < 7.2 ? 6.4 : t < 8 ? 7.2 : 8;
    F.pijar.value.set(0, zB, Math.max(0, t - g0) * 17, t >= 6.4 ? 2 * Math.exp(-(t - g0) * 2) : 0);
    F.retakP.value.set(
      0,
      zB,
      7.5 * (1 - Math.exp(-Math.max(0, t - 6.4) * 8)),
      t >= 6.4 ? 1.4 * Math.exp(-(t - 6.4) * 0.9) + 0.03 : 0,
    );
    F.wRetak.value.set(2.0, 0.45, 1.7);
    if (t >= 6.4) {
      const k = Math.max(0, 1 - (t - 7.4) / 1.4);
      F.cat.value.set(0, zB, 3 + 9 * (1 - Math.exp(-(t - 6.4) * 5)), k * (0.5 + 0.5 * Math.exp(-(t - 6.4) * 1.6)));
      F.wC1.value.set(0.045, 0.01, 0.075);
      F.wC2.value.set(0.42, 0.06, 0.42);
      F.wC3.value.set(1.4, 0.42, 1.0).multiplyScalar(Math.exp(-Math.max(0, t - 6.9) * 0.9));
    } else F.cat.value.w = 0;
    celah.visible = t >= 1.21 && t < 2.5 && !atas;
    celah.material.uniforms.t.value = t;
    celah.material.uniforms.x.value = Math.min(0.86, (t - 1.21) / 1.3);
    const c = new THREE.Color(M).lerp(new THREE.Color(0x6a7bff), lembut(1.3, 2.3, t));
    A.kilau(
      t < 1.12 ? M : atas ? 0xffa0e0 : c.getHex(),
      t < 1.12
        ? 0.5 + 1.2 * denyut(t, 0.7, 0.5, 1, 0.5)
        : atas
          ? 1.5 + 1.2 * denyut(t, 4, 0.5)
          : t < 2.4
            ? 1.7
            : 0.4 + 2 * denyut(t, 6.4, 1) + 1.4 * denyut(t, 8, 0.6),
      t >= 1.12 && t < 1.18 ? 0.8 : 0,
    );
    B.kilau(
      met ? 0xff9060 : c.getHex(),
      met ? 1 + 3 * mk : 0.3 + 5 * denyut(t, 1.22, 1.5, 0.8),
      0.5 * denyut(t, 1.22, 0.3),
    );
    A.pedang.userData.garis.material.color.set(M).multiplyScalar(2.4);
    const gl = t >= 1.18 && t < 2.4 ? lembut(1.18, 1.24, t) * (1 - lembut(2.1, 2.4, t)) : 0,
      dn = denyut;
    const o = {
      bias: 0.22,
      vin: 0.42,
      jenuh: 1.18,
      rana: 0.6,
      pisah:
        0.003 +
        0.02 * dn(t, 1.22, 0.35) +
        0.012 * dn(t, 2.4, 0.3) +
        0.014 * dn(t, 4, 0.3) +
        0.03 * dn(t, 6.4, 0.45) +
        0.014 * dn(t, 7.2, 0.3) +
        0.016 * dn(t, 8, 0.3),
      redup: 0.74 * gl + 0.62 * (t >= 6.4 && t < 8 ? Math.exp(-(t - 6.4) * 1.1) : 0),
      wRedup: [0.015, 0.0, 0.05],
      pusar:
        0.14 * dn(t, 1.12, 0.12, 0.5) +
        0.2 * dn(t, 1.22, 0.2) +
        0.45 * Math.pow(jepit((t - 2.2) / 0.2), 2) * (t < 2.4 ? 1 : 0) +
        0.25 * dn(t, 2.4, 0.25) +
        0.05 * dn(t, 4.8, 0.12) +
        0.4 * Math.pow(jepit((t - 5.0) / 0.2), 2) * (t < 5.2 ? 1 : 0) +
        0.4 * dn(t, 6.4, 0.28) +
        0.05 * dn(t, 7.2, 0.2) +
        0.05 * dn(t, 8, 0.2),
      kilat:
        0.25 * dn(t, 1.22, 0.07) +
        0.6 * Math.pow(jepit((t - 2.32) / 0.08), 2) * (t < 2.4 ? 1 : 0) +
        0.45 * dn(t, 2.4, 0.12) +
        0.6 * Math.pow(jepit((t - 5.12) / 0.08), 2) * (t < 5.2 ? 1 : 0) +
        0.12 * dn(t, 6.4, 0.1, 1.4) +
        0.22 * dn(t, 8, 0.12),
      wKilat: t > 5 && t < 6 ? [1, 0.7, 0.6] : [1, 0.86, 1],
      pantul: !atas,
      palang: atas ? 0.07 : 0,
      eks: met ? 1 + 0.35 * mk * mk : 1,
      pusat: pg
        .layar(
          V(
            ...(t < 2.4
              ? P
              : t < 3.2
                ? [2, Y0 + 7, 46]
                : t < 4
                  ? [0, Y0 + 6, 25]
                  : t < 4.4
                    ? [0, Y0 + 27, 38]
                    : t < 5.2
                      ? Pl
                      : t < 6.4
                        ? [0, 1, 30]
                        : Q),
          ),
        )
        .slice(0, 2),
    };
    // tinta: tiga gambar tepat sebelum puncak, sesudah setengah ketukan hening
    if (lk(t)) Object.assign(o, LAYAR_LUKIS);
    pg.atur(o);
  };
  return putar({ ...X, kam, lakonA, lakonB, angin, lompat: [2.4, 5.2], tiap });
}
