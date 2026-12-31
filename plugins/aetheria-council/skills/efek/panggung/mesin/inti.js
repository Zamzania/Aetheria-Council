// Panggung: tiga lapis gambar (dunia, tokoh, efek), pantulan lantai, lalu olah akhir (buram gerak, cahaya melebar, tinta, warna).
import * as THREE from 'three';
export const DUNIA = 0,
  TOKOH = 1,
  EFEK = 2;
export const RISAU = `float h11(float p){p=fract(p*.1031);p*=p+33.33;p*=p+p;return fract(p);}float h21(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}vec2 h22(vec2 p){vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));q+=dot(q,q.yzx+33.33);return fract((q.xx+q.yz)*q.zy);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*ns(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return s;}float fbm3(vec2 p){float a=.5,s=0.;for(int i=0;i<3;i++){s+=a*ns(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return s/.875;}
vec2 vor(vec2 p){vec2 n=floor(p),f=fract(p);float a=9.,b=9.;for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec2 g=vec2(i,j),o=h22(n+g),r=g+o-f;float d=dot(r,r);if(d<a){b=a;a=d;}else if(d<b)b=d;}return vec2(sqrt(a),sqrt(b));}`;
const LAYAR = 'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}';
const OLAH = `varying vec2 u;uniform sampler2D tC,tB,tD;uniform vec2 px;uniform float dekat,jauh,wkt,eks,jenuh,kontras,vin,palang,kilat,tinta,balik,benih,butir,sudutT,ambang,garis,bias,laju;uniform vec3 wKilat,angkat,kali,wTinta,wKertas,wAksen;uniform vec2 pusat;${RISAU}
float lin(float d){float z=d*2.-1.;return 2.*dekat*jauh/(jauh+dekat-z*(jauh-dekat));}float L(vec3 c){return dot(c,vec3(.2126,.7152,.0722));}
float tepi(vec2 p,float r){float c=lin(texture2D(tD,p).r);vec2 e=px*r;float a=lin(texture2D(tD,p+vec2(e.x,0)).r),b=lin(texture2D(tD,p-vec2(e.x,0)).r),d=lin(texture2D(tD,p+vec2(0,e.y)).r),f=lin(texture2D(tD,p-vec2(0,e.y)).r);float k=abs(a+b-2.*c)+abs(d+f-2.*c);return smoothstep(.025,.09,k/max(c,.3)*1.1);}
vec3 pampat(vec3 x){const float a=.62;return mix(x,a+(1.-a)*(1.-exp(-(x-a)/(1.-a))),step(a,x));}
void main(){vec2 p=u;vec3 c=texture2D(tC,p).rgb;vec3 b=texture2D(tB,p).rgb;vec3 h=c+b*bias;h*=eks*(1.+kilat*3.5);h+=wKilat*kilat*.12;
 float lum=L(h);h=mix(vec3(lum),h,jenuh);h=max(h*kali+angkat*(1.-clamp(h,0.,1.)),0.);h=pampat(h);h=mix(vec3(.42),h,kontras);
 float r=length((p-.5)*vec2(1.25,1.));h*=1.-vin*smoothstep(.32,.95,r);
 if(tinta>0.){float al=texture2D(tC,p).a;vec2 q=p-pusat;q.x*=px.y/px.x;float a=atan(q.y,q.x),R=length(q);
  // latar: kertas polos dengan garis laju (memusat atau miring), makin rapat ke tepi
  float s1=fbm3(vec2(a*44.+benih*7.,R*.9-benih*3.));vec2 dq=mat2(cos(sudutT),-sin(sudutT),sin(sudutT),cos(sudutT))*q;float s2=fbm3(vec2(dq.x*1.1+benih,dq.y*42.));float gr=mix(s1,s2,laju);float rp=smoothstep(.12,.95,R)*.17;float kt=1.-smoothstep(.76-rp-.015,.76-rp+.015,gr);
  float dd=lin(texture2D(tD,p).r);float dk=smoothstep(24.,10.,dd);float eb=tepi(p,1.)*garis*dk*.8;kt=mix(kt,1.-kt,step(.45,eb));
  // badan: dua nada, garis tepi berlawanan
  float li=L(c);float kb=smoothstep(ambang-.02,ambang+.02,li+(gr-.5)*.12);float e=tepi(p,1.5)*garis;kb=mix(kb,0.,step(.4,e));float k=mix(kb,kt,step(.5,al));
  // efek terang selalu berlawanan dengan kertas
  float ef=smoothstep(.95,1.25,li+(gr-.5)*.7)*step(.5,al)+smoothstep(2.2,2.8,li)*step(al,.5);k=mix(k,0.,clamp(ef,0.,1.));
  if(balik>.5)k=1.-k;vec3 ti=mix(wTinta,wKertas,k);vec3 cs=c+b*.15;float mr=smoothstep(.35,.7,cs.r-1.5*max(cs.g,cs.b))*step(.5,al);ti=mix(ti,wAksen,clamp(mr*(.35+1.3*step(.4,gr)),0.,1.));h=mix(h,ti,tinta);}
 else if(balik>0.){float li=L(pampat(c));float al=texture2D(tC,p).a;float g=mix(.50,.16,smoothstep(.0,.6,li));g=mix(g*.42,g,step(.5,al));g+=.05*(fbm3(p*vec2(9.,5.))-.5);float e=max(tepi(p,1.),tepi(p,2.)*.7);float te=smoothstep(1.1,2.6,L(c+b*.6));vec3 v=vec3(g)*vec3(.95,.98,1.04);v=mix(v,vec3(1.),max(e*.95,te));v+=b*.35;h=mix(h,min(v,1.),balik);}
 h=mix(h,wKilat,kilat*kilat);h+=(h21(p*vec2(1733.,997.)+fract(wkt)*91.)-.5)*butir;float pb=step(palang,p.y)*step(palang,1.-p.y);h*=pb;
 h=clamp(h,0.,1.);gl_FragColor=vec4(mix(h*12.92,1.055*pow(h,vec3(1./2.4))-.055,step(.0031308,h)),1.);}`;
