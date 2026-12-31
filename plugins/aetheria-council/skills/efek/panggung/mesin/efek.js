// Efek di ruang 3D. Setiap efek hanya fungsi dari waktu, jadi gambar mana pun bisa dibuat ulang tepat sama.
import * as THREE from 'three';
import { RISAU, EFEK, lapisLampu } from './inti.js';
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z),
  jepit = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)),
  W = (h) => {
    const c = new THREE.Color(h);
    return new THREE.Vector3(c.r, c.g, c.b);
  };
export const acak = (s) => () => {
  s |= 0;
  s = (s + 0x6d2b79f5) | 0;
  let t = Math.imul(s ^ (s >>> 15), 1 | s);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
export const lembut = (a, b, x) => {
  x = jepit((x - a) / (b - a));
  return x * x * (3 - 2 * x);
};
const TAMBAH = {
  transparent: true,
  depthWrite: false,
  side: THREE.DoubleSide,
  blending: THREE.CustomBlending,
  blendSrc: THREE.OneFactor,
  blendDst: THREE.OneFactor,
  blendSrcAlpha: THREE.ZeroFactor,
  blendDstAlpha: THREE.OneFactor,
};
const TUTUP = {
  transparent: true,
  depthWrite: false,
  side: THREE.DoubleSide,
  blending: THREE.CustomBlending,
  blendSrc: THREE.SrcAlphaFactor,
  blendDst: THREE.OneMinusSrcAlphaFactor,
  blendSrcAlpha: THREE.ZeroFactor,
  blendDstAlpha: THREE.OneFactor,
};
const bahan = (v, f, u, o = TAMBAH) =>
  new THREE.ShaderMaterial({
    vertexShader: v,
    fragmentShader: f,
    uniforms: Object.fromEntries(Object.entries(u).map(([k, x]) => [k, { value: x }])),
    ...o,
  });
const VU =
  'varying vec2 u;varying vec3 wp;void main(){u=uv;vec4 w=modelMatrix*vec4(position,1.);wp=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}';
// 1. Tebasan: pita di ruang 3D. u.x 0 = kepala, 1 = ekor. u.y 0 = tepi dalam, 1 = tepi luar.
const F_TEBAS = `varying vec2 u;uniform float umur,panjang,pudar,kuat,seed,tebal;uniform vec3 inti,badan,ujung,gelap;${RISAU}
void main(){float x=u.x,y=u.y;float kepala=smoothstep(0.,.02,x);float al=umur*1.4;float g=fbm3(vec2(x*5.-al*3.+seed,y*9.+seed*3.));float h=fbm3(vec2(x*1.6-al*1.2+seed*2.,y*26.));float serat=smoothstep(.42,.75,h);
 float lebar=pow(1.-x,.55)*smoothstep(-.02,.05,x);float dalam=1.-lebar*(.45+.55*tebal);float y2=(y-dalam)/max(.001,1.-dalam);if(y2<0.)discard;
 float kikis=pudar*1.25+x*.55*pudar;float n=g*.75+h*.35;float ada=smoothstep(kikis-.05,kikis+.05,n+(1.-x)*.12+y2*.18);ada*=smoothstep(.0,.22,y2+g*.25-.05);
 float tepiK=smoothstep(kikis+.16,kikis+.03,n+(1.-x)*.12+y2*.18)*step(.02,pudar);float garis=smoothstep(.86,.97,y2)*smoothstep(1.,.985,y2);float garis2=smoothstep(.035,.0,abs(y2-.66-.05*sin(x*9.)))*.55;
 vec3 c=mix(ujung,badan,smoothstep(.0,.65,y2))*(.32+serat*1.25);c=mix(c,inti*1.9,smoothstep(.72,1.,y2)*(1.-x)*.45+garis+garis2*serat);c+=inti*tepiK*1.6;float a=ada*kepala*(1.-pudar*pudar);gl_FragColor=vec4(c*a*kuat,1.);}`;
export class Tebasan {
  constructor(E, o) {
    Object.assign(this, o);
    this.t0 = o.t;
    this.d = o.lama ?? 0.42;
    const n = 72,
      m = 5;
    const g = new THREE.BufferGeometry();
    const p = new Float32Array((n + 1) * (m + 1) * 3),
      uv = new Float32Array((n + 1) * (m + 1) * 2),
      ix = [];
    for (let i = 0; i <= n; i++)
      for (let j = 0; j <= m; j++) {
        const k = i * (m + 1) + j;
        uv[k * 2] = i / n;
        uv[k * 2 + 1] = j / m;
        if (i < n && j < m) {
          const a = k,
            b = k + 1,
            c = k + m + 1,
            d = c + 1;
          ix.push(a, c, b, b, c, d);
        }
      }
    g.setAttribute('position', new THREE.BufferAttribute(p, 3));
    g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    g.setIndex(ix);
    this.n = n;
    this.m = m;
    this.mt = bahan(VU, F_TEBAS, {
      umur: 0,
      panjang: 1,
      pudar: 0,
      kuat: o.kuat ?? 1.6,
      seed: o.seed ?? o.t * 13.7,
      tebal: o.tebal ?? 0.7,
      inti: W(o.inti ?? 0xffffff),
      badan: W(o.badan ?? 0x4fb4ff),
      ujung: W(o.ujung ?? 0x1b3fd0),
      gelap: W(0x081030),
    });
    this.o = new THREE.Mesh(g, this.mt);
    this.o.frustumCulled = false;
    E.tambah(this.o);
    // busur: pusat, sumbu (normal bidang), arah awal, sapuan (derajat), jari-jari, lebar, naik (jadi spiral), kerucut
    this.q = new THREE.Matrix4();
    const nn = V(...(o.sumbu ?? [0, 1, 0])).normalize();
    const a0 = V(...(o.awal ?? [1, 0, 0]));
    a0.addScaledVector(nn, -a0.dot(nn)).normalize();
    const b0 = nn.clone().cross(a0);
    this.nn = nn;
    this.a0 = a0;
    this.b0 = b0;
    this.c = V(...(o.pusat ?? [0, 1, 0]));
  }
  letak(s) {
    // s derajat sepanjang sapuan
    const o = this,
      a = (s * Math.PI) / 180;
    const e = o.lonjong ?? 1;
    return o.c
      .clone()
      .addScaledVector(o.a0, Math.cos(a))
      .addScaledVector(o.b0, 0)
      .add(o.b0.clone().multiplyScalar(0))
      .sub(o.a0.clone().multiplyScalar(Math.cos(a)))
      .addScaledVector(o.a0, Math.cos(a) * o.R)
      .addScaledVector(o.b0, Math.sin(a) * o.R * e)
      .addScaledVector(o.nn, ((o.naik ?? 0) * s) / (o.sapu || 1));
  }
  langkah(t) {
    const x = (t - this.t0) / this.d;
    this.o.visible = x >= 0 && x < 1;
    if (!this.o.visible) return;
    const masuk = this.masuk ?? 0.16,
      kep = 1 - Math.pow(1 - jepit(x / masuk), 2.2),
      sapu = this.sapu * (kep + Math.max(0, x - masuk) * (this.hanyut ?? 0.12)),
      ekor = this.sapu * jepit((x - masuk * 0.7) / (1 - masuk * 0.7)) * 0.55 * Math.pow(x, 1.2);
    const p = this.o.geometry.attributes.position,
      k = this.lebar ?? 0.5;
    const besar = 1 + (this.kembang ?? 0.1) * Math.pow(x, 0.5);
    for (let i = 0; i <= this.n; i++) {
      const s = sapu - ((sapu - ekor) * i) / this.n;
      const a = (s * Math.PI) / 180;
      const dir = this.a0
        .clone()
        .multiplyScalar(Math.cos(a))
        .addScaledVector(this.b0, Math.sin(a) * (this.lonjong ?? 1));
      const naik = (this.naik ?? 0) * (this.sapu ? s / this.sapu : 0);
      for (let j = 0; j <= this.m; j++) {
        const r = (this.R - k * (1 - j / this.m)) * besar;
        const q = this.c
          .clone()
          .addScaledVector(dir, r)
          .addScaledVector(this.nn, naik + (this.kerucut ?? 0) * (1 - j / this.m) * k);
        const w = i * (this.m + 1) + j;
        p.setXYZ(w, q.x, q.y, q.z);
      }
    }
    p.needsUpdate = true;
    const U = this.mt.uniforms;
    U.umur.value = t - this.t0;
    U.pudar.value = jepit((x - (this.tahan ?? 0.28)) / (1 - (this.tahan ?? 0.28)));
  }
}
// 2. Jejak bilah sungguhan: titik pangkal dan ujung pedang diambil dari gerak badan
export class Jejak {
  constructor(E, o) {
    Object.assign(this, o);
    this.n = 40;
    const g = new THREE.PlaneGeometry(1, 1, this.n, 4);
    this.mt = bahan(VU, F_TEBAS, {
      umur: 0,
      panjang: 1,
      pudar: 0,
      kuat: o.kuat ?? 1.5,
      seed: o.t0 * 7.1,
      tebal: 1,
      inti: W(o.inti ?? 0xffffff),
      badan: W(o.badan ?? 0x4fb4ff),
      ujung: W(o.ujung ?? 0x1b3fd0),
      gelap: W(0),
    });
    this.o = new THREE.Mesh(g, this.mt);
    this.o.frustumCulled = false;
    E.tambah(this.o);
  }
  langkah(t) {
    const { t0, t1, sisa = 0.22 } = this;
    this.o.visible = t > t0 && t < t1 + sisa;
    if (!this.o.visible) return;
    const kep = Math.min(t, t1),
      eks = Math.max(t0, t - (this.pj ?? 0.2));
    const p = this.o.geometry.attributes.position,
      n = this.n;
    for (let i = 0; i <= n; i++) {
      const s = kep - ((kep - Math.min(eks, kep - 1e-3)) * i) / n;
      const b = this.sumber(s);
      for (let j = 0; j <= 4; j++) {
        const k = (4 - j) * (n + 1) + i;
        const q = b.pangkal.clone().lerp(b.ujung, (j / 4) * (this.ulur ?? 1.15));
        p.setXYZ(k, q.x, q.y, q.z);
      }
    }
    p.needsUpdate = true;
    this.mt.uniforms.umur.value = t - t0;
    this.mt.uniforms.pudar.value = jepit((t - t1) / sisa);
  }
}
// 3. Bintang kilat
const F_BINTANG = `varying vec2 u;uniform float k,put,runcing,pendar;uniform vec3 w;uniform vec4 leng;void main(){vec2 p=u*2.-1.;float c=cos(put),s=sin(put);p=mat2(c,-s,s,c)*p;float r=length(p);float a=0.;a+=exp(-abs(p.y)*runcing/leng.x)*smoothstep(1.,0.,abs(p.x)/leng.x)*leng.x;a+=exp(-abs(p.x)*runcing/leng.y)*smoothstep(1.,0.,abs(p.y)/leng.y)*leng.y;vec2 q=mat2(.7071,-.7071,.7071,.7071)*p;a+=leng.z*exp(-abs(q.y)*runcing*1.6)*smoothstep(.5,0.,abs(q.x));a+=leng.z*exp(-abs(q.x)*runcing*1.6)*smoothstep(.5,0.,abs(q.y));float g=(exp(-r*r*26.)*1.6+exp(-r*7.)*.35)*pendar;vec3 cc=w*(a*1.3+g)+vec3(1.)*(a*a*.9+exp(-r*r*140.)*3.*pendar);gl_FragColor=vec4(cc*k*smoothstep(1.,.7,r),1.);}`;
export class Bintang {
  constructor(E, o) {
    Object.assign(this, o);
    this.mt = bahan(
      'varying vec2 u;uniform vec2 uk;uniform float maju;void main(){u=uv;vec4 c=viewMatrix*modelMatrix*vec4(0,0,0,1);c.xyz*=1.-maju/max(.2,length(c.xyz));c.xy+=position.xy*uk;gl_Position=projectionMatrix*c;}',
      F_BINTANG,
      {
        k: 1,
        put: o.putar ?? 0,
        runcing: o.runcing ?? 46,
        pendar: o.pendar ?? 1,
        w: W(o.warna ?? 0x6fc4ff),
        leng: new THREE.Vector4(...(o.lengan ?? [1, 0.6, 0.25, 0])),
        uk: new THREE.Vector2(1, 1),
        maju: o.maju ?? 0.25,
      },
    );
    this.o = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), this.mt);
    this.o.frustumCulled = false;
    this.o.renderOrder = 5;
    E.tambah(this.o);
  }
  langkah(t) {
    const x = (t - this.t) / (this.lama ?? 0.3);
    this.o.visible = x >= 0 && x < 1;
    if (!this.o.visible) return;
    const p = typeof this.pusat === 'function' ? this.pusat(t) : this.pusat;
    this.o.position.set(...(p.toArray ? p.toArray() : p));
    const m = this.masuk ?? 0.12;
    const s = (this.besar ?? 3) * (x < m ? 0.3 + (0.7 * x) / m : 1 + 0.12 * (x - m));
    const k = x < m ? x / m : Math.pow(1 - (x - m) / (1 - m), this.pangkat ?? 1.7);
    this.mt.uniforms.uk.value.set(s, s * (1 - 0.0 * x));
    this.mt.uniforms.k.value = k * (this.kuat ?? 2);
    this.mt.uniforms.put.value = (this.putar ?? 0) + (this.laju ?? 0) * x;
  }
}
// 4. Percikan: garis yang memanjang searah geraknya
const V_PERCIK = `attribute vec3 p0,v0;attribute vec4 a;uniform float t,seret,berat,pj;uniform vec3 pus;varying vec2 u;varying float x,b;void main(){float um=t-a.x;x=um/a.y;b=a.w;u=uv;if(x<0.||x>=1.){gl_Position=vec4(2.,2.,2.,1.);return;}float e=(1.-exp(-seret*um))/seret;vec3 p=pus+p0+v0*e+vec3(0.,-berat*um*um*.5,0.);vec3 v=v0*exp(-seret*um)+vec3(0.,-berat*um,0.);if(p.y<.02&&pus.y>.0){p.y=.02+abs(p.y-.02)*.25;}vec4 c=viewMatrix*vec4(p,1.);vec3 vv=mat3(viewMatrix)*v;vec2 d=vv.xy;float L=length(d);d=L>1e-4?d/L:vec2(1.,0.);vec2 n=vec2(-d.y,d.x);float le=clamp(length(v)*pj,a.z*1.2,a.z*60.);le*=mix(1.,.35,abs(normalize(vv+1e-5).z));c.xy+=d*(uv.x-.5)*le+n*(uv.y-.5)*a.z*(1.-x*.5);gl_Position=projectionMatrix*c;}`;
export class Percikan {
  constructor(E, o) {
    Object.assign(this, o);
    const n = o.n ?? 80,
      r = acak(Math.round((o.seed ?? o.t * 100) + n));
    const g = new THREE.InstancedBufferGeometry(),
      q = new THREE.PlaneGeometry(1, 1);
    g.index = q.index;
    g.attributes = { ...q.attributes };
    const p = new Float32Array(n * 3),
      v = new Float32Array(n * 3),
      a = new Float32Array(n * 4);
    const ar = o.arah ? V(...o.arah).normalize() : null;
    for (let i = 0; i < n; i++) {
      let d = V(r() * 2 - 1, r() * 2 - 1, r() * 2 - 1).normalize();
      if (ar)
        d.multiplyScalar(o.sebar ?? 0.5)
          .add(ar)
          .normalize();
      if (o.bidang) {
        const nn = V(...o.bidang).normalize();
        d.addScaledVector(nn, -d.dot(nn) * (o.pipih ?? 0.9)).normalize();
      }
      const s = o.laju ?? [4, 14];
      const sp = s[0] + (s[1] - s[0]) * Math.pow(r(), 1.6);
      const R = (o.R ?? 0.1) * (o.kulit ? 1 : r());
      p.set([d.x * R, d.y * R, d.z * R], i * 3);
      v.set([d.x * sp, d.y * sp, d.z * sp], i * 3);
      a.set(
        [
          o.t + r() * (o.tunda ?? 0.03),
          (o.lama ?? 0.5) * (0.45 + r() * 0.75),
          (o.besar ?? 0.03) * (0.4 + r() * r() * 1.6),
          r(),
        ],
        i * 4,
      );
    }
    g.setAttribute('p0', new THREE.InstancedBufferAttribute(p, 3));
    g.setAttribute('v0', new THREE.InstancedBufferAttribute(v, 3));
    g.setAttribute('a', new THREE.InstancedBufferAttribute(a, 4));
    g.instanceCount = n;
    this.mt = bahan(
      V_PERCIK,
      'varying vec2 u;varying float x,b;uniform vec3 w1,w2,inti;uniform float kuat;void main(){vec2 p=u*2.-1.;float a=smoothstep(1.,.2,abs(p.y))*smoothstep(1.,-.2,-p.x)*smoothstep(1.,.75,p.x);vec3 c=mix(inti*2.4,mix(w1,w2,b),smoothstep(0.,.45,x+abs(p.y)*.35));gl_FragColor=vec4(c*a*kuat*(1.-x*x),1.);}',
      {
        t: 0,
        seret: o.seret ?? 3.2,
        berat: o.berat ?? 5,
        pj: o.pj ?? 0.045,
        pus: V(),
        w1: W(o.warna ?? 0x6fc4ff),
        w2: W(o.warna2 ?? o.warna ?? 0x9b7bff),
        inti: W(o.inti ?? 0xffffff),
        kuat: o.kuat ?? 1.6,
      },
    );
    this.o = new THREE.Mesh(g, this.mt);
    this.o.frustumCulled = false;
    E.tambah(this.o);
    this.mt.uniforms.pus.value.set(...o.pusat);
    this.akhir = o.t + (o.tunda ?? 0.03) + (o.lama ?? 0.5) * 1.25;
  }
  langkah(t) {
    this.o.visible = t >= this.t && t < this.akhir;
    this.mt.uniforms.t.value = t;
  }
}
// 5. Pecahan padat yang terkena cahaya: batu atau kristal
export class Pecahan {
  constructor(E, o) {
    Object.assign(this, o);
    const n = o.n ?? 40,
      r = acak(Math.round((o.seed ?? o.t * 77) + n));
    const g = o.kristal
      ? new THREE.OctahedronGeometry(0.5, 0).scale(0.35, 1.3, 0.3)
      : new THREE.DodecahedronGeometry(0.5, 0);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const k = 0.8 + 0.4 * Math.abs(Math.sin(p.getX(i) * 31 + p.getY(i) * 17 + p.getZ(i) * 7));
      p.setXYZ(i, p.getX(i) * k, p.getY(i) * k * (o.kristal ? 1 : 0.7), p.getZ(i) * k);
    }
    g.computeVertexNormals();
    const m = new THREE.MeshStandardMaterial({
      color: o.warna ?? 0x5a4c4a,
      roughness: o.kristal ? 0.15 : 0.9,
      metalness: 0,
      emissive: o.pijar ?? 0,
      emissiveIntensity: o.kPijar ?? 0,
      flatShading: true,
    });
    this.mt = m;
    this.o = new THREE.InstancedMesh(g, m, n);
    this.o.frustumCulled = false;
    this.o.castShadow = !o.kristal;
    E.tambah(this.o);
    this.d = [];
    const ar = o.arah ? V(...o.arah).normalize() : null;
    for (let i = 0; i < n; i++) {
      let d = V(r() * 2 - 1, r() * 2 - 1, r() * 2 - 1).normalize();
      if (ar)
        d.multiplyScalar(o.sebar ?? 0.7)
          .add(ar)
          .normalize();
      const s = o.laju ?? [3, 9];
      const a = r() * 6.283,
        R = (o.R ?? 0.4) * Math.sqrt(r());
      this.d.push({
        p: V(Math.cos(a) * R, (o.tinggi ?? 0.1) * r(), Math.sin(a) * R),
        v: d.multiplyScalar(s[0] + (s[1] - s[0]) * r()),
        s: (o.besar ?? 0.16) * (0.25 + Math.pow(r(), 2.2) * 1.6),
        ax: V(r() - 0.5, r() - 0.5, r() - 0.5).normalize(),
        w: (r() - 0.5) * (o.putar ?? 16),
        l: (o.lama ?? 1.2) * (0.6 + r() * 0.6),
      });
    }
    this.M = new THREE.Matrix4();
  }
  langkah(t) {
    const um = t - this.t;
    const hid = um >= 0 && um < (this.lama ?? 1.2) * 1.3;
    this.o.visible = hid;
    if (!hid) return;
    const b = this.berat ?? 9,
      sr = this.seret ?? 1.1,
      c = V(...this.pusat),
      q = new THREE.Quaternion();
    this.d.forEach((d, i) => {
      const e = (1 - Math.exp(-sr * um)) / sr;
      const p = c.clone().add(d.p).addScaledVector(d.v, e);
      p.y -= b * um * um * 0.5;
      if (this.lantai !== false && p.y < 0.05) p.y = 0.05;
      const x = um / d.l;
      const s = x >= 1 ? 0 : d.s * Math.min(1, um * 30) * (x > 0.75 ? (1 - x) * 4 : 1);
      q.setFromAxisAngle(d.ax, d.w * e * 1.4);
      this.M.compose(p, q, V(s, s, s));
      this.o.setMatrixAt(i, this.M);
    });
    this.o.instanceMatrix.needsUpdate = true;
    if (this.ubah) this.ubah(this.mt, um);
  }
}
// 6. Asap bergaya: tiga tingkat warna rata, tepinya terkikis
const F_ASAP = `varying vec2 u;varying float x,b;uniform vec3 w1,w2,w3;uniform float kuat;${RISAU}void main(){vec2 p=u*2.-1.;float r=length(p);float f=fbm(p*1.5+b*37.+vec2(0.,-x*.7));float d=1.-r+ (f-.5)*1.25;float ki=smoothstep(.1,1.,x)*.95;float a=smoothstep(ki+.18,ki+.3,d);if(a<.01)discard;float l=(p.y*.35+p.x*.15+f*1.1);vec3 c=mix(w3,w2,smoothstep(.38,.46,l));c=mix(c,w1,smoothstep(.7,.8,l));gl_FragColor=vec4(c,a*kuat*smoothstep(0.,.08,x)*(1.-smoothstep(.7,1.,x)));}`;
export class Asap {
  constructor(E, o) {
    Object.assign(this, o);
    const n = o.n ?? 16,
      r = acak(Math.round((o.seed ?? o.t * 31) + n));
    const g = new THREE.InstancedBufferGeometry(),
      q = new THREE.PlaneGeometry(1, 1);
    g.index = q.index;
    g.attributes = { ...q.attributes };
    const p = new Float32Array(n * 3),
      v = new Float32Array(n * 3),
      a = new Float32Array(n * 4);
    for (let i = 0; i < n; i++) {
      const an = (o.cincin ? i / n + r() * 0.05 : r()) * 6.283,
        c = Math.cos(an),
        s = Math.sin(an),
        l = o.laju ?? [1, 3],
        sp = l[0] + (l[1] - l[0]) * r();
      p.set([c * (o.R ?? 0.3), r() * (o.tinggi ?? 0.2), s * (o.R ?? 0.3)], i * 3);
      v.set([c * sp, (o.naik ?? 0.5) * (0.3 + r()), s * sp], i * 3);
      a.set(
        [o.t + r() * (o.tunda ?? 0.05), (o.lama ?? 1) * (0.6 + r() * 0.6), (o.besar ?? 1) * (0.6 + r() * 0.8), r()],
        i * 4,
      );
    }
    g.setAttribute('p0', new THREE.InstancedBufferAttribute(p, 3));
    g.setAttribute('v0', new THREE.InstancedBufferAttribute(v, 3));
    g.setAttribute('a', new THREE.InstancedBufferAttribute(a, 4));
    g.instanceCount = n;
    this.mt = bahan(
      'attribute vec3 p0,v0;attribute vec4 a;uniform float t,seret;uniform vec3 pus;varying vec2 u;varying float x,b;void main(){float um=t-a.x;x=um/a.y;b=a.w;u=uv;if(x<0.||x>=1.){gl_Position=vec4(2.,2.,2.,1.);return;}vec3 p=pus+p0+v0*(1.-exp(-seret*um))/seret;float s=a.z*(.45+.75*(1.-exp(-3.*x)));p.y=max(p.y,s*.28);vec4 c=viewMatrix*vec4(p,1.);float w=b*6.28+x*(b-.5)*1.5;c.xy+=mat2(cos(w),-sin(w),sin(w),cos(w))*position.xy*s;gl_Position=projectionMatrix*c;}',
      F_ASAP,
      {
        t: 0,
        seret: o.seret ?? 2.6,
        pus: V(...o.pusat),
        w1: W(o.w1 ?? 0xf4e6e0),
        w2: W(o.w2 ?? 0xa58c98),
        w3: W(o.w3 ?? 0x4a3d58),
        kuat: o.kuat ?? 0.85,
      },
      TUTUP,
    );
    this.o = new THREE.Mesh(g, this.mt);
    this.o.frustumCulled = false;
    this.o.renderOrder = -1;
    E.tambah(this.o);
    this.akhir = o.t + (o.lama ?? 1) * 1.3;
  }
  langkah(t) {
    this.o.visible = t >= this.t && t < this.akhir;
    this.mt.uniforms.t.value = t;
  }
}
// 7. Gelombang cincin rebah di lantai atau tegak menghadap arah
export class Cincin {
  constructor(E, o) {
    Object.assign(this, o);
    this.mt = bahan(
      VU,
      `varying vec2 u;uniform float x,k,tb,gerigi,seed;uniform vec3 w;${RISAU}void main(){vec2 p=u*2.-1.;float r=length(p),a=atan(p.y,p.x);float R=.93+ (fbm3(vec2(a*3.+seed,seed+x*2.))-.5)*gerigi;float d=(r-R);float t=mix(tb,tb*.12,x);float g=smoothstep(t,0.,abs(d))*1.5+smoothstep(t*6.,0.,-d)*step(d,0.)*.35*fbm3(vec2(a*14.+seed,r*6.));float ki=smoothstep(x*1.1-.1,x*1.1+.12,fbm3(vec2(a*5.+seed,seed)) + .1);gl_FragColor=vec4((w+vec3(.8)*smoothstep(t*.4,0.,abs(d)))*g*k*ki*step(r,1.),1.);}`,
      { x: 0, k: 1, tb: o.tebal ?? 0.035, gerigi: o.gerigi ?? 0.04, seed: o.t * 3.3, w: W(o.warna ?? 0x6fc4ff) },
    );
    this.o = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.mt);
    this.o.position.set(...o.pusat);
    if (o.hadap) this.o.lookAt(V(...o.pusat).add(V(...o.hadap)));
    else this.o.rotation.x = -Math.PI / 2;
    this.o.frustumCulled = false;
    E.tambah(this.o);
  }
  langkah(t) {
    const x = (t - this.t) / (this.lama ?? 0.5);
    this.o.visible = x >= 0 && x < 1;
    if (!this.o.visible) return;
    const s = (this.R0 ?? 0.2) + ((this.R ?? 4) - (this.R0 ?? 0.2)) * (1 - Math.pow(1 - x, 2.6));
    this.o.scale.set(s, s, s);
    this.mt.uniforms.x.value = x;
    this.mt.uniforms.k.value = (this.kuat ?? 1.6) * (1 - x * x);
  }
}
// 8. Tanda di lantai: gerhana (lingkaran terang dengan bulatan gelap), dikelilingi gerigi dan huruf rekaan
const F_TANDA = `varying vec2 u;uniform float t,buka,k,isi;uniform vec3 w,w2;${RISAU}float ln(float d,float t){return smoothstep(t,t*.25,abs(d));}
void main(){vec2 p=u*2.-1.;float r=length(p),a=atan(p.y,p.x);float s=0.,q=0.;float sap=smoothstep(buka*6.6-.25,buka*6.6-.5,mod(a+t*.6+3.14159,6.28318));s+=ln(r-.94,.008)*sap+ln(r-.9,.004)*sap;s+=ln(r-.62,.006)*step(r/.62,buka*3.);
 float n=36.,f=fract((a/6.28318+.5)*n+t*.35),id=floor((a/6.28318+.5)*n+t*.35);float gh=h21(vec2(id,3.));s+=step(.82-gh*.06,r)*step(r,.88)*step(.32,f)*step(f,.62)*sap;
 float m=12.,g=fract((a/6.28318+.5)*m-t*.22)-.5;vec2 z=vec2(g*6.28318/m*r,r-.76);float c1=length(z)-.052,c2=length(z-vec2(.02,.0))-.042;s+=smoothstep(.006,0.,c1)*smoothstep(0.,.006,c2)*sap*1.2;
 float dua=length(p-vec2(.045,.0));float bulan=smoothstep(.405,.395,r)*smoothstep(.36,.368,dua);q+=bulan*smoothstep(.0,.6,buka);s+=ln(r-.41,.008)*step(.2,buka);float sr=pow(max(0.,cos(a*4.+t*.8)),60.)*smoothstep(.42,.5,r)*smoothstep(.62,.5,r);s+=sr;
 for(int i=0;i<4;i++){float b=float(i)*1.5708+.7854-t*.1;vec2 d=vec2(cos(b),sin(b));vec2 e=p-d*.62;float kk=max(abs(dot(e,d)),abs(dot(e,vec2(-d.y,d.x))));s+=ln(kk-.05,.007)*step(.5,buka);}
 float kabut=smoothstep(1.,.2,r)*isi*(.35+.5*fbm3(p*3.+t*.5));vec3 c=w*(s*1.5+kabut*.5)+w2*(q*1.8)+vec3(1.)*s*.5;gl_FragColor=vec4(c*k,1.);}`;
