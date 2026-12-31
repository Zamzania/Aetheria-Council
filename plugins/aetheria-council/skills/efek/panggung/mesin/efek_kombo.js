// Efek khusus kombo: sabit berlapis, letusan kena yang berganti warna, bayangan putih badan, dan cincin hitung mundur tangkisan.
import * as THREE from 'three';
import { RISAU, EFEK } from './inti.js';
import { Percikan, lembut } from './efek.js';
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z),
  W = (h) => {
    const c = new THREE.Color(h);
    return V(c.r, c.g, c.b);
  },
  jepit = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const LAPIS = {
  transparent: true,
  depthWrite: false,
  side: THREE.DoubleSide,
  blending: THREE.CustomBlending,
  blendSrc: THREE.OneFactor,
  blendDst: THREE.OneMinusSrcAlphaFactor,
  blendSrcAlpha: THREE.ZeroFactor,
  blendDstAlpha: THREE.OneFactor,
};
const bahan = (v, f, u, o = LAPIS) =>
  new THREE.ShaderMaterial({
    vertexShader: v,
    fragmentShader: f,
    uniforms: Object.fromEntries(Object.entries(u).map(([k, x]) => [k, { value: x }])),
    ...o,
  });
// 1. Sabit: lahir kecil di sisi jauh, gambar berikutnya menyapu melewati lensa. Lapis luar ke dalam: putih, biru muda, biru tua tembus, benang emas; padam per lapis.
const TEPI = 1.4;
const V_SABIT = `uniform vec3 c,a0,b0,nn;uniform float R,lebar,ekor,kep,naik,sapu,kembang;varying vec2 u;void main(){u=vec2(uv.x,uv.y*${TEPI});float a=mix(ekor,kep,uv.x);vec3 p=c+(a0*cos(a)+b0*sin(a))*(R*kembang+(u.y-1.)*lebar)+nn*naik*a/sapu;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`;
const F_SABIT = `varying vec2 u;uniform float f,seed,kuat,emas,nyala;uniform vec3 muda,tua,wEmas;${RISAU}
void main(){float x=u.x,s=u.y;float w=pow(max(0.,sin(3.14159*pow(x,1.35))),1.05);w=max(w*.98,.001);
 float k0=1.-smoothstep(1.,6.5,f),k1=1.-smoothstep(4.,10.,f),k2=1.-smoothstep(7.,14.,f),belah=smoothstep(3.,8.,f);
 float serat=fbm3(vec2(x*2.6+seed-f*.03,s*24.)),n=fbm3(vec2(x*6.-f*.12+seed,s*3.+seed));vec3 c=vec3(0.);float al=0.;
 if(s<=1.){float d=(1.-s)/w;if(d<1.){float str=mix(1.,smoothstep(.12,.34,abs(fract(d*5.5+n*.9+x*.8)-.5)),belah);
   float putih=k0*smoothstep(.10+.20*k0,.02+.10*k0,d+(serat-.5)*.16);float biru=k1*smoothstep(.72,.22,d+(serat-.5)*.5)*mix(1.,str,.6);float dalam=k2*smoothstep(1.,.55,d)*(.35+.9*serat)*str;
   float hilang=smoothstep(belah*1.02-.1,belah*1.02+.12,n+.62*smoothstep(0.,.5,x)*(1.-.35*belah));
   float e=0.;for(int i=0;i<3;i++){float q=float(i);e+=smoothstep(.035,.006,abs(d-(.36+.2*q+.075*sin(x*(9.+q*5.)+q*2.+seed)+.03*sin(x*31.+q))));}e*=emas*k2*smoothstep(.04,.2,x)*smoothstep(1.,.85,x);
   c=muda*biru*(.55+1.5*serat)+tua*dalam*1.5+vec3(1.)*putih*1.9+wEmas*e*2.3;al=clamp(putih+biru*.75+dalam*.6+e*.6,0.,.94)*hilang;c*=hilang;}}
 else{float g=x*64.+seed*9.,h=h11(floor(g)+seed*3.),tg=nyala*(1.-smoothstep(0.,5.,f))*w*${(TEPI - 1).toFixed(2)}*h*h*(1.-pow(abs(fract(g)-.5)*2.,.8));float m=smoothstep(0.,.05,tg-(s-1.));c=mix(muda*1.4,vec3(2.2),smoothstep(.1,.0,s-1.))*m;al=m*.6;}
 float dekat=smoothstep(.25,.7,1./gl_FragCoord.w);gl_FragColor=vec4(c*kuat*dekat,al*dekat);if(al<.004)discard;}`;
