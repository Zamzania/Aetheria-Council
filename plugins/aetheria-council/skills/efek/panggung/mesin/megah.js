// Efek besar: ledakan bervolume, semburat bertekstur, kubah robek. Semuanya memakai satu derau 3D yang dibuat sendiri.
import * as THREE from 'three';
import { RISAU } from './inti.js';
import { acak, lembut } from './efek.js';
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z),
  jepit = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)),
  W = (h) => {
    const c = new THREE.Color(h);
    return new THREE.Vector3(c.r, c.g, c.b);
  };
const titik = (p, t) => {
  const q = typeof p === 'function' ? p(t) : p;
  return q.isVector3 ? q : V(...q);
};
const PRA = {
  transparent: true,
  depthWrite: false,
  blending: THREE.CustomBlending,
  blendSrc: THREE.OneFactor,
  blendDst: THREE.OneMinusSrcAlphaFactor,
  blendSrcAlpha: THREE.ZeroFactor,
  blendDstAlpha: THREE.OneFactor,
};
let N3 = null;
// derau 3D yang menyambung di semua sisi. R: gumpalan besar, G: serat halus, B: sel bulat, A: urat
export function derau3(N = 64) {
  if (N3) return N3;
  const d = new Uint8Array(N * N * N * 4),
    r = acak(77);
  const kisi = (f) => {
    const a = new Float32Array(f * f * f);
    for (let i = 0; i < a.length; i++) a[i] = r();
    return a;
  };
  const ns = (L, f, x, y, z) => {
    x *= f;
    y *= f;
    z *= f;
    const X = Math.floor(x),
      Y = Math.floor(y),
      Z = Math.floor(z);
    let u = x - X,
      v = y - Y,
      w = z - Z;
    u = u * u * (3 - 2 * u);
    v = v * v * (3 - 2 * v);
    w = w * w * (3 - 2 * w);
    const g = (i, j, k) => L[(((Z + k) % f) * f + ((Y + j) % f)) * f + ((X + i) % f)];
    const m = (a, b, t) => a + (b - a) * t;
    return m(
      m(m(g(0, 0, 0), g(1, 0, 0), u), m(g(0, 1, 0), g(1, 1, 0), u), v),
      m(m(g(0, 0, 1), g(1, 0, 1), u), m(g(0, 1, 1), g(1, 1, 1), u), v),
      w,
    );
  };
  const A = [4, 8, 16, 32].map((f) => [kisi(f), f]),
    F = 6,
    sel = [];
  for (let i = 0; i < F * F * F; i++) sel.push([r(), r(), r()]);
  for (let k = 0, q = 0; k < N; k++)
    for (let j = 0; j < N; j++)
      for (let i = 0; i < N; i++, q += 4) {
        const x = i / N,
          y = j / N,
          z = k / N;
        const o = A.map(([L, f]) => ns(L, f, x, y, z));
        const R = o[0] * 0.52 + o[1] * 0.27 + o[2] * 0.14 + o[3] * 0.07,
          G = o[1] * 0.5 + o[2] * 0.31 + o[3] * 0.19,
          U = 1 - Math.abs(o[0] * 0.6 + o[1] * 0.4 - 0.5) * 4 + (o[2] - 0.5) * 0.5;
        let m = 9;
        const cx = Math.floor(x * F),
          cy = Math.floor(y * F),
          cz = Math.floor(z * F);
        for (let c = -1; c < 2; c++)
          for (let b = -1; b < 2; b++)
            for (let a = -1; a < 2; a++) {
              const s = sel[(((cz + c + F) % F) * F + ((cy + b + F) % F)) * F + ((cx + a + F) % F)];
              const dx = cx + a + s[0] - x * F,
                dy = cy + b + s[1] - y * F,
                dz = cz + c + s[2] - z * F;
              m = Math.min(m, dx * dx + dy * dy + dz * dz);
            }
        d[q] = jepit((R - 0.5) * 1.75 + 0.5) * 255;
        d[q + 1] = jepit((G - 0.5) * 1.9 + 0.5) * 255;
        d[q + 2] = jepit(1 - Math.sqrt(m)) * 255;
        d[q + 3] = jepit(U) * 255;
      }
  const t = (N3 = new THREE.Data3DTexture(d, N, N, N));
  t.format = THREE.RGBAFormat;
  t.type = THREE.UnsignedByteType;
  t.minFilter = t.magFilter = THREE.LinearFilter;
  t.wrapS = t.wrapT = t.wrapR = THREE.RepeatWrapping;
  t.unpackAlignment = 1;
  t.needsUpdate = true;
  return t;
}
const LANDAI = `uniform vec3 w0,w1,w2,w3,w4;uniform float tegas;vec3 landai(float T){float s=mix(.16,.035,tegas);vec3 c=mix(w0,w1,smoothstep(.16-s,.16+s,T));c=mix(c,w2,smoothstep(.40-s,.40+s,T));c=mix(c,w3,smoothstep(.66-s,.66+s,T));return mix(c,w4,smoothstep(.90-s,.90+s,T));}`;
// Palet: [arang, dalam, badan, terang, inti]. Urutan ini juga urutan mendinginnya.
export const PALET = {
  biru: [0x0a0c24, 0x1b2490, 0x2a7dff, 0x8fe0ff, 0xffffff],
  senja: [0x1a1026, 0x7a2d8c, 0x3f8cff, 0xbfeaff, 0xffffff],
  api: [0x1c0f12, 0x8c1f1a, 0xff6a1f, 0xffd070, 0xfffbe8],
  emas: [0x14201f, 0x9a4a10, 0xffa22e, 0xffe39a, 0xffffff],
  ungu: [0x120822, 0x5b1f9e, 0xc04cff, 0xffb4f4, 0xffffff],
  mawar: [0x1b0a24, 0x8a1f7a, 0xff5fb8, 0xffd0ee, 0xffffff],
  merah: [0x12060c, 0x6a0b22, 0xff2f3f, 0xffb08a, 0xffffff],
  debu: [0x54475a, 0x786878, 0xa3919a, 0xcdbab6, 0xeadfd6],
};
const warna5 = (p) => {
  const P = (typeof p === 'string' ? PALET[p] : p).map(W);
  return { w0: P[0], w1: P[1], w2: P[2], w3: P[3], w4: P[4] };
};
const seragam = (o) => Object.fromEntries(Object.entries(o).map(([k, x]) => [k, { value: x }]));
// A. Gumpal: gumpalan ledakan yang padat. Permukaannya dicari per titik gambar (sphere tracing), jadi bayangannya jatuh antar gembungan.
// Kulitnya mendingin lebih dulu, celahnya masih menyala: itu yang membuat ledakan terasa berisi. bentuk: bola, cincin (dinding debu), jamur
const F_GUMPAL = `varying vec3 wp;varying vec4 b3;uniform highp sampler3D N;uniform vec3 pus,uk,L;uniform float um,x,tumbuh,bentuk,seed,tonjol,panas,terang,lantai,rapat,naik,k,kis,tepi;uniform vec3 wTepi;uniform float pendar;${LANDAI}
void dalam(vec3 p){vec4 v=viewMatrix*vec4(p*uk+pus,1.);gl_FragDepth=clamp(dot(b3,v)/-v.z*.5+.5,0.,1.);}
vec3 geser(vec3 p){return p*(uk/max(uk.x,max(uk.y,uk.z)))*rapat*.5+vec3(seed,seed*.37-um*naik,seed*.71);}
float bilow(vec3 p,out float c){vec3 q=geser(p);vec4 a=texture(N,q*.62);vec4 b=texture(N,q*1.37+vec3(.31,.17-um*naik*.6,.53));float g=texture(N,q*2.9).b;c=a.b*.60+b.b*.29+g*.11;return c;}
float dasar(vec3 p){if(bentuk<.5)return length(p)-tumbuh*.74;if(bentuk<1.5){float ra=.10+.70*tumbuh,tb=.06+.17*tumbuh;vec2 q=vec2(length(p.xz)-ra,(p.y+.80)*.55);return length(q)-tb;}
 float tp=-.55+.98*tumbuh;float a=length((p-vec3(0.,tp,0.))*vec3(1.,1.25,1.))-(.14+.40*tumbuh);float b=max(length(p.xz)-(.07+.10*tumbuh+.12*max(0.,-.45-p.y)),p.y-tp);float h=clamp(.5+.5*(b-a)/.22,0.,1.);return mix(b,a,h)-.22*h*(1.-h);}
float peta(vec3 p,out float c){float d=dasar(p);if(d>.42){c=.5;return d-.30;}float g=bilow(p,c);d-=(g-.42)*tonjol;float e=texture(N,geser(p)*.8+vec3(.7,.2,.4)).r;d+=max(0.,kis*1.25-e)*1.6*step(.001,kis);return d;}
void main(){vec3 rd=normalize(wp-cameraPosition),ro=(cameraPosition-pus)/uk,r=rd/uk;float a=dot(r,r),b=dot(ro,r),c0=dot(ro,ro)-1.44,h=b*b-a*c0;if(h<0.)discard;h=sqrt(h);float t=max((-b-h)/a,0.),t1=(-b+h)/a;if(rd.y<0.&&cameraPosition.y>lantai)t1=min(t1,(lantai-cameraPosition.y)/rd.y);if(t1<=t)discard;
 float lr=length(r),c=0.,d=1.,m=1.,tm=t;bool kena=false;for(int i=0;i<46;i++){vec3 p=ro+r*t;d=peta(p,c);if(d<m){m=d;tm=t;}if(d<.006){kena=true;break;}t+=max(d*.62,.010)/lr;if(t>t1)break;}
 if(!kena){float s=smoothstep(tepi,0.,m)*smoothstep(.2,.8,panas);if(s<.01)discard;dalam(ro+r*tm);vec3 g=wTepi*s*s*1.4;gl_FragColor=vec4(g*k,0.);return;}
 vec3 p=ro+r*t;dalam(p);float q;vec2 e=vec2(.022,0.);vec3 n=normalize(vec3(peta(p+e.xyy,q)-peta(p-e.xyy,q),peta(p+e.yxy,q)-peta(p-e.yxy,q),peta(p+e.yyx,q)-peta(p-e.yyx,q))/uk);
 float ao=clamp((peta(p+n*.11,q)/.11+peta(p+n*.24,q)/.24)*.5,0.,1.);float nl=dot(n,L)*.5+.5;float sil=1.-max(0.,dot(n,-rd));
 float celah=1.-smoothstep(.30,.72,c);float T=panas+celah*.78-.20-(c-.5)*.55;
 float s1=smoothstep(.46,.52,nl*(.55+.45*ao)),s2=smoothstep(.74,.80,nl*(.6+.4*ao));vec3 da=landai(clamp(T-.16,0.,1.)),tg=landai(clamp(T,0.,1.)),tr=landai(clamp(T+.20,0.,1.));
 vec3 w=mix(da*.62,tg,s1);w=mix(w,tr,s2*.8);float nyala=smoothstep(.62,1.05,T);w*=mix(1.,terang,nyala);w+=wTepi*pow(sil,3.)*(.35+.9*smoothstep(0.,.6,panas))*(1.-nyala*.6)*pendar;
 w+=w3*celah*celah*smoothstep(-.15,.6,panas)*terang*.22*pendar;gl_FragColor=vec4(w*k,k);}`;
