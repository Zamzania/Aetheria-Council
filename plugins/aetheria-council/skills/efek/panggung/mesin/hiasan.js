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