export class Sabit {
  constructor(E, o) {
    Object.assign(this, o);
    const nn = V(...(o.sumbu ?? [0, 1, 0])).normalize(),
      a0 = V(...o.awal);
    a0.addScaledVector(nn, -a0.dot(nn)).normalize();
    this.s = ((o.sapu ?? 250) * Math.PI) / 180;
    this.mt = bahan(V_SABIT, F_SABIT, {
      c: V(...o.pusat),
      a0,
      b0: nn.clone().cross(a0),
      nn,
      R: o.R ?? 2.4,
      lebar: o.lebar ?? 0.45,
      ekor: 0,
      kep: 0,
      naik: o.naik ?? 0,
      sapu: this.s,
      kembang: 1,
      f: 0,
      seed: o.seed ?? (o.t * 7.31) % 5,
      kuat: o.kuat ?? 1.1,
      emas: o.emas ?? 1,
      nyala: o.nyala ?? 1,
      muda: W(o.muda ?? 0x5cb2ff),
      tua: W(o.tua ?? 0x1c46e0),
      wEmas: W(o.wEmas ?? 0xffc45a),
    });
    this.o = new THREE.Mesh(new THREE.PlaneGeometry(1, 1, 110, 1), this.mt);
    this.o.frustumCulled = false;
    this.o.renderOrder = o.urut ?? 3;
    E.tambah(this.o);
  }
  langkah(t) {
    const f = ((t - this.t) * 30) / (this.lambat ?? 1),
      U = this.mt.uniforms;
    this.o.visible = f >= -0.01 && f < 14;
    if (!this.o.visible) return;
    // tiga gambar: 22%, 78%, penuh; lalu hanyut pelan dan ekornya menyusul
    const g = f < 1 ? 0.22 + 0.56 * f : f < 2 ? 0.78 + 0.22 * (f - 1) : 1 + (f - 2) * 0.006;
    U.kep.value = this.s * g;
    U.ekor.value = this.s * 0.42 * Math.pow(jepit((f - 1) / 13), 1.2);
    U.kembang.value = 1 + 0.05 * (1 - Math.exp(-f * 0.35));
    U.f.value = f;
  }
}
// 2. Letusan: paku kristal dari titik kena, warnanya berjalan putih biru, ungu, merah muda, jingga, bara walau badan sedang direm
const F_LETUS = `varying vec2 u;uniform float f,seed,kuat,panjang,paku;${RISAU}
vec3 w(float f){vec3 a=vec3(.34,.72,1.6),b=vec3(.62,.34,1.55),c=vec3(1.5,.36,.95),d=vec3(1.7,.55,.13),e=vec3(1.1,.16,.03);return f<2.?a:f<4.?mix(a,b,(f-2.)/2.):f<6.?mix(b,c,(f-4.)/2.):f<9.?mix(c,d,(f-6.)/3.):mix(d,e,min(1.,(f-9.)/5.));}
void main(){vec2 p=u*2.-1.;float r=length(p);float u0=f/panjang,s=0.,si=0.;float tb=min(1.,.45+f*.4);
 for(int i=0;i<15;i++){float q=float(i),h=h11(q*3.7+seed),h2=h11(q*9.1+seed*2.+4.);if(h2>paku)continue;float a=(q+h*.9)*.41888;vec2 d=vec2(cos(a),sin(a));float al=dot(p,d),ac=abs(p.x*d.y-p.y*d.x),L=(.28+.7*h*h2)*tb*(1.-.25*u0),mulai=max(0.,u0*1.7-.25-h2*.35)*L;float hw=.034*(.5+h)*(1.-al/L)*(1.-u0*.8);float m=step(mulai,al)*step(al,L)*smoothstep(hw,hw*.45,ac);s=max(s,m);si=max(si,m*smoothstep(hw*.55,0.,ac));}
 s*=1.-smoothstep(.3,.72,u0);si*=1.-smoothstep(.3,.72,u0);
 vec2 dr=p/max(r,.001);float n=fbm(dr*1.7+vec2(seed,seed+r*5.-f*.07)),R=(.11+.08*min(1.,f*.5))*(1.-.35*u0);float d=r/R+(n-.5)*1.5;float ki=smoothstep(u0*1.2-.25,u0*1.2-.05,n+.12);float inti=smoothstep(1.,.75,d)*ki,panas=smoothstep(.75,.25,d+u0*.75);
 vec3 c=w(f)*(s*1.6+inti*1.5)+vec3(1.)*(si*1.5*(1.-u0)+panas*1.7*(1.-smoothstep(0.,.55,u0)))+w(f+1.)*exp(-r*r*26.)*.5*(1.-u0);gl_FragColor=vec4(c*kuat*smoothstep(1.,.93,r),clamp(max(s*.7,inti*.85),0.,1.));}`;