export class Gumpal {
  constructor(E, o) {
    Object.assign(this, o);
    this.E = E;
    const u = o.ukuran ?? [o.R ?? 3, o.R ?? 3, o.R ?? 3];
    this.uk = V(...u);
    const P = warna5(o.palet ?? 'biru');
    this.mt = new THREE.ShaderMaterial({
      vertexShader:
        'varying vec3 wp;varying vec4 b3;void main(){vec4 w=modelMatrix*vec4(position,1.);wp=w.xyz;b3=vec4(projectionMatrix[0][2],projectionMatrix[1][2],projectionMatrix[2][2],projectionMatrix[3][2]);gl_Position=projectionMatrix*viewMatrix*w;}',
      fragmentShader: F_GUMPAL,
      uniforms: seragam({
        N: derau3(),
        pus: V(),
        uk: this.uk.clone(),
        L: V(...(o.cahaya ?? [0.35, 0.8, -0.45])).normalize(),
        um: 0,
        x: 0,
        tumbuh: 0,
        bentuk: { bola: 0, cincin: 1, jamur: 2 }[o.bentuk ?? 'bola'],
        seed: (o.seed ?? o.t * 3.71) % 1,
        tonjol: o.tonjol ?? 0.62,
        panas: 1,
        terang: o.terang ?? 2.6,
        lantai: o.lantai ?? 0,
        rapat: o.rapat ?? 1,
        naik: o.naik ?? 0.04,
        k: 1,
        kis: 0,
        tepi: o.tepi ?? 0.1,
        wTepi: o.wTepi ? W(o.wTepi) : P.w2,
        pendar: o.pendar ?? 1,
        tegas: o.tegas ?? 0.75,
        ...P,
      }),
      ...PRA,
    });
    this.o = new THREE.Mesh(new THREE.IcosahedronGeometry(1.32, 2), this.mt);
    this.o.frustumCulled = false;
    this.o.renderOrder = o.urut ?? 1;
    E.tambah(this.o);
  }
  langkah(t) {
    const um = t - this.t,
      L = this.lama ?? 1.6,
      x = um / L;
    this.o.visible = x >= 0 && x < 1;
    if (!this.o.visible) return;
    const p = titik(this.pusat, t),
      U = this.mt.uniforms;
    this.o.position.copy(p);
    this.o.scale.copy(this.uk);
    U.pus.value.copy(p);
    U.um.value = um;
    const m = this.mekar ?? 6;
    U.tumbuh.value = (this.awal ?? 0.12) + (1 - (this.awal ?? 0.12)) * (0.9 * (1 - Math.exp(-um * m)) + 0.1 * x);
    U.panas.value = this.suhu ? this.suhu(um) : 1.15 - 1.35 * (1 - Math.exp(-um * (this.dingin ?? 2.8)));
    const y = jepit((x - (this.mulaiKikis ?? 0.34)) / (1 - (this.mulaiKikis ?? 0.34)));
    U.kis.value = Math.pow(y, 0.85);
    U.k.value = (this.kuat ?? 1) * (1 - Math.pow(jepit((x - 0.8) * 5), 2));
    const d = this.E.kam.position.clone().sub(p).divide(this.uk).length() < 1.5;
    this.mt.side = d ? THREE.BackSide : THREE.FrontSide;
  }
}
// B. Semburat: sinar pancar yang berserat, tidak sama panjang, dengan celah gelap dan tepi berbelang warna
const F_SEMBUR = `varying vec2 u;uniform highp sampler3D N;uniform float um,x,panas,seed,k,terang,rusuk,gelap,lubang,jangkau,belang,runcing;${LANDAI}
float nl(vec2 d,float r,out float ra){vec4 a=texture(N,vec3(d*.34*rusuk+seed,r*.16-um*.55+seed));vec4 b=texture(N,vec3(d*1.05*rusuk+seed*2.,r*.28-um*.9));vec4 c=texture(N,vec3(d*2.3*rusuk,r*.5-um*1.3+seed));float n=a.r*.42+b.g*.36+c.g*.22;float kj=texture(N,vec3(d*.95*rusuk+seed*3.,seed)).r*.55+texture(N,vec3(d*2.1*rusuk-seed,seed*2.)).g*.45;ra=jangkau*(.34+1.15*pow(kj,runcing));return n;}
float suhu(float r,float n,float ra){return panas+(n-.5)*1.7-(r/ra)*.95+.42;}
void main(){vec2 p=u*2.-1.;float r=length(p);if(r>1.)discard;vec2 d=p/max(r,1e-4);float ra;float n=mix(.62,nl(d,r,ra),smoothstep(0.,.17,r));float m=smoothstep(ra,ra*.72,r)*smoothstep(1.,.86,r);float hb=lubang+(n-.5)*.5*step(.001,lubang);m*=smoothstep(hb-.02,hb+.10,r+step(lubang,.001));float ki=smoothstep(x*1.1-.16,x*1.1+.02,n+.12);m*=ki;if(m<.004)discard;
 float T=suhu(r,n,ra);vec3 w=landai(T);if(belang>0.){float e=belang*r;w.r=landai(suhu(r*(1.-e),n,ra)).r;w.b=landai(suhu(r*(1.+e),n,ra)).b;}float em=mix(.5,terang,smoothstep(.42,1.,T));float al=mix(gelap,.25,smoothstep(.30,.7,T));gl_FragColor=vec4(w*em*m*k,al*m*k);}`;
