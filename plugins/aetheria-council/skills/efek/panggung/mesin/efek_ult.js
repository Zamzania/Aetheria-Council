// Efek khusus ultimate dan giliran: tinta gambar tangan, berkas, lapisan ledakan, batu berjam sendiri, paku hitam, sapuan kristal.
import * as THREE from 'three';
import { RISAU } from './inti.js';
import { acak, lembut } from './efek.js';
import { Gumpal } from './megah.js';
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z),
  jepit = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)),
  W = (h) => {
    const c = new THREE.Color(h);
    return new THREE.Vector3(c.r, c.g, c.b);
  },
  sr = (o) => Object.fromEntries(Object.entries(o).map(([k, x]) => [k, { value: x }]));
const titik = (p, t) => {
  const q = typeof p === 'function' ? p(t) : p;
  return q.isVector3 ? q : V(...q);
};
const campur = (a, b) => ({
  transparent: true,
  depthWrite: false,
  side: THREE.DoubleSide,
  blending: THREE.CustomBlending,
  blendSrc: a,
  blendDst: b,
  blendSrcAlpha: THREE.ZeroFactor,
  blendDstAlpha: THREE.OneFactor,
});
const TAMBAH = campur(THREE.OneFactor, THREE.OneFactor),
  PRA = campur(THREE.OneFactor, THREE.OneMinusSrcAlphaFactor);