const BURAM = `varying vec2 u;uniform sampler2D tC,tD;uniform mat4 kini,lalu;uniform float rana,pusar,warnaPisah;uniform vec2 pusat,px;${RISAU}
void main(){vec4 a=texture2D(tC,u);float d=texture2D(tD,u).r;vec4 w=kini*vec4(vec3(u,d)*2.-1.,1.);w/=w.w;vec4 q=lalu*w;vec2 v=(u-(q.xy/q.w*.5+.5))*rana;if(q.w<=0.)v=vec2(0.);v*=mix(.12,1.,a.a);float m=length(v);if(m>.16)v*=.16/m;vec2 r=(u-pusat);v+=r*pusar*smoothstep(.0,.35,length(r));
 vec2 cs=r*warnaPisah*(.25+dot(r,r)*3.);if(dot(v,v)<1e-7&&warnaPisah<1e-5){gl_FragColor=a;return;}
 float j=h21(gl_FragCoord.xy)-.5,j2=h21(gl_FragCoord.yx+17.);vec3 s=vec3(0.),bb=vec3(0.);const int N=10;for(int i=0;i<N;i++){float f=(float(i)+.5+j)/float(N)-.5;vec2 o=v*f;float q3=fract(float(i)*.618034+j2);vec2 p=u-o;vec3 c;c.r=texture2D(tC,clamp(p+cs*(q3/1.5-1.),px,1.-px)).r;c.g=texture2D(tC,clamp(p+cs*((1.+q3)/1.5-1.),px,1.-px)).g;c.b=texture2D(tC,clamp(p+cs*((2.+q3)/1.5-1.),px,1.-px)).b;s+=min(c,vec3(24.));bb+=1.;}gl_FragColor=vec4(s/bb,a.a);}`;
