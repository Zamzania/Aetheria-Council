// Benda raksasa untuk dunia yang berganti: planet, cakram galaksi, hujan meteor, kristal, sosok penjaga, dan gerbang cincin.
import * as THREE from 'three';
import { RISAU, EFEK, lapisTokoh } from './inti.js';
import { acak, lembut } from './efek.js';
import { derau3 } from './megah.js';
import { ukiran, busur } from './hiasan.js';
import { bahanKain } from './tokoh.js';
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z),
  jepit = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)),
  W = (h) => {
    const c = new THREE.Color(h);
    return new THREE.Vector3(c.r, c.g, c.b);
  },
  sr = (o) => Object.fromEntries(Object.entries(o).map(([k, x]) => [k, { value: x }]));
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
const titik = (p, t) => {
  const q = typeof p === 'function' ? p(t) : p;
  return q.isVector3 ? q : V(...q);
};
// 1. Planet: gelap di sisi malam, tepi atmosfernya menyala, dan bisa retak dari dalam
export class Planet {
  constructor(E, o) {
    Object.assign(this, o);
    this.u = sr({
      N: derau3(),
      t: 0,
      L: V(...(o.surya ?? [0.6, 0.4, -0.6])).normalize(),
      w1: W(o.w1 ?? 0x2a1f5c),
      w2: W(o.w2 ?? 0x9a5fd0),
      w3: W(o.w3 ?? 0xffc7e8),
      wT: W(o.tepi ?? 0xff8fd8),
      wR: W(o.wRetak ?? 0xffe0b0),
      sab: o.sabuk ?? 0.6,
      seed: o.seed ?? 1.3,
      retak: 0,
      k: 1,
      kabut: o.kabut ?? 0,
      wK: W(o.wKabut ?? 0x2a1450),
    });
    this.o = new THREE.Mesh(
      new THREE.SphereGeometry(1, 72, 48),
      new THREE.ShaderMaterial({
        uniforms: this.u,
        vertexShader:
          'varying vec3 q,n,wp;void main(){q=position;n=normalize(mat3(modelMatrix)*normal);vec4 w=modelMatrix*vec4(position,1.);wp=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}',
        fragmentShader: `varying vec3 q,n,wp;uniform highp sampler3D N;uniform float t,sab,seed,retak,k,kabut;uniform vec3 L,w1,w2,w3,wT,wR,wK;void main(){vec3 d=normalize(q),nn=normalize(n),v=normalize(cameraPosition-wp);vec4 a=texture(N,d*.55+seed);vec4 b=texture(N,d*1.7+seed*2.);float y=d.y*3.2+(a.r-.5)*1.7+(b.g-.5)*.35;float ga=.5+.5*sin(y*4.2+seed*9.);float f=mix(a.r*.65+b.r*.35,ga*.7+b.g*.3,sab);vec3 c=mix(w1,w2,smoothstep(.30,.62,f));c=mix(c,w3,smoothstep(.66,.86,f));float kw=smoothstep(.55,.9,b.b)*(1.-sab);c*=1.-kw*.45;float nl=dot(nn,L)+(b.r-.5)*.16;float s=smoothstep(-.08,.42,nl);c*=.045+1.15*s;float tp=pow(1.-max(0.,dot(nn,v)),3.2);c+=wT*tp*(.25+1.9*smoothstep(-.35,.5,dot(nn,L)));if(retak>0.){vec4 e=texture(N,d*.9-seed);float ur=smoothstep(.90-.35*retak,.99,e.a+(b.a-.5)*.22);float ls=smoothstep(.62-.5*retak,.98,e.a);c+=wR*(ur*5.+ls*.7*retak)*smoothstep(0.,.25,retak);}c=mix(c,wK,kabut);gl_FragColor=vec4(c*k,1.);}`,
      }),
    );
    this.o.castShadow = false;
    E.pg.S.add(this.o);
    if (o.cincin) {
      this.c = new THREE.Mesh(
        new THREE.RingGeometry(1.35, 2.3, 96, 1),
        new THREE.ShaderMaterial({
          ...TAMBAH,
          uniforms: { w: { value: W(o.w3 ?? 0xffc7e8) }, k: { value: o.cincin } },
          vertexShader:
            'varying vec3 q;void main(){q=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
          fragmentShader: `varying vec3 q;uniform vec3 w;uniform float k;${RISAU}void main(){float r=length(q.xy);float g=ns(vec2(r*42.,1.))*.6+ns(vec2(r*11.,4.))*.6;float a=smoothstep(1.35,1.45,r)*smoothstep(2.3,2.1,r)*smoothstep(.3,.8,g);gl_FragColor=vec4(w*a*k,1.);}`,
        }),
      );
      this.c.rotation.set(1.25, 0.25, 0);
      this.o.add(this.c);
    }
  }
  langkah(t) {
    const um = t - this.t;
    this.o.visible = um >= 0 && um < (this.lama ?? 99);
    if (!this.o.visible) return;
    this.o.position.copy(titik(this.pusat, t));
    this.o.scale.setScalar((this.R ?? 5) * (this.besar ? this.besar(um) : 1));
    this.o.rotation.set(0.2, (this.putar ?? 0.12) * um + (this.awalP ?? 0), this.miring ?? 0.3);
    this.u.t.value = um;
    this.u.retak.value = this.retak ? this.retak(um) : 0;
    this.u.k.value = this.kuat ? this.kuat(um) : 1;
  }
}
// 2. Cakram galaksi: ribuan keping kaca yang mengorbit, inti putih panas, tepi biru
export class Cakram {
  constructor(E, o) {
    Object.assign(this, o);
    const n = o.n ?? 2600,
      r = acak(o.seed ?? 17);
    const g = new THREE.InstancedBufferGeometry(),
      q = new THREE.TetrahedronGeometry(0.5, 0);
    g.attributes = { ...q.attributes };
    const a = new Float32Array(n * 4),
      b = new Float32Array(n * 4);
    for (let i = 0; i < n; i++) {
      const u = Math.pow(r(), 0.72),
        R = 0.1 + u * 0.92,
        ln = Math.floor(r() * (o.lengan ?? 3)),
        sp = (ln / (o.lengan ?? 3)) * 6.283 + R * (o.pilin ?? 4.4) + (r() + r() - 1) * 0.85 * (1.1 - R * 0.55);
      a.set([R, sp, (r() + r() - 1) * 0.06 * (1.3 - R), 0.25 + Math.pow(r(), 4) * 2.2], i * 4);
      b.set([r() * 2 - 1, r() * 2 - 1, r() * 2 - 1, r()], i * 4);
    }
    g.setAttribute('a', new THREE.InstancedBufferAttribute(a, 4));
    g.setAttribute('b', new THREE.InstancedBufferAttribute(b, 4));
    g.instanceCount = n;
    this.u = sr({
      t: 0,
      k: 1,
      buka: 0,
      uk: o.keping ?? 0.02,
      w1: W(o.w1 ?? 0xfff2ff),
      w2: W(o.w2 ?? 0xff6fc8),
      w3: W(o.w3 ?? 0x4a6bff),
      kum: 0,
    });
    this.G = new THREE.Group();
    E.pg.S.add(this.G);
    const m = new THREE.ShaderMaterial({
      uniforms: this.u,
      transparent: true,
      depthWrite: true,
      vertexShader: `attribute vec4 a,b;uniform float t,buka,uk,kum;varying vec3 vq;varying float R,s;mat3 rot(vec3 x,float g){float c=cos(g),z=sin(g),o=1.-c;return mat3(o*x.x*x.x+c,o*x.x*x.y-x.z*z,o*x.z*x.x+x.y*z,o*x.x*x.y+x.z*z,o*x.y*x.y+c,o*x.y*x.z-x.x*z,o*x.z*x.x-x.y*z,o*x.y*x.z+x.x*z,o*x.z*x.z+c);}void main(){float bk=smoothstep(a.x*.75,a.x*.75+.25,buka);R=a.x;float an=a.y+t*.42/(.28+a.x)-(1.-bk)*2.2;float rr=a.x*mix(.05,1.,bk)*(1.-kum);vec3 p=vec3(cos(an)*rr,a.z*(1.-kum)+sin(t*1.3+b.w*30.)*.006,sin(an)*rr);vec3 l=rot(normalize(b.xyz+.001),t*(1.+b.w*2.)+b.w*20.)*(position*vec3(1.,.35,1.6))*uk*a.w*bk;vec4 w=modelMatrix*vec4(p+l,1.);vq=w.xyz;s=b.w;gl_Position=projectionMatrix*viewMatrix*w;}`,
      fragmentShader: `varying vec3 vq;varying float R,s;uniform vec3 w1,w2,w3;uniform float k,t;void main(){vec3 n=normalize(cross(dFdx(vq),dFdy(vq)));vec3 v=normalize(cameraPosition-vq);float f=pow(abs(dot(n,v)),2.);float kl=pow(max(0.,abs(dot(reflect(-v,n),normalize(vec3(.4,.8,.3))))),18.);vec3 c=mix(w1*1.8,w2,smoothstep(.10,.42,R+s*.1));c=mix(c,w3,smoothstep(.45,.95,R+s*.12-.06));c*=.35+f*1.1;c+=vec3(1.6)*kl;gl_FragColor=vec4(c*k,1.);}`,
    });
    this.o = new THREE.Mesh(g, m);
    this.o.frustumCulled = false;
    this.G.add(this.o);
    this.kb = new THREE.Mesh(
      new THREE.PlaneGeometry(2.3, 2.3).rotateX(-Math.PI / 2),
      new THREE.ShaderMaterial({
        ...TAMBAH,
        uniforms: this.u,
        vertexShader:
          'varying vec2 q;void main(){q=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
        fragmentShader: `varying vec2 q;uniform float t,k,buka,kum;uniform vec3 w1,w2,w3;${RISAU}void main(){float r=length(q),a=atan(q.y,q.x);float sp=a-t*.30-r*4.4;float l=.5+.5*cos(sp*3.);float f=fbm(vec2(cos(sp),sin(sp))*2.2+r*3.);float g=exp(-r*r*34.)*2.6+exp(-r*4.2)*(.25+.75*l*l)*smoothstep(.25,.8,f)*1.3;g*=smoothstep(1.1,.5,r)*smoothstep(r*.8,r*.8+.3,buka);vec3 c=mix(w1,w2,smoothstep(.03,.28,r));c=mix(c,w3,smoothstep(.3,.8,r));gl_FragColor=vec4(c*g*k*(1.-kum*.6),1.);}`,
      }),
    );
    this.kb.frustumCulled = false;
    this.kb.layers.set(EFEK);
    this.G.add(this.kb);
  }
  langkah(t) {
    const um = t - this.t;
    this.G.visible = um >= 0 && um < (this.lama ?? 99);
    if (!this.G.visible) return;
    this.G.position.copy(titik(this.pusat, t));
    this.G.scale.setScalar(this.R ?? 10);
    this.G.rotation.set(...(this.miring ?? [0.35, 0, 0.12]));
    this.u.t.value = um * (this.laju ?? 1);
    this.u.buka.value = jepit(um / (this.masuk ?? 0.8)) * 1.25;
    this.u.kum.value = this.kumpul ? this.kumpul(um) : 0;
    this.u.k.value = this.kuat ? this.kuat(um) : 1;
  }
}
// 3. Meteor: garis api yang menuju satu titik; tiap garis punya waktu lahirnya sendiri
export class Meteor {
  constructor(E, o) {
    Object.assign(this, o);
    const n = o.n ?? 70,
      r = acak(o.seed ?? 29);
    const g = new THREE.InstancedBufferGeometry(),
      q = new THREE.PlaneGeometry(1, 1, 1, 1);
    g.index = q.index;
    g.attributes = { ...q.attributes };
    const p = new Float32Array(n * 3),
      e = new Float32Array(n * 3),
      a = new Float32Array(n * 4);
    const S = o.dari ?? { x: [-60, 60], y: [26, 52], z: [20, 60] },
      T = o.ke ?? { x: [-14, 14], y: [0, 4], z: [-10, 10] };
    const p1 = (k) => k[0] + (k[1] - k[0]) * r();
    for (let i = 0; i < n; i++) {
      p.set([p1(S.x), p1(S.y), p1(S.z)], i * 3);
      e.set([p1(T.x), p1(T.y), p1(T.z)], i * 3);
      a.set(
        [
          (o.sebar ?? 1.4) * Math.pow(i / n, 0.8) + r() * 0.06,
          (o.tempuh ?? 0.55) * (0.8 + r() * 0.5),
          (o.tebal ?? 0.5) * (0.4 + Math.pow(r(), 2) * 1.6),
          r(),
        ],
        i * 4,
      );
    }
    g.setAttribute('p0', new THREE.InstancedBufferAttribute(p, 3));
    g.setAttribute('p1', new THREE.InstancedBufferAttribute(e, 3));
    g.setAttribute('a', new THREE.InstancedBufferAttribute(a, 4));
    g.instanceCount = n;
    this.u = sr({ t: 0, k: o.kuat ?? 1.6, pj: o.pj ?? 0.42, w1: W(o.warna ?? 0xff7fd0), w2: W(o.warna2 ?? 0x6a5bff) });
    this.o = new THREE.Mesh(
      g,
      new THREE.ShaderMaterial({
        ...TAMBAH,
        uniforms: this.u,
        vertexShader:
          'attribute vec3 p0,p1;attribute vec4 a;uniform float t,pj;varying vec2 u;varying float b,x;void main(){float um=(t-a.x)/a.y;u=uv;b=a.w;x=um;if(um<=0.||um>=1.+pj){gl_Position=vec4(2.,2.,2.,1.);return;}float h=min(um,1.),e=max(0.,um-pj);h=h*h*.55+h*.45;e=e*e*.55+e*.45;vec3 A=mix(p0,p1,e),B=mix(p0,p1,h);vec4 ca=viewMatrix*vec4(A,1.),cb=viewMatrix*vec4(B,1.);vec2 d=normalize((cb.xy/-cb.z-ca.xy/-ca.z)+1e-5);vec4 c=mix(ca,cb,uv.x);c.xy+=vec2(-d.y,d.x)*(uv.y-.5)*a.z*(.35+.65*uv.x)+d*step(.5,uv.x)*a.z*.5;gl_Position=projectionMatrix*c;}',
        fragmentShader: `varying vec2 u;varying float b,x;uniform float t,k;uniform vec3 w1,w2;${RISAU}void main(){float y=abs(u.y*2.-1.);float g=fbm3(vec2(u.x*6.-t*9.+b*40.,u.y*4.+b*7.));float a=pow(u.x,1.6)*smoothstep(1.,.1,y+(1.-u.x)*.4*g);float i=smoothstep(.45,.0,y)*pow(u.x,3.);float kp=exp(-length((u-vec2(.97,.5))*vec2(16.,3.4))*2.2);vec3 c=mix(w2,w1,u.x)*a*(.5+g)+vec3(1.,.95,.9)*(i*1.6+kp*3.);gl_FragColor=vec4(c*k,1.);}`,
      }),
    );
    this.o.frustumCulled = false;
    E.tambah(this.o);
  }
  langkah(t) {
    const um = t - this.t;
    this.o.visible = um >= 0 && um < (this.lama ?? 3);
    this.u.t.value = um;
  }
}
// 4. Kristal raksasa: prisma enam sisi yang tumbuh dari satu titik, ujungnya terang, pangkalnya gelap
export class KristalBesar {
  constructor(E, o) {
    Object.assign(this, o);
    const n = o.n ?? 26,
      r = acak(o.seed ?? 41);
    // prisma dengan sisi lebar dan sempit berselang; sisi.x jarak dari tengah sisi, sisi.y setengah lebar, sisi.z nomor sisi: dari situ bingkai tepinya dihitung
    const G = new THREE.BufferGeometry();
    {
      const sd = [0, 78, 118, 180, 262, 300, 360].map((x) => (x * Math.PI) / 180),
        P = [],
        S = [],
        puncak = [0.17, 1.46, -0.1],
        tt = (a, R, y) => [Math.sin(a) * R, y, Math.cos(a) * R];
      for (let i = 0; i < 6; i++) {
        const a = sd[i],
          b = sd[i + 1],
          h = Math.sin((b - a) / 2),
          b0 = h * 0.5,
          b1 = h * 0.4,
          ba = 0.9 + 0.17 * Math.sin(i * 2.3),
          bb = 0.9 + 0.17 * Math.sin(((i + 1) % 6) * 2.3);
        P.push(
          ...tt(a, 0.5, 0),
          ...tt(b, 0.5, 0),
          ...tt(b, 0.4, bb),
          ...tt(a, 0.5, 0),
          ...tt(b, 0.4, bb),
          ...tt(a, 0.4, ba),
          ...tt(a, 0.4, ba),
          ...tt(b, 0.4, bb),
          ...puncak,
        );
        S.push(
          -b0,
          b0,
          i,
          b0,
          b0,
          i,
          b1,
          b1,
          i,
          -b0,
          b0,
          i,
          b1,
          b1,
          i,
          -b1,
          b1,
          i,
          -b1,
          b1,
          i + 6,
          b1,
          b1,
          i + 6,
          0,
          0,
          i + 6,
        );
      }
      G.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
      G.setAttribute('sisi', new THREE.Float32BufferAttribute(S, 3));
      G.computeVertexNormals();
    }
    const sapu = [...(o.sapu ?? [0.5, 0.9, 1.3])];
    while (sapu.length < 4) sapu.push(99);
    this.u = sr({
      t: 0,
      k: 1,
      pijar: 0,
      w1: W(o.w1 ?? 0x14052e),
      w2: W(o.w2 ?? 0xff4fb0),
      w3: W(o.w3 ?? 0xffe6f6),
      w4: W(o.w4 ?? 0x7a4dff),
      jd: new THREE.Vector4(...sapu),
      L: V(...(o.cahaya ?? [-0.4, 0.8, -0.5])).normalize(),
    });
    this.o = new THREE.InstancedMesh(
      G,
      new THREE.ShaderMaterial({
        uniforms: this.u,
        vertexShader:
          'attribute vec3 sisi;varying vec3 n,wp,q,s;varying float ac;void main(){q=position;s=sisi;ac=fract(sin(dot(instanceMatrix[1].xyz,vec3(12.7,31.1,7.3)))*437.5);mat4 m=modelMatrix*instanceMatrix;n=normalize(mat3(m)*(normal/vec3(dot(instanceMatrix[0].xyz,instanceMatrix[0].xyz),dot(instanceMatrix[1].xyz,instanceMatrix[1].xyz),dot(instanceMatrix[2].xyz,instanceMatrix[2].xyz))));vec4 w=m*vec4(position,1.);wp=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}',
        fragmentShader: `varying vec3 n,wp,q,s;varying float ac;uniform float t,k,pijar;uniform vec4 jd;uniform vec3 w1,w2,w3,w4,L;${RISAU}void main(){vec3 nn=normalize(n),v=normalize(cameraPosition-wp);float y=q.y/1.42,id=floor(s.z+.5),hb=h11(id*3.1+ac*17.);float d=s.y-abs(s.x);
 // bingkai: rantai bidang kecil, tiap bidang satu warna rata
  float ty=y*7.+sign(s.x)*1.7+id*2.3+ac*5.;float sg=floor(ty+d*6.*(h11(floor(ty)+id)-.5));float hs=h11(sg*1.7+id*5.+ac*9.);float tb=.040+.034*h11(sg+id);float bk=step(d,tb);
  float nl=max(0.,dot(nn,L));vec3 rim=hs<.46?w2:hs<.70?mix(w2,w4,.75):hs<.92?mix(w2,w3,.6):w3;rim*=.45+.75*nl+.5*hs;
 // tengah: bening gelap, segi dalam samar, bergeser menurut arah pandang
  vec3 rf=refract(-v,nn,.7);vec2 c0=vec2(s.x*4.6+id*3.,y*5.)+rf.xy*.5;vec2 e=h22(floor(vec2(c0.x+c0.y*.6,c0.y-c0.x*.5)));float sel=e.x;vec3 dal=w1*(.55+1.5*nl+.5*hb)+w4*.10*smoothstep(.9,.1,y);dal+=mix(w4,w2,.35)*(.02+.07*step(.70,sel));
  float pita=0.,sisa=0.;float yb=y+s.x*.55;for(int i=0;i<4;i++){float x=(t-jd[i]-ac*.10)/.30;if(x<0.||x>2.)continue;float Y=1.12-x*1.35;pita=max(pita,step(abs(yb-Y),.075));sisa=max(sisa,step(Y,yb)*exp(-(yb-Y)*6.));}
  dal+=mix(w4,w2,e.y)*(.15+sel*sel)*sisa*1.1;dal+=pijar*mix(w2,w3,sel*sel)*(.10+.95*sel*sel);
  vec3 c=mix(dal,rim,bk);c=mix(c,w3*1.7,step(d,.011));c=mix(c,w3*1.9,pita*(1.-bk*.4));if(id>5.5)c=mix(c,rim,.18+.22*hb);c+=rim*pijar*.8;c+=w2*exp(-q.y*5.)*.35;gl_FragColor=vec4(c*k,1.);}`,
      }),
      n,
    );
    this.o.frustumCulled = false;
    E.pg.S.add(this.o);
    this.d = [];
    const S = o.sudut ?? 1.05;
    for (let i = 0; i < n; i++) {
      const a = r() * 6.283,
        c = Math.pow(r(), 0.6) * S,
        pj = (o.pj ?? 9) * (0.35 + 0.65 * Math.pow(r(), 0.8)) * (1.15 - c * 0.45);
      this.d.push({
        q: new THREE.Quaternion()
          .setFromUnitVectors(
            V(0, 1, 0),
            ((q) => {
              if (o.depan !== undefined && q.z > o.depan) q.z = o.depan - (q.z - o.depan) * 0.8;
              return q.normalize();
            })(V(Math.sin(c) * Math.cos(a), Math.cos(c), Math.sin(c) * Math.sin(a))),
          )
          .multiply(new THREE.Quaternion().setFromAxisAngle(V(0, 1, 0), r() * 6)),
        p: V(Math.cos(a) * c * (o.R ?? 2), -0.3, Math.min(o.depan ?? 99, Math.sin(a) * c) * (o.R ?? 2)),
        l: pj,
        w: pj * (o.gemuk ?? 1) * (0.15 + r() * 0.13),
        t: (i / n) * (o.jeda ?? 0.5),
      });
    }
    this.M = new THREE.Matrix4();
  }
  langkah(t) {
    const um = t - this.t;
    this.o.visible = um >= 0 && um < (this.lama ?? 3);
    if (!this.o.visible) return;
    const c = titik(this.pusat, t);
    this.d.forEach((d, i) => {
      const u = um - d.t;
      const k =
        u <= 0
          ? 0
          : u < 0.13
            ? 1.16 * (1 - Math.pow(1 - u / 0.13, 3))
            : 1 + 0.16 * Math.exp(-(u - 0.13) * 10) * Math.cos((u - 0.13) * 22);
      this.M.compose(c.clone().add(d.p), d.q, V(d.w * (0.4 + 0.6 * k), Math.max(1e-4, d.l * k), d.w * (0.4 + 0.6 * k)));
      this.o.setMatrixAt(i, this.M);
    });
    this.o.instanceMatrix.needsUpdate = true;
    this.u.t.value = um;
    this.u.pijar.value = this.pijar ? this.pijar(um) : 0.15;
  }
}
// 5. Gerbang cincin: cincin logam berukir yang datang sepotong demi sepotong, satu cincin per ketukan
export class Gerbang {
  constructor(E, o) {
    Object.assign(this, o);
    this.G = new THREE.Group();
    E.pg.S.add(this.G);
    const r = acak(o.seed ?? 3);
    this.L = [];
    for (const [c, [a, b, n, gigi, td, lj, lb, z, rm]] of (
      o.cincin ?? [
        [5.2, 6.5, 12, 0.34, 0.34, 0.1, 2, 0, 0],
        [3.7, 4.8, 10, 0, 0.22, -0.22, 0, 0.25, 1],
        [7.4, 8.1, 16, 0.22, 0.2, -0.07, 1, -0.3, 0],
        [9.2, 10.8, 14, 0.5, 0.3, 0.05, 2, -0.7, 0],
      ]
    ).entries()) {
      const cc = new THREE.Group();
      cc.position.z = z;
      this.G.add(cc);
      for (let i = 0; i < n; i++) {
        const u = 6.2832 / n,
          am = (i + 0.5) * u;
        const m = new THREE.Mesh(
          busur(a, b, i * u + 0.02, (i + 1) * u - 0.02, gigi, td, lb),
          ukiran(a, b, am, u / 2 - 0.02, o.warna?.[c % o.warna.length] ?? 0x9fd0ff, rm),
        );
        const f = am + (r() - 0.5) * 0.8;
        cc.add(m);
        this.L.push({
          m,
          cc,
          lj,
          c,
          t: (o.jadwal?.[c] ?? c * 0.4) + (i / n) * 0.26,
          dari: V(Math.cos(f) * (14 + r() * 12), Math.sin(f) * (14 + r() * 12), -10 - r() * 16),
          ax: V(r() - 0.5, r() - 0.5, r() - 0.5).normalize(),
        });
      }
    }
  }
  langkah(t) {
    const um = t - this.t;
    this.G.visible = um >= 0 && um < (this.lama ?? 9);
    if (!this.G.visible) return;
    this.G.position.copy(titik(this.pusat, t));
    this.G.scale.setScalar(this.R ?? 1);
    if (this.hadap)
      this.G.lookAt(
        titik(this.pusat, t)
          .clone()
          .add(V(...this.hadap)),
      );
    for (const p of this.L) {
      const x = (um - p.t) / 0.3;
      p.m.visible = x > 0;
      p.cc.rotation.z = p.lj * um * (1 + (this.pusing ? this.pusing(um) : 0));
      const e = 1 - Math.pow(1 - jepit(x), 3);
      p.m.position.copy(p.dari).multiplyScalar(1 - e);
      p.m.quaternion.setFromAxisAngle(p.ax, (1 - e) * 3.2);
      const u = p.m.material.userData.u;
      u.panas.value = (x > 1 ? 1.8 * Math.exp(-(x - 1) * 1.6) : 0) + (this.panas ? this.panas(um) : 0);
      u.nyala.value = 0.3 + 0.9 * lembut(0.8, 1.5, x);
    }
  }
}
// 6. Raksasa: penjaga langit. Badannya berisi malam berbintang, yang terbaca hanya tepi, ukiran, dan matanya.
const F_KOSMIK = `varying vec3 nV,vV,wq,oq;uniform highp sampler3D N;uniform float t,k,bt,panas,garis;uniform vec2 rs;uniform vec3 w1,w2,wT,wG,LV;${RISAU}void main(){vec3 n=normalize(nV),v=normalize(vV);if(!gl_FrontFacing)n=-n;float f=1.-max(0.,dot(n,v));vec2 s=gl_FragCoord.xy/rs.y;vec4 a=texture(N,vec3(s*.9+wq.xy*.004,t*.03));vec4 b=texture(N,vec3(s*2.3+3.,t*.05));float nb=smoothstep(.38,.8,a.r*.7+b.g*.35);float nl=max(0.,dot(n,normalize(LV)));vec3 c=mix(w1,w2,nb*.8);c+=w2*nl*nl*.55;c+=wT*smoothstep(.62,.95,a.r*.6+b.r*.45)*.28;vec2 q=s*64.;vec2 id=floor(q);float r=h21(id);c+=step(.94,r)*smoothstep(.20,.0,length(fract(q)-.5-(h22(id)-.5)*.6))*bt*(.6+.6*sin(t*4.+r*50.))*vec3(1.4,1.5,1.9);
 float tp=pow(f,3.6);c+=wT*tp*(.22+1.25*smoothstep(-.1,.8,dot(n,normalize(LV+vec3(0.,.5,-.6)))));c+=wT*smoothstep(.80,.85,f)*.22;
 if(garis>0.){float yy=oq.y*garis;float g=abs(fract(yy+.10*sin(oq.x*6.))-.5);float u=smoothstep(.022,.008,g)*.9+smoothstep(.014,.005,abs(g-.055))*.5;float jr=fract(atan(oq.x,oq.z)*5.);u+=smoothstep(.10,.05,abs(g-.16))*step(abs(jr-.5),.16)*step(.05,abs(jr-.5))*.55;c+=wG*u*(.5+.6*b.r)*(1.-f*.6);}
 c+=wT*panas*(.3+f);gl_FragColor=vec4(c*k,1.);}`;