// pl: derau garis patah, tepinya bersudut seperti kertas sobek
const PATAH = RISAU + `float pl(float v){float i=floor(v);return mix(h11(i+.5),h11(i+1.5),v-i);}`;
// 1. Lukis: satu gambar tinta baru tiap frame. Siluet badan dibalik terhadap gambar di belakangnya; pemilihnya alfa tokoh (0) di layar.
const F_LUKIS = `varying vec2 u;uniform float asp,m,x,b,badan,px;uniform vec2 c;uniform vec3 wG;${PATAH}
float t(float d){return clamp(d/px+.5,0.,1.);}
float sinar(vec2 q,float a,float w0,float w1,float L0,float L1){vec2 d=vec2(cos(a),sin(a));float s=dot(q,d),n=abs(q.x*d.y-q.y*d.x);return step(L0,s)*step(s,L1)*t(mix(w0,w1,clamp(s/2.4,0.,1.))-n);}
float klp(vec2 q,float a,float w,float L,float k,float sd){vec2 d=vec2(cos(a),sin(a));float s=dot(q,d),n=dot(q,vec2(-d.y,d.x))-k*s*s;if(s<0.||s>L)return 0.;float e=s/L;float l=w*1.25*pow(e,1.9)*(1.-smoothstep(.78,1.,e))*(.72+.5*pl(s*5.+sd+sign(n)*7.))+.004;return t(l-abs(n));}
float retak(vec2 q,float a,float sd,float w){vec2 d=vec2(cos(a),sin(a));float s=dot(q,d),n=dot(q,vec2(-d.y,d.x))-(pl(s*4.3+sd)-.5)*.42-(pl(s*17.+sd)-.5)*.05;return t(w-abs(n));}
float arsir(vec2 p,float g,float sd){float h=dot(p,vec2(.86,-.50))*g+sd;return h21(vec2(floor(h),sd));}
float sabit(vec2 p,float x){float R=.62+1.05*x,tb=.10+.62*x;vec2 o=vec2(-.42+.10*x,.42+.14*x-R);vec2 q=p-o;q.x*=.80;float g=(pl(atan(q.y,q.x)*9.+3.)-.5)*.05;float a=R-length(q)+g*.4,d=length(q+vec2(.10,tb))-R*.99+g*1.6;return t(a)*t(d);}
void main(){vec2 p=(u*2.-1.)*vec2(asp,1.),q=p-c;float r=length(q),a=atan(q.y,q.x);float K=0.,G=0.;vec3 w=vec3(1.),g0=vec3(0.);
 float kertas=.72+.55*fbm(p*3.+b)+.30*(h21(floor(p*260.)+b)-.5)-.35*smoothstep(.72,.8,ns(p*vec2(3.,60.)));
 if(m<.5){float g=pl(a*7.+b)*.55+pl(a*23.+b*3.)*.45;g0=wG;float ab=t((pl(a*13.+b*5.)-.58)*.5+.05*r)*.42;K=max(t(.20+.34*x-r+(g-.45)*.62),t((g-.66+.09*r)*r)*step(.1,r));G=ab;}
 else if(m<1.5){float s=dot(q,vec2(.52,-.85))+(fbm3(p*1.3+b)-.5)*.5;float hit=smoothstep(.50,.10,abs(s))*(1.-x);float sm=smoothstep(.45,.75,fbm3(vec2(a*2.4+b,r*.5)))*.30*smoothstep(.1,.9,r);K=1.-max(hit*.97,sm);K*=1.-.5*smoothstep(.55,.0,length(p-vec2(1.3,-1.2))-.35)*(1.-x);}
 else if(m<3.5){float k=m<2.5?0.:x,l=m<2.5?x:1.;G=mix(.085,.004,l)*kertas;float s=1.-.72*k,j=b*.03;
  K=max(K,klp(q,2.28+j,.62*s,2.9,.03,1.+b));K=max(K,klp(q,1.52-j,.22*s,2.4,-.16,2.+b));K=max(K,klp(q,2.95,.26*s,2.5,.16,3.+b));K=max(K,klp(q,.98,.30*(1.-l),2.1,-.22,4.+b));K=max(K,klp(q,.56,.16*(1.-l*.8),2.6,.05,5.+b));K=max(K,klp(q,3.62,.24*(1.-l),1.9,-.2,6.+b));K=max(K,klp(q,5.6,.12*s,1.7,.3,7.+b));
  vec2 z=p-vec2(.35,.40);float az=atan(z.y,z.x);float bs=t(.012+.05*smoothstep(.2,-1.1,az)*(1.-k)-abs(length(z)-1.28-.08*l));K=max(K,bs*smoothstep(1.1,.3,az)*step(-2.,az)*mix(.75,1.,l));
  for(int i=0;i<8;i++){float f=float(i);if(f>3.+k*5.)break;float an=h11(f*3.1+b)*6.283;K=max(K,sinar(q-vec2(cos(an*1.7),sin(an*1.7))*.12,an,.002,.007+.006*h11(f+b),.15+h11(f+b*2.)*.5,1.3+3.*h11(f*7.+b)));}
  if(k>0.){float sb=sabit(p,k);float dl=smoothstep(.45,.75,fbm3(p*vec2(1.2,3.)+3.))*.25+.4*smoothstep(.6,1.3,p.x+k*.2-.4);K=max(K,sb*(1.-dl*.55));K*=1.-t(.004-abs(p.x-.52-.02*pl(p.y*9.)))*sb;}
  K*=1.-retak(q,2.45,b*.0+4.,.0065)*step(.2,r);K*=1.-retak(q,1.95,9.,.0045)*step(.5,r)*(1.-l);}
 else if(m<4.5){G=.004;float ar=arsir(p,46.,floor(b));float sb=sabit(p,1.);K=sb*step(.34+.2*x,ar)*mix(1.,.40,x);K=max(K,t(.06-abs(q.x*.95+q.y*.28)*1.)*step(.18,ar));for(int i=0;i<5;i++){float f=float(i);K=max(K,sinar(p-vec2(-.35,1.1),-1.1+f*.16+h11(b+f)*.06,.003,.007,0.,3.5)*step(.45,h21(vec2(floor(p.x*34.+f*7.),b))));}}
 else if(m<5.5){float hs=arsir(p,30.,3.);G=.013*(kertas*.5+.5)*(1.-.75*step(.72,hs));vec2 o=vec2(mix(-.34,.62,x),1.18);vec2 z=p-o;float an=mix(-1.44,-2.42,x*x*(3.-2.*x));K=sinar(z,an,.006,mix(.17,.13,x),0.,9.);for(int i=0;i<3;i++){float f=float(i);K=max(K,sinar(z,an+(f-.8)*(.17+.20*h11(f+b))+.12,.002,.007,.1+.3*f,1.1+1.4*h11(f*3.+b)));}for(int i=0;i<7;i++){float f=float(i);K=max(K,sinar(p-vec2(1.9,1.0-.1*f),3.25+.07*f,.001,.005,.4+h11(f+b),1.3+1.3*h11(f*5.+b))*step(.35,x));}
  float R=length((p-vec2(.10,-1.55-.25*x))*vec2(.86,1.));float n=(pl(a*40.+b)-.5)*.03;float r0=.55+.85*x,r1=r0+.12+.16*x;float dl=t(R-r0+n)*t(r1-R+n)*smoothstep(.25,.4,x);float bt=max(smoothstep(.05,.0,abs(R-r0)),smoothstep(.05,.0,abs(R-r1)));float btr=step(.80-.45*smoothstep(.75,.95,x)*step(p.x,.15),h21(floor(p*vec2(130.,60.)*mat2(.86,-.5,.5,.86))+b));K*=1.-dl;G=mix(G,.007,dl);K=max(K,btr*dl*max(bt*.8,smoothstep(.72,.95,x)*.9*step(p.x,.15+.4*h11(b))));}
 else if(m<6.5){float ar=arsir(p,38.,floor(b)*.37);float hl=arsir(p,95.,floor(b));G=.012;float y=p.y+p.x*p.x*.12+.05*p.x;float ats=mix(-.62,1.16,x);float ujg=(ar-.5)*.44+(hl-.5)*.10;K=step(.46,ar)*step(.12,hl)*t(y-(ats+.02)+ujg*1.4)*(1.-.5*x);if(x>.01)K=max(K,t(ats-y+ujg*.7));else K*=step(.05+.25*h11(floor(dot(p,vec2(.86,-.5))*38.)),y+.3);}
 else if(m<7.5){G=.002+.004*kertas;K=max(sinar(q,3.62,.002,.012+.17*x*x,0.,9.),sinar(q,.48,.002,.004+.05*x,0.,9.));K=max(K,sinar(q,3.40,.0,.012*step(.4,x),.2,4.)*.8);K=max(K,t(.03+.13*x+(pl(a*8.+b)-.5)*.2-r));K=max(K,step(.992-.006*x,h21(floor(p*90.)+b))*smoothstep(1.1,.1,r));K*=1.-retak(q,3.62,b,.004)*step(.3,x);for(int i=0;i<4;i++){float f=float(i);K=max(K,sinar(q,1.2+f*1.5+h11(f+b),.0,.006,.15,.5+1.2*h11(f+b*3.))*step(.3,x));}}
 else if(m<8.5){float e=max(abs(p.x)/asp,abs(p.y));float n=fbm(p*2.1+b*3.7)+.16*(pl(p.x*14.+b)-.5)+.1*(pl(p.y*19.+b)-.5);float nd=smoothstep(.66,.675,n+.30*smoothstep(.62,1.08,e)-.12+.24*smoothstep(.55,.1,length(p-vec2(1.25,.75)*(b<1.5?1.:-1.))));K=1.-nd*step(.06,h21(floor(p*190.)+b));K*=1.-step(.9965,h21(floor(p*60.)+b));K=mix(K,.55,sinar(q,3.62,.004,.05,.1,9.)*.8);K=mix(K,0.,sinar(q,3.40,.001,.012,.3,9.));}
 else{float g=pl(a*5.5+b)*.6+pl(a*19.+b*2.)*.4;K=max(t(.26+(g-.5)*.5-r),t((g-.78+.20*smoothstep(.2,1.9,r))*r*.8));}
 vec3 k=mix(g0+G,w,clamp(K,0.,1.));if(m<.5)k=mix(mix(wG,vec3(.30,.45,.72),G),w,K);
 if(badan>.5){float l=dot(k,vec3(.33));k=mix(vec3(1.),m<.5?wG*.55:vec3(.002),smoothstep(.10,.16,l));}
 gl_FragColor=vec4(k*mix(1.,3.4,smoothstep(.5,1.,dot(k,vec3(.33)))),1.);}`;
