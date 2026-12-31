// Tokoh: model VRM CC0 yang diganti baju dan warnanya, jubah dan syal yang disimulasikan, dan pedang.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { VRMLoaderPlugin, VRMUtils, MToonMaterial } from '@pixiv/three-vrm';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { Rangka, Lakon, terapkan, V, Qe } from './gerak.js';
import { Kain } from './kain.js';
const muatGltf = new GLTFLoader();
muatGltf.register((p) => new VRMLoaderPlugin(p));
const warnai = (tex, fn) => {
  const im = tex.image,
    c = document.createElement('canvas');
  c.width = im.width;
  c.height = im.height;
  const x = c.getContext('2d', { willReadFrequently: true });
  x.drawImage(im, 0, 0);
  const d = x.getImageData(0, 0, c.width, c.height),
    a = d.data;
  for (let i = 0; i < a.length; i += 4) {
    const n = i / 4,
      r = fn(a[i] / 255, a[i + 1] / 255, a[i + 2] / 255, (n % c.width) / c.width, Math.floor(n / c.width) / c.height);
    if (r) {
      a[i] = r[0] * 255;
      a[i + 1] = r[1] * 255;
      a[i + 2] = r[2] * 255;
    }
  }
  x.putImageData(d, 0, 0);
  const t = new THREE.CanvasTexture(c);
  t.flipY = tex.flipY;
  t.colorSpace = tex.colorSpace;
  t.wrapS = tex.wrapS;
  t.wrapT = tex.wrapT;
  t.anisotropy = 4;
  return t;
};
const C = (h) => new THREE.Color(h),
  tangga = (l, a, b) => [0, 1, 2].map((i) => a[i] + (b[i] - a[i]) * l),
  rgb = (h) => [((h >> 16) & 255) / 255, ((h >> 8) & 255) / 255, (h & 255) / 255];
export const GAYA = {
  pahlawan: {
    atas: [0x8d92ad, 0xfbf6ee],
    celana: [0x11131f, 0x3a4160],
    sepatu: [0x15131a, 0x5a5262],
    sarung: [0x14141f, 0x3c4058],
    rambut: 0x3d4a78,
    rambutGelap: 0x131830,
    jubah: 0xf4eee4,
    jubahGelap: 0x7d86ad,
    dalam: 0x27306b,
    dalamGelap: 0x10153a,
    syal: 0xd22a3c,
    syalGelap: 0x5c0d2a,
    tepi: 0xd9a441,
    mata: null,
    bilah: 0xe9f3ff,
    sinar: 0x7fd0ff,
    benang: 0xa0660f,
    pita: 0x4f8fe0,
    pitaGelap: 0x1d3f94,
    perak: 0xb9c4de,
    kulitSabuk: [0x120f1c, 0x3a3246],
    lembar: [
      [46, 0.118, 0.88, 0.97, 0.004],
      [99, 0.152, 0.98, 0.975, 0],
      [152, 0.158, 1.08, 0.979, 0.006],
      [208, 0.158, 1.12, 0.977, 0],
      [261, 0.152, 1.0, 0.973, 0.006],
      [314, 0.118, 0.86, 0.968, 0],
    ],
  },
  bayangan: {
    atas: [0x050509, 0x17151f],
    celana: [0x040407, 0x14121a],
    sepatu: [0x030305, 0x121016],
    sarung: [0x050508, 0x17141c],
    kulit: [0x07070b, 0x16131d],
    rambut: 0x0c0b12,
    rambutGelap: 0x030306,
    jubah: 0x14121b,
    jubahGelap: 0x050509,
    dalam: 0x3a0a12,
    dalamGelap: 0x120308,
    syal: 0x24101a,
    syalGelap: 0x0a0409,
    tepi: 0xff5a2a,
    mata: 0xff6a30,
    bilah: 0x2a2430,
    sinar: 0xff5a2a,
    benang: 0x9a3216,
    pita: 0x8a1f12,
    pitaGelap: 0x2a0806,
    perak: 0x3a3444,
    logam: 0x8a3a1e,
    kulitSabuk: [0x040308, 0x1a1620],
    lembar: [
      [44, 0.1, 0.74, 0.968, 0.004],
      [96, 0.135, 1.0, 0.976, 0],
      [150, 0.135, 1.14, 0.98, 0.006],
      [210, 0.135, 1.1, 0.978, 0],
      [264, 0.135, 1.04, 0.974, 0.006],
      [316, 0.1, 0.7, 0.967, 0],
    ],
    bayang: true,
  },
};
export const bahanKain = (o) => {
  const m = new MToonMaterial({ side: o.sisi ?? THREE.FrontSide });
  m.color.copy(C(o.terang));
  m.shadeColorFactor.copy(C(o.gelap));
  m.shadingToonyFactor = 0.82;
  m.shadingShiftFactor = -0.02;
  m.giEqualizationFactor = 0.6;
  if (o.peta) {
    m.map = o.peta;
    m.shadeMultiplyTexture = o.peta;
  }
  m.parametricRimColorFactor = C(0x000000);
  m.parametricRimFresnelPowerFactor = 3.2;
  m.rimLightingMixFactor = 0.0;
  return m;
};
// lebar lembar dan pita menurut jarak dari pangkal (0..1); dipakai juga di shader supaya garis tepinya tepat
const halusL = (a, b, x) => {
    x = Math.max(0, Math.min(1, (x - a) / (b - a)));
    return x * x * (3 - 2 * x);
  },
  lebarDi = (s, r) => (0.74 + 0.26 * Math.sin(Math.min(s / 0.5, 1) * 1.5708)) * (1 - halusL(0.6, 1, s) * r),
  lebarPita = (s) => 0.62 + 0.38 * halusL(0, 0.5, s);