export class Letus {
  constructor(E, o) {
    Object.assign(this, o);
    this.f = o.gambar ?? 13;
    this.mt = bahan(
      'varying vec2 u;uniform float uk,maju;void main(){u=uv;vec4 c=viewMatrix*modelMatrix*vec4(0,0,0,1);c.xyz*=1.-maju/max(.2,length(c.xyz));c.xy+=position.xy*uk;gl_Position=projectionMatrix*c;}',
      F_LETUS,
      {
        f: 0,
        seed: o.seed ?? o.t * 5.3,
        kuat: o.kuat ?? 1.0,
        panjang: this.f,
        paku: o.paku ?? 1,
        uk: o.besar ?? 3,
        maju: o.maju ?? 0.12,
      },
    );
    this.o = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), this.mt);
    this.o.frustumCulled = false;
    this.o.renderOrder = 6;
    E.tambah(this.o);
  }
  langkah(t) {
    const f = (t - this.t) * 30;
    this.o.visible = f >= -0.01 && f < this.f;
    if (!this.o.visible) return;
    const p = typeof this.pusat === 'function' ? this.pusat(t) : this.pusat;
    this.o.position.set(...(p.toArray ? p.toArray() : p));
    this.mt.uniforms.f.value = f;
  }
}
// 3. Bayangan putih badan: bentuk badan dan kain dibekukan saat simulasi melewati detiknya, lalu larut jadi titik cahaya
export class Bayang {
  constructor(E, o) {
    Object.assign(this, o);
    this.mt = [];
    this.daftar = o.kapan.map((t) => {
      const mt = new THREE.ShaderMaterial({
        side: THREE.DoubleSide,
        uniforms: { x: { value: 0 }, w: { value: W(o.warna ?? 0x9fdcff) }, seed: { value: t * 9 } },
        vertexShader:
          'varying vec3 q,v;void main(){q=position;vec4 c=viewMatrix*vec4(position,1.);v=c.xyz;gl_Position=projectionMatrix*c;}',
        fragmentShader: `varying vec3 q,v;uniform float x,seed;uniform vec3 w;${RISAU}void main(){float n=h21(floor(q.xy*46.)+floor(q.z*46.)*7.+seed),g=fbm3(q.xy*5.+seed);if(n*.65+g*.35<x*1.08+.02)discard;vec3 nr=normalize(cross(dFdx(v),dFdy(v)));float f=1.-abs(dot(nr,normalize(v)));gl_FragColor=vec4(mix(w*.75,vec3(1.25),clamp(f*.9+x*.5+.15,0.,1.)),1.);}`,
        blending: THREE.CustomBlending,
        blendSrc: THREE.OneFactor,
        blendDst: THREE.ZeroFactor,
        blendSrcAlpha: THREE.ZeroFactor,
        blendDstAlpha: THREE.ZeroFactor,
        transparent: true,
      });
      const g = new THREE.Group();
      g.visible = false;
      E.tambah(g);
      this.mt.push(mt);
      return { t, g, mt };
    });
    for (const d of this.daftar) {
      const p = o.di(d.t);
      E.buat(Percikan, {
        t: d.t + 0.1,
        n: 46,
        pusat: [p[0], p[1] + 1, p[2]],
        R: 0.75,
        laju: [0.1, 1.1],
        lama: 0.5,
        besar: 0.03,
        tunda: 0.1,
        berat: -0.5,
        seret: 2,
        pj: 0.02,
        warna: o.warna ?? 0x9fdcff,
        warna2: 0xffffff,
        kuat: 1.5,
        seed: d.t * 50,
      });
    }
    const T = o.tokoh,
      asli = T.langkah.bind(T);
    T.langkah = (t, ...r) => {
      asli(t, ...r);
      for (const d of this.daftar)
        if (!d.jadi && t >= d.t - 1e-4) {
          d.jadi = true;
          this.bekukan(T, d);
        }
    };
  }
  bekukan(T, d) {
    T.segarkan();
    for (const G of [T.grup, T.lain, T.pedang]) {
      if (!G) continue;
      G.updateMatrixWorld(true);
      G.traverse((m) => {
        if (!m.isMesh || !m.visible || d.g.children.some((x) => x.userData.asal === m)) return;
        const p = m.geometry.attributes.position,
          q = new Float32Array(p.count * 3),
          v = V();
        m.skeleton?.update();
        for (let i = 0; i < p.count; i++) {
          v.fromBufferAttribute(p, i);
          if (m.isSkinnedMesh) m.applyBoneTransform(i, v);
          v.applyMatrix4(m.matrixWorld);
          q.set([v.x, v.y, v.z], i * 3);
        }
        const g = new THREE.BufferGeometry();
        g.setAttribute('position', new THREE.BufferAttribute(q, 3));
        if (m.geometry.index) g.setIndex(m.geometry.index);
        const dr = m.geometry.drawRange;
        g.setDrawRange(dr.start, dr.count);
        const o = new THREE.Mesh(g, d.mt);
        o.userData.asal = m;
        o.frustumCulled = false;
        o.layers.set(EFEK);
        d.g.add(o);
      });
    }
  }
  langkah(t) {
    for (const d of this.daftar) {
      const x = (t - d.t - (this.jeda ?? 0.06)) / (this.lama ?? 0.2);
      d.g.visible = x >= 0 && x < 1;
      d.mt.uniforms.x.value = lembut(-0.6, 1, x);
    }
  }
}
// 4. Hitung mundur: cincin luar menciut dari 57% ke 17% lebar layar, bertemu cincin dalam, jadi emas menyala satu gambar
const F_HITUNG =
  'varying vec2 u;uniform float r1,r0,k,emas,put;void main(){vec2 p=(u*2.-1.)*1.05;float r=length(p),a=atan(p.y,p.x);float g=smoothstep(.011+.02*emas,.0,abs(r-r1))*1.7+exp(-abs(r-r1)*(60.-34.*emas))*(.35+emas*1.4);float s=smoothstep(.0,.03,abs(fract((a+put)*1.27324)-.5)-.06);float d=smoothstep(.007,.0,abs(r-r0))*1.1*s+exp(-abs(r-r0)*70.)*.2;float t=smoothstep(.006,.0,abs(r-r1-.028))*step(.8,fract((a-put)*5.7296))*.9;vec3 w=mix(vec3(1.6,.62,.2),vec3(2.1,1.35,.45),emas);gl_FragColor=vec4(w*(g+d+t)*k+vec3(1.)*g*emas*.9,clamp((g+d)*.35,0.,.6)*k);}';