export class Tanda {
  constructor(E, o) {
    Object.assign(this, o);
    this.mt = bahan(VU, F_TANDA, {
      t: 0,
      buka: 0,
      k: 1,
      isi: o.isi ?? 0.6,
      w: W(o.warna ?? 0x5bb8ff),
      w2: W(o.warna2 ?? 0xdff2ff),
    });
    this.o = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.mt);
    this.o.position.set(...o.pusat);
    if (o.hadap) this.o.lookAt(V(...o.pusat).add(V(...o.hadap)));
    else this.o.rotation.x = -Math.PI / 2;
    this.o.scale.setScalar(o.R ?? 3);
    this.o.frustumCulled = false;
    E.tambah(this.o);
  }
  langkah(t) {
    const um = t - this.t;
    const L = this.lama ?? 1.5;
    this.o.visible = um >= 0 && um < L;
    if (!this.o.visible) return;
    const U = this.mt.uniforms;
    U.t.value = um * (this.laju ?? 1);
    U.buka.value = jepit(um / (this.masuk ?? 0.25));
    U.k.value =
      (this.kuat ?? 1.3) *
      Math.min(1, um * 20) *
      lembut(L, L - (this.keluar ?? 0.35), um) *
      (1 + 0.8 * Math.exp(-um * 9));
    if (this.besar) this.o.scale.setScalar(this.R * this.besar(um));
  }
}
// 9. Tiang cahaya
export class Tiang {
  constructor(E, o) {
    Object.assign(this, o);
    this.mt = bahan(
      'varying vec2 u;varying vec3 n,v;void main(){u=uv;vec4 w=viewMatrix*modelMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-w.xyz);gl_Position=projectionMatrix*w;}',
      `varying vec2 u;varying vec3 n,v;uniform float t,k,x;uniform vec3 w;${RISAU}void main(){float f=abs(dot(n,v));float inti=pow(f,2.5);float g=fbm3(vec2(u.x*14.,u.y*2.5-t*7.));float s=smoothstep(.35,.8,g);float ki=smoothstep(x*1.15-.12,x*1.15+.1,g+inti*.3);vec3 c=w*(pow(f,.8)*.5+s*.8)+vec3(1.)*inti*1.9*(1.-x*.7);gl_FragColor=vec4(c*k*ki*smoothstep(0.,.08,f)*smoothstep(1.,.55,u.y),1.);}`,
      { t: 0, k: 1, x: 0, w: W(o.warna ?? 0x6fc4ff) },
    );
    this.o = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 1, 36, 1, true).translate(0, 0.5, 0), this.mt);
    this.o.position.set(...o.pusat);
    if (o.condong) this.o.quaternion.setFromUnitVectors(V(0, 1, 0), V(...o.condong).normalize());
    this.o.frustumCulled = false;
    E.tambah(this.o);
  }
  langkah(t) {
    const x = (t - this.t) / (this.lama ?? 0.6);
    this.o.visible = x >= 0 && x < 1;
    if (!this.o.visible) return;
    const m = this.masuk ?? 0.08;
    const r =
      (this.R ?? 0.6) *
      (x < m ? 0.15 + (0.85 * x) / m : Math.pow(1 - (x - m) / (1 - m), this.pangkat ?? 1.4) * 0.96 + 0.04);
    this.o.scale.set(r, this.tinggi ?? 30, r);
    this.mt.uniforms.t.value = t;
    this.mt.uniforms.x.value = jepit((x - 0.3) / 0.7);
    this.mt.uniforms.k.value = this.kuat ?? 1.6;
  }
}
// 10. Sulur: pita melengkung dari satu titik, menghadap kamera
export class Sulur {
  constructor(E, o) {
    Object.assign(this, o);
    this.E = E;
    const n = o.n ?? 9,
      s = (this.s = 36),
      r = acak(Math.round((o.seed ?? 3) * 91));
    this.L = [];
    const g = new THREE.BufferGeometry(),
      N = n * (s + 1) * 2;
    this.p = new Float32Array(N * 3);
    const uv = new Float32Array(N * 3),
      ix = [];
    for (let i = 0; i < n; i++) {
      const an = o.sudut ? o.sudut[i % o.sudut.length] : (i / n) * 6.283 + r() * 0.4;
      this.L.push({
        a: an,
        z: (r() - 0.5) * (o.dalam ?? 1.2),
        f: r() * 6.28,
        k: 0.6 + r() * 0.8,
        w: (o.tebal ?? 0.16) * (0.5 + r() * 1.1),
        l: (o.pj ?? 5) * (0.7 + r() * 0.6),
      });
      for (let j = 0; j <= s; j++)
        for (let q = 0; q < 2; q++) {
          const k = (i * (s + 1) + j) * 2 + q;
          uv.set([j / s, q, i / n], k * 3);
          if (j < s && q === 0) ix.push(k, k + 1, k + 2, k + 1, k + 3, k + 2);
        }
    }
    g.setAttribute('position', new THREE.BufferAttribute(this.p, 3));
    g.setAttribute('uvw', new THREE.BufferAttribute(uv, 3));
    g.setIndex(ix);
    this.n = n;
    this.mt = bahan(
      'attribute vec3 uvw;varying vec3 u;void main(){u=uvw;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}',
      `varying vec3 u;uniform float t,k,x,buka;uniform vec3 w,inti;${RISAU}void main(){float y=abs(u.y*2.-1.);float g=fbm3(vec2(u.x*4.-t*2.2+u.z*30.,u.y*7.+u.z*9.));float ki=smoothstep(x-.1,x+.12,g+(1.-u.x)*.3);float a=smoothstep(1.,.75,y)*smoothstep(buka,buka-.06,u.x);float c=smoothstep(.55,.0,y);vec3 cc=w*(.4+smoothstep(.4,.7,g))+inti*(c*1.3+smoothstep(.86,.95,y)*smoothstep(1.,.96,y)*.9);gl_FragColor=vec4(cc*a*k*ki,1.);}`,
      { t: 0, k: 1, x: 0, buka: 0, w: W(o.warna ?? 0x4fa8ff), inti: W(o.inti ?? 0xffffff) },
    );
    this.o = new THREE.Mesh(g, this.mt);
    this.o.frustumCulled = false;
    E.tambah(this.o);
  }
  langkah(t) {
    const um = t - this.t,
      L = this.lama ?? 1;
    this.o.visible = um >= 0 && um < L;
    if (!this.o.visible) return;
    const kam = this.E.kam,
      c = typeof this.pusat === 'function' ? this.pusat(t) : V(...this.pusat);
    const ax = this.sumbu ? V(...this.sumbu).normalize() : V(0, 0, 1).applyQuaternion(kam.quaternion);
    const ux = V(0, 1, 0).cross(ax).normalize(),
      uy = ax.clone().cross(ux);
    if (ux.lengthSq() < 0.1) {
      ux.set(1, 0, 0);
      uy.set(0, 0, 1);
    }
    const b = 1 - Math.pow(1 - jepit(um / (this.masuk ?? 0.25)), 3);
    const s = this.s;
    const tt = V(),
      pr = V(),
      q = V();
    this.L.forEach((l, i) => {
      const T = [];
      for (let j = 0; j <= s; j++) {
        const f = j / s,
          R = f * l.l * (this.tarik ? this.tarik(um) : 1);
        const a = l.a + Math.sin(f * 3.2 * l.k + l.f + um * 2.4) * 0.28 * f * (this.ikal ?? 1) + (this.pilin ?? 0) * f;
        T.push(
          c
            .clone()
            .addScaledVector(ux, Math.cos(a) * R)
            .addScaledVector(uy, Math.sin(a) * R)
            .addScaledVector(ax, l.z * f * l.l * 0.35 + Math.sin(f * 4 + l.f) * 0.2 * f),
        );
      }
      for (let j = 0; j <= s; j++) {
        tt.copy(T[Math.min(s, j + 1)])
          .sub(T[Math.max(0, j - 1)])
          .normalize();
        q.copy(T[j]).sub(kam.position).normalize();
        pr.copy(tt).cross(q).normalize();
        const f = j / s;
        const w = l.w * (0.12 + Math.pow(f, this.mekar ?? 0.8) * 1.4) * (1 - Math.pow(f, 14));
        for (let k = 0; k < 2; k++) {
          const id = ((i * (s + 1) + j) * 2 + k) * 3;
          this.p[id] = T[j].x + pr.x * w * (k - 0.5);
          this.p[id + 1] = T[j].y + pr.y * w * (k - 0.5);
          this.p[id + 2] = T[j].z + pr.z * w * (k - 0.5);
        }
      }
    });
    this.o.geometry.attributes.position.needsUpdate = true;
    const U = this.mt.uniforms;
    U.t.value = um;
    U.buka.value = b * 1.07;
    U.x.value = jepit((um / L - 0.55) / 0.45);
    U.k.value = (this.kuat ?? 1.5) * lembut(L, L * 0.8, um);
  }
}
// 11. Gerhana: cakram hitam dengan mahkota cahaya yang menghadap kamera
export class Gerhana {
  constructor(E, o) {
    Object.assign(this, o);
    this.mt = bahan(
      'varying vec2 u;uniform float uk;void main(){u=uv;vec4 c=viewMatrix*modelMatrix*vec4(0,0,0,1);c.xy+=position.xy*uk;gl_Position=projectionMatrix*c;}',
      `varying vec2 u;uniform float t,k,belah,buka,sr;uniform vec3 w,w2;${RISAU}void main(){vec2 p=(u*2.-1.)*2.6;float r=length(p),a=atan(p.y,p.x);float cakram=smoothstep(1.,.985,r);float d=max(r-1.,0.);float f1=fbm(vec2(a*2.6+3.,d*1.7-t*.25)),f2=fbm3(vec2(a*9.,d*.9-t*.5));float mk=exp(-d*(4.2-f1*2.8))*(.2+f1*1.)+exp(-d*1.3)*pow(f2,2.6)*.7;mk*=smoothstep(2.55,1.4,r)*smoothstep(.985,1.,r);float cin=(exp(-abs(r-1.005)*90.)*2.4+exp(-abs(r-1.)*16.)*.5)*smoothstep(.96,1.,r);float berlian=exp(-length(p-vec2(cos(.78),sin(.78))*1.)*9.)*sr*3.;float bk=smoothstep(buka*6.9,buka*6.9-.3,mod(a+3.14159+1.,6.28318));vec3 c=(w*mk*1.3+mix(w,vec3(1.),.7)*cin)*bk+vec3(1.,.97,.9)*berlian;
  float g=dot(p,normalize(vec2(-.42,1.)));float bl=belah*smoothstep(.055*belah+.012,0.,abs(g+ (fbm3(p*3.)-.5)*.06))*smoothstep(2.4,1.3,r);c+=w2*bl*3.5+vec3(1.)*bl*bl*1.5;float al=cakram*k;gl_FragColor=vec4(c*k,al);}`,
      { t: 0, k: 1, belah: 0, buka: 0, sr: 0, uk: 10, w: W(o.warna ?? 0x6bb6ff), w2: W(o.warna2 ?? 0xff3344) },
      { ...TUTUP, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor },
    );
    this.o = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), this.mt);
    this.o.frustumCulled = false;
    this.o.renderOrder = -5;
    E.tambah(this.o);
    if (o.belakang) this.o.layers.set(0);
  }
  langkah(t) {
    const um = t - this.t,
      L = this.lama ?? 3;
    this.o.visible = um >= 0 && um < L;
    if (!this.o.visible) return;
    this.o.position.set(...this.pusat);
    const U = this.mt.uniforms;
    U.uk.value = (this.R ?? 4) * 5.2 * (this.besar ? this.besar(um) : 1);
    U.t.value = um;
    U.buka.value = jepit(um / (this.masuk ?? 0.4));
    U.k.value = (this.kuat ?? 1) * Math.min(1, um * 12) * lembut(L, L - 0.12, um);
    U.belah.value = this.belah ? this.belah(um) : 0;
    U.sr.value = this.berlian ? this.berlian(um) : 0;
  }
}
// 12. Kilat: garis patah yang digambar ulang tiap dua gambar
export class Kilat {
  constructor(E, o) {
    Object.assign(this, o);
    this.E = E;
    this.N = (o.cabang ?? 3) + 1;
    this.s = 18;
    const N = this.N * (this.s + 1) * 2;
    this.p = new Float32Array(N * 3);
    const uv = new Float32Array(N * 2),
      ix = [];
    for (let i = 0; i < this.N; i++)
      for (let j = 0; j <= this.s; j++)
        for (let q = 0; q < 2; q++) {
          const k = (i * (this.s + 1) + j) * 2 + q;
          uv.set([j / this.s, q], k * 2);
          if (j < this.s && q === 0) ix.push(k, k + 1, k + 2, k + 1, k + 3, k + 2);
        }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(this.p, 3));
    g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    g.setIndex(ix);
    this.mt = bahan(
      'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}',
      'varying vec2 u;uniform vec3 w;uniform float k;void main(){float y=abs(u.y*2.-1.);gl_FragColor=vec4((w*smoothstep(1.,0.,y)*1.1+vec3(1.)*smoothstep(.38,.1,y)*2.2)*k*smoothstep(1.,.9,u.x),1.);}',
      { w: W(o.warna ?? 0x8f9bff), k: 1 },
    );
    this.o = new THREE.Mesh(g, this.mt);
    this.o.frustumCulled = false;
    E.tambah(this.o);
  }
  langkah(t) {
    const um = t - this.t,
      L = this.lama ?? 0.4;
    this.o.visible = um >= 0 && um < L;
    if (!this.o.visible) return;
    const f = Math.floor(um * (this.laju ?? 18)),
      r = acak(f * 131 + Math.round(this.t * 100) + (this.seed ?? 0) * 17);
    const A = typeof this.dari === 'function' ? this.dari(t) : V(...this.dari),
      B = typeof this.ke === 'function' ? this.ke(t) : V(...this.ke);
    const kam = this.E.kam;
    const jalur = (a, b, am) => {
      const D = b.clone().sub(a),
        l = D.length();
      const x = V(0, 1, 0).cross(D).normalize();
      if (x.lengthSq() < 0.01) x.set(1, 0, 0);
      const y = D.clone().cross(x).normalize();
      const T = [];
      let ox = 0,
        oy = 0;
      for (let j = 0; j <= this.s; j++) {
        const f = j / this.s,
          e = Math.sin(f * Math.PI);
        ox = ox * 0.55 + (r() - 0.5) * 1.1;
        oy = oy * 0.55 + (r() - 0.5) * 1.1;
        T.push(
          a
            .clone()
            .addScaledVector(D, f)
            .addScaledVector(x, ox * l * am * e)
            .addScaledVector(y, oy * l * am * e),
        );
      }
      return T;
    };
    const U = jalur(A, B, this.kusut ?? 0.13);
    const S = [U];
    for (let i = 1; i < this.N; i++) {
      const j = 2 + Math.floor(r() * (this.s - 6));
      const a = U[j];
      const d = B.clone()
        .sub(A)
        .multiplyScalar(0.25 + r() * 0.3)
        .add(V(r() - 0.5, r() - 0.5, r() - 0.5).multiplyScalar(A.distanceTo(B) * 0.45));
      S.push(jalur(a, a.clone().add(d), 0.16));
    }
    const tt = V(),
      q = V();
    S.forEach((T, i) => {
      for (let j = 0; j <= this.s; j++) {
        tt.copy(T[Math.min(this.s, j + 1)]).sub(T[Math.max(0, j - 1)]);
        q.copy(T[j]).sub(kam.position);
        const pr = tt.cross(q).normalize();
        const w = (this.tebal ?? 0.05) * (i ? 0.5 : 1) * (i ? 1 - (j / this.s) * 0.8 : 1 - (0.35 * j) / this.s);
        for (let k = 0; k < 2; k++) {
          const id = ((i * (this.s + 1) + j) * 2 + k) * 3;
          this.p[id] = T[j].x + pr.x * w * (k - 0.5) * 2;
          this.p[id + 1] = T[j].y + pr.y * w * (k - 0.5) * 2;
          this.p[id + 2] = T[j].z + pr.z * w * (k - 0.5) * 2;
        }
      }
    });
    this.o.geometry.attributes.position.needsUpdate = true;
    this.mt.uniforms.k.value = (this.kuat ?? 1.6) * (r() < 0.12 ? 0.25 : 1) * lembut(L, L * 0.6, um);
  }
}
// 13. Bilah cahaya: satu bentuk pedang disalin melingkar, jatuh satu per satu, lalu pecah bersama
export class BilahCahaya {
  constructor(E, o) {
    Object.assign(this, o);
    const n = o.n ?? 12,
      sh = new THREE.Shape();
    sh.moveTo(0, -1);
    sh.lineTo(0.1, 0.35);
    sh.lineTo(0.3, 0.42);
    sh.lineTo(0.07, 0.5);
    sh.lineTo(0.05, 0.95);
    sh.lineTo(0, 1.02);
    sh.lineTo(-0.05, 0.95);
    sh.lineTo(-0.07, 0.5);
    sh.lineTo(-0.3, 0.42);
    sh.lineTo(-0.1, 0.35);
    sh.closePath();
    const g = new THREE.ExtrudeGeometry(sh, {
      depth: 0.02,
      bevelEnabled: true,
      bevelThickness: 0.03,
      bevelSize: 0.02,
      bevelSegments: 1,
    });
    g.translate(0, 1, -0.01);
    this.mt = bahan(
      'varying vec3 n,v,q;void main(){q=position;vec4 w=viewMatrix*modelMatrix*instanceMatrix*vec4(position,1.);n=normalize(mat3(viewMatrix)*mat3(instanceMatrix)*normal);v=normalize(-w.xyz);gl_Position=projectionMatrix*w;}',
      'varying vec3 n,v,q;uniform vec3 w;uniform float k;void main(){float f=1.-abs(dot(n,v));float t=smoothstep(.045,.0,abs(q.x))*step(q.y,1.4);gl_FragColor=vec4((w*(.25+f*1.5)+vec3(1.)*(t*1.3+pow(f,4.)*.9))*k,1.);}',
      { w: W(o.warna ?? 0x4aa6ff), k: 1 },
    );
    this.o = new THREE.InstancedMesh(g, this.mt, n);
    this.o.frustumCulled = false;
    E.tambah(this.o);
    this.n = n;
    this.M = new THREE.Matrix4();
  }
  langkah(t) {
    const um = t - this.t,
      L = this.lama ?? 1.4;
    this.o.visible = um >= 0 && um < L;
    if (!this.o.visible) return;
    const q = new THREE.Quaternion(),
      q2 = new THREE.Quaternion(),
      c = V(...this.pusat),
      R = this.R ?? 2,
      s0 = this.besar ?? 1.1;
    for (let i = 0; i < this.n; i++) {
      const a = (i / this.n) * 6.283 + (this.fase ?? 0) + um * (this.putar ?? 0),
        u = um - i * (this.jeda ?? 0.03),
        x = jepit(u / (this.jatuh ?? 0.13)),
        y = (1 - x * x) * (this.dari ?? 7);
      const sel = V(Math.sin(a), 0, Math.cos(a));
      q.setFromUnitVectors(
        V(0, 1, 0),
        V(sel.x * (this.condong ?? 0.35), 1, sel.z * (this.condong ?? 0.35)).normalize(),
      );
      q2.setFromAxisAngle(V(0, 1, 0), a + (this.hadapL ?? 0));
      const s = u < 0 ? 0 : s0 * (1 + 0.0 * x);
      this.M.compose(
        c
          .clone()
          .addScaledVector(sel, R * (1 + y * 0.06))
          .add(V(0, y - 0.25, 0)),
        q.multiply(q2),
        V(s, s, s),
      );
      this.o.setMatrixAt(i, this.M);
    }
    this.o.instanceMatrix.needsUpdate = true;
    this.mt.uniforms.k.value = (this.kuat ?? 1) * lembut(L, L - 0.12, um);
  }
}
// 14. Lampu efek: cahaya sungguhan yang jatuh ke badan dan lantai
export class Lampu {
  constructor(E, o) {
    Object.assign(this, o);
    this.l = E.pinjamLampu();
    this.w = new THREE.Color(o.warna ?? 0x6fc4ff);
  }
  langkah(t) {} // digabung di Efek.langkah supaya jumlah lampunya tetap
  kini(t) {
    const x = (t - this.t) / (this.lama ?? 0.3);
    if (x < 0 || x >= 1) return 0;
    const m = this.masuk ?? 0.08;
    return (this.kuat ?? 30) * (x < m ? x / m : Math.pow(1 - (x - m) / (1 - m), this.pangkat ?? 1.8));
  }
}
export class Efek {
  constructor(pg, { lampu = 5 } = {}) {
    this.pg = pg;
    this.kam = pg.kam;
    this.g = new THREE.Group();
    pg.S.add(this.g);
    this.L = [];
    this.lampu = [];
    for (let i = 0; i < lampu; i++) {
      const l = lapisLampu(new THREE.PointLight(0xffffff, 0, 22, 1.7));
      pg.S.add(l);
      this.lampu.push(l);
    }
  }
  tambah(o) {
    o.traverse((x) => x.layers.set(EFEK));
    this.g.add(o);
  }
  pinjamLampu() {
    return null;
  }
  buat(K, o) {
    const e = new K(this, o);
    this.L.push(e);
    return e;
  }
  langkah(t) {
    const nyala = [];
    for (const e of this.L) {
      if (e instanceof Lampu) {
        const k = e.kini(t);
        if (k > 0) nyala.push([k, e]);
      } else e.langkah(t);
    }
    nyala.sort((a, b) => b[0] - a[0]);
    this.lampu.forEach((l, i) => {
      const n = nyala[i];
      if (!n) {
        l.intensity = 0;
        return;
      }
      l.intensity = n[0];
      l.color.copy(n[1].w);
      const p = typeof n[1].pusat === 'function' ? n[1].pusat(t) : V(...n[1].pusat);
      l.position.copy(p);
    });
  }
}