// Bahan busana: dasar MToon, ditambah garis tepi logam, sulaman, garis lipatan tinta, pita kilap satin, dan cahaya pada tiap tepi lapisan.
const BUSANA_ATAS = `varying vec2 kU;varying float kL;uniform vec4 kUk,kS;uniform vec3 kTrim;uniform float kPita,kPolos,kBenih;float kH(float n){return fract(sin(n*12.9898+kBenih*7.7)*43758.5453);}
float kLebar(float v){return kPita>.5?.62+.38*smoothstep(0.,.5,v):(.74+.26*sin(min(v/.5,1.)*1.5708))*(1.-smoothstep(.6,1.,v)*kUk.z);}`;
const BUSANA_WARNA = `float kInk=0.,kv=1.-kU.y,ku=abs(kU.x*2.-1.),kd=1.,kEmas=0.,kTepi=0.;{float du=(1.-ku)*kUk.x*kLebar(kv),pj=kUk.y*(1.-kUk.w*pow(ku,1.5)),dv=(1.-kv)*pj;if(kPita>.5)dv=(1.-kv)*kUk.y;float sk=clamp(kUk.x/.062,.55,1.75);kd=min(du,dv);float aa=max(fwidth(du)+fwidth(dv),1e-5)*.7;
 if(kPolos<.5){kTepi=1.-smoothstep(.0025,.0025+aa+.0015,kd);
  if(kS.z>.01){float kdA=kd;kd/=sk;aa/=sk;float g1=smoothstep(.0050-aa,.0050+aa,kd)*(1.-smoothstep(.0118-aa,.0118+aa,kd)),g2=(smoothstep(.0168-aa,.0168+aa,kd)*(1.-smoothstep(.0186-aa,.0186+aa,kd)))*.9;
   kInk=(1.-smoothstep(.0008,.0008+aa*1.5,min(abs(kd-.0046),abs(kd-.0122))))*.75;
   // sulaman: rantai wajik di sela dua garis, makin rapat ke ujung, dan satu bintang empat sudut di dekat ujung lembar
   float s=(du<dv?kv*kUk.y:kU.x*kUk.x*2.)/(.026*sk),q=abs(fract(s)-.5)*.026,m=.0262-kd,w=1.-smoothstep(.0048-aa,.0048+aa,q*.8+abs(m));w*=step(.05,kv);w-=(1.-smoothstep(.0018-aa,.0018+aa,q*.8+abs(m)))*step(.05,kv);
   vec2 b=vec2((kU.x-.5)*2.*kUk.x*kLebar(kv),(1.-kv)*kUk.y-(kPita>.5?.10:.105));vec2 ab=abs(b)/vec2(.62,1.);float bt=pow(ab.x+1e-5,.55)+pow(ab.y+1e-5,.55);float R=kUk.x>.06?.034:.022;float bin=1.-smoothstep(.0,1.,(bt-pow(R,.55))/(fwidth(bt)+.004));float cc=length(b);float lk=smoothstep(R*.50-aa,R*.50+aa,cc)*(1.-smoothstep(R*.56-aa,R*.56+aa,cc));
   kEmas=max(max(g1,g2),max(w,max(bin,lk))*step(.7,kS.z));kEmas*=min(1.,kS.z*1.6);kd=kdA;}}}
 // lipatan: guratan runcing dari pinggang dan dari ujung, menebal saat kainnya mencekung
 float kGar=0.,kLem=0.;if(kS.x>.01){float cek=clamp(kL,-1.,1.2),n=kPita>.5?2.:kPolos>.5?5.:kUk.x>.07?5.:3.,f=kU.x*n+.30*sin(kv*4.+kU.x*7.+kBenih)*kv+cek*.10,id=floor(f),x=fract(f)-.5,h=kH(id),h2=kH(id+31.),ol=(h-.5)*.45;float a1,a2;if(kPolos>.5){a1=.10*(.5+.5*sin(kv*19.+h*20.));a2=0.;}else if(kPita>.5){a1=.10*smoothstep(.3,1.,sin(kv*17.+h*9.));a2=.08*smoothstep(.4,1.,sin(kv*11.+h2*17.));}else{a1=.17*(1.-kv/(.30+.55*h));a2=.15*(1.-(1.-kv)/(.25+.5*h2))*smoothstep(1.,.93,kv);}
  a1*=.55+1.1*max(cek,0.);a2*=.55+1.1*max(cek,0.);float ax=fwidth(f)*.8+1e-4;kGar=max(smoothstep(-ax,ax,a1-abs(x-ol))*step(0.001,a1),smoothstep(-ax,ax,a2-abs(x+ol*.9))*step(.001,a2));kLem=smoothstep(.28,.34,cek);}
 if(kPolos<.5)diffuseColor.rgb*=mix(.62,1.,smoothstep(.0,.12,kv));
 vec3 kGelap=mix(vec3(1.),vec3(.50,.50,.68),kGar*kS.x);diffuseColor.rgb*=kGelap*mix(vec3(1.),vec3(.80,.82,.93),kLem*min(1.,kS.x));diffuseColor.rgb=mix(diffuseColor.rgb,kTrim,kEmas)*mix(vec3(1.),vec3(.32,.24,.36),kInk);
`;
const BUSANA_AKHIR = `{float kC=dot(reflectedLight.directSpecular,vec3(.333));vec3 vD=normalize(vViewPosition);float mu=1.-max(dot(normal,vD),0.);
 // satin: satu pita terang bertepi tegas yang bergeser mengikuti lengkung kain
 if(kS.y>.01){float z=dot(normal,normalize(vD+vec3(.25,.95,.35)))+.05*sin(kU.x*11.+kv*5.+kBenih);float s1=smoothstep(.80,.825,z)*(1.-smoothstep(.90,.925,z)),s2=smoothstep(.945,.96,z)*.5;col+=(diffuseColor.rgb*1.6+vec3(.035,.045,.07))*(s1+s2)*kS.y*(.25+kC*.38)*(1.-kEmas)*(1.-kGar*.7);}
 // benang logam: kilau yang berpindah saat kain bergerak
 if(kEmas>.01){float k=.5+.5*sin(dot(normal,vec3(7.,11.,5.))+kv*9.);col+=kTrim*kEmas*(smoothstep(.55,.9,k)*.75+.08)*(.2+kC*.32);}
 // cahaya tepi pada tiap lapisan, juga terbaca dari jauh
 float tp=kTepi+(kPolos>.5?0.:.10*(1.-smoothstep(.003,.012,kd)));vec3 dg=mix(vec3(.55,.68,1.),reflectedLight.directSpecular/(max(kC*3.,.001)),.45)*mix(vec3(1.),diffuseColor.rgb/(max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b))+.02),.6);col+=dg*(tp*.24+smoothstep(.66,.92,mu)*.13)*(.18+kC*.30)*kS.w;col+=parametricRimColorFactor*mix(vec3(1.),min(diffuseColor.rgb*2.,1.),.5)*tp*.32;}
`;
const bahanBusana = ({
  terang,
  gelap,
  sisi,
  uk,
  trim,
  lipat = 0.8,
  kilap = 0,
  sulam = 1,
  tepi = 1,
  pita = 0,
  polos = 0,
  benih = 0,
}) => {
  const m = bahanKain({ terang, gelap, sisi }),
    U = {
      kUk: { value: new THREE.Vector4(...uk) },
      kS: { value: new THREE.Vector4(lipat, kilap, sulam, tepi) },
      kTrim: { value: C(trim) },
      kPita: { value: pita },
      kPolos: { value: polos },
      kBenih: { value: benih % 6.28 },
    };
  m.userData.dasarEmisi = C(0);
  m.userData.dasarKuat = 1;
  const asal = m.onBeforeCompile,
    kunci = m.customProgramCacheKey;
  m.customProgramCacheKey = () => kunci() + 'busana';
  m.onBeforeCompile = (c, R) => {
    const tukar = (k, a, b, akhir) => {
      const i = akhir ? c[k].lastIndexOf(a) : c[k].indexOf(a);
      if (i < 0) throw new Error('MToon berubah: ' + a);
      c[k] = c[k].slice(0, i) + b + c[k].slice(i + a.length);
    };
    tukar(
      'vertexShader',
      'void main() {',
      'attribute float lip;varying vec2 kU;varying float kL;void main() {kU=uv;kL=lip;',
    );
    tukar('fragmentShader', 'void main() {', BUSANA_ATAS + 'void main() {');
    tukar('fragmentShader', 'MToonMaterial material;', BUSANA_WARNA + 'MToonMaterial material;');
    tukar(
      'fragmentShader',
      'material.shadeColor = shadeColorFactor;',
      'material.shadeColor = mix(shadeColorFactor*kGelap,kTrim*vec3(.34,.27,.36),kEmas);',
    );
    tukar(
      'fragmentShader',
      'gl_FragColor = vec4( col, diffuseColor.a );',
      BUSANA_AKHIR + 'gl_FragColor = vec4( col, diffuseColor.a );',
      true,
    );
    Object.assign(c.uniforms, U);
    asal.call(m, c, R);
  };
  return m;
};
// logam: tidak ada peta lingkungan, jadi pantulannya dilukis dari arah normal: satu kaki langit terang, satu bintik tajam
const logam = (w, k = 0.32) => {
  const m = new THREE.MeshStandardMaterial({ color: w, metalness: 0.72, roughness: k, side: THREE.DoubleSide });
  m.customProgramCacheKey = () => 'logamBusana';
  m.onBeforeCompile = (c) => {
    c.fragmentShader = c.fragmentShader.replace(
      '#include <emissivemap_fragment>',
      `#include <emissivemap_fragment>
 {float h=normal.y*.5+.5+normal.x*.12;float p=smoothstep(.50,.55,h)*(1.-smoothstep(.66,.74,h));float b=pow(max(dot(normal,normalize(vec3(-.35,.62,.70))),0.),40.);totalEmissiveRadiance+=diffuseColor.rgb*(p*.42+.05)+mix(diffuseColor.rgb,vec3(1.),.55)*smoothstep(.35,.7,b)*.8;}`,
    );
  };
  return m;
};
export function buatPedang(g) {
  const G = new THREE.Group();
  const s = new THREE.Shape();
  s.moveTo(-0.021, 0);
  s.lineTo(-0.024, 0.95);
  s.quadraticCurveTo(-0.02, 1.08, 0.02, 1.17);
  s.lineTo(0.018, 0.96);
  s.lineTo(0.019, 0);
  s.closePath();
  const geo = new THREE.ExtrudeGeometry(s, {
    depth: 0.005,
    bevelEnabled: true,
    bevelThickness: 0.004,
    bevelSize: 0.005,
    bevelSegments: 1,
    curveSegments: 8,
  });
  geo.translate(0, 0.1, -0.0025);
  const logam = new THREE.MeshStandardMaterial({
    color: g.bilah,
    metalness: 0.55,
    roughness: 0.22,
    emissive: g.sinar,
    emissiveIntensity: 0.12,
  });
  const B = new THREE.Mesh(geo, logam);
  G.add(B);
  const garis = new THREE.Mesh(
    new THREE.PlaneGeometry(0.0045, 0.98),
    new THREE.MeshBasicMaterial({ color: C(g.sinar).multiplyScalar(2.2), side: THREE.DoubleSide }),
  );
  garis.position.set(-0.002, 0.62, 0.0072);
  const g2 = garis.clone();
  g2.position.z = -0.0072;
  G.add(garis, g2);
  const emas = new THREE.MeshStandardMaterial({
    color: g.tepi,
    metalness: 0.8,
    roughness: 0.32,
    emissive: g.tepi,
    emissiveIntensity: 0.08,
  });
  const cincin = new THREE.Mesh(new THREE.TorusGeometry(0.052, 0.0085, 8, 28, Math.PI * 1.72), emas);
  cincin.position.y = 0.085;
  cincin.rotation.z = 0.45;
  const palang = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.03, 0.022), emas);
  palang.position.y = 0.085;
  const gagang = new THREE.Mesh(
    new THREE.CylinderGeometry(0.0125, 0.0145, 0.27, 10),
    new THREE.MeshStandardMaterial({ color: 0x1d1b2a, roughness: 0.7 }),
  );
  gagang.position.y = -0.06;
  const pom = new THREE.Mesh(new THREE.OctahedronGeometry(0.021), emas);
  pom.position.y = -0.2;
  G.add(cincin, palang, gagang, pom);
  G.userData = { logam, garis, g2, warna: C(g.sinar) };
  G.traverse((o) => {
    if (o.isMesh) o.castShadow = true;
  });
  return G;
}
// belahan mantel baru mulai di tengah paha: di atasnya tepi dua lembar bersebelahan saling menahan, jadi dari jauh tetap satu mantel dengan enam ujung
const jahit = (L) => {
  for (let n = 0; n < L.length - 1; n++) {
    const A = L[n],
      B = L[n + 1],
      k = A.k,
      r = (A.jarak ??= []);
    for (let j = 1; j < 7; j++) {
      const a = (j * k + k - 2) * 3,
        b = (j * k + 1) * 3,
        d = [0, 1, 2].map((q) => B.p[b + q] - A.p[a + q]),
        l = Math.hypot(...d) || 1e-6;
      const h = (r[j] ??= l);
      if (l <= h) continue;
      const f = ((l - h) / l) * 0.45 * (1 - (j - 1) / 8);
      for (let q = 0; q < 3; q++) {
        A.p[a + q] += d[q] * f;
        B.p[b + q] -= d[q] * f;
      }
    }
  }
};
export class Tokoh {
  static async muat(url, namaGaya) {
    const g = await muatGltf.loadAsync(url);
    const T = new Tokoh();
    T.gaya = GAYA[namaGaya];
    const v = (T.vrm = g.userData.vrm);
    VRMUtils.rotateVRM0(v);
    T.v0 = v.meta.metaVersion === '0';
    T.grup = new THREE.Group();
    T.grup.add(v.scene);
    T.lain = new THREE.Group();
    T._bahan(v);
    v.scene.updateMatrixWorld(true);
    const H = v.humanoid,
      re = {};
    for (const n of [
      'hips',
      'spine',
      'chest',
      'upperChest',
      'neck',
      'head',
      ...['left', 'right'].flatMap((s) =>
        ['Shoulder', 'UpperArm', 'LowerArm', 'Hand', 'UpperLeg', 'LowerLeg', 'Foot', 'Toes'].map((b) => s + b),
      ),
    ])
      re[n] = H.getNormalizedBoneNode(n).getWorldPosition(V());
    T.rehat = re;
    T.rk = new Rangka(re);
    T.pedang = buatPedang(T.gaya);
    T.lain.add(T.pedang);
    T._busana();
    T.waktu = -1;
    return T;
  }
  _bahan(v) {
    const g = this.gaya,
      terang = (r, gg, b) => r * 0.3 + gg * 0.59 + b * 0.11;
    const hasil = {};
    const gantiPeta = (m, fn) => {
      const k = m.map.uuid;
      const t = (hasil[k] ??= warnai(m.map, fn));
      m.map = t;
      m.shadeMultiplyTexture = t;
    };
    this.mt = [];
    const rambut = {};
    v.scene.traverse((o) => {
      if (!o.isMesh) return;
      o.frustumCulled = false;
      o.castShadow = true;
      o.receiveShadow = true;
      const L = Array.isArray(o.material) ? o.material : [o.material];
      for (const m of L) {
        const n = m.name;
        if (/AccessoryNeck/.test(n)) {
          o.visible = false;
        } else if (/Tops/.test(n)) {
          const [a, b] = g.atas.map(rgb);
          gantiPeta(m, (r, gr, bl, x, y) => {
            let l = terang(r, gr, bl);
            if (l < 0.42 && !g.bayang) l = 0.55 + l * 1.25;
            else if (l < 0.62 && bl - r > 0.2) l = 0.42;
            l = Math.min(1, l);
            if (y > 0.36) {
              const dx = Math.abs(x - 0.5),
                e = rgb(g.tepi);
              const lb = 0.052 + Math.max(0, 0.62 - y) * 0.2;
              if (Math.abs(dx - lb) < 0.0065 || Math.abs(y - 0.9) < 0.006) return e.map((c) => c * (0.55 + l * 0.5));
              if (dx < lb) return tangga(l * 0.8, rgb(g.dalamGelap), rgb(g.dalam));
              if (Math.abs(dx - lb - 0.02) < 0.0022) return tangga(l * 0.6, a, b);
              if (y > 0.905) return tangga(l * 0.7, rgb(g.dalamGelap), rgb(g.dalam));
            }
            return tangga(l, a, b);
          });
          m.color.set(0xffffff);
          m.shadeColorFactor.set(g.bayang ? 0x333344 : 0x8c93bd);
        } else if (/Bottoms/.test(n)) {
          const [a, b] = g.celana.map(rgb);
          gantiPeta(m, (r, gr, bl) => tangga(Math.min(1, terang(r, gr, bl) * 3.2), a, b));
          m.color.set(0xffffff);
        } else if (/Shoes/.test(n)) {
          const [a, b] = g.sepatu.map(rgb);
          gantiPeta(m, (r, gr, bl) => tangga(Math.min(1, terang(r, gr, bl) * 3), a, b));
          m.color.set(0xffffff);
        } else if (/Body_00_SKIN/.test(n)) {
          const [a, b] = g.sarung.map(rgb),
            K = g.kulit?.map(rgb);
          gantiPeta(m, (r, gr, bl, x, y) => {
            const l = terang(r, gr, bl);
            return tangga(Math.min(1, Math.max(0, (l - 0.45) * 1.7)), a, b);
          });
        } else if (/Face_00_SKIN/.test(n) && g.kulit) {
          const K = g.kulit.map(rgb);
          gantiPeta(m, (r, gr, bl) => tangga(terang(r, gr, bl) * 0.8, K[0], K[1]));
        } else if (/HAIR/i.test(n)) {
          m.color.set(g.rambut);
          m.shadeColorFactor.set(g.rambutGelap);
          m.emissive?.set(0);
        } else if (/FaceBrow|Eyelash|Eyeline/.test(n)) {
          m.color.set(g.bayang ? 0x050508 : 0x1c2036);
          m.shadeColorFactor.set(g.bayang ? 0x020204 : 0x10132a);
        } else if (/EyeIris/.test(n) && g.mata) {
          m.emissive.set(g.mata);
          m.emissiveIntensity = 3;
        } else if (/EyeWhite/.test(n) && g.bayang) {
          m.color.set(0x110c12);
          m.shadeColorFactor.set(0x08060a);
        }
        if (m.outlineColorFactor) {
          m.outlineColorFactor.set(g.bayang ? 0x000000 : /SKIN/.test(n) ? 0x6b3440 : 0x1a1c33);
          m.outlineLightingMixFactor = 0.2;
        }
        if (m.isMToonMaterial) {
          m.userData.dasarEmisi = m.emissive.clone();
          m.userData.dasarKuat = m.emissiveIntensity;
          m.parametricRimFresnelPowerFactor = 2.6;
          m.parametricRimLiftFactor = 0;
          m.rimLightingMixFactor = 0;
          if (!this.mt.includes(m)) this.mt.push(m);
        }
      }
      if (L.length === 1 && /HAIR/i.test(L[0].name) && o.isSkinnedMesh && o.parent) {
        const k = o.skeleton.uuid + L[0].name;
        (rambut[k] ??= []).push(o);
      }
    });
    // gabung puluhan helai rambut yang berbagi geometri supaya digambar sekali
    for (const L of Object.values(rambut)) {
      if (L.length < 2) continue;
      const a = L[0],
        ix = [];
      for (const o of L) {
        const s = o.geometry.index;
        const d = o.geometry.drawRange;
        const n = d.count === Infinity ? s.count : d.count;
        for (let i = 0; i < n; i++) ix.push(s.array[(d.start || 0) + i]);
      }
      const geo = a.geometry.clone();
      geo.setIndex(ix);
      geo.setDrawRange(0, Infinity);
      geo.clearGroups();
      a.geometry = geo;
      for (const o of L.slice(1)) o.parent.remove(o);
    }
  }
  _busana() {
    const g = this.gaya,
      L = this.lain,
      D = Math.PI / 180;
    this.kain = [];
    this.pasangan = [];
    const bayang = !!g.bayang;
    const pasangKain = (k, luar, dalam, tebal = 0.03) => {
      for (const [sisi, o] of [
        [THREE.FrontSide, luar],
        [THREE.BackSide, dalam],
      ]) {
        const m = bahanBusana({ sisi, uk: k.uk, benih: k.benih, trim: g.benang ?? g.tepi, ...o });
        const b = new THREE.Mesh(k.g, m);
        b.castShadow = sisi === THREE.FrontSide;
        b.receiveShadow = true;
        b.frustumCulled = false;
        L.add(b);
        this.mt.push(m);
        // sisi luar kain menang beberapa sentimeter dari badan, kain di bawahnya, dan lapisan dalamnya sendiri, jadi tembusan kecil tidak terlihat
        m.polygonOffset = true;
        b.onBeforeRender = (_, __, kam) => {
          const d = Math.max(0.3, kam.position.distanceTo(k.g.boundingSphere.center));
          m.polygonOffsetUnits =
            ((-kam.near * (sisi === THREE.FrontSide || tebal > 0.06 ? tebal : tebal - 0.15)) / (d * d)) * 16777216;
        };
      }
    };
    // lembar rok berujung runcing: a sudut dari depan (0) ke belakang (180), w setengah lebar, l panjang
    const lembar = ({
      a,
      w,
      l,
      R = 0,
      y = 0.085,
      kap = 'kapsul',
      kolom = 7,
      baris = 14,
      runcing = 0.7,
      luar,
      dalam,
      tebal,
      ...o
    }) => {
      const k = new Kain({
        kolom,
        baris,
        redam: 0.974,
        ulang: 8,
        kaku: 0.85,
        bentuk: 0.15,
        ombak: 5,
        seret: 0.75,
        berat: -11.5,
        lipit: [0.006, 2],
        lebar: w * 2,
        benih: a * 0.37,
        ...o,
      });
      k.uk = [w, l, runcing, 0.24];
      k.kap = kap;
      k.jangkar = (i, j, v) => {
        const u = (i / (kolom - 1)) * 2 - 1,
          s = j / (baris - 1),
          r = 0.13 + R + s * 0.2,
          hw = w * lebarDi(s, runcing),
          th = a * D + (u * hw) / r;
        v.set(
          Math.sin(th) * r * 1.16,
          this.rehat.hips.y + y - s * l * (1 - 0.24 * Math.pow(Math.abs(u), 1.5)),
          Math.cos(th) * r * 0.94 - 0.004,
        ).sub(this.rehat.hips);
        v.applyQuaternion(this.hasil.q.hips).add(this.hasil.p.hips);
        return this.keDunia(v);
      };
      pasangKain(k, luar, dalam, tebal);
      this.kain.push(k);
      return k;
    };
    const luar = { terang: g.jubah, gelap: g.jubahGelap, lipat: 0.8, sulam: 1 },
      satin = { terang: g.dalam, gelap: g.dalamGelap, lipat: 0.7, kilap: 1, sulam: 0.6 },
      merah = { terang: g.syal, gelap: g.syalGelap, lipat: 0.75, kilap: 0.35, sulam: 0.8 };
    // lapis luar: enam lembar, masing-masing dengan berat dan redaman sendiri; yang belakang paling panjang
    this.luar = [];
    for (const [a, w, l, redam, R] of g.lembar)
      this.luar.push(
        lembar({ a, w, l, redam, R: R + 0.012, luar, dalam: satin, irama: 0.72 + (redam % 0.01) * 20, tebal: 0.06 }),
      );
    // lapis dalam: lima lembar satin yang mengintip di sela lapis luar, dan satu lembar panjang merah di pinggul kiri
    for (const [a, w, l] of [
      [74, 0.105, 0.66],
      [128, 0.115, 0.76],
      [180, 0.115, 0.82],
      [232, 0.115, 0.76],
      [286, 0.105, 0.66],
    ])
      lembar({
        a,
        w,
        l,
        R: -0.012,
        redam: 0.955,
        kap: 'kapsulDalam',
        kolom: 5,
        baris: 9,
        ombak: 4,
        bentuk: 0.26,
        seret: 0.5,
        luar: satin,
        dalam: { ...satin, sulam: 0 },
        tebal: 0.012,
      });
    lembar({
      a: 22,
      w: 0.042,
      l: 0.8,
      R: 0.018,
      redam: 0.978,
      kolom: 4,
      baris: 14,
      runcing: 0.55,
      ombak: 8,
      luar: merah,
      dalam: merah,
      lipit: [0.002, 1],
      tebal: 0.045,
    });
    // jubah setengah di bahu kiri: dua lembar bertumpuk
    for (const [a, w, l, R] of [
      [82, 0.125, 0.52, 0.01],
      [140, 0.165, 0.66, 0],
    ]) {
      const k = new Kain({
        kolom: 7,
        baris: 11,
        redam: 0.97,
        ulang: 7,
        kaku: 0.4,
        bentuk: 0.06,
        ombak: 8,
        lipit: [0.005, 2],
        lebar: w * 2,
        benih: a,
      });
      k.uk = [w, l, 0.75, 0.24];
      k.kap = 'kapsulBahu';
      k.jangkar = (i, j, v) => {
        const u = (i / 6) * 2 - 1,
          s = j / 10,
          r = 0.098 + R + s * 0.1,
          hw = w * lebarDi(s, 0.75) * (0.62 + 0.38 * Math.min(1, s * 3)),
          th = a * D + (u * hw) / r;
        v.set(
          0.052 + Math.sin(th) * (r + 0.075 * Math.min(1, s * 3 + 0.45)),
          0.146 + R * 0.5 - s * l * (1 - 0.24 * Math.pow(Math.abs(u), 1.5)),
          Math.cos(th) * r * 0.95 - 0.012,
        )
          .applyQuaternion(this.hasil.q.upperChest)
          .add(this.hasil.p.upperChest);
        return this.keDunia(v);
      };
      pasangKain(k, satin, { ...luar, sulam: 0 }, 0.055);
      this.kain.push(k);
    }
    // pita: x,y,z pangkal di tulangnya, lebar, panjang. Dua ekor selendang, lalu tiga pita tipis yang melayang paling lama
    const pita = (tulang, [x, y, z], w, l, o, luar) => {
      const n = o.baris ?? 22,
        k = new Kain({
          kolom: o.kolom ?? 3,
          baris: n,
          redam: 0.982,
          ulang: 8,
          kaku: 0.25,
          berat: -6.2,
          seret: 1.7,
          ombak: 9,
          irama: 0.66,
          jalan: 0.25,
          halus: [o.kolom ? 3 : 1, 2],
          lebar: w * 2,
          benih: x * 90 + l * 7,
          ...o,
        });
      k.uk = [w, l, 0.25, o.v ?? 0.12];
      k.kap = o.kap ?? 'kapsulPita';
      k.jangkar = (i, j, v) => {
        const s = j / (n - 1),
          u = (i / (k.k - 1)) * 2 - 1;
        v.set(x + u * w * lebarPita(s), y - s * l * 0.55, z - s * l * 0.8 * (o.maju ?? 1))
          .applyQuaternion(this.hasil.q[tulang])
          .add(this.hasil.p[tulang]);
        return this.keDunia(v);
      };
      pasangKain(k, { ...luar, pita: 1 }, { ...luar, pita: 1 }, 0.08);
      this.kain.push(k);
    };
    pita('neck', [-0.02, 0.02, -0.092], 0.078, bayang ? 0.98 : 1.46, { kolom: 5, kaku: 0.5, lipit: [0.004, 1] }, merah);
    pita('neck', [0.05, 0.015, -0.088], 0.064, 1.14, { kolom: 5, kaku: 0.5, lipit: [0.004, 1] }, merah);
    const tipis = { terang: g.pita, gelap: g.pitaGelap, kilap: 1, lipat: 0, sulam: 0 };
    pita('hips', [-0.1, 0.09, -0.085], 0.012, 0.92, { redam: 0.985, seret: 2.1, v: 0.02 }, tipis);
    pita('hips', [0.085, 0.09, -0.09], 0.012, 0.76, { redam: 0.984, seret: 2.1, v: 0.02 }, tipis);
    pita(
      'upperChest',
      [0.115, 0.1, -0.06],
      0.01,
      0.72,
      { redam: 0.986, seret: 2.2, v: 0.02, kap: 'kapsulBahu' },
      tipis,
    );
    // selendang di leher: dua lilitan pipih yang saling menindih, berlipit mengikuti lingkarannya
    this.lilit = new THREE.Group();
    for (const [r, tg, y, mir, b] of [
      [0.08, 0.034, -0.012, 0.1, 0],
      [0.069, 0.031, 0.022, -0.16, 2.4],
    ]) {
      const na = 48,
        nb = 16,
        P = [],
        U = [],
        I = [];
      for (let i = 0; i <= na; i++)
        for (let j = 0; j <= nb; j++) {
          const a = (i / na) * 6.2832,
            q = (j / nb) * 6.2832,
            lp = 1 + 0.13 * Math.sin(q * 5 + a * 2 + b) + 0.07 * Math.sin(q * 3 - a * 3 + b),
            R = r + Math.cos(q) * 0.021 * lp + 0.004 * Math.sin(a * 3 + b);
          P.push(
            Math.sin(a) * R * 1.06,
            y + Math.sin(q) * tg * lp - Math.cos(a) * mir * r - 0.01 * Math.cos(a),
            Math.cos(a) * R * 1.1,
          );
          U.push(j / nb, i / na);
          if (i < na && j < nb) {
            const k = i * (nb + 1) + j;
            I.push(k, k + nb + 1, k + 1, k + 1, k + nb + 1, k + nb + 2);
          }
        }
      const ge = new THREE.BufferGeometry();
      ge.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
      ge.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2));
      ge.setAttribute(
        'lip',
        new THREE.Float32BufferAttribute(
          U.filter((_, i) => i % 2 === 0).map(
            (u, i) => -0.5 * Math.sin(u * 31.4 + (Math.floor(i / (nb + 1)) / na) * 12.57 + b),
          ),
          1,
        ),
      );
      ge.setIndex(I);
      ge.computeVertexNormals();
      const m = bahanBusana({
        ...merah,
        sulam: 0,
        polos: 1,
        lipat: 0.9,
        uk: [0.06, 0.5, 0, 0],
        benih: b,
        sisi: THREE.DoubleSide,
        trim: g.benang ?? g.tepi,
      });
      this.mt.push(m);
      const o = new THREE.Mesh(ge, m);
      o.castShadow = o.receiveShadow = true;
      this.lilit.add(o);
    }
    L.add(this.lilit);
    // ---- benda keras yang menempel di tulang
    const emas = logam(g.logam ?? g.tepi),
      perak = logam(g.perak, 0.5),
      permata = new THREE.MeshStandardMaterial({
        color: g.sinar,
        roughness: 0.12,
        metalness: 0.1,
        emissive: g.sinar,
        emissiveIntensity: 0.9,
      }),
      K = (t, gl, o = {}) => {
        const m = bahanBusana({
          terang: t,
          gelap: gl,
          sisi: THREE.DoubleSide,
          trim: g.benang ?? g.tepi,
          uk: [0.1, 0.1, 0, 0],
          lipat: 0,
          sulam: 0,
          polos: 1,
          ...o,
        });
        this.mt.push(m);
        return m;
      };
    const kulit = K(g.kulitSabuk[1], g.kulitSabuk[0], { kilap: 0.5 }),
      putih = K(g.jubah, g.jubahGelap),
      biru = K(g.dalam, g.dalamGelap, { kilap: 0.8 });
    const tempel = (geo, m, tulang, pos = [0, 0, 0], rot = [0, 0, 0], uk = 1) => {
      const o = new THREE.Mesh(geo, m);
      o.scale.set(...(Array.isArray(uk) ? uk : [uk, uk, uk]));
      o.castShadow = o.receiveShadow = true;
      o.frustumCulled = false;
      if (!geo.attributes.lip)
        geo.setAttribute('lip', new THREE.BufferAttribute(new Float32Array(geo.attributes.position.count), 1));
      L.add(o);
      this.pasangan.push([o, tulang, V(...pos), Qe(rot)]);
      return o;
    };
    const tabung = (a, b, t, n = 28) => new THREE.CylinderGeometry(a, b, t, n, 1, true),
      gelang = (R, r, n = 32, a = 6.2832) => new THREE.TorusGeometry(R, r, 8, n, a),
      pelat = (T, td = 0.006) => {
        const s = new THREE.Shape(T.map((p) => new THREE.Vector2(...p)));
        return new THREE.ExtrudeGeometry(s, {
          depth: td,
          bevelEnabled: true,
          bevelThickness: 0.004,
          bevelSize: 0.004,
          bevelSegments: 2,
        }).translate(0, 0, -td / 2);
      },
      wajik = (a, b) => [
        [0, b],
        [a, 0],
        [0, -b],
        [-a, 0],
      ];
    // sabuk lebar, sabuk kedua yang miring, gesper bingkai dengan permata
    const E = [1.12, 1, 0.9];
    tempel(tabung(0.131, 0.138, 0.082, 36), kulit, 'hips', [0, 0.082, -0.003], [0, 0, 0], E);
    for (const [y, r] of [
      [0.125, 0.131],
      [0.04, 0.139],
    ])
      tempel(gelang(r, 0.0055, 44), emas, 'hips', [0, y, -0.003], [90, 0, 0], [1.12, 0.9, 1]);
    tempel(tabung(0.144, 0.148, 0.026, 36), kulit, 'hips', [0, 0.03, -0.003], [4, 0, -13], E);
    tempel(gelang(0.0185, 0.004, 16), emas, 'hips', [0.105, 0.012, 0.098], [0, 42, 0]);
    const bing = new THREE.Shape(
      [
        [-0.036, -0.036],
        [0.036, -0.036],
        [0.036, 0.036],
        [-0.036, 0.036],
      ].map((p) => new THREE.Vector2(...p)),
    );
    bing.holes.push(
      new THREE.Path(
        [
          [-0.024, -0.024],
          [-0.024, 0.024],
          [0.024, 0.024],
          [0.024, -0.024],
        ].map((p) => new THREE.Vector2(...p)),
      ),
    );
    const gesper = new THREE.ExtrudeGeometry(bing, {
      depth: 0.008,
      bevelEnabled: true,
      bevelThickness: 0.003,
      bevelSize: 0.003,
      bevelSegments: 2,
    });
    tempel(gesper, emas, 'hips', [0, 0.082, 0.119], [0, 0, 45], 1.05);
    tempel(new THREE.OctahedronGeometry(0.019), permata, 'hips', [0, 0.082, 0.126], [0, 0, 0], [0.8, 1.1, 0.5]);
    // dada: gesper jubah di bahu kiri, dan dua untai rantai menyilang ke kanan
    const rantai = (A, B, turun, maju) => {
      const c = new THREE.QuadraticBezierCurve3(
          V(...A),
          V((A[0] + B[0]) / 2, Math.min(A[1], B[1]) - turun, Math.max(A[2], B[2]) + maju),
          V(...B),
        ),
        L = [],
        n = Math.round(c.getLength() / 0.0125);
      for (let i = 0; i <= n; i++) {
        const m = new THREE.TorusGeometry(0.0052, 0.0016, 5, 10);
        m.scale(1, 1.5, 1);
        if (i % 2) m.rotateY(1.3);
        const d = c.getTangentAt(i / n);
        m.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d));
        m.translate(...c.getPointAt(i / n).toArray());
        L.push(m);
      }
      return mergeGeometries(L);
    };
    tempel(rantai([0.098, 0.085, 0.092], [-0.085, 0.075, 0.088], 0.055, 0.036), emas, 'upperChest');
    tempel(rantai([0.098, 0.08, 0.092], [-0.085, 0.07, 0.088], 0.105, 0.04), emas, 'upperChest');
    tempel(pelat(wajik(0.021, 0.03), 0.006), emas, 'upperChest', [0.1, 0.088, 0.095], [-18, 34, 0]);
    tempel(
      new THREE.OctahedronGeometry(0.012),
      permata,
      'upperChest',
      [0.103, 0.088, 0.103],
      [-18, 34, 0],
      [0.8, 1.2, 0.6],
    );
    tempel(pelat(wajik(0.012, 0.016), 0.004), emas, 'upperChest', [-0.086, 0.077, 0.09], [-18, -30, 0]);
    for (const s of ['left', 'right']) {
      const t = s === 'left' ? 1 : -1;
      // pelindung lengan: selongsong kulit, manset kain yang mekar ke siku, pelat runcing di punggung lengan
      tempel(tabung(0.042, 0.028, 0.13, 18), kulit, s + 'LowerArm', [t * 0.16, 0, 0.008], [0, 0, t * 90]);
      for (const [x, r] of [
        [0.098, 0.0435],
        [0.222, 0.0292],
      ])
        tempel(gelang(r, 0.0046, 24), emas, s + 'LowerArm', [t * x, 0, 0.008], [0, 90, 0]);
      const m = tabung(0.076, 0.047, 0.085, 28),
        p = m.attributes.position;
      for (let i = 0; i < p.count; i++)
        if (p.getY(i) > 0) {
          const a = Math.atan2(p.getX(i), p.getZ(i)),
            k = Math.pow(Math.abs(Math.cos(a * 2.5)), 1.6);
          p.setY(i, 0.0425 + 0.034 * (k - 0.45));
        }
      m.computeVertexNormals();
      tempel(m, putih, s + 'LowerArm', [t * 0.062, 0, 0.006], [0, 0, t * 90]);
      tempel(gelang(0.0475, 0.004, 24), emas, s + 'LowerArm', [t * 0.103, 0, 0.007], [0, 90, 0]);
      tempel(
        pelat([
          [-0.018, -0.045],
          [0, -0.062],
          [0.018, -0.045],
          [0.022, 0.02],
          [0, 0.062],
          [-0.022, 0.02],
        ]),
        perak,
        s + 'LowerArm',
        [t * 0.16, 0.036, 0.006],
        [-90, 0, -t * 90],
      );
      tempel(new THREE.OctahedronGeometry(0.0085), permata, s + 'LowerArm', [t * 0.15, 0.044, 0.006]);
      // bot: selongsong, lutut runcing, dua ikat
      tempel(tabung(0.064, 0.05, 0.3, 20), kulit, s + 'LowerLeg', [0, -0.27, -0.012]);
      tempel(gelang(0.0645, 0.0058, 26), emas, s + 'LowerLeg', [0, -0.12, -0.012], [90, 0, 0]);
      tempel(gelang(0.0545, 0.0048, 24), emas, s + 'LowerLeg', [0, -0.345, -0.012], [90, 0, 0]);
      tempel(
        pelat(
          [
            [-0.03, -0.035],
            [0, -0.115],
            [0.03, -0.035],
            [0.036, 0.03],
            [0, 0.072],
            [-0.036, 0.03],
          ],
          0.01,
        ),
        perak,
        s + 'LowerLeg',
        [0, -0.085, 0.06],
        [-6, 0, 0],
      );
      tempel(pelat(wajik(0.011, 0.02), 0.004), emas, s + 'LowerLeg', [0, -0.08, 0.069], [-6, 0, 0]);
    }
    // pelindung bahu bersusun: tiga di kiri, satu di kanan
    const cangkang = (r, b) => {
      const q = new THREE.SphereGeometry(r, 24, 8, 0, 6.2832, 0, Math.PI * b);
      return q;
    };
    for (const [s, x, y, r, k] of [
      ['left', 0.08, -0.012, 0.074, 2],
      ['left', 0.052, 0.002, 0.082, 1],
      ['left', 0.02, 0.016, 0.086, 0],
      ['right', -0.028, 0.01, 0.074, 0],
    ]) {
      const t = s === 'left' ? 1 : -1,
        m = k % 2 ? biru : putih,
        rot = [0, 0, -t * (24 + k * 13)];
      tempel(cangkang(r, 0.44), m, s + 'UpperArm', [x, y, 0], rot, [1, 0.66, 1.02]);
      const c = Math.cos(Math.PI * 0.44) * r * 0.66,
        ar = V(0, c, 0).applyQuaternion(Qe(rot));
      tempel(
        gelang(r * Math.sin(Math.PI * 0.44), 0.0052, 36),
        emas,
        s + 'UpperArm',
        [x + ar.x, y + ar.y, 0],
        [90, 0, 0],
        [1, 1.02, 1],
      );
      this.pasangan
        .at(-1)[3]
        .copy(Qe(rot))
        .multiply(Qe([90, 0, 0]));
    }
    if (bayang) {
      // topeng dan tanduk untuk lawan
      const tm = logam(0x0d0b12, 0.35);
      const tp = new THREE.Mesh(new THREE.SphereGeometry(0.098, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.62), tm);
      tp.rotation.x = Math.PI / 2;
      tp.scale.set(0.86, 1.1, 1);
      const G = new THREE.Group();
      G.add(tp);
      for (const s of [-1, 1]) {
        const kt = [
          V(s * 0.05, 0.09, 0.02),
          V(s * 0.11, 0.17, -0.01),
          V(s * 0.12, 0.27, -0.08),
          V(s * 0.07, 0.36, -0.17),
        ];
        const c = new THREE.CatmullRomCurve3(kt);
        const tg = new THREE.TubeGeometry(c, 14, 0.017, 7);
        const pp = tg.attributes.position;
        for (let i = 0; i <= 14; i++) {
          const pt = c.getPoint(i / 14);
          for (let j = 0; j <= 7; j++) {
            const a = i * 8 + j;
            const f = 1 - (i / 14) * 0.93;
            pp.setXYZ(
              a,
              pt.x + (pp.getX(a) - pt.x) * f,
              pt.y + (pp.getY(a) - pt.y) * f,
              pt.z + (pp.getZ(a) - pt.z) * f,
            );
          }
        }
        tg.computeVertexNormals();
        G.add(new THREE.Mesh(tg, tm));
        const m = new THREE.Mesh(
          new THREE.PlaneGeometry(0.045, 0.009),
          new THREE.MeshBasicMaterial({ color: C(g.mata).multiplyScalar(5), side: THREE.DoubleSide }),
        );
        m.position.set(s * 0.036, 0.035, 0.112);
        m.rotation.set(-0.25, s * 0.35, s * 0.32);
        G.add(m);
      }
      G.traverse((o) => {
        o.castShadow = true;
      });
      L.add(G);
      this.pasangan.push([G, 'head', V(0, 0.045, 0.02), Qe([0, 0, 0])]);
    }
    this.L = L;
  }
  keDunia(v) {
    return v.applyAxisAngle(Yy, this.hadap).add(this.akar);
  }
  bilahDi(lakon, t, panjang = 1.2) {
    const P = lakon.di(t),
      r = this.rk.hitung(P),
      a = P.akar,
      h = (P.hadap * Math.PI) / 180;
    const q = r.p.genggam
        .clone()
        .applyAxisAngle(Yy, h)
        .add(V(...a)),
      b = r.p.bilah.clone().applyAxisAngle(Yy, h);
    return {
      pangkal: q.clone().addScaledVector(b, 0.25),
      ujung: q.clone().addScaledVector(b, panjang),
      arah: b,
      pegang: q,
    };
  }
  titik(n, geser = [0, 0, 0]) {
    return this.keDunia(
      V(...geser)
        .applyQuaternion(this.hasil.q[n])
        .add(this.hasil.p[n]),
    );
  }
  langkah(t, dt, lakon, angin) {
    const P = (this.P = lakon.di(t));
    this.akar = V(...P.akar);
    this.hadap = (P.hadap * Math.PI) / 180;
    this.hasil = this.rk.hitung(P);
    this.grup.position.copy(this.akar);
    this.grup.rotation.y = this.hadap;
    terapkan(this.vrm, this.hasil, P, this.rehat);
    const v = this.vrm;
    v.humanoid.update();
    const X = v.expressionManager;
    if (X) {
      X.setValue('angry', P.marah * 0.45);
      X.setValue('blink', P.mata);
      X.update();
    }
    this.grup.updateMatrixWorld(true);
    if (!this.pernah) {
      v.springBoneManager?.reset();
      this.pernah = true;
    }
    this._rambut(t, dt, angin);
    v.springBoneManager?.update(dt);
    const T = (n) => this.titik(n),
      kaki = (a, b) =>
        ['left', 'right'].flatMap((s) => {
          const p = T(s + 'UpperLeg'),
            q = T(s + 'LowerLeg'),
            r = T(s + 'Foot');
          return [
            [p, q, a],
            [q, r, b],
          ];
        }),
      pg = T('hips'),
      da = T('upperChest');
    const kap = {
      kapsul: [...kaki(0.12, 0.094), [pg, T('chest'), 0.146]],
      kapsulDalam: [...kaki(0.09, 0.064), [pg, T('chest'), 0.128]],
      kapsulBahu: [
        [pg, da, 0.16],
        [T('leftUpperArm'), T('leftLowerArm'), 0.075],
        [T('leftLowerArm'), T('leftHand'), 0.06],
        ...kaki(0.18, 0.12),
      ],
      kapsulPita: [[pg, da, 0.17], [da, T('neck'), 0.1], ...kaki(0.2, 0.16)],
    };
    for (const k of this.kain) k.langkah(dt, k.jangkar, angin, kap[k.kap], this.lantai ?? 0, t);
    jahit(this.luar);
    const h = new THREE.Quaternion().setFromAxisAngle(Yy, this.hadap);
    for (const [m, n, p, q] of this.pasangan) {
      m.position.copy(this.keDunia(p.clone().applyQuaternion(this.hasil.q[n]).add(this.hasil.p[n])));
      m.quaternion.copy(h).multiply(this.hasil.q[n]).multiply(q);
    }
    this.lilit.position.copy(this.titik('neck', [0, 0.018, 0.006]));
    this.lilit.quaternion.copy(h).multiply(this.hasil.q.neck);
    const g = this.keDunia(this.hasil.p.genggam.clone());
    this.pedang.position.copy(g);
    const b = this.hasil.p.bilah.clone().applyAxisAngle(Yy, this.hadap),
      e = V(-1, 0, 0).applyQuaternion(this.hasil.q.rightHand).applyAxisAngle(Yy, this.hadap);
    this.pedang.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(e, b, e.clone().cross(b)));
  }
  // rambut: selain ikut badan, ditiup angin, tertinggal melawan gerak badan, dan roboh ke samping dalam 1-2 frame saat kaki menyentuh lantai
  _rambut(t, dt, angin) {
    const J = this.vrm.springBoneManager?.joints;
    if (!J) return;
    this.sendi ??= [...J].map((j) => ({ s: j.settings, g: j.settings.gravityPower, d: j.settings.gravityDir.clone() }));
    const k = this.titik('head'),
      l = this.lalu,
      vy = l ? (k.y - l.k.y) / dt : 0,
      jatuh = l ? l.jatuh * 0.86 + Math.min(0, vy) * 0.14 : 0;
    let tepuk = l ? l.tepuk * 0.8 : 0;
    if (l && l.jatuh < -1.6 && vy > -0.8 && tepuk < 0.05) tepuk = 1;
    const v = l ? k.clone().sub(l.k).divideScalar(dt).clampLength(0, 7) : V(),
      lj = l ? l.v.lerp(v, 0.35) : v;
    this.lalu = { k, v: lj, jatuh: tepuk === 1 ? 0 : jatuh, tepuk };
    const w = V();
    angin(k, w, 0);
    const sisi = V(Math.cos(this.hadap), -0.35, -Math.sin(this.hadap));
    this.sendi.forEach((x, i) => {
      const f = t * 8.2 + i * 0.7;
      x.s.gravityDir
        .copy(x.d)
        .multiplyScalar(x.g)
        .addScaledVector(w, 0.045)
        .addScaledVector(lj, -0.16)
        .addScaledVector(sisi, tepuk * 2.4 + 0.16 * Math.sin(f) + 0.08 * Math.sin(f * 1.7));
      x.s.gravityDir.y += 0.07 * Math.sin(f * 0.8 + 1);
      const p = (x.s.gravityPower = x.s.gravityDir.length());
      if (p > 1e-6) x.s.gravityDir.divideScalar(p);
    });
  }
  // sesudah potongan kamera: kain dan rambut dimulai lagi pada pose baru, lalu dibiarkan jatuh sebentar
  ulang(t, lakon, angin, n = 36) {
    this.kain.forEach((k) => (k.siap = false));
    this.pernah = false;
    this.lalu = null;
    for (let i = 0; i < n; i++) this.langkah(t, 1 / 60, lakon, angin);
  }
  lihat(ya) {
    this.grup.visible = this.lain.visible = ya;
  }
  segarkan() {
    this.kain.forEach((k) => k.segarkan());
  }
  // kilat tepi badan: warna sRGB, kuat 0..3
  kilau(warna, kuat, isi = 0) {
    for (const m of this.mt) {
      if (!m.isMToonMaterial) continue;
      m.parametricRimColorFactor.copy(C(warna)).multiplyScalar(kuat);
      m.emissive.copy(m.userData.dasarEmisi).lerp(C(warna), Math.min(1, isi));
      m.emissiveIntensity = isi > 0 ? Math.max(m.userData.dasarKuat, isi) : m.userData.dasarKuat;
    }
  }
}
const Yy = V(0, 1, 0);
export { Lakon };
