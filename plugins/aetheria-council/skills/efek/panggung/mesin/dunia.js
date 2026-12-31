// Panggung batu: lantai ukir basah, tiang patah, gerbang, lentera, langit yang bisa berganti, daun yang beterbangan.
import * as THREE from 'three';
import { RISAU, DUNIA, EFEK, lapisLampu } from './inti.js';
const acak = (s) => () => {
  s |= 0;
  s = (s + 0x6d2b79f5) | 0;
  let t = Math.imul(s ^ (s >>> 15), 1 | s);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const kisi = new Float32Array(65536);
{
  const r = acak(7);
  for (let i = 0; i < 65536; i++) kisi[i] = r();
}
const ns = (x, y) => {
  const a = Math.floor(x),
    b = Math.floor(y);
  let u = x - a,
    v = y - b;
  u = u * u * (3 - 2 * u);
  v = v * v * (3 - 2 * v);
  const g = (i, j) => kisi[((j & 255) << 8) | (i & 255)];
  return (g(a, b) * (1 - u) + g(a + 1, b) * u) * (1 - v) + (g(a, b + 1) * (1 - u) + g(a + 1, b + 1) * u) * v;
};
const fbm = (x, y, n = 4) => {
  let s = 0,
    a = 0.5;
  for (let i = 0; i < n; i++) {
    s += a * ns(x, y);
    x = x * 2.03 + 17.1;
    y = y * 2.03 + 9.7;
    a *= 0.5;
  }
  return s;
};
const sm = (a, b, x) => {
  x = Math.max(0, Math.min(1, (x - a) / (b - a)));
  return x * x * (3 - 2 * x);
};
export function teksturLantai(N = 1024, L = 36) {
  const T = new Float32Array(N * N),
    W = new Float32Array(N * N),
    Gn = new Float32Array(N * N);
  const cincin = [0, 1.5, 2.05, 3.6, 4.3, 6.4, 7.2, 9.6, 10.6, 13.4, 16.4, 19.6, 26];
  for (let j = 0; j < N; j++)
    for (let i = 0; i < N; i++) {
      const x = (i / N - 0.5) * L,
        y = (j / N - 0.5) * L,
        k = j * N + i;
      const r = Math.hypot(x, y) + (fbm(x * 0.9, y * 0.9, 2) - 0.38) * 0.05,
        a = Math.atan2(y, x);
      let c = 0;
      while (c < cincin.length - 1 && r >= cincin[c + 1]) c++;
      const r0 = cincin[c],
        r1 = cincin[c + 1] ?? 99;
      let h = 1,
        w = 0.62;
      const ukir = [1, 3, 5, 7].includes(c);
      const alur = (d, l) => sm(0, l, d);
      let tp = Math.min(r - r0, r1 - r);
      h *= alur(tp, 0.045);
      const n = ukir
        ? c === 1
          ? 16
          : c === 3
            ? 36
            : c === 5
              ? 60
              : 84
        : c === 0
          ? 1
          : Math.max(6, Math.round((((r0 + r1) / 2) * 2 * Math.PI) / (1.5 + c * 0.12)));
      if (n > 1) {
        const g = (c % 2) * 0.5 + (ukir ? 0 : kisi[c * 7] * 0.6);
        const s = (a / (2 * Math.PI) + 0.5) * n + g,
          f = s - Math.floor(s),
          id = Math.floor(s) + c * 131;
        const d = (Math.min(f, 1 - f) / n) * 2 * Math.PI * r;
        h *= alur(d, 0.045);
        const id2 = kisi[(id * 37) & 65535];
        w = 0.5 + id2 * 0.24;
        h -= (id2 - 0.5) * 0.22 * (ukir ? 0.3 : 1);
        if (ukir) {
          // pita ukir: sabit dan titik berselang
          const u = (f - 0.5) * 2,
            v = ((r - r0) / (r1 - r0) - 0.5) * 2,
            p1 = Math.hypot(u * 0.95, v),
            p2 = Math.hypot(u * 0.95 - 0.42, v + 0.05);
          const sab = sm(0.03, -0.03, p1 - 0.62) * sm(-0.03, 0.03, p2 - 0.52),
            tt = sm(0.03, -0.03, Math.hypot(u * 0.95 - 0.36, v) - 0.13);
          h -= 0.5 * Math.max(sab, tt);
          const g2 = sm(0.06, 0.02, Math.abs(Math.abs(v) - 0.86));
          h -= 0.35 * g2;
          Gn[k] = Math.max(sab, tt, g2 * 0.7);
          w *= 0.86;
        }
      } else {
        // medali tengah: lingkaran dengan bulatan gelap di dalamnya
        const s1 = Math.hypot(x - 0.18, y),
          b1 = sm(0.03, -0.03, Math.abs(r - 1.12) - 0.055),
          b2 = sm(0.03, -0.03, r - 0.86) * sm(-0.03, 0.03, s1 - 0.74);
        const sr = Math.abs((((((a / (2 * Math.PI)) * 24) % 1) + 1) % 1) - 0.5) * 2;
        const b3 = sm(0.2, 0.1, sr) * sm(1.2, 1.24, r) * sm(1.46, 1.42, r);
        h -= 0.5 * Math.max(b1, b2, b3);
        Gn[k] = Math.max(b1, b2, b3);
        w = 0.56;
      }
      // retak dan aus
      const e = fbm(x * 1.7 + 40, y * 1.7, 4);
      h -= 0.22 * sm(0.03, 0.0, Math.abs(e - 0.47)) * sm(0.45, 0.7, fbm(x * 0.35 + 5, y * 0.35, 2));
      const s = fbm(x * 3.1, y * 3.1, 4);
      h += (s - 0.47) * 0.16;
      w *= 0.78 + s * 0.5;
      w *= 0.82 + 0.3 * fbm(x * 0.23 + 9, y * 0.23, 3);
      T[k] = h;
      W[k] = w;
    }
  const cv = () => {
    const c = document.createElement('canvas');
    c.width = c.height = N;
    return c;
  };
  const A = cv(),
    B = cv(),
    C = cv();
  const a = A.getContext('2d'),
    b = B.getContext('2d'),
    c = C.getContext('2d');
  const da = a.createImageData(N, N),
    db = b.createImageData(N, N),
    dc = c.createImageData(N, N);
  for (let j = 0; j < N; j++)
    for (let i = 0; i < N; i++) {
      const k = j * N + i,
        q = k * 4,
        x = (i / N - 0.5) * L,
        y = (j / N - 0.5) * L;
      const hx = T[j * N + ((i + 1) % N)] - T[j * N + ((i + N - 1) % N)],
        hy = T[((j + 1) % N) * N + i] - T[((j + N - 1) % N) * N + i];
      const s = 1.5;
      let nx = -hx * s,
        ny = hy * s,
        nz = 1;
      const l = Math.hypot(nx, ny, nz);
      db.data[q] = ((nx / l) * 0.5 + 0.5) * 255;
      db.data[q + 1] = ((ny / l) * 0.5 + 0.5) * 255;
      db.data[q + 2] = ((nz / l) * 0.5 + 0.5) * 255;
      db.data[q + 3] = 255;
      const w = W[k] * (0.45 + 0.55 * Math.max(0, Math.min(1, T[k])));
      const lm = sm(0.52, 0.7, fbm(x * 0.6 + 80, y * 0.6, 3)) * 0.25;
      da.data[q] = w * (214 - lm * 70);
      da.data[q + 1] = w * (203 - lm * 20);
      da.data[q + 2] = w * (196 - lm * 60);
      da.data[q + 3] = 255;
      const gen = sm(0.44, 0.56, fbm(x * 0.21 + 31, y * 0.21 + 3, 3) + (1 - Math.max(0, Math.min(1, T[k]))) * 0.16);
      dc.data[q] = gen * 255;
      dc.data[q + 1] = Math.round(255 * (0.86 - 0.72 * gen));
      dc.data[q + 2] = Gn[k] * 255;
      dc.data[q + 3] = 255;
    }
  a.putImageData(da, 0, 0);
  b.putImageData(db, 0, 0);
  c.putImageData(dc, 0, 0);
  const t = (x, s) => {
    const o = new THREE.CanvasTexture(x);
    o.anisotropy = 8;
    if (s) o.colorSpace = THREE.SRGBColorSpace;
    return o;
  };
  return { warna: t(A, 1), normal: t(B), sifat: t(C) };
}
const LANGIT = `varying vec3 d;uniform float t,badai,gunung,bintang;uniform vec3 atas,tengah,bawah,surya,awanT,awanG,arahS;uniform float kSurya,awan;${RISAU}
void main(){vec3 n=normalize(d);float y=n.y;vec3 c=mix(tengah,atas,smoothstep(.02,.62,y));c=mix(c,bawah,smoothstep(.16,-.02,y));float s=max(dot(n,normalize(arahS)),0.);c+=surya*(pow(s,6.)*.28+pow(s,40.)*.7+pow(s,900.)*6.)*kSurya;
 vec2 p=n.xz/(max(y,-.02)+.16)*.9;float w=t*.018;float f=fbm(p*1.1+vec2(w,w*.4)+fbm3(p*.7-w)*1.4);float g=fbm(p*1.1+vec2(w,w*.4)+normalize(arahS.xz)*.16+fbm3(p*.7-w)*1.4);float m=smoothstep(.52-awan*.2,.86-awan*.2,f)*smoothstep(-.03,.1,y);float tr=clamp((f-g)*4.+.45,0.,1.);vec3 aw=mix(awanG,awanT,tr);aw+=surya*pow(s,5.)*tr*kSurya*.9;c=mix(c,aw,m*.92);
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
    const m = new THREE.MeshStandardMaterial({
      map: t.warna,
      normalMap: t.normal,
      roughness: 1,
      metalness: 0,
      normalScale: new THREE.Vector2(0.9, 0.9),
    });
    this.uF = {
      tP: { value: this.pg.pantul.texture },
      tS: { value: t.sifat },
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
          `#include <common>\nvarying vec3 vW;uniform sampler2D tP,tS;uniform mat4 mP;uniform float kP,ukir,wkt;uniform vec4 pijar,retakP,cat;uniform vec3 wPijar,wRetak,wC1,wC2,wC3;${RISAU}`,
        )
        .replace('#include <roughnessmap_fragment>', 'vec3 sf=texture2D(tS,vMapUv).rgb;float roughnessFactor=sf.g;')
        .replace(
          '#include <opaque_fragment>',
          `vec4 rp=mP*vec4(vW,1.);vec3 nw=inverseTransformDirection(normal,viewMatrix);vec2 rj=nw.xz*(.035+.05*(1.-sf.r));float gl=(fbm3(vW.xz*7.+wkt*.35)-.5)*.02*sf.r;vec2 ru=rp.xy/rp.w+rj+vec2(gl,gl*.5);vec3 rf=vec3(0.);for(int i=0;i<4;i++)rf+=min(texture2D(tP,ru+vec2(0.,(float(i)-1.5)*.006*(1.4-sf.r))).rgb,vec3(6.));rf*=.25;vec3 vv=normalize(cameraPosition-vW);float fr=.06+.94*pow(1.-clamp(dot(vv,mix(vec3(0,1,0),nw,.35)),0.,1.),4.);outgoingLight=mix(outgoingLight,outgoingLight*.5,sf.r*.8);outgoingLight+=rf*fr*mix(.16,1.,sf.r)*kP;
      float dr=length(vW.xz-pijar.xy);float cm=exp(-abs(dr-pijar.z)*1.3)*pijar.w;outgoingLight+=wPijar*sf.b*(cm+ukir)*1.6;
      if(cat.w>0.){vec2 q=vW.xz-cat.xy;float R=length(q);float n=fbm(q*.62+wkt*.25)*1.05+.42*fbm3(q*2.1-wkt*.5)-.12;float m=smoothstep(cat.z,cat.z*.62,R+(n-.55)*cat.z*.9);float T=n*1.15+(1.-R/cat.z)*.80-.42;vec3 w=mix(wC1,wC2,smoothstep(.30,.38,T));w=mix(w,wC3,smoothstep(.60,.67,T));w=mix(w,wC3*2.2+1.2,smoothstep(.95,1.02,T)*step(.6,cat.w));outgoingLight=mix(outgoingLight,w*(.75+.5*sf.r),m*min(1.,cat.w));}
      if(retakP.w>0.){vec2 q=vW.xz-retakP.xy;float R=length(q);if(R<retakP.z*1.15){vec2 vr=vor(q*1.05+vec2(fbm3(q*1.7),fbm3(q*1.7+9.))*.9+R*.05);float g=vr.y-vr.x;float lb=mix(.13,.02,clamp(R/retakP.z,0.,1.));float k=smoothstep(lb,0.,g)*smoothstep(retakP.z*1.1,retakP.z*.7,R+fbm3(q*1.3)*retakP.z*.35);float hl=smoothstep(lb*4.5,0.,g)*smoothstep(retakP.z,0.,R);outgoingLight*=1.-k*.85*min(1.,retakP.w*4.);outgoingLight+=wRetak*(k*2.6+hl*.28)*retakP.w;}}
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
    const batu = (w) => new THREE.MeshStandardMaterial({ color: w, roughness: 0.92, metalness: 0 });
    const m = batu(0xb7a596);
    m.onBeforeCompile = (s) => {
      s.vertexShader = s.vertexShader
        .replace('#include <common>', '#include <common>\nvarying vec3 vW;')
        .replace(
          '#include <fog_vertex>',
          '#include <fog_vertex>\nvec4 wq=vec4(position,1.);\n#ifdef USE_INSTANCING\nwq=instanceMatrix*wq;\n#endif\nvW=(modelMatrix*wq).xyz;',
        );
      s.fragmentShader = s.fragmentShader
        .replace('#include <common>', `#include <common>\nvarying vec3 vW;${RISAU}`)
        .replace(
          '#include <map_fragment>',
          `float bn=fbm(vec2(vW.x+vW.z*.7,vW.y)*2.1)*.7+fbm3(vW.xz*3.+vW.y)*.4;float br=smoothstep(.06,.0,abs(fract(vW.y*1.25)-.5)-.47);diffuseColor.rgb*=.52+bn*.85;diffuseColor.rgb*=1.-.35*smoothstep(.55,.75,fbm3(vec2(vW.x*1.5+vW.z,vW.y*.4)))*vec3(.6,.9,.8);`,
        );
    };
    this.mBatu = m;
    const tambah = (g, p, ry = 0, s = [1, 1, 1], rx = 0, rz = 0) => {
      const o = new THREE.Mesh(g, m);
      o.position.set(...p);
      o.rotation.set(rx, ry, rz);
      o.scale.set(...s);
      o.castShadow = o.receiveShadow = true;
      this.g.add(o);
      return o;
    };
    const alur = new THREE.CylinderGeometry(0.5, 0.56, 1, 16, 6);
    {
      const p = alur.attributes.position;
      for (let i = 0; i < p.count; i++) {
        const a = Math.atan2(p.getZ(i), p.getX(i)),
          k = 1 - 0.05 * Math.abs(Math.sin(a * 8));
        p.setX(i, p.getX(i) * k);
        p.setZ(i, p.getZ(i) * k);
      }
      alur.computeVertexNormals();
    }
    const kotak = new THREE.BoxGeometry(1, 1, 1),
      cakram = new THREE.CylinderGeometry(0.75, 0.82, 0.35, 20);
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
        tambah(alur, [x, 0.68 + h / 2, z], r() * 6, [1, h, 1]);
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
    for (const s of [-1, 1]) tambah(kotak, [0, -0.4, s * 70], 0, [9.5, 0.8, 92]);
    for (const s of [-1, 1])
      for (let i = 0; i < 9; i++)
        for (const x of [-4.6, 4.6]) tambah(kotak, [x, 0.9, s * (32 + i * 8)], 0, [0.7, 2.4 + (i % 2) * 0.9, 0.7]);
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
    const pd = new THREE.InstancedMesh(
      new THREE.PlaneGeometry(0.26, 0.2),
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
    // sorot cahaya senja
    this.sorot = [];
    const sm2 = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      uniforms: { w: { value: new THREE.Vector3(1, 0.6, 0.35) }, k: { value: 0.16 }, t: this.uL.t },
      vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: `varying vec2 u;uniform vec3 w;uniform float k,t;${RISAU}void main(){float a=smoothstep(0.,.35,u.x)*smoothstep(1.,.65,u.x)*smoothstep(0.,.25,u.y)*smoothstep(1.,.5,u.y);gl_FragColor=vec4(w*a*k*(.5+fbm3(vec2(u.x*4.,u.y*1.5-t*.05))),1.);}`,
    });
    this.mSorot = sm2;
    for (let i = 0; i < 6; i++) {
      const o = new THREE.Mesh(new THREE.PlaneGeometry(2.6 + r() * 3, 20), sm2);
      o.position.set(-9 + i * 3.7, 6, -12 - r() * 5);
      o.rotation.z = -0.62;
      this.g.add(o);
    }
  }
  _daun() {
    const n = 620,
      g = new THREE.PlaneGeometry(0.085, 0.15, 1, 2),
      p = g.attributes.position;
    for (let i = 0; i < p.count; i++) p.setZ(i, Math.abs(p.getY(i)) > 0.03 ? 0.018 : 0);
    const a = new Float32Array(n * 4),
      b = new Float32Array(n * 3),
      r = acak(5);
    for (let i = 0; i < n; i++) {
      a[i * 4] = (r() - 0.5) * 24;
      a[i * 4 + 1] = r() * 7;
      a[i * 4 + 2] = (r() - 0.5) * 24;
      a[i * 4 + 3] = r();
      b[i * 3] = r();
      b[i * 3 + 1] = r();
      b[i * 3 + 2] = r();
    }
    const ig = new THREE.InstancedBufferGeometry();
    ig.index = g.index;
    ig.attributes = { ...g.attributes };
    ig.setAttribute('a', new THREE.InstancedBufferAttribute(a, 4));
    ig.setAttribute('b', new THREE.InstancedBufferAttribute(b, 3));
    ig.instanceCount = n;
    this.uD = {
      t: { value: 0 },
      hembus: { value: new THREE.Vector4(0, 0, 0, -1) },
      w1: { value: new THREE.Color(0x9c2f1c) },
      w2: { value: new THREE.Color(0xe08a34) },
      cah: { value: 1 },
      angin: { value: new THREE.Vector3(1.1, -0.42, 0.55) },
    };
    this.daun = new THREE.Mesh(
      ig,
      new THREE.ShaderMaterial({
        side: THREE.DoubleSide,
        uniforms: this.uD,
        vertexShader: `attribute vec4 a;attribute vec3 b;uniform float t;uniform vec4 hembus;uniform vec3 angin;varying float v,l;varying vec2 uvd;void main(){vec3 p=a.xyz+angin*t*(.55+b.x*.9);p.x+=sin(t*1.7+a.w*40.)*.35;p.z+=cos(t*1.3+a.w*31.)*.35;p.x=mod(p.x+12.,24.)-12.;p.z=mod(p.z+12.,24.)-12.;p.y=mod(p.y,7.);if(b.z>.62){p.y=.02+b.y*.02;p.xz=a.xz;}
      float um=t-hembus.w;if(hembus.w>=0.&&um>0.){vec2 q=p.xz-hembus.xy;float R=length(q)+.4;float k=hembus.z*exp(-R*.16)*(1.-exp(-um*3.2));p.xz+=q/R*k*(1.6+b.x*1.8);float na=(b.z>.62)?1.:.6;p.y+=k*na*(1.2+b.y*2.6)*exp(-um*.35)*min(1.,um*3.)-0.;p.xz+=vec2(sin(um*2.+a.w*20.),cos(um*1.7+a.w*9.))*k*.3;}
      float w=t*(2.+b.y*3.)+a.w*30.;if(b.z>.62&&(hembus.w<0.||um<0.))w=a.w*30.;float c=cos(w),s=sin(w),e=(b.z>.62&&(hembus.w<0.||um<0.))?1.4:w*.7;vec3 q=position*(.8+b.y*.8);q.xy=mat2(c,s,-s,c)*q.xy;float ce=cos(e),se=sin(e);q.yz=mat2(ce,se,-se,ce)*q.yz;uvd=uv*2.-1.;q*=smoothstep(.7,1.8,distance(p,cameraPosition));v=b.y;l=.55+.45*abs(ce);gl_Position=projectionMatrix*viewMatrix*vec4(p+q,1.);}`,
        fragmentShader:
          'uniform vec3 w1,w2;uniform float cah;varying float v,l;varying vec2 uvd;void main(){float e=abs(uvd.x)-(1.-uvd.y*uvd.y)*(.95-.35*uvd.y);if(e>0.)discard;float ur=smoothstep(.0,.09,abs(uvd.x))*.25+.75;gl_FragColor=vec4(mix(w1,w2,v)*l*cah*ur,1.);}',
      }),
    );
    this.daun.frustumCulled = false;
    this.g.add(this.daun);
  }
  // yang membuat tempatnya terasa raksasa: cincin langit yang patah, menara di kejauhan, pulau batu melayang, dan panji panjang di antara tiang
  _megah() {
    const r = acak(63),
      u = this.uL,
      J = new THREE.Group();
    this.jauh = J;
    this.g.add(J);
    this.uJ = { kabut: { value: 0.42 }, pijar: { value: 0 }, wPijar: { value: new THREE.Vector3(1.4, 0.8, 0.35) } };
    const mj = (kab) =>
      new THREE.ShaderMaterial({
        uniforms: { ...u, ...this.uJ, kab: { value: kab } },
        vertexShader:
          'varying vec3 n,w,q;void main(){q=position;mat4 m=modelMatrix;\n#ifdef USE_INSTANCING\nm=modelMatrix*instanceMatrix;\n#endif\nn=normalize(mat3(m)*normal);vec4 p=m*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}',
        fragmentShader: `varying vec3 n,w,q;uniform vec3 atas,tengah,bawah,surya,arahS,wPijar;uniform float kSurya,kab,pijar,badai;${RISAU}void main(){vec3 nn=normalize(n),v=normalize(cameraPosition-w);vec3 L=normalize(arahS+vec3(0.,.25,0.));float b=fbm(vec2(w.x*.11+w.z*.13,w.y*.16))*.6+fbm3(vec2(w.x+w.z,w.y)*.5)*.4;float l=max(0.,dot(nn,L));float tp=pow(1.-abs(dot(nn,v)),2.5)*max(0.,dot(-v,normalize(arahS)))*1.4;vec3 dasar=mix(atas,tengah,.45)*(.30+.35*b)+vec3(.012,.012,.02);vec3 c=dasar*(.75+.35*max(0.,nn.y))+surya*kSurya*(l*.34*(.5+b)+tp*.5);float y=clamp(w.y/90.,0.,1.);vec3 ud=mix(mix(bawah,tengah,.55),mix(tengah,atas,.6),smoothstep(0.,.6,y));c=mix(c,ud,kab*(1.-.35*y));c+=wPijar*pijar*smoothstep(.60,.75,b)*.9;gl_FragColor=vec4(c,1.);}`,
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
      mp = mj(0.2),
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
