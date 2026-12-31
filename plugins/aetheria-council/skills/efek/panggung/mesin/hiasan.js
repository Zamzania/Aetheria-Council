// Bentuk logam berukir: potongan cincin, roda gigi, dan bahannya. Logamnya gelap, yang menyala hanya garis tepi, takik, dan ukirannya.
import * as THREE from 'three';
import { RISAU } from './inti.js';
const antara = (x, a, b) => a + (b - a) * x;
export const ukiran = (R0, R1, am, la, w = 0xffcf80, ramai = 1) => {
  const m = new THREE.MeshStandardMaterial({ color: 0x2a1c16, metalness: 0.7, roughness: 0.42 }),
    U = (m.userData.u = {
      uk: { value: new THREE.Vector4(R0, R1, am, la) },
      w: { value: new THREE.Color(w) },
      panas: { value: 0 },
      nyala: { value: 1 },
      ramai: { value: ramai },
    });
  m.customProgramCacheKey = () => 'ukiran';
  m.onBeforeCompile = (c) => {
    Object.assign(c.uniforms, U);
    c.vertexShader = c.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 pL,nL;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\npL=position;nL=normal;');
    c.fragmentShader = c.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>\nvarying vec3 pL,nL;uniform vec4 uk;uniform vec3 w;uniform float panas,nyala,ramai;${RISAU}`,
      )
      .replace(
        '#include <emissivemap_fragment>',
        `float r=length(pL.xy),a=atan(pL.y,pL.x)-uk.z;a=mod(a+3.14159265,6.2831853)-3.14159265;float l=uk.y-uk.x,d=min(min(r-uk.x,uk.y-r),(uk.w-abs(a))*r);
   float g1=smoothstep(.028,.008,abs(d-.075)),g2=smoothstep(.018,.004,abs(d-.15))*.7;float x=(r-uk.x)/l,b=a*uk.y;float tk=step(.5,fract(b*7.))*step(.78,x)*step(x,.86);vec2 s=vec2(b*3.4,x*5.);vec2 id=floor(s*vec2(3.,2.));float ak=step(.46,h21(id))*step(.16,fract(s.x))*step(fract(s.x),.84)*step(.30,x)*step(x,.70)*ramai;float muka=smoothstep(.55,.9,abs(nL.z));float bara=.55+.75*fbm3(pL.xy*1.7+uk.z*3.);
   float pg=muka*(g1*1.5+g2+tk*.8+ak*.62)*bara+(1.-muka)*.10*bara+.035;totalEmissiveRadiance+=w*(pg*2.3*nyala)+mix(w,vec3(1.),.45)*panas*(.35+.9*pg);`,
      );
  };
  return m;
};
const polar = (k, R, a, awal) => k[awal ? 'moveTo' : 'lineTo'](Math.cos(a) * R, Math.sin(a) * R);
const jendela = (s, R0, R1, a0, a1) => {
  const l = new THREE.Path();
  for (let i = 0; i <= 8; i++) polar(l, R0, antara(i / 8, a0, a1), !i);
  for (let i = 8; i >= 0; i--) polar(l, R1, antara(i / 8, a0, a1));
  l.closePath();
  s.holes.push(l);
};
const cetak = (s, td) =>
  new THREE.ExtrudeGeometry(s, {
    depth: td,
    bevelEnabled: true,
    bevelThickness: 0.05,
    bevelSize: 0.03,
    bevelSegments: 1,
    curveSegments: 6,
  });
export const busur = (R0, R1, a0, a1, gigi, td, lubang = 0, m = 24) => {
  const s = new THREE.Shape();
  for (let i = 0; i <= m; i++) polar(s, R0, antara(i / m, a0, a1), !i);
  for (let i = m * 2; i >= 0; i--) polar(s, R1 + (gigi && i % 8 < 4 ? gigi : 0), antara(i / (m * 2), a0, a1));
  for (let i = 0; i < lubang; i++) {
    const u = (a1 - a0) / lubang,
      l = R1 - R0;
    jendela(s, R0 + l * 0.3, R0 + l * 0.68, a0 + u * (i + 0.2), a0 + u * (i + 0.8));
  }
  return cetak(s, td);
};
export const roda = (R, ng, jari, td) => {
  const s = new THREE.Shape(),
    m = ng * 8;
  for (let i = 0; i < m; i++) polar(s, R + (i % 8 < 4 ? R * 0.12 : 0), (i / m) * 6.2832, !i);
  s.closePath();
  for (let i = 0; i < jari; i++) {
    const u = 6.2832 / jari;
    jendela(s, R * 0.3, R * 0.7, u * (i + 0.12), u * (i + 0.88));
  }
  const l = new THREE.Path();
  l.absarc(0, 0, R * 0.13, 0, 6.283, true);
  s.holes.push(l);
  return cetak(s, td);
};
// ---- batu: tekstur butiran yang bisa diulang, bahan batu berukir, dan bentuk yang tepinya aus
export const acak = (s) => () => {
  s |= 0;
  s = (s + 0x6d2b79f5) | 0;
  let t = Math.imul(s ^ (s >>> 15), 1 | s);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
export const kisi = new Float32Array(65536);
{
  const r = acak(7);
  for (let i = 0; i < 65536; i++) kisi[i] = r();
}
export const ns = (x, y) => {
  const a = Math.floor(x),
    b = Math.floor(y);
  let u = x - a,
    v = y - b;
  u = u * u * (3 - 2 * u);
  v = v * v * (3 - 2 * v);
  const g = (i, j) => kisi[((j & 255) << 8) | (i & 255)];
  return (g(a, b) * (1 - u) + g(a + 1, b) * u) * (1 - v) + (g(a, b + 1) * (1 - u) + g(a + 1, b + 1) * u) * v;
};
export const fbm = (x, y, n = 4) => {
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
export const sm = (a, b, x) => {
  x = Math.max(0, Math.min(1, (x - a) / (b - a)));
  return x * x * (3 - 2 * x);
};
export const tekstur = (d, N, warna = false, ulang = false) => {
  const t = new THREE.DataTexture(d, N, N);
  t.magFilter = THREE.LinearFilter;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  t.generateMipmaps = true;
  if (ulang) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  if (warna) t.colorSpace = THREE.SRGBColorSpace;
  t.needsUpdate = true;
  return t;
};
// butiran batu: rg = kemiringan, b = bintik terang gelap, a = noda lebar. Kisinya melingkar supaya sambungannya tidak terlihat
let _serat;
export const serat = (N = 512) => {
  if (_serat) return _serat;
  const n = (x, y, P, o) => {
    const u = x * P,
      v = y * P,
      a = Math.floor(u),
      b = Math.floor(v);
    let f = u - a,
      g = v - b;
    f = f * f * (3 - 2 * f);
    g = g * g * (3 - 2 * g);
    const k = (i, j) => kisi[((((j % P) + o * 37) & 255) << 8) | (((i % P) + o * 91) & 255)];
    return (k(a, b) * (1 - f) + k(a + 1, b) * f) * (1 - g) + (k(a, b + 1) * (1 - f) + k(a + 1, b + 1) * f) * g;
  };
  const H = new Float32Array(N * N),
    B = new Float32Array(N * N),
    A = new Float32Array(N * N),
    d = new Uint8Array(N * N * 4);
  for (let j = 0; j < N; j++)
    for (let i = 0; i < N; i++) {
      const x = i / N,
        y = j / N,
        k = j * N + i,
        a = n(x, y, 16, 1),
        b = n(x, y, 32, 2),
        c = n(x, y, 64, 3),
        e = n(x, y, 128, 4),
        f = n(x, y, 256, 5);
      const lubang = sm(0.7, 0.86, c) * sm(0.35, 0.6, a) + 0.6 * sm(0.74, 0.9, e);
      H[k] = 0.34 * a + 0.26 * b + 0.16 * c + 0.12 * e + 0.1 * f - 0.42 * lubang;
      B[k] =
        0.5 +
        (f - 0.5) * 0.42 +
        (e - 0.5) * 0.34 +
        (b - 0.5) * 0.3 -
        0.34 * lubang +
        0.3 * sm(0.8, 0.93, n(x, y, 128, 6));
      A[k] = 0.46 * n(x, y, 4, 7) + 0.27 * n(x, y, 8, 8) + 0.17 * n(x, y, 16, 9) + 0.1 * b;
    }
  for (let j = 0; j < N; j++)
    for (let i = 0; i < N; i++) {
      const k = j * N + i,
        q = k * 4;
      d[q] = 127.5 + (H[j * N + ((i + 1) % N)] - H[j * N + ((i + N - 1) % N)]) * 620;
      d[q + 1] = 127.5 + (H[((j + 1) % N) * N + i] - H[((j + N - 1) % N) * N + i]) * 620;
      for (const o of [q, q + 1]) d[o] = Math.max(0, Math.min(255, d[o]));
      d[q + 2] = Math.max(0, Math.min(255, B[k] * 255));
      d[q + 3] = Math.max(0, Math.min(255, (A[k] - 0.5) * 1.7 * 255 + 127));
    }
  return (_serat = tekstur(d, N, false, true));
};
// ukr = ukuran benda dan jenis ukirannya: 2 bingkai berisi lingkaran, 3 susunan bata, 4 tiang beralur. Tanpa atribut ini (reruntuhan) = batu polos
export const jenis = (g, x, y, z, w) => {
  const n = g.attributes.position.count,
    a = new Float32Array(n * 4);
  for (let i = 0; i < n; i++) a.set([x, y, z, w], i * 4);
  g.setAttribute('ukr', new THREE.BufferAttribute(a, 4));
  return g;
};
export const bahanBatu = (w, kabut = 0) => {
  const m = new THREE.MeshStandardMaterial({ color: w, roughness: 0.93, metalness: 0 }),
    U = { tD: { value: serat() }, kab: { value: kabut } };
  m.customProgramCacheKey = () => 'batu3';
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, U);
    s.vertexShader = s.vertexShader
      .replace(
        '#include <common>',
        '#include <common>\nattribute vec4 ukr;varying vec3 vW,pm,nL,skl;varying vec4 uk;\n#ifdef USE_INSTANCING\nvarying mat3 pN;\n#endif',
      )
      .replace(
        '#include <begin_vertex>',
        '#include <begin_vertex>\nmat4 mm=modelMatrix;\n#ifdef USE_INSTANCING\nmm=mm*instanceMatrix;\n#endif\nskl=vec3(length(mm[0].xyz),length(mm[1].xyz),length(mm[2].xyz));pm=position*skl;nL=normal;uk=ukr;vW=(mm*vec4(position,1.)).xyz;\n#ifdef USE_INSTANCING\npN=mat3(viewMatrix)*mat3(mm[0].xyz/skl.x,mm[1].xyz/skl.y,mm[2].xyz/skl.z);\n#endif',
      );
    s.fragmentShader = s.fragmentShader
      .replace(
        '#include <common>',
        '#include <common>\nvarying vec3 vW,pm,nL,skl;varying vec4 uk;uniform sampler2D tD;\n#ifdef USE_INSTANCING\nvarying mat3 pN;\n#else\nuniform mat3 normalMatrix;\n#endif\nuniform float kab;float a1(float p){p=fract(p*.1031);p*=p+33.33;p*=p+p;return fract(p);}',
      )
      .replace(
        '#include <map_fragment>',
        `vec3 nl=normalize(nL),an=abs(nl),wt=an*an*an;wt/=wt.x+wt.y+wt.z;vec3 pq=pm*.58+skl.yxz*3.7+uk.xyz*1.31;vec4 dx=texture2D(tD,pq.zy),dy=texture2D(tD,pq.xz),dz=texture2D(tD,pq.xy),dd=dx*wt.x+dy*wt.y+dz*wt.z,ds=texture2D(tD,vec2(pm.x+pm.z*.8,pm.y*.24)*.19+uk.xy*.7+.37);
   vec3 g=(vec3(0.,dx.g-.5,dx.r-.5)*wt.x+vec3(dy.r-.5,0.,dy.g-.5)*wt.y+vec3(dz.rg-.5,0.)*wt.z)*1.7;float val=1.,gel=0.,aus=smoothstep(.72,.42,ds.a),tpi=0.;
   if(uk.w>3.5){float a=atan(pm.z,pm.x),sd=an.y>.7?0.:1.;g+=vec3(-sin(a),0.,cos(a))*sin(a*18.)*.62*aus*sd;gel=(.5+.5*cos(a*18.))*.34*aus*sd;float y=pm.y/1.12+uk.y*3.1,f=fract(y),l=min(f,1.-f)*1.12+(dd.a-.5)*.045;gel=max(gel,smoothstep(.030,.008,l)*sd);g.y+=(f<.5?-1.:1.)*smoothstep(.09,.02,l)*.6*sd;val=.74+.5*a1(floor(y)+uk.y*17.);}
   else if(uk.w>1.5){vec2 fc,sz;vec3 U=vec3(1.,0.,0.),T=vec3(0.,1.,0.);if(an.x>an.y&&an.x>an.z){fc=pm.zy;sz=uk.zy;U=vec3(0.,0.,1.);}else if(an.z>an.y){fc=pm.xy;sz=uk.xy;}else{fc=pm.xz;sz=uk.xz;T=vec3(0.,0.,1.);}
    if(uk.w>2.5){float br=floor(fc.y/.38),bx=fc.x/.86+fract(br*.5)+a1(br+7.)*.22,id=a1(floor(bx)*3.7+br*19.1);vec2 q=vec2(fract(bx)*.86,fract(fc.y/.38)*.38),e=min(q,vec2(.86,.38)-q);float md=min(e.x,e.y)+(dd.a-.5)*.03;gel=smoothstep(.030,.008,md);vec2 k=e.x<e.y?vec2(q.x<.43?-1.:1.,0.):vec2(0.,q.y<.19?-1.:1.);g-=(U*k.x+T*k.y)*smoothstep(.085,.02,md)*.55;val=.60+.72*id;gel=max(gel,step(.94,id)*.75);}
    else{vec2 e=sz*.5-abs(fc);float ms=min(sz.x,sz.y);tpi=smoothstep(.075,.015,min(e.x,e.y)+(dd.a-.5)*.05);if(ms>.55){float d0=.11*min(ms,1.5)+.03,md=min(e.x,e.y);vec2 k=e.x<e.y?vec2(sign(fc.x),0.):vec2(0.,sign(fc.y));float x=(md-d0)/.026,x2=(md-d0-.075)/.014,p1=exp(-x*x),p2=exp(-x2*x2);g-=(U*k.x+T*k.y)*(x*p1*1.5+x2*p2)*aus;gel=(p1+p2*.6)*.8*aus;
      vec2 si=sz-2.*(d0+.12);float c=min(si.x,si.y);if(c>.3&&md>d0+.1){bool tg=si.y>si.x;float pj=max(si.x,si.y),n=max(1.,floor(pj/c+.2)),l=pj/n,fl=tg?fc.y:fc.x;fl=fract(fl/l+.5*n)-.5;vec2 q=tg?vec2(fc.x,fl*l):vec2(fl*l,fc.y);float R=length(q)/(c*.5),w=.045/c;vec2 r=q/max(length(q),1e-3);float u1=(R-.84)/w,u2=(R-.60)/w,s1=exp(-u1*u1),s2=exp(-u2*u2);float b=(length(q-vec2(c*.10,0.))/(c*.5)-.40)/w,sb=smoothstep(1.,-1.,b)*step(R,.62);float js=abs(q.x)+abs(q.y)-c*.66,s3=exp(-js*js/.0005);g+=(U*r.x+T*r.y)*(u1*s1+u2*s2)*1.3*aus;gel=max(gel,max(max(s1,s2)*.85,max(sb*.45,s3*.7))*aus);}}}}
   else{vec3 e=.5*skl-abs(pm);float a=min(e.x,min(e.y,e.z)),b=max(e.x,max(e.y,e.z)),md=e.x+e.y+e.z-a-b;tpi=smoothstep(.07,.015,abs(md)+(dd.a-.5)*.09)*step(-.02,a);g*=1.5;val=.72+.62*ds.a;float rt=abs(dd.a*.6+ds.a*.4-.5);gel=smoothstep(.012,.0,rt)*.65*smoothstep(.5,.7,dy.a+dx.b*.3);}
   float dkt=smoothstep(1.1,.0,vW.y+(dd.a-.5)*.5),basah=smoothstep(.60,.80,ds.a);diffuseColor.rgb*=(.50+.62*dd.b+.30*dd.a)*val*mix(vec3(1.),vec3(.54,.52,.55),basah);diffuseColor.rgb*=1.+.45*tpi*dd.a;diffuseColor.rgb*=1.-.80*gel;float lm=smoothstep(.45,.75,dd.a*.7+dkt*.35+max(0.,nl.y)*.18);diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.62,.72,.42),lm*.55);diffuseColor.rgb*=1.-.42*dkt;`,
      )
      .replace(
        '#include <normal_fragment_maps>',
        '#ifdef USE_INSTANCING\nnormal=normalize(normal-pN*g);\n#else\nnormal=normalize(normal-normalMatrix*(skl*g));\n#endif',
      )
      .replace(
        '#include <fog_fragment>',
        '#include <fog_fragment>\ngl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor*.85,kab);',
      );
  };
  return m;
};
// balok dengan bibir tumpul dan sudut gompal; ukuran sudah dalam meter supaya gompalnya tidak ikut melar
export const balokAus = (w, h, d, benih, jn = 2) => {
  const D = [w, h, d],
    S = D.map((x) => Math.max(1, Math.min(12, Math.round(x / 0.8))) + 2),
    b = D.map((x) => Math.min(0.06, x * 0.16)),
    g = new THREE.BoxGeometry(w, h, d, ...S),
    p = g.attributes.position,
    gp = Math.min(w, h, d);
  for (let i = 0; i < p.count; i++) {
    const v = [p.getX(i), p.getY(i), p.getZ(i)],
      uj = [];
    for (let a = 0; a < 3; a++) {
      const k = Math.round((v[a] / D[a] + 0.5) * S[a]),
        H = D[a] / 2;
      v[a] = k === 0 ? -H : k === S[a] ? H : -H + b[a] + ((k - 1) / (S[a] - 2)) * (D[a] - 2 * b[a]);
      if (k === 0 || k === S[a]) uj.push(a);
    }
    if (uj.length > 1) {
      const n = ns(v[0] * 1.3 + v[2] * 1.9 + benih * 7.3, v[1] * 1.4 - v[2] * 0.7 + benih * 3.1),
        t = 0.012 + Math.max(0, n - 0.6) * gp * 0.42 * (uj.length - 1);
      for (const a of uj) v[a] -= Math.sign(v[a]) * Math.min(t, gp * 0.3);
    }
    p.setXYZ(i, ...v);
  }
  g.computeVertexNormals();
  return jenis(g, w, h, d, jn);
};
export const tiangAus = (R, h, benih, patah = false) => {
  const g = new THREE.CylinderGeometry(0.5 * R, 0.56 * R, h, 24, Math.max(2, Math.min(14, Math.round(h / 0.45)))),
    p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    let x = p.getX(i),
      y = p.getY(i),
      z = p.getZ(i);
    const a = Math.atan2(z, x),
      dr = Math.floor((y + h / 2) / 1.12),
      n = ns(Math.cos(a) * 1.7 + benih * 5.1 + 9, y * 1.5 + Math.sin(a) * 1.7 + benih),
      k = 1 - 0.1 * Math.max(0, n - 0.62) * 4 + 0.018 * (kisi[((dr * 31 + benih * 77) | 0) & 65535] - 0.5) * 2;
    if (patah && y > h / 2 - 0.02)
      y -= R * (0.95 * ns((x * 3.1) / R + benih * 9, (z * 3.1) / R + 4) + 0.25 * ns((x * 9) / R, (z * 9) / R + benih));
    p.setXYZ(i, x * k, y, z * k);
  }
  g.computeVertexNormals();
  return jenis(g, R, benih % 5, h, 4);
};
export const cakramAus = () => {
  const p = [
    [0, -0.175],
    [0.7, -0.175],
    [0.84, -0.13],
    [0.86, -0.05],
    [0.74, 0.01],
    [0.72, 0.06],
    [0.8, 0.1],
    [0.8, 0.175],
    [0, 0.175],
  ];
  return new THREE.LatheGeometry(
    p.map((q) => new THREE.Vector2(...q)),
    24,
  );
};
// tembok reruntuhan: garis atas patah bertingkat selebar bata, berlubang lengkung
export const tembok = (L, H, r, lubang = 2) => {
  const s = new THREE.Shape(),
    n = Math.round(L / 0.86);
  s.moveTo(-L / 2, -3);
  s.lineTo(L / 2, -3);
  let y = H * (0.35 + r() * 0.4);
  const T = [];
  for (let i = 0; i <= n; i++) {
    y += (r() - 0.5) * 1.9;
    const u = i / n,
      b = H * (0.55 + 0.45 * Math.sin(u * 3.1 + r() * 0.4));
    y = Math.max(0.8, Math.min(b, y));
    T.push(Math.round(y / 0.38) * 0.38);
  }
  for (let i = n; i > 0; i--) {
    const x1 = -L / 2 + (i * L) / n,
      x0 = x1 - L / n;
    s.lineTo(x1, T[i] + r() * 0.1);
    s.lineTo(x0 + r() * 0.12, T[i] - r() * 0.14);
  }
  s.closePath();
  for (let i = 0; i < lubang; i++) {
    const x = ((i + 0.5) / lubang) * L - L / 2,
      w = 0.62 + r() * 0.2,
      a = Math.round(((x + L / 2) / L) * n),
      at = Math.min(T[Math.max(0, a - 1)], T[a], T[Math.min(n, a + 1)]) - 0.9 - w;
    if (at < 0.6) continue;
    const l = new THREE.Path();
    l.moveTo(x - w, -0.6);
    l.lineTo(x - w, at);
    l.absarc(x, at, w, Math.PI, 0, true);
    l.lineTo(x + w, -0.6);
    l.closePath();
    s.holes.push(l);
  }
  const g = new THREE.ExtrudeGeometry(s, {
    depth: 0.95,
    bevelEnabled: true,
    bevelSize: 0.05,
    bevelThickness: 0.05,
    bevelSegments: 1,
    curveSegments: 7,
  });
  return jenis(g, L, H, 0.95, 3);
};
