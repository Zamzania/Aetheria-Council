// Bahan khusus adegan studio: ubin basah, reruntuhan balok, garis tepi, gelembung berusuk, kelopak, pilar dua bahan, jaring retak, jarum api.
import * as THREE from 'three';
import { RISAU } from './inti.js';
import { acak, lembut } from './efek.js';
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z),
  jepit = (x) => Math.max(0, Math.min(1, x)),
  W = (h) => {
    const c = new THREE.Color(h);
    return V(c.r, c.g, c.b);
  };
const ser = (o) => Object.fromEntries(Object.entries(o).map(([k, value]) => [k, { value }]));
// warna sudah dikali alfa: alfa 0 menambah cahaya, alfa 1 menutup (jelaga)
const PRA = {
  transparent: true,
  depthWrite: false,
  side: THREE.DoubleSide,
  blending: THREE.CustomBlending,
  blendSrc: THREE.OneFactor,
  blendDst: THREE.OneMinusSrcAlphaFactor,
  blendSrcAlpha: THREE.ZeroFactor,
  blendDstAlpha: THREE.OneFactor,
};
const VU =
  'varying vec2 u;varying vec3 wp;void main(){u=uv;vec4 w=modelMatrix*vec4(position,1.);wp=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}';
// Beberapa benda bisa jadi lantai pantul: semuanya harus hilang saat kamera cermin menggambar.
export const lantaiGanda = (pg, L) => {
  pg.lantai = {
    get visible() {
      return L.map((o) => o.visible);
    },
    set visible(v) {
      L.forEach((o, i) => (o.visible = Array.isArray(v) ? v[i] : v));
    },
  };
};
// Ubin: kusam di siang, basah dan memantul saat gelap, retak hitam bertepi cahaya. ub = pijar tiap lempeng.
export const bahanUbin = (pg, warna) => {
  const m = new THREE.MeshStandardMaterial({ color: warna, roughness: 0.85 }),
    U = (m.userData.u = ser({
      tP: pg.pantul.texture,
      mP: pg.tMat,
      basah: 1,
      wkt: 0,
      rt: new THREE.Vector4(0, 0, 0, 0),
      wR: V(0.35, 0.8, 2.2),
      wG: V(0.4, 0.9, 2.4),
    }));
  m.customProgramCacheKey = () => 'ubin';
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, U);
    s.vertexShader = s.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vW,vL;varying float vP;attribute float ub;')
      .replace(
        '#include <fog_vertex>',
        '#include <fog_vertex>\nvec4 wq=vec4(position,1.);\n#ifdef USE_INSTANCING\nwq=instanceMatrix*wq;\n#endif\nvW=(modelMatrix*wq).xyz;vP=ub;vL=position;',
      );
    s.fragmentShader = s.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>\nvarying vec3 vW,vL;varying float vP;uniform sampler2D tP;uniform mat4 mP;uniform float basah,wkt;uniform vec4 rt;uniform vec3 wR,wG;${RISAU}`,
      )
      .replace(
        '#include <opaque_fragment>',
        `vec3 nw=inverseTransformDirection(normal,viewMatrix);float at=smoothstep(.75,.97,nw.y),n1=fbm(vW.xz*.6),n2=fbm3(vW.xz*3.1);
  outgoingLight*=.82+.36*n2;vec2 gr=abs(fract(vW.xz/1.5)-.5)*1.5,fw=fwidth(vW.xz)*1.2+.012;outgoingLight*=1.-.55*at*max(smoothstep(fw.x,0.,.75-gr.x),smoothstep(fw.y,0.,.75-gr.y));
  if(basah>.001){float g=smoothstep(.40,.56,n1);vec4 rp=mP*vec4(vW,1.);float gl=(fbm3(vW.xz*6.+wkt*.5)-.5)*.025;vec2 ru=rp.xy/rp.w+vec2(gl,gl*.6);vec3 rf=vec3(0.);for(int i=0;i<4;i++)rf+=min(texture2D(tP,ru+vec2(0.,(float(i)-1.5)*mix(.014,.003,g))).rgb,vec3(5.));float fr=.09+.91*pow(1.-clamp(dot(normalize(cameraPosition-vW),vec3(0,1,0)),0.,1.),3.5);outgoingLight=mix(outgoingLight,outgoingLight*.38,g*basah*at)+rf*.25*fr*mix(.22,1.15,g)*basah*at;}
  if(rt.w>0.){vec2 q=vW.xz-rt.xy;float R=length(q);if(R<rt.z*1.1){vec2 vr=vor(q*.62+vec2(fbm3(q*1.3),fbm3(q*1.3+9.))*1.1);float g=vr.y-vr.x,ak=smoothstep(rt.z,rt.z*.75,R+(n2-.5)*2.),lb=.035+.004*R;outgoingLight*=1.-ak*smoothstep(lb,lb*.5,g);outgoingLight+=wR*rt.w*ak*(smoothstep(lb*3.,lb,g)*smoothstep(lb*.4,lb,g)*.55+smoothstep(.3,0.,g)*.02);}}
  if(vP>.001){vec2 el=abs(vL.xz);float te=max(el.x,el.y),vk=vor(vL.xz*2.6+3.).y-vor(vL.xz*2.6+3.).x;outgoingLight+=wG*vP*(.035+.75*smoothstep(.66,.735,te)*step(.5,abs(nw.y)+abs(vL.y)*3.5)+.25*smoothstep(.06,.01,vk)*step(vL.y,-.1));}\n#include <opaque_fragment>`,
      );
  };
  return m;
};
// Garis tepi tipis: kulit kotak yang dilebarkan sekian piksel dan ditaruh sedikit di belakang, jadi hanya siluet yang bergaris.
export const garisTepi = (g) => {
  const m = new THREE.ShaderMaterial({
      side: THREE.BackSide,
      uniforms: ser({ w: V(1, 1, 1), k: 1 }),
      vertexShader:
        'varying float y;void main(){vec4 c=modelViewMatrix*vec4(position,1.);c=modelViewMatrix*vec4(position+sign(position)*(-c.z)*.0021,1.);y=normalize(mat3(modelMatrix)*position).y;gl_Position=projectionMatrix*c;vec4 j=projectionMatrix*(c+vec4(0.,0.,-.3,0.));gl_Position.z=j.z/j.w*gl_Position.w;}',
      fragmentShader:
        'varying float y;uniform vec3 w;uniform float k;void main(){gl_FragColor=vec4(w*k*(.55+.45*smoothstep(-.6,.5,y)),1.);}',
    }),
    L = [];
  g.traverse((o) => {
    if (o.isMesh && o.geometry.type === 'BoxGeometry') L.push(o);
  });
  L.forEach((o) => o.add(new THREE.Mesh(o.geometry, m)));
  return m.uniforms;
};
// Reruntuhan balok: diam di tempatnya, terangkat jadi pulau puing, terlempar, lalu kembali ke tempat semula.
export class Reruntuhan {
  constructor(S) {
    const r = acak(33),
      K = (this.K = []);
    const b = (x, y, z, sx, sy, sz, ry = 0, rz = 0) => {
      const R = Math.hypot(x, z);
      K.push({
        p: V(x, y, z),
        s: V(sx, sy, sz),
        q: new THREE.Quaternion().setFromEuler(new THREE.Euler(0, ry, rz)),
        R,
        w: r(),
        v: r(),
        a: V(r() - 0.5, r() - 0.5, r() - 0.5).normalize(),
        f: Math.atan2(x, z),
      });
    };
    const di = (a, R, F) => {
      const s = Math.sin(a),
        c = Math.cos(a);
      F((lx, y, lz, sx, sy, sz, rz = 0) =>
        b(s * R + c * lx + s * lz, y, c * R - s * lx + c * lz, sx, sy, sz, a + (r() - 0.5) * 0.08, rz),
      );
    };
    const tiang = (p, x, h, l = 1) => {
      const n = Math.round(h / 0.95);
      p(x, 0.2, 0, l * 1.7, 0.4, l * 1.7);
      for (let i = 0; i < n; i++)
        p(x + (r() - 0.5) * 0.07, 0.4 + (i + 0.5) * 0.95, 0, l * (1 - 0.02 * i), 0.93, l * (1 - 0.02 * i));
      return 0.4 + n * 0.95;
    };
    const gapura = (a, R, l, h, patah) =>
      di(a, R, (p) => {
        const y = tiang(p, -l, h, 1.25);
        tiang(p, l, patah ? h * 0.55 : h, 1.25);
        const n = 7;
        for (let i = 0; i < n; i++) {
          const u = ((i + 0.5) / n) * Math.PI;
          if (patah && i > 3) continue;
          p(-Math.cos(Math.PI - u) * -l, y + Math.sin(u) * l * 0.72, 0, l * 0.5, 1.05, 1.25, -(Math.PI / 2 - u));
        }
      });
    const barisan = (a, R, n, h) =>
      di(a, R, (p) => {
        for (let i = 0; i < n; i++) {
          const x = (i - (n - 1) / 2) * 2.7,
            ph = r() < 0.3,
            y = tiang(p, x, ph ? h * (0.3 + r() * 0.35) : h, 0.8);
          if (!ph) {
            p(x, y + 0.18, 0, 1.35, 0.36, 1.35);
            if (i < n - 1 && r() < 0.8) p(x + 1.35, y + 0.72, 0, 2.62, 0.7, 1.05, r() < 0.25 ? -0.13 : 0);
          }
        }
      });
    const menara = (a, R, h) =>
      di(a, R, (p) => {
        let y = 0,
          l = 3.4;
        while (y < h) {
          const t = 1.1 + r() * 0.8;
          p((r() - 0.5) * 0.3, y + t / 2, (r() - 0.5) * 0.3, l, t, l);
          y += t;
          p(0, y + 0.12, 0, l * 1.14, 0.24, l * 1.14);
          y += 0.24;
          l *= 0.86;
        }
      });
    gapura(0.35, 15, 2.7, 4.6, 0);
    gapura(-0.72, 19, 3.1, 6, 1);
    barisan(1.15, 17, 5, 5.2);
    barisan(-1.45, 16, 5, 4.4);
    menara(0.02, 30, 13);
    menara(-0.38, 27, 9);
    menara(0.82, 29, 12);
    gapura(2.42, 16, 2.6, 5, 1);
    gapura(-2.55, 18, 3, 6.2, 0);
    barisan(3.05, 27, 6, 7.5);
    menara(2.75, 31, 14);
    menara(-2.1, 28, 11);
    menara(-1.1, 31, 13);
    menara(1.7, 29, 10);
    for (let i = 0; i < 64; i++) {
      const a = r() * 6.283,
        R = 8.5 + r() * 17,
        s = 0.25 + Math.pow(r(), 2) * 0.8,
        x = Math.sin(a) * R,
        z = Math.cos(a) * R;
      if (Math.abs(x) < 4.5 && z > 0) continue;
      b(x, s * 0.4, z, s * (1 + r() * 0.8), s, s, r() * 3, (r() - 0.5) * 0.5);
    }
    const m = (this.m = new THREE.MeshStandardMaterial({ color: 0x6a7288, roughness: 0.88 }));
    m.onBeforeCompile = (s) => {
      s.vertexShader = s.vertexShader
        .replace('#include <common>', '#include <common>\nvarying vec3 lo;varying float id;')
        .replace(
          '#include <begin_vertex>',
          '#include <begin_vertex>\nlo=position;id=fract(float(gl_InstanceID)*.618);',
        );
      s.fragmentShader = s.fragmentShader
        .replace('#include <common>', `#include <common>\nvarying vec3 lo;varying float id;${RISAU}`)
        .replace(
          '#include <map_fragment>',
          `vec3 al=abs(lo)*2.;float md=al.x+al.y+al.z-max(al.x,max(al.y,al.z))-min(al.x,min(al.y,al.z));float n=fbm(lo.xy*3.+lo.z*2.7+id*40.);diffuseColor.rgb*=.5+.75*n+.25*id;diffuseColor.rgb*=1.+1.3*smoothstep(.93,.99,md)*smoothstep(.35,.6,n);`,
        );
    };
    const o = (this.o = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), m, K.length));
    o.castShadow = o.receiveShadow = true;
    o.frustumCulled = false;
    S.add(o);
    this.M = new THREE.Matrix4();
  }
  langkah(t, { naik, ledak, pulih, redam }) {
    const p = V(),
      s = V(),
      q = new THREE.Quaternion(),
      q2 = new THREE.Quaternion();
    this.o.visible = !redam;
    if (redam) return;
    this.K.forEach((k, i) => {
      const a = Math.max(0, t - naik - k.R * 0.022 - k.w * 0.45);
      p.copy(k.p);
      q.copy(k.q);
      let z = 1;
      if (a > 0) {
        const e = 1 - Math.exp(-a * 1.1),
          d = Math.max(0, t - ledak),
          f = k.f + (k.w - 0.3) * 0.1 * a,
          R = k.R * (1 + 0.1 * e) * (1 + 0.55 * (1 - Math.exp(-d * 2.4)));
        p.set(
          Math.sin(f) * R,
          k.p.y + e * (1.2 + k.v * k.v * 8) + 0.22 * Math.sin(t * 1.2 + k.w * 9) * e + d * (5 + k.w * 5) - d * d * 6.5,
          Math.cos(f) * R,
        );
        if (p.z < -5 && Math.abs(p.x) < 13)
          p.x += (p.x < 0 ? -1 : 1) * (1 - Math.exp(-a * 3.2)) * (13 - Math.abs(p.x)) * 0.9;
        if (p.z > 2 && Math.abs(p.x) < 5.5) p.x += (p.x < 0 ? -1 : 1) * e * (5.5 - Math.abs(p.x));
        q.premultiply(q2.setFromAxisAngle(k.a, e * (k.w - 0.3) * 1.6 + d * (1 + k.v * 3)));
        z = 1 - 0.25 * e * k.v;
        const h = 1 - Math.pow(1 - jepit((t - pulih - k.R * 0.013) / 0.42), 3);
        if (h > 0) {
          p.y = Math.max(p.y, -3);
          p.lerp(k.p, h);
          q.slerp(k.q, h);
          z += (1 - z) * h;
        }
      }
      this.M.compose(p, q, s.copy(k.s).multiplyScalar(z));
      this.o.setMatrixAt(i, this.M);
    });
    this.o.instanceMatrix.needsUpdate = true;
  }
}
// Gelembung kaca berusuk: cincin lahir satu per satu di atas tangan, menjauh sepanjang sumbu, menumpuk jadi labu.
export class Gelembung {
  constructor(E, o) {
    Object.assign(this, o);
    const F = `varying vec2 u;uniform float um,k,ge,sd;uniform vec3 w;${RISAU}void main(){vec2 p=(u*2.-1.)*1.25;float a=atan(p.y,p.x),r=length(p);float sisi=smoothstep(-.35,.8,cos(a-.6));float g=((ns(vec2(a*9.+sd*9.,sd+floor(um*30.)*.13))-.5)*.20+(ns(vec2(a*31.+sd,sd+floor(um*30.)*.31))-.5)*.07)*ge*sisi+(fbm3(vec2(a*2.+sd,um*3.))-.5)*.05;float R=.94+g,d=r-R;float t=mix(.018,.011,ge);float l=smoothstep(t,0.,abs(d))*1.5+smoothstep(.0,-.30,d)*0.+exp(d*9.)*step(d,0.)*.40+smoothstep(t*.7,0.,abs(d+.055))*.45;l*=.45+.55*smoothstep(-1.,.4,sin(a*1.-.9+sd))+ge*sisi*.5;gl_FragColor=vec4((w*.8+vec3(.4)*smoothstep(t*.6,0.,abs(d)))*l*k,0.);}`;
    this.C = o.lahir.map((b, i) => {
      const mt = new THREE.ShaderMaterial({
        vertexShader: VU,
        fragmentShader: F,
        uniforms: ser({ um: 0, k: 1, ge: i / (o.lahir.length - 1), sd: i * 1.7 + 0.3, w: W(o.warna) }),
        ...PRA,
      });
      const m = new THREE.Mesh(new THREE.PlaneGeometry(2.5, 2.5), mt);
      m.frustumCulled = false;
      E.tambah(m);
      return { b, m, U: mt.uniforms };
    });
    this.kt = new THREE.ShaderMaterial({
      vertexShader:
        'varying vec3 n,v,q;void main(){q=position;vec4 c=modelViewMatrix*vec4(position,1.);n=normalMatrix*normal;v=-c.xyz;gl_Position=projectionMatrix*c;}',
      fragmentShader: `varying vec3 n,v,q;uniform float k,t;uniform vec3 w;${RISAU}void main(){float f=1.-abs(dot(normalize(n),normalize(v)));float ru=pow(.5+.5*cos(q.z*20.+(fbm3(q.xy*2.+t)-.5)*3.),9.);float pt=step(.62,ns(vec2(q.y*26.,floor(t*30.)*.2+q.z*2.)))*smoothstep(.2,.8,q.x);gl_FragColor=vec4((w*(pow(f,3.)*1.5+ru*f*.75+pt*f*.5+.035)+vec3(.8)*pow(f,9.))*k,0.);}`,
      uniforms: ser({ k: 0, t: 0, w: W(o.warna) }),
      ...PRA,
      side: THREE.FrontSide,
    });
    this.ko = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 32), this.kt);
    this.ko.frustumCulled = false;
    E.tambah(this.ko);
  }
  langkah(t) {
    const p = this.pusat(t),
      d = V(...this.sumbu).normalize(),
      pe = Math.max(0, t - this.pecah),
      besar = 1 + pe * 7,
      ka = pe > 0 ? Math.max(0, 1 - pe / 0.17) : 1;
    for (const c of this.C) {
      const um = t - c.b;
      c.m.visible = um >= 0 && ka > 0;
      if (!c.m.visible) continue;
      const j = 3.5 * (1 - Math.exp(-um * 2.6)),
        R = 2.0 * Math.pow(Math.sin(Math.PI * Math.min(0.97, 0.05 + j / 4.1)), 0.6);
      c.m.position.copy(p).addScaledVector(d, 0.25 + j * besar);
      c.m.scale.setScalar(R * besar);
      c.m.lookAt(c.m.position.clone().add(d));
      c.U.um.value = um;
      c.U.k.value = ka * (0.75 + 1.6 * Math.exp(-um * 12)) * Math.min(1, um * 20 + 0.4);
    }
    const k = lembut(this.C[2].b, this.pecah - 0.06, t) * ka;
    this.ko.visible = k > 0;
    this.ko.position.copy(p).addScaledVector(d, 0.25 + 1.95 * besar);
    this.ko.scale.set(2.04 * besar, 2.04 * besar, 1.98 * besar);
    this.ko.lookAt(this.ko.position.clone().add(d));
    this.kt.uniforms.k.value = k;
    this.kt.uniforms.t.value = t;
  }
}
// Kelopak di belakang jam: sinar, garis tepi kosong, isi yang menyusul, ujung yang ditutup kepingan.
export class Kelopak {
  constructor(E, o) {
    Object.assign(this, o);
    this.mt = new THREE.ShaderMaterial({
      vertexShader: VU,
      fragmentShader: `varying vec2 u;uniform float sn,tp,isi,um,dn,k;${RISAU}
 void main(){vec2 p=(u*2.-1.)*15.;float r=length(p),a=atan(p.x,p.y);vec3 c=vec3(0.);float al=0.;if(r<5.5||r>15.)discard;
 for(int l=1;l>=0;l--){float N=12.,ge=float(l)*.5,L=l==0?12.9:10.4;float x=a/6.2831853*N+ge;float id=floor(x+.5);float q=(x-id)/N*6.2831853;float h=h11(id+float(l)*20.);float r0=6.7,s=(r-r0)/(L-r0+ (h-.5)*.7);float lb=1.62*pow(clamp(s,0.,1.)*(1.-clamp(s,0.,1.))*4.,.62)*(1.-.32*s);float d=lb-abs(q)*r;
  float un=clamp(tp*1.35-h*.35,0.,1.)*1.02,ui=clamp(isi*1.35-h*.35,0.,1.)*1.02;float di=step(0.,s)*step(s,1.);
  c+=vec3(1.6,1.05,.45)*smoothstep(.05,0.,abs(q)*r)*step(s,sn*(1.15+.5*h))*step(-.05,s)*(1.-.72*tp)*1.1;
  float gt=(smoothstep(.075,.02,abs(d-.03))*1.5+smoothstep(.03,.0,abs(d-.22))*.5)*di*step(s,un);float ap=exp(-abs(s-un)*16.)*step(s,un)*step(un,1.)*smoothstep(-.1,.1,d);
  if(d>0.&&di>.5&&s<ui){float ser=fbm3(vec2(q*r*4.5+id*3.,s*3.-um*.4));float su=smoothstep(.03,.0,abs(fract(s*7.-abs(q)*r*.9)-.5)-.44);vec3 w=mix(vec3(.42,.16,.85),vec3(.05,.16,.75),smoothstep(.0,.8,d));w=mix(w,vec3(.35,.75,1.5),smoothstep(.35,.0,s)*.8);w*=.22+.42*ser+.45*su;w+=vec3(.9,.7,.35)*smoothstep(.02,.0,abs(abs(q)*r-.42*lb))*smoothstep(.1,.3,s)*smoothstep(.9,.6,s)*.6;w+=vec3(1.8,1.1,.5)*smoothstep(.09,0.,ui-s)*step(ui,1.);c=mix(c,w*(l==0?1.:.6),.93);al=mix(al,.82,.9);}
  c+=vec3(1.9,1.2,.5)*gt*(l==0?1.:.65)+vec3(2.2,1.6,.9)*ap*(1.-step(1.,isi));}
 c*=1.+dn*.55;gl_FragColor=vec4(c*k,al*k);}`,
      uniforms: ser({ sn: 0, tp: 0, isi: 0, um: 0, dn: 0, k: 1 }),
      ...PRA,
    });
    this.o = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), this.mt);
    this.o.position.set(...o.pusat);
    this.o.frustumCulled = false;
    this.o.renderOrder = -2;
    E.tambah(this.o);
  }
  langkah(t) {
    const U = this.mt.uniforms,
      [a, b, c, d] = this.w;
    this.o.visible = t >= a && t < this.habis;
    if (!this.o.visible) return;
    this.o.rotation.z = (t - a) * 0.05;
    U.sn.value = lembut(a, a + 0.22, t);
    U.tp.value = lembut(b, b + 0.24, t);
    U.isi.value = lembut(c, d + 0.02, t);
    U.um.value = t - a;
    U.dn.value = this.denyut(t);
  }
}
// Pilar dua bahan: cahaya halus di kiri, api berjelaga di kanan.
export class PilarDua {
  constructor(E, o) {
    Object.assign(this, o);
    this.mt = new THREE.ShaderMaterial({
      vertexShader:
        'varying vec2 u;uniform vec3 ps;uniform float lb,tg;void main(){u=uv;vec3 kn=normalize(vec3(viewMatrix[0][0],0.,viewMatrix[2][0]));gl_Position=projectionMatrix*viewMatrix*vec4(ps+kn*(uv.x-.5)*lb*2.4+vec3(0.,uv.y*tg,0.),1.);}',
      fragmentShader: `varying vec2 u;uniform float t,k,x,lb,tg;${RISAU}void main(){float X=(u.x-.5)*2.4,Y=u.y*tg;float kaki=1.+1.1*exp(-Y*.8);X/=kaki;float ki=-.5+(fbm3(vec2(Y*.55-t*7.,3.))-.5)*.10,te=(fbm3(vec2(Y*.4-t*5.,8.))-.5)*.14-.04;
  float n=fbm(vec2(X*4.2+7.,Y*.42-t*6.5)),m=fbm(vec2(X*7.-3.,Y*.8-t*9.));float ka=.40+(n-.45)*1.05;vec3 c=vec3(0.);float al=0.;
  if(X<te&&X>ki){float s=(X-ki)/(te-ki);c=mix(vec3(.10,.26,.85),vec3(.62,.80,1.15),smoothstep(.0,.75,s))*(.45+.75*smoothstep(.3,.7,fbm3(vec2(X*16.,Y*.22-t*9.))));c+=vec3(1.1,1.4,1.9)*smoothstep(.10,0.,s)+vec3(1.3,1.35,1.4)*smoothstep(.80,1.,s);al=.92;}
  else if(X>=te&&X<ka){float s=(X-te)/max(.05,ka-te);float T=1.05-s*.95+(m-.5)*1.1;c=mix(vec3(.018,.012,.012),vec3(.55,.09,.015),smoothstep(.12,.32,T));c=mix(c,vec3(1.75,.55,.08),smoothstep(.34,.55,T));c=mix(c,vec3(2.3,1.55,.6),smoothstep(.72,.98,T));al=.96;}
  c+=vec3(.35,.6,1.3)*exp(-max(0.,ki-X)*9.)*step(X,ki)*.5+vec3(1.3,.45,.1)*exp(-max(0.,X-ka)*8.)*step(ka,X)*.35;
  float kk=smoothstep(x*1.25-.14,x*1.25+.06,n*.65+m*.35+.12);float u1=smoothstep(1.,.6,u.y);gl_FragColor=vec4(c,al)*kk*k*u1;}`,
      uniforms: ser({ t: 0, k: 1, x: 0, lb: 3, tg: o.tinggi ?? 40, ps: V(...o.pusat) }),
      ...PRA,
    });
    this.o = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), this.mt);
    this.o.frustumCulled = false;
    this.o.renderOrder = 3;
    E.tambah(this.o);
  }
  langkah(t) {
    const um = t - this.t,
      x = um / this.lama,
      U = this.mt.uniforms;
    this.o.visible = x >= 0 && x < 1;
    if (!this.o.visible) return;
    let d = 0;
    for (const [a, b] of this.denyut) if (um >= a) d += b * Math.exp(-(um - a) * 7);
    U.t.value = um;
    U.lb.value = this.R * (1 - Math.exp(-um * 30)) * (0.62 + d);
    U.x.value = jepit((x - 0.62) / 0.38);
    U.k.value = 1;
  }
}
// Jaring retak: beberapa garis utama dan sel tak beraturan, makin jauh dari pusat (makin dekat kamera) makin tebal.
export class JaringRetak {
  constructor(E, o) {
    Object.assign(this, o);
    this.mt = new THREE.ShaderMaterial({
      vertexShader: VU,
      fragmentShader: `varying vec2 u;varying vec3 wp;uniform float R,k,um;uniform vec2 ps;uniform vec3 w;${RISAU}void main(){vec2 q=wp.xz-ps;float r=length(q);if(r>R)discard;float a=atan(q.x,q.y);vec2 z=vec2(fbm3(q*.8),fbm3(q*.8+9.))-.5;float tb=mix(.012,.20,clamp(r/9.,0.,1.));float g=1e3;for(int i=0;i<7;i++){float b=float(i)*.8976+h11(float(i)+3.)*.7;vec2 d=vec2(sin(b),cos(b));vec2 e=q+z*(.55+r*.10)+(vec2(ns(q*2.6),ns(q*2.6+5.))-.5)*(.10+r*.03);g=min(g,dot(e,d)>0.?abs(dot(e,vec2(d.y,-d.x)))*.8:1e3);}vec2 v=vor(q*.42+z*.55);float s=(v.y-v.x)*1.9;float dt=min(g,s*1.4+.02);float l=smoothstep(tb,tb*.35,dt),h=exp(-dt/(tb*2.+.03))*.30;float ta=smoothstep(R,R*.82,r+(z.x)*3.);vec3 c=mix(w,vec3(1.6),l*.6);gl_FragColor=vec4(c*(l*2.2+h)*k*ta,0.);}`,
      uniforms: ser({ R: 1, k: 1, um: 0, ps: new THREE.Vector2(o.pusat[0], o.pusat[2]), w: V(1, 1, 1) }),
      ...PRA,
    });
    this.o = new THREE.Mesh(new THREE.PlaneGeometry(44, 44).rotateX(-Math.PI / 2), this.mt);
    this.o.position.set(...o.pusat);
    this.o.frustumCulled = false;
    E.tambah(this.o);
    this.w = [V(1.1, 1.4, 2), V(1.9, 1.25, 0.5), V(1.7, 0.5, 0.08)];
  }
  langkah(t) {
    const um = t - this.t,
      x = um / this.lama;
    this.o.visible = x >= 0 && x < 1;
    if (!this.o.visible) return;
    const U = this.mt.uniforms;
    U.R.value = 20 * (1 - Math.exp(-um * this.laju));
    U.k.value = (1 - x) * (1 - x) * 1.2;
    U.w.value
      .copy(this.w[0])
      .lerp(this.w[1], lembut(0.0, 0.16, x))
      .lerp(this.w[2], lembut(0.16, 0.55, x));
  }
}
// Jarum api: garis depan dunia yang pulih, menyebar dari kaki.
export class JarumApi {
  constructor(E, o) {
    Object.assign(this, o);
    const n = o.n ?? 240,
      r = acak(71),
      g = new THREE.InstancedBufferGeometry(),
      q = new THREE.PlaneGeometry(1, 1, 1, 5);
    g.index = q.index;
    g.attributes = { ...q.attributes };
    const a = new Float32Array(n * 4);
    for (let i = 0; i < n; i++)
      a.set([(i / n) * 6.2832 + r() * 0.05, 0.35 + Math.pow(r(), 2.2) * 1.5, 0.6 + r() * 0.9, r()], i * 4);
    g.setAttribute('a', new THREE.InstancedBufferAttribute(a, 4));
    g.instanceCount = n;
    this.mt = new THREE.ShaderMaterial({
      vertexShader: `attribute vec4 a;uniform float R,t;varying vec2 u;varying float f;${RISAU}void main(){u=uv;f=a.w;vec3 d=vec3(sin(a.x),0.,cos(a.x));float l=a.y*(.35+.16*min(R,9.))*(.6+.8*h11(floor(t*30.)*.37+a.w*50.));vec3 p=d*(R-.35*a.w+l*uv.y)+vec3(0.,.05+l*(.55*a.w+.12)*pow(uv.y,1.5),0.);vec4 c=viewMatrix*vec4(p,1.);vec3 dv=mat3(viewMatrix)*normalize(d+vec3(0.,.5*a.w+.1,0.));vec2 s=normalize(vec2(-dv.y,dv.x)+1e-5);c.xy+=s*(uv.x-.5)*a.z*(.10+.018*R)*pow(1.-uv.y,.7);gl_Position=projectionMatrix*c;}`,
      fragmentShader:
        'varying vec2 u;varying float f;uniform float k;void main(){float y=u.y,x=1.-abs(u.x*2.-1.);float T=x*(1.15-y);vec3 c=mix(vec3(1.1,.16,.02),vec3(2.,.95,.18),smoothstep(.12,.45,T));c=mix(c,vec3(2.4,2.2,1.7),smoothstep(.45,.85,T));gl_FragColor=vec4(c*k*smoothstep(0.,.25,x)*smoothstep(1.,.7,y),0.);}',
      uniforms: ser({ R: 0, t: 0, k: 1 }),
      ...PRA,
    });
    this.o = new THREE.Mesh(g, this.mt);
    this.o.frustumCulled = false;
    E.tambah(this.o);
  }
  langkah(t) {
    const R = this.R(t);
    this.o.visible = R > 0.05 && R < this.batas;
    if (!this.o.visible) return;
    const U = this.mt.uniforms;
    U.R.value = R;
    U.t.value = t;
    U.k.value = 1.1 * (1 - lembut(this.batas * 0.55, this.batas, R));
  }
}