export class Lukis {
  constructor(E, o) {
    Object.assign(this, o);
    this.L = [0, 1].map((i) => {
      const mt = new THREE.ShaderMaterial({
        uniforms: sr({
          asp: E.pg.w / E.pg.h,
          m: 0,
          x: 0,
          b: 0,
          badan: i,
          px: 2 / E.pg.h,
          c: new THREE.Vector2(),
          wG: W(o.warna ?? 0x0a3fd8),
        }),
        vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',
        fragmentShader: F_LUKIS,
        ...(i ? campur(THREE.OneMinusDstAlphaFactor, THREE.OneFactor) : campur(THREE.DstAlphaFactor, THREE.ZeroFactor)),
        depthTest: false,
      });
      const q = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mt);
      q.frustumCulled = false;
      q.renderOrder = 60 + i;
      E.tambah(q);
      return q;
    });
  }
  langkah(t) {
    const g = this.di(t);
    for (const q of this.L) {
      q.visible = !!g;
      if (!g) continue;
      const U = q.material.uniforms;
      U.m.value = g.m;
      U.x.value = g.x ?? 0;
      U.b.value = g.b ?? 0;
      const c = g.c ?? [0.5, 0.5];
      U.c.value.set((c[0] * 2 - 1) * U.asp.value, c[1] * 2 - 1);
    }
  }
}
export const LAYAR_LUKIS = {
  eks: 1,
  jenuh: 1,
  kontras: 1,
  vin: 0,
  pisah: 0,
  rana: 0,
  bias: 0,
  butir: 0.012,
  kilat: 0,
  redup: 0,
};
// 2. Papan: bidang yang menghadap kamera; ukuran dan kuatnya fungsi waktu
const V_PAPAN =
  'varying vec2 u;uniform vec2 uk;uniform float maju,put;void main(){u=uv*2.-1.;vec4 c=viewMatrix*modelMatrix*vec4(0,0,0,1);c.xyz*=1.-maju/max(.2,length(c.xyz));float s=sin(put),q=cos(put);c.xy+=mat2(q,s,-s,q)*(position.xy*uk);gl_Position=projectionMatrix*c;}';