const lempeng = (a, b, l) => {
  const g = new THREE.CylinderGeometry(a, b, l, 5, 1).toNonIndexed();
  g.computeVertexNormals();
  return g;
};
export class Raksasa {
  constructor(E, o) {
    Object.assign(this, o);
    this.E = E;
    const G = (this.G = new THREE.Group());
    E.pg.S.add(G);
    const dasar = {
      N: derau3(),
      t: 0,
      k: 1,
      w1: W(o.w1 ?? 0x070314),
      w2: W(o.w2 ?? 0x3c1a78),
      wT: W(o.tepi ?? 0xff86d6),
      wG: W(o.ukir ?? 0xffc070),
      bt: o.bintang ?? 1,
      rs: new THREE.Vector2(E.pg.w, E.pg.h),
      panas: 0,
      LV: V(...(o.cahaya ?? [-0.4, 0.9, 0.35])),
    };
    const bersama = sr(dasar);
    this.u = bersama;
    const mk = (g) =>
      new THREE.ShaderMaterial({
        uniforms: { ...bersama, garis: { value: g } },
        side: THREE.DoubleSide,
        vertexShader:
          'varying vec3 nV,vV,wq,oq;void main(){oq=position;nV=normalize(normalMatrix*normal);vec4 m=modelViewMatrix*vec4(position,1.);vV=-m.xyz;wq=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*m;}',
        fragmentShader: F_KOSMIK,
      });
    const polos = mk(0),
      jubah = mk(0.9),
      zirah = mk(2.2),
      cakar = mk(0);
    cakar.uniforms.w1 = { value: W(0x2c1656) };
    cakar.uniforms.w2 = { value: W(0x8a5fd8) };
    const nyala = (this.nyala = new THREE.MeshBasicMaterial({
      color: new THREE.Color(o.mata ?? 0xffd9a0).multiplyScalar(4),
      side: THREE.DoubleSide,
    }));
    const tb = (ke, g, m, p = [0, 0, 0], r = [0, 0, 0], s = [1, 1, 1]) => {
      const x = new THREE.Mesh(g, m);
      x.position.set(...p);
      x.rotation.set(...r);
      x.scale.set(...s);
      x.frustumCulled = false;
      ke.add(x);
      return x;
    };
    const lathe = (L, n = 64) => {
      const g = new THREE.LatheGeometry(
        L.map(([x, y]) => new THREE.Vector2(x, y)),
        n,
      );
      return g;
    };
    const jb = lathe(
      [
        [3.6, -7],
        [2.9, -5],
        [2.15, -3],
        [1.55, -1.6],
        [1.28, -0.6],
        [1.42, 0.2],
        [1.62, 0.8],
        [1.3, 1.3],
        [0.62, 1.62],
        [0.4, 1.9],
      ],
      96,
    );
    {
      const p = jb.attributes.position;
      for (let i = 0; i < p.count; i++) {
        const x = p.getX(i),
          y = p.getY(i),
          z = p.getZ(i),
          a = Math.atan2(x, z),
          w = jepit((0.9 - y) / 6);
        const k = 1 + w * 0.2 * Math.sin(a * 13 + Math.sin(y * 0.9) * 0.8) + w * 0.08 * Math.sin(a * 29);
        p.setXYZ(i, x * k, y, z * k * 0.66);
      }
      jb.computeVertexNormals();
    }
    tb(G, jb, jubah);
    // dada: lempeng berlapis dan inti
    for (let i = 0; i < 4; i++) {
      const s = new THREE.Shape();
      const l = 1.25 - i * 0.26,
        b = 0.62 - i * 0.09;
      s.moveTo(-l, 0.18);
      s.quadraticCurveTo(0, -0.12, l, 0.18);
      s.lineTo(l * 0.62, -b * 0.6);
      s.lineTo(0, -b);
      s.lineTo(-l * 0.62, -b * 0.6);
      s.closePath();
      tb(
        G,
        new THREE.ExtrudeGeometry(s, {
          depth: 0.1,
          bevelEnabled: true,
          bevelSize: 0.05,
          bevelThickness: 0.05,
          bevelSegments: 2,
        }),
        zirah,
        [0, 0.92 - i * 0.52, 0.86 + (i < 1 ? 0.08 : 0) - i * 0.05],
        [-0.16, 0, 0],
      );
    }
    this.inti = tb(G, new THREE.OctahedronGeometry(0.24, 0), nyala, [0, 0.72, 1.22], [0, 0, 0], [0.8, 1.5, 0.7]);
    // kerah tinggi dan pelindung bahu
    const kr = new THREE.CylinderGeometry(1.35, 0.62, 1.55, 40, 4, true, 0.72, 4.84);
    {
      const p = kr.attributes.position;
      for (let i = 0; i < p.count; i++) {
        const a = Math.atan2(p.getX(i), p.getZ(i));
        if (p.getY(i) > 0.7) p.setY(i, p.getY(i) + 0.45 * Math.abs(Math.cos(a * 2.5)));
      }
      kr.computeVertexNormals();
    }
    tb(G, kr, jubah, [0, 2.05, -0.12], [0, 0, 0], [1, 1, 0.8]);
    this.lengan = [];
    for (const s of [-1, 1]) {
      for (let k = 0; k < 4; k++) {
        const g = new THREE.SphereGeometry(1.02 - k * 0.12, 36, 14, 0, Math.PI * 2, 0, 1.25);
        const p = g.attributes.position;
        for (let i = 0; i < p.count; i++) {
          const x = p.getX(i) * s;
          if (x > 0.35) p.setY(i, p.getY(i) + Math.pow(x - 0.35, 2) * (1.1 - k * 0.12));
        }
        g.computeVertexNormals();
        tb(
          G,
          g,
          zirah,
          [s * (1.72 + k * 0.27), 1.02 - k * 0.34, -0.02],
          [0, 0, -s * (0.12 + k * 0.2)],
          [1.12, 0.66, 1.05],
        );
      }
      for (let k = 0; k < 3; k++)
        tb(
          G,
          new THREE.ConeGeometry(0.13, 1.5 - k * 0.3, 5),
          polos,
          [s * (2.35 + k * 0.32), 1.75 - k * 0.35, -0.15 - k * 0.1],
          [-0.15, 0, -s * (0.45 + k * 0.28)],
        );
      // tangan: lengan jubah yang lebar, sarung zirah, telapak, dan jari bercakar
      const A = {
        s,
        atas: tb(G, new THREE.CylinderGeometry(0.4, 0.46, 1, 18, 1, true), jubah),
        bawah: tb(
          G,
          (() => {
            const g = new THREE.CylinderGeometry(0.95, 0.36, 1, 40, 6, true);
            const p = g.attributes.position;
            for (let i = 0; i < p.count; i++) {
              const a = Math.atan2(p.getX(i), p.getZ(i)),
                w = p.getY(i) + 0.5;
              const k = 1 + 0.13 * w * Math.sin(a * 9);
              p.setX(i, p.getX(i) * k);
              p.setZ(i, p.getZ(i) * k);
              if (w > 0.95) p.setY(i, p.getY(i) - 0.1 * Math.abs(Math.sin(a * 4.5)));
            }
            g.computeVertexNormals();
            return g;
          })(),
          jubah,
        ),
        sarung: tb(G, new THREE.CylinderGeometry(0.24, 0.33, 1, 14), zirah),
        tgn: new THREE.Group(),
        jari: [],
      };
      G.add(A.tgn);
      tb(A.tgn, new THREE.SphereGeometry(0.5, 20, 14), zirah, [0, 0.42, 0], [0, 0, 0], [0.86, 1.0, 0.36]);
      for (let q = 0; q < 4; q++)
        tb(A.tgn, lempeng(0.1, 0.17, 0.62), cakar, [(q - 1.5) * 0.21, 0.52, -0.13], [0, q, 0], [1, 1, 0.7]);
      for (let j = 0; j < 5; j++) {
        const jp = j === 4;
        let ke = A.tgn;
        const ruas = [];
        for (let r = 0; r < 3; r++) {
          const l = (jp ? [0.42, 0.36, 0.42] : [0.5, 0.4, 0.46])[r] * (j === 0 || j === 3 ? 0.92 : j === 1 ? 1.06 : 1);
          const j3 = new THREE.Group();
          if (r === 0)
            j3.position.set(
              jp ? s * -0.36 : (j - 1.5) * 0.22,
              jp ? 0.22 : 0.86 - (Math.abs(j - 1.5) > 1 ? 0.07 : 0),
              0.02,
            );
          else
            j3.position.y = (jp ? [0.42, 0.36] : [0.5, 0.4])[r - 1] * (j === 0 || j === 3 ? 0.92 : j === 1 ? 1.06 : 1);
          ke.add(j3);
          if (r < 2) {
            for (let q = 0; q < 3; q++)
              tb(
                j3,
                lempeng(0.08 - r * 0.012, 0.128 - r * 0.014, l * 0.46),
                cakar,
                [0, l * (0.2 + q * 0.3), 0],
                [0, j, 0],
              );
            tb(j3, new THREE.SphereGeometry(0.112 - r * 0.014, 10, 8), polos);
          } else {
            tb(j3, lempeng(0.004, 0.1, l * 1.35), cakar, [0, l * 0.66, 0]);
            tb(j3, lempeng(0.05, 0.115, l * 0.4), polos, [0, l * 0.18, 0]);
            tb(j3, new THREE.SphereGeometry(0.088, 8, 6), polos);
          }
          ruas.push(j3);
          ke = j3;
        }
        A.jari.push({ ruas, jp, x: j - 1.5 });
      }
      this.lengan.push(A);
    }
    // kepala: topeng meruncing, mahkota tanduk, tudung
    const K = (this.kepala = new THREE.Group());
    K.position.set(0, 2.28, 0.12);
    G.add(K);
    const tp = new THREE.SphereGeometry(0.5, 40, 28);
    {
      const p = tp.attributes.position;
      for (let i = 0; i < p.count; i++) {
        let x = p.getX(i),
          y = p.getY(i),
          z = p.getZ(i);
        const b = y < 0 ? 1 + y * 1.15 : 1;
        const hd = z > 0 ? Math.max(0, 1 - Math.abs(x) * 5) * 0.09 * (1 - Math.abs(y) * 1.4) : 0;
        p.setXYZ(i, x * 0.8 * b, y * (y < 0 ? 1.55 : 1.12), (z * 0.86 + hd) * (y < 0 ? 1 + y * 0.5 : 1));
      }
      tp.computeVertexNormals();
    }
    tb(K, tp, polos, [0, 0.42, 0.02]);
    for (const s of [-1, 1]) {
      const e = new THREE.Shape();
      e.moveTo(0, 0);
      e.quadraticCurveTo(0.14, 0.075, 0.29, 0.1);
      e.quadraticCurveTo(0.17, -0.02, 0, 0);
      tb(K, new THREE.ShapeGeometry(e), nyala, [s * 0.035, 0.35, 0.462], [0, s * 0.42, 0], [s * 1.25, 1.7, 1]);
    }
    tb(K, new THREE.ConeGeometry(0.045, 0.22, 4), nyala, [0, 0.7, 0.4], [-0.35, 0, 0], [1, 1, 0.3]);
    const td = new THREE.SphereGeometry(0.8, 40, 24, 0, Math.PI * 2, 0, 2.0);
    {
      const p = td.attributes.position;
      for (let i = 0; i < p.count; i++) {
        let x = p.getX(i),
          y = p.getY(i),
          z = p.getZ(i);
        if (z > 0.22) z = 0.22 + (z - 0.22) * 0.25;
        p.setXYZ(i, x * 0.94, y * 1.12 + (z < 0 ? -z * 0.1 : 0), z * 1.0);
      }
      td.computeVertexNormals();
    }
    const tdg = tb(K, td, jubah, [0, 0.42, -0.16]);
    tdg.material = mk(0.9);
    tdg.material.side = THREE.BackSide;
    tdg.material.uniforms.garis.value = 0;
    tdg.material.uniforms.wT = { value: W(0x3a1450) };
    const tnd = (kt, R, m = polos) => {
      const c = new THREE.CatmullRomCurve3(kt.map((p) => V(...p))),
        g = new THREE.TubeGeometry(c, 26, R, 9),
        p = g.attributes.position;
      for (let i = 0; i <= 26; i++) {
        const q = c.getPoint(i / 26),
          f = Math.pow(1 - i / 26, 0.75);
        for (let j = 0; j <= 9; j++) {
          const a = i * 10 + j;
          p.setXYZ(a, q.x + (p.getX(a) - q.x) * f, q.y + (p.getY(a) - q.y) * f, q.z + (p.getZ(a) - q.z) * f);
        }
      }
      g.computeVertexNormals();
      return tb(K, g, m);
    };
    for (const s of [-1, 1]) {
      tnd(
        [
          [s * 0.34, 0.78, 0.02],
          [s * 0.78, 1.18, -0.02],
          [s * 1.12, 1.78, -0.12],
          [s * 0.98, 2.55, -0.22],
          [s * 0.62, 3.05, -0.25],
        ],
        0.135,
        zirah,
      );
      tnd(
        [
          [s * 0.4, 0.62, -0.05],
          [s * 0.95, 0.82, -0.12],
          [s * 1.55, 1.25, -0.3],
          [s * 1.78, 1.95, -0.45],
        ],
        0.1,
      );
      tnd(
        [
          [s * 0.2, 0.92, 0.08],
          [s * 0.36, 1.35, 0.05],
          [s * 0.42, 1.85, -0.02],
        ],
        0.07,
      );
    }
    tnd(
      [
        [0, 0.95, 0.14],
        [0, 1.45, 0.12],
        [0, 2.15, 0.0],
      ],
      0.085,
      zirah,
    );
  }
  // tangan ditaruh oleh adegan: {letak:[x,y,z], arah:jari menunjuk, telapak:arah telapak, tekuk:0..1}
  _tangan(A, h) {
    const sh = V(A.s * 1.85, 0.72, 0),
      h0 = V(...h.letak),
      d = V(...h.arah).normalize(),
      n = V(...h.telapak);
    n.addScaledVector(d, -n.dot(d)).normalize();
    const L1 = 2.35,
      L2 = 2.5;
    let D = h0.clone().sub(sh);
    const l = Math.min(D.length(), (L1 + L2) * 0.995);
    D.normalize();
    const kut = V(...(h.siku ?? [A.s * 1.1, -0.55, -0.35]));
    kut.addScaledVector(D, -kut.dot(D)).normalize();
    const c = jepit((L1 * L1 + l * l - L2 * L2) / (2 * L1 * l), -1, 1);
    const sk = sh
      .clone()
      .addScaledVector(D, L1 * c)
      .addScaledVector(kut, L1 * Math.sqrt(1 - c * c));
    const ujung = sh.clone().addScaledVector(D, l);
    const btg = (m, a, b, x = 1) => {
      m.position.copy(a).lerp(b, 0.5);
      const q = b.clone().sub(a);
      m.scale.y = q.length() * x;
      m.quaternion.setFromUnitVectors(V(0, 1, 0), q.normalize());
    };
    btg(A.atas, sh, sk);
    btg(A.bawah, sk.clone().lerp(sh, 0.12), sk.clone().lerp(ujung, 0.78));
    btg(A.sarung, sk.clone().lerp(ujung, 0.55), ujung);
    A.tgn.position.copy(ujung);
    const x = d.clone().cross(n);
    A.tgn.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, d, n));
    for (const j of A.jari) {
      const k = h.tekuk;
      j.ruas.forEach((r, i) =>
        r.rotation.set(
          (j.jp ? [0.35, 0.3, 0.35] : [0.55, 0.95, 0.75])[i] * k + (i ? 0.06 : -0.12 * (1 - k)),
          0,
          i ? 0 : j.jp ? A.s * (0.95 - 0.35 * k) : -j.x * 0.14 * (1 - k * 0.7),
        ),
      );
    }
  }
  langkah(t) {
    const um = t - this.t;
    this.G.visible = um >= 0 && um < (this.lama ?? 99);
    if (!this.G.visible) return;
    this.u.t.value = t;
    const P = this.pose(um, t);
    this.G.position.copy(titik(this.pusat, t));
    this.G.scale.setScalar(this.R ?? 10);
    this.G.rotation.set(...(P.badan ?? [0, Math.PI, 0]));
    this.kepala.rotation.set(...(P.kepala ?? [0, 0, 0]));
    this._tangan(this.lengan[0], P.kanan);
    this._tangan(this.lengan[1], P.kiri);
    this.u.panas.value = P.panas ?? 0;
    this.u.k.value = P.k ?? 1;
    this.nyala.color.set(this.mata ?? 0xffd9a0).multiplyScalar((P.nyala ?? 1) * 4);
    this.inti.rotation.y = t * 1.4;
  }
}