const TURUN = `varying vec2 u;uniform sampler2D t;uniform vec2 px;uniform float awal;void main(){vec3 s=vec3(0.);for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec3 c=min(texture2D(t,u+vec2(x,y)*px*1.15).rgb,vec3(40.));if(awal>.5){float l=max(c.r,max(c.g,c.b));c*=smoothstep(.85,1.6,l);}s+=c*(x==0?2.:1.)*(y==0?2.:1.);}gl_FragColor=vec4(s/16.,1.);}`;
const NAIK = `varying vec2 u;uniform sampler2D t,b;uniform vec2 px;uniform float w;void main(){vec3 s=vec3(0.);for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++)s+=texture2D(b,u+vec2(x,y)*px*.9).rgb*(x==0?2.:1.)*(y==0?2.:1.);gl_FragColor=vec4(texture2D(t,u).rgb+s/16.*w,1.);}`;
const HALUS = `varying vec2 u;uniform sampler2D t;uniform vec2 px;float L(vec3 c){return dot(c,vec3(.299,.587,.114));}void main(){vec3 m=texture2D(t,u).rgb;float a=L(texture2D(t,u+vec2(-1,-1)*px).rgb),b=L(texture2D(t,u+vec2(1,-1)*px).rgb),c=L(texture2D(t,u+vec2(-1,1)*px).rgb),d=L(texture2D(t,u+vec2(1,1)*px).rgb),e=L(m);float mi=min(e,min(min(a,b),min(c,d))),mx=max(e,max(max(a,b),max(c,d)));vec2 g=vec2(-((a+b)-(c+d)),(a+c)-(b+d));float k=max((a+b+c+d)*.03125,.0078);float r=1./(min(abs(g.x),abs(g.y))+k);g=clamp(g*r,-8.,8.)*px;vec3 A=.5*(texture2D(t,u+g*(1./3.-.5)).rgb+texture2D(t,u+g*(2./3.-.5)).rgb);vec3 B=A*.5+.25*(texture2D(t,u-g*.5).rgb+texture2D(t,u+g*.5).rgb);float lb=L(B);gl_FragColor=vec4(lb<mi||lb>mx?A:B,1.);}`;
export class Panggung {
  constructor(w, h, { skala = 1 } = {}) {
    this.w = w;
    this.h = h;
    const R = (this.R = new THREE.WebGLRenderer({
      antialias: false,
      preserveDrawingBuffer: true,
      powerPreference: 'high-performance',
    }));
    R.setSize(w, h);
    R.shadowMap.enabled = true;
    R.shadowMap.type = THREE.PCFShadowMap;
    R.shadowMap.autoUpdate = false;
    R.autoClear = false;
    R.outputColorSpace = THREE.LinearSRGBColorSpace;
    R.toneMapping = THREE.NoToneMapping;
    this.S = new THREE.Scene();
    this.kam = new THREE.PerspectiveCamera(45, w / h, 0.08, 900);
    this.kaca = new THREE.PerspectiveCamera();
    const rt = (a, b, o = {}) =>
      new THREE.WebGLRenderTarget(Math.max(2, Math.round(a)), Math.max(2, Math.round(b)), {
        type: THREE.HalfFloatType,
        depthBuffer: false,
        ...o,
      });
    const W = w * skala,
      H = h * skala;
    this.W = W;
    this.H = H;
    this.a = rt(W, H, { depthBuffer: true });
    this.a.depthTexture = new THREE.DepthTexture(this.a.width, this.a.height, THREE.UnsignedIntType);
    this.b = rt(W, H);
    this.ldr = rt(w, h, { type: THREE.UnsignedByteType });
    this.pantul = rt(W * 0.5, H * 0.5, { depthBuffer: true });
    this.tMat = new THREE.Matrix4();
    this.mip = [];
    for (let i = 1; i <= 6; i++) this.mip.push([rt(W / 2 ** i, H / 2 ** i), rt(W / 2 ** i, H / 2 ** i)]);
    const q = new THREE.PlaneGeometry(2, 2);
    this.lk = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const m = (f, u) =>
      new THREE.ShaderMaterial({
        vertexShader: LAYAR,
        fragmentShader: f,
        uniforms: Object.fromEntries(Object.entries(u).map(([k, v]) => [k, { value: v }])),
        depthTest: false,
        depthWrite: false,
      });
    const v2 = (x, y) => new THREE.Vector2(x, y),
      v3 = (x, y, z) => new THREE.Vector3(x, y, z);
    this.mB = m(BURAM, {
      tC: null,
      tD: null,
      kini: new THREE.Matrix4(),
      lalu: new THREE.Matrix4(),
      rana: 0.5,
      pusar: 0,
      warnaPisah: 0,
      pusat: v2(0.5, 0.5),
      px: v2(1 / W, 1 / H),
    });
    this.mT = m(TURUN, { t: null, px: v2(0, 0), awal: 0 });
    this.mN = m(NAIK, { t: null, b: null, px: v2(0, 0), w: 1 });
    this.mH = m(HALUS, { t: null, px: v2(1 / w, 1 / h) });
    this.mO = m(OLAH, {
      tC: null,
      tB: null,
      tD: null,
      px: v2(1 / w, 1 / h),
      dekat: 0.1,
      jauh: 900,
      wkt: 0,
      eks: 1,
      jenuh: 1.06,
      kontras: 1.05,
      vin: 0.35,
      palang: 0,
      kilat: 0,
      wKilat: v3(1, 1, 1),
      angkat: v3(0, 0, 0),
      kali: v3(1, 1, 1),
      tinta: 0,
      wTinta: v3(0, 0, 0),
      wKertas: v3(1, 1, 1),
      wAksen: v3(0.95, 0.05, 0.08),
      balik: 0,
      benih: 0,
      butir: 0.018,
      pusat: v2(0.5, 0.5),
      sudutT: 0.5,
      ambang: 0.42,
      garis: 1,
      bias: 0.34,
      laju: 0,
    });
    // selubung yang meredupkan dunia tanpa menyentuh tokoh dan efek
    this.mR = new THREE.ShaderMaterial({
      vertexShader: LAYAR,
      fragmentShader: 'uniform vec3 w;uniform float k;varying vec2 u;void main(){gl_FragColor=vec4(w,k);}',
      uniforms: { w: { value: v3(0, 0, 0) }, k: { value: 0 } },
      transparent: true,
      depthTest: false,
      depthWrite: false,
      blending: THREE.CustomBlending,
      blendSrc: THREE.SrcAlphaFactor,
      blendDst: THREE.OneMinusSrcAlphaFactor,
      blendSrcAlpha: THREE.ZeroFactor,
      blendDstAlpha: THREE.ZeroFactor,
    });
    this.mR.fragmentShader = 'uniform vec3 w;uniform float k;varying vec2 u;void main(){gl_FragColor=vec4(w,k);}';
    this.qs = new THREE.Scene();
    this.qm = new THREE.Mesh(q, this.mB);
    this.qm.frustumCulled = false;
    this.qs.add(this.qm);
    this.VP = new THREE.Matrix4();
    this.lalu = null;
    this.setel = { redup: 0, wRedup: [0, 0, 0], pantul: true, rana: 0.55 };
    this.asal = {};
    for (const [k, u] of Object.entries(this.mO.uniforms)) this.asal[k] = u.value?.clone ? u.value.clone() : u.value;
  }
  // kembalikan semua setelan layar ke awal, lalu timpa dengan yang diberi adegan
  atur(o) {
    const U = this.mO.uniforms;
    for (const k of [
      'eks',
      'jenuh',
      'kontras',
      'vin',
      'palang',
      'kilat',
      'tinta',
      'balik',
      'benih',
      'butir',
      'sudutT',
      'ambang',
      'garis',
      'bias',
      'laju',
    ])
      U[k].value = o[k] ?? this.asal[k];
    for (const k of ['wKilat', 'angkat', 'kali', 'wTinta', 'wKertas', 'wAksen'])
      o[k] ? U[k].value.set(...o[k]) : U[k].value.copy(this.asal[k]);
    const p = o.pusat ?? [0.5, 0.5];
    U.pusat.value.set(...p);
    this.mB.uniforms.pusat.value.set(...p);
    this.mB.uniforms.pusar.value = o.pusar ?? 0;
    this.mB.uniforms.warnaPisah.value = o.pisah ?? 0.004;
    this.mB.uniforms.rana.value = o.rana ?? 0.55;
    this.setel.redup = o.redup ?? 0;
    this.setel.wRedup = o.wRedup ?? [0, 0, 0];
    this.setel.pantul = o.pantul ?? true;
  }
  layar(v) {
    const w = v.clone().project(this.kam);
    return [w.x * 0.5 + 0.5, w.y * 0.5 + 0.5, w.z];
  }
  _q(m, ke) {
    this.qm.material = m;
    this.R.setRenderTarget(ke);
    this.R.render(this.qs, this.lk);
  }
  potong() {
    this.lalu = null;
  }
  gambar(t) {
    const { R, S, kam } = this,
      k = this.setel;
    kam.updateMatrixWorld();
    kam.matrixWorldInverse.copy(kam.matrixWorld).invert();
    R.shadowMap.needsUpdate = true;
    // pantulan: kamera dicerminkan ke bawah lantai
    const c = this.kaca;
    const p = kam.position,
      d = new THREE.Vector3(0, 0, -1).applyQuaternion(kam.quaternion),
      u = new THREE.Vector3(0, 1, 0).applyQuaternion(kam.quaternion);
    c.position.set(p.x, -p.y, p.z);
    c.up.set(-u.x, u.y, -u.z);
    c.up.set(u.x, -u.y, u.z).negate();
    c.lookAt(p.x + d.x, -(p.y + d.y), p.z + d.z);
    c.projectionMatrix.copy(kam.projectionMatrix);
    c.projectionMatrixInverse.copy(kam.projectionMatrixInverse);
    c.updateMatrixWorld();
    c.matrixWorldInverse.copy(c.matrixWorld).invert();
    this.tMat
      .set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1)
      .multiply(c.projectionMatrix)
      .multiply(c.matrixWorldInverse);
    const lt = this.lantai,
      lv = lt?.visible;
    if (lt) lt.visible = false;
    c.layers.enableAll();
    const vp = this.pantul.viewport;
    k.pantul ? vp.set(0, 0, this.pantul.width, this.pantul.height) : vp.set(0, 0, 2, 2);
    R.setRenderTarget(this.pantul);
    R.setClearColor(0, 1);
    R.clear();
    R.render(S, c);
    if (lt) lt.visible = lv;
    R.setRenderTarget(this.a);
    R.clear();
    kam.layers.set(DUNIA);
    R.render(S, kam);
    this.mR.uniforms.k.value = k.redup;
    this.mR.uniforms.w.value.set(...k.wRedup);
    this.mR.blendDstAlpha = THREE.OneFactor;
    this._q(this.mR, this.a);
    kam.layers.set(TOKOH);
    R.render(S, kam);
    kam.layers.set(EFEK);
    R.render(S, kam);
    this.VP.multiplyMatrices(kam.projectionMatrix, kam.matrixWorldInverse);
    const B = this.mB.uniforms;
    B.tC.value = this.a.texture;
    B.tD.value = this.a.depthTexture;
    B.kini.value.copy(this.VP).invert();
    B.lalu.value.copy(this.lalu || this.VP);
    this.lalu = (this.lalu || new THREE.Matrix4()).copy(this.VP);
    this._q(this.mB, this.b);
    let s = this.b;
    this.mip.forEach(([x], i) => {
      const U = this.mT.uniforms;
      U.t.value = s.texture;
      U.px.value.set(1 / s.width, 1 / s.height);
      U.awal.value = i === 0 ? 1 : 0;
      this._q(this.mT, x);
      s = x;
    });
    const bb = [0.0, 0.55, 0.7, 0.85, 1, 1];
    for (let i = this.mip.length - 2; i >= 0; i--) {
      const U = this.mN.uniforms;
      U.t.value = this.mip[i][0].texture;
      const bw = i === this.mip.length - 2 ? this.mip[i + 1][0] : this.mip[i + 1][1];
      U.b.value = bw.texture;
      U.px.value.set(1 / bw.width, 1 / bw.height);
      U.w.value = bb[i + 1];
      this._q(this.mN, this.mip[i][1]);
    }
    const O = this.mO.uniforms;
    O.tC.value = this.b.texture;
    O.tB.value = this.mip[0][1].texture;
    O.tD.value = this.a.depthTexture;
    O.dekat.value = kam.near;
    O.jauh.value = kam.far;
    O.wkt.value = t;
    this._q(this.mO, this.ldr);
    this.mH.uniforms.t.value = this.ldr.texture;
    this._q(this.mH, null);
  }
}
// bahan tokoh menulis alfa 0, supaya buram gerak kamera tidak ikut mengaburkan badan
export function lapisTokoh(o) {
  o.traverse((m) => {
    m.layers.set(TOKOH);
    if (!m.isMesh) return;
    for (const x of Array.isArray(m.material) ? m.material : [m.material]) {
      const tr = x.transparent;
      x.blending = THREE.CustomBlending;
      x.blendSrc = tr ? THREE.SrcAlphaFactor : THREE.OneFactor;
      x.blendDst = tr ? THREE.OneMinusSrcAlphaFactor : THREE.ZeroFactor;
      x.blendSrcAlpha = THREE.ZeroFactor;
      x.blendDstAlpha = THREE.ZeroFactor;
    }
  });
}
export function lapisLampu(o) {
  o.layers.enableAll();
  return o;
}