export class Semburat {
  constructor(E, o) {
    Object.assign(this, o);
    this.mt = new THREE.ShaderMaterial({
      vertexShader:
        'varying vec2 u;uniform float uk,maju,put,pipih;void main(){u=uv;vec4 c=viewMatrix*modelMatrix*vec4(0,0,0,1);c.xyz*=1.-maju/max(.2,length(c.xyz));float s=sin(put),q=cos(put);vec2 p=position.xy*vec2(1.,pipih);c.xy+=mat2(q,s,-s,q)*p*uk;gl_Position=projectionMatrix*c;}',
      fragmentShader: F_SEMBUR,
      uniforms: seragam({
        N: derau3(),
        um: 0,
        x: 0,
        panas: 1,
        seed: o.seed ?? o.t * 1.93,
        k: 1,
        terang: o.terang ?? 3,
        rusuk: o.rusuk ?? 1,
        gelap: o.gelap ?? 0.75,
        lubang: 0,
        jangkau: 1,
        belang: o.belang ?? 0.05,
        runcing: o.runcing ?? 1.5,
        uk: 1,
        maju: o.maju ?? 0.6,
        put: o.putar ?? 0,
        pipih: o.pipih ?? 1,
        tegas: o.tegas ?? 0.5,
        ...warna5(o.palet ?? 'biru'),
      }),
      side: THREE.DoubleSide,
      ...PRA,
    });
    this.o = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), this.mt);
    this.o.frustumCulled = false;
    this.o.renderOrder = o.urut ?? 3;
    E.tambah(this.o);
  }
  langkah(t) {
    const um = t - this.t,
      L = this.lama ?? 0.7,
      x = um / L;
    this.o.visible = x >= 0 && x < 1;
    if (!this.o.visible) return;
    this.o.position.copy(titik(this.pusat, t));
    const U = this.mt.uniforms,
      m = 1 - Math.exp(-um * (this.mekar ?? 16));
    U.uk.value = (this.besar ?? 10) * (0.42 + 0.58 * m) * (1 + 0.1 * x);
    U.um.value = um * (this.laju ?? 1);
    U.x.value = Math.pow(jepit((x - 0.12) / 0.88), this.surut ?? 1.2);
    U.panas.value = 0.95 - 1.25 * (1 - Math.exp(-um * (this.dingin ?? 4.5)));
    U.lubang.value = this.berlubang === false ? 0 : 0.62 * Math.pow(x, 1.3) + 0.001;
    U.jangkau.value = 0.55 + 0.45 * m;
    U.k.value = (this.kuat ?? 1) * Math.min(1, um * 50 + 0.4);
    U.put.value = (this.putar ?? 0) + (this.pusing ?? 0) * um;
  }
}
// C. Kubah: kulit bola yang robek, terang di tepi, membesar melewati segalanya
const F_KUBAH = `varying vec3 n,v,q;uniform highp sampler3D N;uniform float um,x,k,seed,terang,lantai,tebal;varying vec3 wp;${LANDAI}void main(){if(wp.y<lantai)discard;vec3 d=normalize(q);float f=1.-abs(dot(normalize(n),normalize(v)));vec4 a=texture(N,d*.62+seed+vec3(0.,um*.10,0.));vec4 b=texture(N,d*1.7-seed+vec3(um*.22,0.,um*.1));float g=a.r*.55+b.g*.45;float e=x*1.15-.12;float ki=smoothstep(e,e+.07,g);if(ki<.01)discard;float tp=smoothstep(e+.16,e+.05,g)*step(.02,x);float ur=smoothstep(.70,.95,a.a)*.5;float T=pow(f,tebal)*1.0+tp*.75+ur*.4-x*.35;vec3 w=landai(T);float al=smoothstep(.02,.5,T)*ki;gl_FragColor=vec4(w*mix(.35,terang,smoothstep(.4,1.,T))*al*k,al*.35*k);}`;
export class Kubah {
  constructor(E, o) {
    Object.assign(this, o);
    this.mt = new THREE.ShaderMaterial({
      vertexShader:
        'varying vec3 n,v,q,wp;void main(){q=position;vec4 w=modelMatrix*vec4(position,1.);wp=w.xyz;vec4 c=viewMatrix*w;n=normalMatrix*normal;v=-c.xyz;gl_Position=projectionMatrix*c;}',
      fragmentShader: F_KUBAH,
      uniforms: seragam({
        N: derau3(),
        um: 0,
        x: 0,
        k: 1,
        seed: o.seed ?? o.t * 2.3,
        terang: o.terang ?? 2.4,
        lantai: o.lantai ?? 0,
        tebal: o.tebal ?? 2.4,
        tegas: o.tegas ?? 0.3,
        ...warna5(o.palet ?? 'biru'),
      }),
      side: THREE.DoubleSide,
      ...PRA,
    });
    this.o = new THREE.Mesh(new THREE.SphereGeometry(1, 64, 40), this.mt);
    this.o.frustumCulled = false;
    this.o.renderOrder = o.urut ?? 2;
    E.tambah(this.o);
  }
  langkah(t) {
    const um = t - this.t,
      L = this.lama ?? 0.8,
      x = um / L;
    this.o.visible = x >= 0 && x < 1;
    if (!this.o.visible) return;
    this.o.position.copy(titik(this.pusat, t));
    const s = (this.R0 ?? 0.4) + ((this.R ?? 6) - (this.R0 ?? 0.4)) * (1 - Math.pow(1 - x, this.rem ?? 2.8));
    this.o.scale.set(s, s * (this.tinggi ?? 1), s);
    const U = this.mt.uniforms;
    U.um.value = um;
    U.x.value = x;
    U.k.value = (this.kuat ?? 1) * (1 - Math.pow(x, 4));
  }
}