class Papan {
  constructor(E, o, F, U, B = TAMBAH) {
    Object.assign(this, o);
    this.mt = new THREE.ShaderMaterial({
      uniforms: sr({
        um: 0,
        x: 0,
        k: 1,
        seed: o.seed ?? o.t * 3.7,
        uk: new THREE.Vector2(1, 1),
        maju: o.maju ?? 0,
        put: o.putar ?? 0,
        ...U,
      }),
      vertexShader: V_PAPAN,
      fragmentShader: F,
      ...B,
    });
    if (o.tembus) this.mt.depthTest = false;
    this.o = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), this.mt);
    this.o.frustumCulled = false;
    this.o.renderOrder = o.urut ?? 4;
    E.tambah(this.o);
  }
  langkah(t) {
    const um = t - this.t + 1e-6,
      L = this.lama ?? 0.6;
    this.o.visible = um >= 0 && um < L;
    if (!this.o.visible) return;
    this.o.position.copy(titik(this.pusat, t));
    const U = this.mt.uniforms,
      s = typeof this.besar === 'function' ? this.besar(um) : (this.besar ?? 5);
    U.uk.value.set(s * (this.lebar ?? 1), s);
    U.um.value = um;
    U.x.value = um / L;
    U.k.value = typeof this.kuat === 'function' ? this.kuat(um) : (this.kuat ?? 1);
    if (this.pusing) U.put.value = (this.putar ?? 0) + this.pusing * um;
  }
}
// 3. Belah ketupat bergaris ganda, garisnya putus dan tidak sama terang
export class Ketupat extends Papan {
  constructor(E, o) {
    super(
      E,
      o,
      `varying vec2 u;uniform float um,x,k,seed;uniform vec3 w;${PATAH}void main(){float d=abs(u.x)+abs(u.y);float s=(u.x*sign(u.y)+1.)*2.+step(0.,u.y)*7.;float a=.35+.9*pl(s*2.3+seed);float l1=exp(-abs(d-.94)*150.),l2=exp(-abs(d-.80)*230.),h=exp(-abs(d-.90)*20.)*.22;float pt=step(x*1.15-.25,pl(s*1.7+seed*3.));float p2=step(.32,pl(s*5.+seed));float sp=exp(-length(vec2(abs(u.x),abs(u.y)-.94))*18.)+exp(-length(vec2(abs(u.x)-.94,abs(u.y)))*18.);vec3 c=(w*(l1*2.6+l2*1.7*p2+h)+vec3(1.)*(l1*l1*2.4+l2*l2*p2*1.2))*a+w*sp*.9;gl_FragColor=vec4(c*k*pt*step(d,1.1),1.);}`,
      { w: W(o.warna ?? 0x6fc4ff) },
    );
  }
}
// 4. Busur pelangi di atas titik ledak
export class Pelangi extends Papan {
  constructor(E, o) {
    super(
      E,
      o,
      `varying vec2 u;uniform float um,x,k,seed;${RISAU}void main(){float r=length(u),h=(r-.74)/.22;if(h<0.||h>1.)discard;float a=atan(u.x,u.y);vec3 c=clamp(abs(fract(vec3(.72-h*.80)+vec3(0.,.667,.333))*6.-3.)-1.,0.,1.);c=mix(c,vec3(1.),.22);float s=pow(max(0.,cos(a*.62)),1.4)*(.45+.9*ns(vec2(a*9.+seed,um*3.)))*smoothstep(0.,.2,h)*smoothstep(1.,.75,h);s*=.75+.5*ns(vec2(a*70.,1.));gl_FragColor=vec4(c*s*k*(1.-x*x),1.);}`,
      {},
    );
  }
}
// 5. Langit asli yang masih terlihat di satu sudut, di belakang segalanya
export class LangitSudut extends Papan {
  constructor(E, o) {
    super(
      E,
      { urut: -30, ...o },
      `varying vec2 u;uniform float um,k,seed;uniform vec3 w1,w2,w3;${PATAH}void main(){float n=fbm(u*2.2+seed),e=length(u*vec2(.9,1.))+(n-.5)*.75;float a=smoothstep(.86,.62,e);if(a<.01)discard;float f=fbm(u*vec2(1.6,5.)+vec2(um*.12,n));vec3 c=mix(w1,w2,smoothstep(-.8,.7,u.y+(f-.5)*.6));c=mix(c,w3,smoothstep(.54,.66,f)*.75);gl_FragColor=vec4(c*a*k,a*min(k,1.));}`,
      { w1: W(0xff9a58), w2: W(0xc06a80), w3: W(0xffd6b0) },
      PRA,
    );
  }
}
// 6. Dinding asap berserat yang melengkung mengitari titik ledak
export class DindingAsap {
  constructor(E, o) {
    Object.assign(this, o);
    const [a0, a1] = o.sudut,
      n = 64,
      m = 24,
      p = [],
      uv = [],
      ix = [];
    for (let i = 0; i <= n; i++)
      for (let j = 0; j <= m; j++) {
        const a = ((a0 + ((a1 - a0) * i) / n) * Math.PI) / 180,
          y = j / m,
          r = 1 + 0.42 * Math.pow(y, 2.2) - 0.1 * Math.sin(y * 3.1) + 0.05 * Math.sin(a * 7 + y * 4);
        p.push(Math.sin(a) * r, y, Math.cos(a) * r);
        uv.push(i / n, y);
        if (i < n && j < m) {
          const k = i * (m + 1) + j;
          ix.push(k, k + m + 1, k + 1, k + 1, k + m + 1, k + m + 2);
        }
      }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    g.setIndex(ix);
    this.mt = new THREE.ShaderMaterial({
      uniforms: sr({
        um: 0,
        x: 0,
        k: o.kuat ?? 1,
        naik: 0,
        w1: W(o.w1 ?? 0x141a4c),
        w2: W(o.w2 ?? 0x4a62c8),
        w3: W(o.w3 ?? 0xcfe4ff),
      }),
      vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: `varying vec2 u;uniform float um,x,k,naik;uniform vec3 w1,w2,w3;${RISAU}void main(){float l=fbm3(vec2(u.x*3.,u.y*2.-um*.5));vec2 q=vec2(u.x*26.+l*5.+u.y*3.*sin(u.x*5.),u.y*2.2-um*1.1);float s=fbm(q),s2=fbm3(q*vec2(2.7,1.3)+7.);float f=s*.6+s2*.4;float tp=smoothstep(0.,.18,u.x)*smoothstep(1.,.78,u.x)*smoothstep(naik,naik-.35,u.y+(l-.5)*.5);float a=tp*smoothstep(.22+x*.45,.42+x*.45,f*.7+l*.4);if(a<.01)discard;vec3 c=mix(w1,w2,smoothstep(.38,.56,f));c=mix(c,w3,smoothstep(.58,.74,f)*smoothstep(1.,.1,u.y));c+=w2*exp(-u.y*3.5)*.7;gl_FragColor=vec4(c*a*k,a*min(1.,k));}`,
      ...PRA,
    });
    this.o = new THREE.Mesh(g, this.mt);
    this.o.frustumCulled = false;
    this.o.renderOrder = -8;
    E.tambah(this.o);
  }
  langkah(t) {
    const um = t - this.t,
      L = this.lama ?? 1.2;
    this.o.visible = um >= 0 && um < L;
    if (!this.o.visible) return;
    this.o.position.copy(titik(this.pusat, t));
    const e = 1 - Math.exp(-um * 7);
    const R = (this.R ?? 7) * (0.55 + 0.45 * e);
    this.o.scale.set(R, this.tinggi ?? 9, R);
    const U = this.mt.uniforms;
    U.um.value = um;
    U.x.value = Math.pow(jepit((um / L - 0.35) / 0.65), 1.4);
    U.naik.value = 0.35 + 1.1 * e;
  }
}
// 7. Jalur cahaya: bayangan orang yang menjauhi ledakan, tetapi terang
export class JalurCahaya {
  constructor(E, o) {
    Object.assign(this, o);
    const g = new THREE.PlaneGeometry(1, 1, 1, 1);
    this.mt = new THREE.ShaderMaterial({
      uniforms: sr({ um: 0, k: 1, pj: 0, w: W(o.warna ?? 0x4fd0ff) }),
      vertexShader:
        'varying vec2 u;void main(){u=uv;vec3 p=position;p.x*=mix(.55,1.7,uv.y);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}',
      fragmentShader: `varying vec2 u;uniform float um,k,pj;uniform vec3 w;${PATAH}void main(){float e=abs(u.x*2.-1.)+(pl(u.y*26.)-.5)*.16;float a=smoothstep(1.,.95,e)*smoothstep(pj,pj-.03,u.y+(pl(u.x*9.)-.5)*.06);float s=fbm3(vec2(u.x*5.,u.y*9.+um*3.));vec3 c=w*(.75+.5*s)+vec3(1.)*(smoothstep(.80,.93,e)*.55+.35*exp(-u.y*7.));gl_FragColor=vec4(c*a*k,a*.92*min(1.,k*2.));}`,
      ...PRA,
    });
    this.o = new THREE.Mesh(g.translate(0, 0.5, 0).rotateX(-Math.PI / 2), this.mt);
    this.o.frustumCulled = false;
    this.o.renderOrder = -6;
    E.tambah(this.o);
  }
  langkah(t) {
    const um = t - this.t,
      L = this.lama ?? 0.9;
    this.o.visible = um >= 0 && um < L;
    if (!this.o.visible) return;
    const a = titik(this.kaki, t),
      c = titik(this.pusat, t),
      d = (this.arah ? V(this.arah[0], 0, this.arah[1]) : a.clone().sub(c).setY(0)).normalize();
    this.o.position.set(a.x, 0.045, a.z);
    this.o.rotation.y = Math.atan2(-d.x, -d.z);
    this.o.scale.set(this.lebar ?? 0.9, 1, this.pj ?? 7);
    const U = this.mt.uniforms;
    U.um.value = um;
    U.pj.value = 1.05 * (1 - Math.exp(-um * 22));
    U.k.value = (this.kuat ?? 1.5) * (1 - Math.pow(um / L, 3));
  }
}
// 8. Petir yang merambat dan bercabang di lantai; bentuk baru tiap dua frame, arahnya tetap
export class PetirLantai {
  constructor(E, o) {
    Object.assign(this, o);
    this.N = 700;
    const g = new THREE.BufferGeometry();
    this.p = new Float32Array(this.N * 12);
    const uv = new Float32Array(this.N * 8),
      ix = [];
    for (let i = 0; i < this.N; i++) {
      uv.set([0, 0, 0, 1, 1, 0, 1, 1], i * 8);
      ix.push(i * 4, i * 4 + 1, i * 4 + 2, i * 4 + 1, i * 4 + 3, i * 4 + 2);
    }
    g.setAttribute('position', new THREE.BufferAttribute(this.p, 3));
    g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    g.setIndex(ix);
    this.mt = new THREE.ShaderMaterial({
      uniforms: sr({ k: 1, w: W(o.warna ?? 0x6fc4ff) }),
      vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}',
      fragmentShader:
        'varying vec2 u;uniform vec3 w;uniform float k;void main(){float y=abs(u.y*2.-1.);gl_FragColor=vec4((w*pow(1.-y,1.5)*.9+vec3(1.)*smoothstep(.34,.12,y)*2.2)*k,1.);}',
      ...TAMBAH,
    });
    this.o = new THREE.Mesh(g, this.mt);
    this.o.frustumCulled = false;
    E.tambah(this.o);
  }
  langkah(t) {
    const um = t - this.t + 1e-6,
      L = this.lama ?? 0.5;
    this.o.visible = um >= 0 && um < L;
    if (!this.o.visible) return;
    const r = acak(Math.floor(um * 15) * 97 + Math.round(this.t * 100)),
      c = titik(this.pusat, t),
      R = (this.R ?? 6) * Math.min(1, 0.45 + um * 7);
    let n = 0;
    const seg = (ax, az, bx, bz, w) => {
      if (n >= this.N) return;
      const dx = bx - ax,
        dz = bz - az,
        l = Math.hypot(dx, dz) || 1,
        nx = (-dz / l) * w,
        nz = (dx / l) * w,
        y = 0.07;
      this.p.set([ax - nx, y, az - nz, ax + nx, y, az + nz, bx - nx, y, bz - nz, bx + nx, y, bz + nz], n++ * 12);
    };
    const jalan = (x, z, a, s, w, d) => {
      const m = Math.round(5 + s * 2.2);
      const l = s / m;
      let b = a;
      for (let i = 0; i < m; i++) {
        b = a + (r() - 0.5) * 1.7;
        const X = x + Math.sin(b) * l,
          Z = z + Math.cos(b) * l;
        seg(x, z, X, Z, w * (1 - (0.6 * i) / m));
        x = X;
        z = Z;
        if (d < 2 && r() < 0.34)
          jalan(x, z, a + (r() < 0.5 ? -1 : 1) * (0.5 + r() * 0.7), s * (0.28 + r() * 0.25), w * 0.55, d + 1);
      }
    };
    for (const a of this.arah)
      jalan(c.x + Math.sin(a) * (this.R0 ?? 1), c.z + Math.cos(a) * (this.R0 ?? 1), a, R, this.tebal ?? 0.09, 0);
    this.o.geometry.setDrawRange(0, n * 6);
    this.o.geometry.attributes.position.needsUpdate = true;
    this.mt.uniforms.k.value = (this.kuat ?? 1.3) * (1 - Math.pow(um / L, 3));
  }
}
// 9. Batu yang meledak menurut jamnya sendiri: bola putih, cakram kuning berisi bongkah, cakram merah, gumpal redup
export class BatuMeledak {
  constructor(E, o) {
    Object.assign(this, o);
    this.L = o.batu.map(
      ([t, x, y, z, R], i) =>
        new Papan(
          E,
          {
            t: t - 0.5,
            lama: 1.35,
            pusat: (u) => {
              const e = u - t + 0.5;
              return V(...(o.asal ?? [x, 0, z]))
                .lerp(V(x, y, z), lembut(0, 0.45, e))
                .add(V(0, 0.25 * e, 0));
            },
            besar: R * 2.6,
            urut: 5,
            seed: i * 1.7 + 0.3,
            maju: 0.1,
          },
          `varying vec2 u;uniform float um,k,seed;uniform vec3 w1,w2,w3;${PATAH}void main(){float f=(um-.5)*30.,r=length(u)*1.3,a=atan(u.y,u.x);float bt=.36+.16*pl(a*1.75+seed*3.+6.)+.05*pl(a*5.+seed);float bongkah=smoothstep(bt,bt-.02,r);vec2 q=u*3.+seed*5.;float sg=vor(q).x;vec3 gl=mix(vec3(.010,.008,.02),vec3(.09,.07,.14),step(.42,sg+.25*u.y));if(f<0.){float p=smoothstep(-7.,0.,f);vec2 v=vor(q*.75+fbm3(q*1.6)*.7);float ur=smoothstep(.14,.02,v.y-v.x)*p;vec3 c=gl+w2*ur*3.+w1*smoothstep(bt-.1,bt,r)*.5*p;gl_FragColor=vec4(c*bongkah,bongkah);return;}
  float tw=(pl(a*3.8+seed)-.5)*.05;if(f<3.){float R=.62+.20*f/3.+tw;float A=smoothstep(R,R-.02,r);vec3 c=mix(w1*2.,vec3(3.),smoothstep(R-.05,R-.12,r));float h=exp(-max(0.,r-R)*9.)*(1.-A)*.6*smoothstep(1.3,.95,r);gl_FragColor=vec4(c*A+w1*h,A);return;}
  if(f<6.){float R=.78+.10*(f-3.)+tw*2.2;float A=smoothstep(R,R-.03,r)*mix(1.,.25+.25*ns(vec2(a*4.,seed)),smoothstep(bt,R,r));vec2 v=vor(q*.8+fbm3(q*1.6)*.7);vec3 c=w1*(1.05-.35*r)+vec3(.5)*smoothstep(.5,0.,abs(r-R+.06)*14.);vec3 kr=mix(w3*.30,w2*1.9,smoothstep(.10,.02,v.y-v.x));c=mix(c,kr,smoothstep(bt+.06,bt+.04,r*.86));gl_FragColor=vec4(c*A,A);return;}
  float z=clamp((f-6.)/18.,0.,1.);float n=fbm(u*2.6+vec2(seed,seed-z*1.4));vec2 v=vor(u*3.2+seed-vec2(0.,z*.8));float R=.95+tw;float ck=smoothstep(R,R-.02,r)*.55*(1.-smoothstep(0.,.45,z));float gp=smoothstep(.10,.16,1.02-r+(.5-v.x)*.42-z*.95+(n-.5)*.4);float ap=fbm(u*3.4+vec2(seed*2.,-z*2.2))+.22*(.5-v.x);vec3 c=mix(w3*.35,w3,smoothstep(.34,.40,ap));c=mix(c,w2*1.1,smoothstep(.47,.52,ap-z*.12));c=mix(c,w2*1.6+w1*.35,smoothstep(.60,.72,ap+.16*(1.-r)-z*.35));vec3 h=w2*ck*1.2;float al=max(gp,ck*.5);gl_FragColor=vec4(mix(h,c*(1.-z*.6),gp),al*(1.-smoothstep(.8,1.,z)));}`,
          { w1: W(o.w1 ?? 0xffe08a), w2: W(o.w2 ?? 0xff4a2a), w3: W(o.w3 ?? 0x6a1420) },
          PRA,
        ),
    );
  }
  langkah(t) {
    for (const l of this.L) l.langkah(t);
  }
}
// 10. Sentuhan: titik satu frame, gumpal putih dua frame, lalu paku hitam bersudut petir menyebar kipas
export class PakuHitam extends Papan {
  constructor(E, o) {
    super(
      E,
      { lama: 0.5, urut: 7, maju: 0.5, ...o },
      `varying vec2 u;uniform float um,x,k,seed;uniform vec3 w,w2;${PATAH}void main(){float f=floor(um*30.+.01),r=length(u),a=atan(u.y,u.x);if(f<1.){float s=exp(-abs(u.y)*90.)*smoothstep(.5,0.,abs(u.x))+exp(-r*26.)*2.;gl_FragColor=vec4((w+vec3(1.))*s,0.);return;}
 float sr=floor(f*.5);vec4 o=vec4(0.);float R=(f<3.?.15+.10*f:.34*exp(-(f-3.)*.28))+(pl(a*4.+f)-.5)*.16+(pl(a*11.+f*3.)-.5)*.07;float A=smoothstep(R,R-.012,r);float h=exp(-max(0.,r-R)*7.)*.55*smoothstep(1.,.6,r)*exp(-max(0.,f-3.)*.3);o=vec4(mix(w*1.6,vec3(3.),smoothstep(R-.02,R-.07,r))*A+w*h,A);
 if(f>=3.){float g=f-3.,pj=g<1.?.85:1.+.03*g;float sut=smoothstep(2.,11.,g);for(int i=0;i<13;i++){float fi=float(i),h1=h11(fi*3.7+seed),h2=h11(fi*9.1+seed);float an=-.35+fi/12.*3.85+(h1-.5)*.30;vec2 d=vec2(cos(an),sin(an));float s=dot(u,d);float L=(.30+.62*h2*h2)*pj;float e=(s-sut*L*.9)/(L*(1.-sut*.9));if(e<0.||e>1.)continue;float zz=(pl(s*8.+fi*5.+sr*3.)-.5)*.135*smoothstep(0.,.25,s);float n=abs(dot(u,vec2(-d.y,d.x))-zz);float l=(.030+.042*h1)*(1.-e)*smoothstep(-.02,.14,s+.03)*(1.-sut*.6);float hit=smoothstep(l,l-.004,n);float tp=smoothstep(l+.009,l,n)*(1.-hit);vec3 cp=mix(w,w2,step(.5,h1));o.rgb=mix(o.rgb,cp*1.5,tp*.85);o.a=max(o.a,tp*.6);vec3 ci=mod(fi,5.)<1.?w2*.16:vec3(.004,.002,.012);o=mix(o,vec4(ci,1.),hit);}}
 gl_FragColor=o*k;}`,
      { w: W(o.warna ?? 0xc070ff), w2: W(o.warna2 ?? 0xff2f50) },
      PRA,
    );
  }
}
// 11. Nyala bercabang: batang putih dengan ranting, naik dari pangkal
export class NyalaCabang extends Papan {
  constructor(E, o) {
    super(
      E,
      { lama: 0.36, ...o },
      `varying vec2 u;uniform float um,x,k,seed;uniform vec3 w;${PATAH}float bt(vec2 p,vec2 a,vec2 d,float L,float l,float sd){vec2 q=p-a;float s=dot(q,d);float e=s/L;if(e<0.||e>1.)return 0.;float n=abs(dot(q,vec2(-d.y,d.x))-(pl(s*9.+sd)-.5)*.10*smoothstep(0.,.1,s));float g=l*(1.-e)*(.7+.6*pl(s*23.+sd));return smoothstep(g,g*.35,n)+.35*exp(-max(0.,n-g)*26.)*(1.-e);}
 void main(){float f=floor(um*30.+.01);float nk=min(1.,.45+f*.22);vec2 p=vec2(u.x,(u.y+1.)*.5);float a=bt(p,vec2(0.),vec2(0.,1.),nk,.075,seed+f*.5);for(int i=0;i<12;i++){float fi=float(i),h=h11(fi*2.3+seed);float y=.05+fi/12.*.80;if(y>nk)break;float s=mod(fi,2.)<1.?-1.:1.;float an=.45+h*.75;vec2 d=vec2(s*sin(an),cos(an));float L=(.75-.45*y)*(.5+.6*h)*nk;vec2 o=vec2((pl(y*9.+seed+f*.5)-.5)*.10,y);a=max(a,bt(p,o,d,L,.040,seed+fi*3.+f*.5));vec2 o2=o+d*L*.45;float an2=an+(h-.5)*1.5-.2;a=max(a,bt(p,o2,vec2(s*sin(an2),cos(an2)),L*.5,.022,seed+fi*7.+f*.5));}
 float ki=smoothstep(x*1.2-.35,x*1.2-.15,fbm3(p*7.+seed)+p.y*.2);vec3 c=w*a*1.1+vec3(1.)*smoothstep(.55,.95,a)*2.4;gl_FragColor=vec4(c*k*ki*step(max(abs(u.x),abs(u.y)),1.),1.);}`,
      { w: W(o.warna ?? 0xff70d0) },
    );
  }
}
// 12. Pita silang: mula-mula seperti asap, dua frame kemudian tajam, selayar penuh
export class PitaSilang extends Papan {
  constructor(E, o) {
    super(
      E,
      { lama: 0.6, ...o },
      `varying vec2 u;uniform float um,x,k,seed;uniform vec3 w,w2;${PATAH}void main(){vec2 p=u*vec2(1.78,1.);float f=um*30.;float tj=smoothstep(1.,3.,f);vec4 o=vec4(0.);for(int i=0;i<4;i++){float fi=float(i);float an=.50+(mod(fi,2.)<1.?0.:.0)+(fi==1.?2.14:fi==2.?3.14:fi==3.?5.28:0.)+(h11(fi+seed)-.5)*.14;vec2 d=vec2(cos(an),sin(an));float s=dot(p,d);if(s<0.)continue;float n=dot(p,vec2(-d.y,d.x))-.10*sin(s*2.2+fi*2.)*s;float pj=min(1.,.25+f*.28)*2.3;float l=(.035+.13*s*(1.-.25*s))*(1.+f*.012)*(1.-x*x*.8);float gg=(fbm3(vec2(s*3.-um*4.,n*6.+fi*7.))-.5)*mix(.30,.02,tj)+(pl(s*6.+fi*9.)-.5)*.035*tj;float e=abs(n)+gg;float a=smoothstep(l,l-mix(.09,.008,tj),e)*smoothstep(pj,pj-.25,s);float sr=fbm3(vec2(s*1.6-um*5.,n*46.+fi*13.));float ki=smoothstep(x*1.15-.25,x*1.15-.05,sr+.15*(1.-abs(n)/l));a*=ki;vec3 c=mix(w2*.55,w,smoothstep(.32,.62,sr));c=mix(c,vec3(2.2),max(smoothstep(l*.70,l*.93,e)*tj,smoothstep(.62,.8,sr)));o=mix(o,vec4(c,1.),a*.94);}
 float r=length(p);o.rgb+=vec3(1.)*exp(-r*7.)*2.*(1.-x);gl_FragColor=o*k;}`,
      { w: W(o.warna ?? 0xffa0e0), w2: W(o.warna2 ?? 0x7a50ff) },
      PRA,
    );
  }
}
// 13. Bola putih padat bertepi warna
export class BolaPutih extends Papan {
  constructor(E, o) {
    super(
      E,
      o,
      `varying vec2 u;uniform float x,k;uniform vec3 w;void main(){float r=length(u)*1.6;float A=smoothstep(1.,.96,r);vec3 c=mix(w*1.4,vec3(3.),smoothstep(1.,.78,r));gl_FragColor=vec4((c*A+w*exp(-max(0.,r-1.)*7.)*.6*smoothstep(1.6,1.2,r)*(1.-A))*k,A*k);}`,
      { w: W(o.warna ?? 0xffa0e0) },
      PRA,
    );
  }
}
// 14. Berkas dari titik ke titik: sempit di pangkal, melebar menjauh; warnanya boleh berganti dalam satu frame
export class Berkas {
  constructor(E, o) {
    Object.assign(this, o);
    this.E = E;
    const g = new THREE.PlaneGeometry(1, 1, 40, 1);
    this.mt = new THREE.ShaderMaterial({
      uniforms: sr({ t: 0, k: 1, w: W(0xffffff), inti: W(0xffffff) }),
      vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}',
      fragmentShader: `varying vec2 u;uniform float t,k;uniform vec3 w,inti;${PATAH}void main(){float y=abs(u.y*2.-1.);float g=fbm3(vec2(u.x*7.-t*14.,u.y*9.));float a=smoothstep(1.,.90,y+(pl(u.x*34.-floor(t*30.)*3.3)-.5)*.14);float c=smoothstep(.62,.40,y+(g-.5)*.3);vec3 r=mix(w*(.55+.9*g),inti*2.6,c)+inti*smoothstep(.80,.88,y)*.7;gl_FragColor=vec4(r*a*k,a*.9*min(1.,k));}`,
      ...PRA,
    });
    this.o = new THREE.Mesh(g, this.mt);
    this.o.frustumCulled = false;
    this.o.renderOrder = 3;
    E.tambah(this.o);
  }
  langkah(t) {
    const um = t - this.t + 1e-6;
    this.o.visible = um >= 0 && um < this.lama;
    if (!this.o.visible) return;
    const A = titik(this.dari, t),
      B = titik(this.ke, t),
      kam = this.E.kam.position,
      g = this.setel(um, t),
      p = this.o.geometry.attributes.position,
      D = B.clone().sub(A).normalize();
    for (let i = 0; i <= 40; i++) {
      const f = Math.pow(i / 40, 2.2),
        q = A.clone().lerp(B, f),
        s = D.clone()
          .cross(kam.clone().sub(q))
          .normalize()
          .multiplyScalar(g.w0 + (g.w1 - g.w0) * f);
      p.setXYZ(i, q.x + s.x, q.y + s.y, q.z + s.z);
      p.setXYZ(i + 41, q.x - s.x, q.y - s.y, q.z - s.z);
    }
    p.needsUpdate = true;
    const U = this.mt.uniforms;
    U.t.value = t;
    U.k.value = g.k ?? 1;
    U.w.value.copy(W(g.w));
    U.inti.value.copy(W(g.inti ?? 0xffffff));
  }
}
// 15. Gumpal yang bernapas: ukurannya dikali fungsi waktu
export class GumpalNapas extends Gumpal {
  constructor(E, o) {
    super(E, o);
    this.uk0 = this.uk.clone();
  }
  langkah(t) {
    this.uk.copy(this.uk0).multiplyScalar(this.napas(t - this.t));
    this.mt.uniforms.uk.value.copy(this.uk);
    super.langkah(t);
  }
}
export const duaNapas = (um) => {
  const f = um * 30;
  return f < 5
    ? 0.35 + 0.65 * lembut(-1, 5, f)
    : f < 12
      ? 1 - 0.42 * lembut(5, 12, f)
      : 0.58 + 0.62 * lembut(12, 15, f) + Math.min(0.12, (f - 12) * 0.004);
};
// 16. Sapuan kristal: bidang rata bersegi yang masuk dari kiri bawah, menutup layar, lalu keluar lewat kanan atas
export class SapuanKristal {
  constructor(E, o) {
    Object.assign(this, o);
    this.mt = new THREE.ShaderMaterial({
      uniforms: sr({ s: 0, asp: E.pg.w / E.pg.h, t: 0 }),
      vertexShader: 'varying vec2 u;void main(){u=uv*2.-1.;gl_Position=vec4(position.xy,0.,1.);}',
      fragmentShader: `varying vec2 u;uniform float s,asp,t;${PATAH}
 float sg(vec2 p,vec2 a,vec2 b){vec2 e=b-a,q=p-a;return length(q-e*clamp(dot(q,e)/dot(e,e),0.,1.));}
 void main(){vec2 p=u*vec2(asp,1.)-vec2(1.,.62)*s;vec2 P[7];P[0]=vec2(2.5,1.5);P[1]=vec2(.7,2.0);P[2]=vec2(-1.9,1.15);P[3]=vec2(-2.9,-.7);P[4]=vec2(-1.7,-1.9);P[5]=vec2(1.0,-1.75);P[6]=vec2(2.7,-.5);vec2 I=vec2(.35,.28);float A=1.;vec3 c=vec3(0.);float rs=9.,tp=9.;
 for(int i=0;i<7;i++){vec2 a=P[i],b=P[i==6?0:i+1];float k=(b.x-a.x)*(p.y-a.y)-(b.y-a.y)*(p.x-a.x);if(k<0.)A=0.;tp=min(tp,sg(p,a,b));rs=min(rs,sg(p,I,a));float k1=(a.x-I.x)*(p.y-I.y)-(a.y-I.y)*(p.x-I.x),k2=(b.x-I.x)*(p.y-I.y)-(b.y-I.y)*(p.x-I.x);if(k1>=0.&&k2<0.){float f=float(i);c=f<1.?vec3(.95,.16,.62):f<2.?vec3(.62,.08,.60):f<3.?vec3(.10,.035,.34):f<4.?vec3(.20,.10,.66):f<5.?vec3(.34,.22,.92):f<6.?vec3(.55,.34,.98):vec3(.98,.46,.74);}}
 if(A<.5)discard;float dl=smoothstep(.16,.18,tp);c=mix(c*1.7+.12,c,dl);float g=sg(p,vec2(-.9,-.7),vec2(.0,-1.2));c+=.5*smoothstep(.012,.004,min(rs,abs(tp-.17)))*vec3(1.,.9,1.)*2.;c+=vec3(1.)*(smoothstep(.030,.006,tp)*2.+smoothstep(.10,.0,rs)*.10+smoothstep(.006,.001,g));vec2 bk=abs(p-vec2(-.55,-.35));c=mix(c,vec3(2.4),step(bk.x*1.3+bk.y*.8,.16));vec2 b2=abs(p-vec2(1.35,.35));c=mix(c,vec3(2.),step(b2.x+b2.y*.7,.07));gl_FragColor=vec4(c,1.);}`,
      ...PRA,
      depthTest: false,
    });
    this.o = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.mt);
    this.o.frustumCulled = false;
    this.o.renderOrder = 70;
    E.tambah(this.o);
  }
  langkah(t) {
    const f = Math.round((t - this.t) * 30);
    this.o.visible = f >= -3 && f < 3;
    if (!this.o.visible) return;
    this.mt.uniforms.s.value = [-2.5, -1.1, -0.25, 0.9, 2.2, 3.6][f + 3];
  }
}
// 17. Cakram kabut pipih yang mengembang: bibirnya lebih terang dari isinya
export class CakramKabut {
  constructor(E, o) {
    Object.assign(this, o);
    this.mt = new THREE.ShaderMaterial({
      uniforms: sr({ um: 0, x: 0, k: 1, seed: o.t, w: W(o.warna ?? 0xffb0e8) }),
      vertexShader:
        'varying vec2 u;void main(){u=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: `varying vec2 u;uniform float um,x,k,seed;uniform vec3 w;${PATAH}void main(){float r=length(u),a=atan(u.y,u.x);float R=.93+(fbm3(vec2(cos(a),sin(a))*4.+seed)-.5)*.10;float f=fbm(vec2(cos(a),sin(a))*(5.+r*3.)+seed+r*2.-um*.8);float bb=smoothstep(R,R-.02,r)*smoothstep(R-.10,R-.03,r);float isi=smoothstep(R,R-.05,r)*smoothstep(.30+x*.4,.62+x*.35,f+r*.12);float pt=smoothstep(x*1.1-.35,x*1.1-.1,fbm3(vec2(cos(a),sin(a))*3.+seed*2.));vec3 c=w*isi*.55+(w*.6+vec3(1.))*bb*(.5+f);float al=max(isi*.45,bb*.8)*pt*k;gl_FragColor=vec4(c*pt*k,al);}`,
      ...PRA,
    });
    const g = new THREE.PlaneGeometry(2, 2).rotateX(-Math.PI / 2);
    this.o = new THREE.Mesh(g, this.mt);
    this.o.frustumCulled = false;
    this.o.renderOrder = 2;
    E.tambah(this.o);
  }
  langkah(t) {
    const um = t - this.t,
      L = this.lama;
    this.o.visible = um >= 0 && um < L;
    if (!this.o.visible) return;
    this.o.position.copy(titik(this.pusat, t));
    this.o.rotation.set(...this.miring);
    this.o.scale.setScalar(this.besar(um));
    const U = this.mt.uniforms;
    U.um.value = um;
    U.x.value = this.robek ? this.robek(um) : um / L;
    U.k.value = (this.kuat ?? 1) * Math.min(1, um * 20) * lembut(L, L - 0.1, um);
  }
}