export class Hitung {
  constructor(E, o) {
    Object.assign(this, o);
    this.E = E;
    this.mt = bahan(
      'varying vec2 u;uniform float uk;void main(){u=uv;vec4 c=viewMatrix*modelMatrix*vec4(0,0,0,1);c.xy+=position.xy*uk;gl_Position=projectionMatrix*c;}',
      F_HITUNG,
      { r1: 1, r0: 0.3, k: 1, emas: 0, put: 0, uk: 1 },
      { ...LAPIS, depthTest: false },
    );
    this.o = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), this.mt);
    this.o.frustumCulled = false;
    this.o.renderOrder = 7;
    E.tambah(this.o);
  }
  langkah(t) {
    const { t0, t1 } = this;
    this.o.visible = t >= t0 - 1e-4 && t <= t1 + 0.02;
    if (!this.o.visible) return;
    const p = this.pusat(t);
    this.o.position.copy(p);
    const k = this.E.kam,
      j = p.clone().applyMatrix4(k.matrixWorldInverse).z * -1,
      layar = 2 * j * Math.tan((k.fov * Math.PI) / 360) * k.aspect,
      x = jepit((t - t0) / (t1 - t0)),
      U = this.mt.uniforms;
    U.uk.value = layar * 0.6;
    U.r1.value = 1 - 0.7 * Math.pow(x, 1.15);
    U.k.value = Math.min(1, 0.35 + x * 2.4);
    U.emas.value = x > 0.985 ? 1 : 0;
    U.put.value = x * 1.4;
  }
}