// D. Runtuh: tiang susun yang patah di satu titik lalu tumbang. Semua letaknya dihitung dari waktu, jadi bisa diputar maju mundur.
const TIANG = (() => {
  const g = new THREE.CylinderGeometry(0.5, 0.53, 1, 22, 3);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const a = Math.atan2(p.getZ(i), p.getX(i)),
      k = 1 - 0.06 * Math.abs(Math.sin(a * 9)),
      y = p.getY(i);
    const ti = Math.abs(y) > 0.49 ? 0.94 - 0.05 * Math.abs(Math.sin(a * 3.1 + y)) : 1;
    p.setX(i, p.getX(i) * k * ti);
    p.setZ(i, p.getZ(i) * k * ti);
  }
  g.computeVertexNormals();
  return g;
})();
export class Runtuh {
  constructor(E, o) {
    Object.assign(this, o);
    const D = o.dunia,
      r = acak(Math.round((o.seed ?? o.t * 53) + 7)),
      H = o.tinggi ?? 7,
      n = o.n ?? 7,
      hr = H / n;
    this.k = o.R ?? 1.15;
    this.G = new THREE.Group();
    E.pg.S.add(this.G);
    this.r = hr;
    const m = D.mBatu;
    const tb = (g, s, y) => {
      const o = new THREE.Mesh(g, m);
      o.scale.set(...s);
      o.castShadow = o.receiveShadow = true;
      this.G.add(o);
      return { o, y };
    };
    const c = V(...o.pusat);
    const alas = tb(new THREE.BoxGeometry(1, 1, 1), [this.k * 1.75, 0.4, this.k * 1.75], 0.2);
    alas.o.position.copy(c).add(V(0, 0.2, 0));
    this.ar = V(...(o.arah ?? [1, 0, 0]))
      .setY(0)
      .normalize();
    this.sb = V(0, 1, 0).cross(this.ar);
    this.L = [];
    for (let i = 0; i < n; i++)
      this.L.push({
        ...tb(TIANG, [this.k, hr * 0.985, this.k], 0.4 + hr * (i + 0.5)),
        a: r() * 6,
        x: V(r() - 0.5, r() - 0.5, r() - 0.5),
        w: (r() - 0.5) * 2.4,
        s: r(),
        R: this.k * 0.5,
        h: hr * 0.5,
      });
    const kep = [
      tb(new THREE.CylinderGeometry(0.78, 0.58, 0.4, 20), [this.k, 1, this.k], 0.4 + H + 0.2),
      tb(new THREE.BoxGeometry(1, 1, 1), [this.k * 1.8, 0.36, this.k * 1.8], 0.4 + H + 0.58),
    ];
    for (const q of kep)
      this.L.push({
        ...q,
        a: 0,
        x: V(r() - 0.5, r() - 0.5, r() - 0.5),
        w: (r() - 0.5) * 3,
        s: r(),
        R: this.k * 0.62,
        h: 0.2,
      });
    const pat = o.patah ?? H * 0.35;
    this.pat = pat;
    for (const l of this.L) {
      l.jatuh = l.y > pat;
      if (!l.jatuh) continue;
      l.dl = ((l.y - pat) / H) * 0.1;
      let q = 0;
      while (q < 4) {
        q += 1 / 90;
        if (this._p(l, q).y <= Math.max(l.R * 0.86, l.h * 0.9)) break;
      }
      l.tl = q;
    }
  }
  _p(l, um) {
    um = Math.max(0, um - l.dl);
    const y = l.y - this.pat,
      th = Math.min(1.75, (this.cepat ?? 2.0) * um * um + 0.22 * um);
    const p = V(...this.pusat);
    p.y += this.pat;
    p.addScaledVector(this.ar, Math.sin(th) * y + um * (this.dorong ?? 0.9) * (0.4 + l.s * 0.9)).addScaledVector(
      this.sb,
      l.x.x * um * 1.6,
    );
    p.y += Math.cos(th) * y - um * um * (1.8 + l.s * 1.6) + um * l.x.y * 1.2;
    return p;
  }
  langkah(t) {
    const um = t - this.t,
      q = new THREE.Quaternion(),
      q2 = new THREE.Quaternion(),
      Y = V(0, 1, 0);
    const g = um > -(this.getar ?? 0) && um < 0 ? 0.02 : 0;
    for (const l of this.L) {
      if (um <= 0 || !l.jatuh) {
        l.o.position.set(...this.pusat);
        l.o.position.y += l.y;
        l.o.position.x += g * Math.sin(t * 160 + l.y);
        l.o.quaternion.setFromAxisAngle(Y, l.a);
        continue;
      }
      const u = Math.min(um, l.tl),
        p = this._p(l, u);
      const uu = Math.max(0, u - l.dl);
      let th = Math.min(1.75, (this.cepat ?? 2.0) * uu * uu + 0.22 * uu);
      let gul = 0;
      if (um > l.tl) {
        const s = um - l.tl;
        const v = 1.1 + l.s * 2.2;
        const e = (1 - Math.exp(-3 * s)) / 3;
        p.addScaledVector(this.ar, v * e).addScaledVector(this.sb, l.x.x * 1.4 * e);
        p.y = Math.max(l.R * 0.86, l.h * 0.9) + Math.abs(Math.sin(Math.min(Math.PI, s * 7))) * 0.16 * l.s;
        gul = ((v * e) / l.R) * 0.7;
      }
      q.setFromAxisAngle(this.sb, th + gul + l.x.z * uu * 0.7);
      q2.setFromAxisAngle(this.ar, l.x.y * uu * 0.9);
      l.o.quaternion
        .copy(q2)
        .multiply(q)
        .multiply(new THREE.Quaternion().setFromAxisAngle(Y, l.a + l.w * uu * 0.4));
      l.o.position.copy(p);
    }
  }
  kapan(i) {
    return this.t + (this.L[i]?.tl ?? 0);
  }
  di(i) {
    return this._p(this.L[i], this.L[i].tl);
  }
}
// E. Kawah: lempeng lantai yang terungkit keluar dari titik ledak dan tetap di situ sesudahnya
export class Kawah {
  constructor(E, o) {
    Object.assign(this, o);
    const r = acak(Math.round(o.t * 91 + 3)),
      g = new THREE.BoxGeometry(1, 1, 1, 2, 1, 2);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i),
        z = p.getZ(i);
      p.setX(i, x * (1 - 0.22 * Math.abs(Math.sin(z * 7 + x * 3))));
      p.setZ(i, z * (1 - 0.2 * Math.abs(Math.sin(x * 9 + 1.7))));
    }
    g.computeVertexNormals();
    this.d = [];
    const R = o.R ?? 5.5;
    for (let c = 0; c < 4; c++) {
      const rr = R * (0.34 + c * 0.19),
        n = Math.round(7 + c * 4.5);
      for (let i = 0; i < n; i++) {
        const a = ((i + r() * 0.6) / n) * 6.283,
          u = (2 * Math.PI * rr) / n,
          bl = r() < 0.1 + c * 0.1;
        if (bl || (o.lewati && o.lewati(Math.sin(a) * rr, Math.cos(a) * rr))) continue;
        this.d.push({
          a,
          r: rr * (0.94 + r() * 0.12),
          s: V(u * (0.42 + r() * 0.45), 0.13 + r() * 0.16, R * (0.1 + r() * 0.1)),
          m: ((62 - c * 13) * (0.7 + r() * 0.55) * Math.PI) / 180,
          y: (0.62 - c * 0.13) * (0.7 + r() * 0.6),
          p: (r() - 0.5) * 0.5,
          q: (r() - 0.5) * 0.35,
        });
      }
    }
    this.o = new THREE.InstancedMesh(
      g,
      o.bahan ?? new THREE.MeshStandardMaterial({ color: 0x8d7f7a, roughness: 0.85, flatShading: true }),
      this.d.length,
    );
    this.o.castShadow = this.o.receiveShadow = true;
    this.o.frustumCulled = false;
    E.pg.S.add(this.o);
    this.M = new THREE.Matrix4();
  }
  langkah(t) {
    const um = t - this.t;
    this.o.visible = um >= 0 && um < (this.lama ?? 99);
    if (!this.o.visible) return;
    const q = new THREE.Quaternion(),
      e = new THREE.Euler();
    this.d.forEach((d, i) => {
      const u = um - d.r / (this.laju ?? 34);
      const k =
        u <= 0
          ? 0
          : u < 0.16
            ? 1.32 * Math.sin((u / 0.16) * 1.57)
            : 1 + 0.32 * Math.exp(-(u - 0.16) * 9) * Math.cos((u - 0.16) * 15);
      const c = V(...this.pusat);
      const y = -0.16 + d.y * k;
      e.set(-d.m * k, d.a + d.p * k, d.q * k, 'YXZ');
      q.setFromEuler(e);
      this.M.compose(
        c.add(V(Math.sin(d.a) * (d.r + 0.35 * k), y, Math.cos(d.a) * (d.r + 0.35 * k))),
        q,
        u <= 0 ? V(0, 0, 0) : d.s,
      );
      this.o.setMatrixAt(i, this.M);
    });
    this.o.instanceMatrix.needsUpdate = true;
  }
}
