// Tokoh: model VRM CC0 yang diganti baju dan warnanya, jubah dan syal yang disimulasikan, dan pedang.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { VRMLoaderPlugin, VRMUtils, MToonMaterial } from '@pixiv/three-vrm';
import { Rangka, Lakon, terapkan, V, Qe } from './gerak.js';
import { Kain } from './kain.js';
const muatGltf = new GLTFLoader();
muatGltf.register((p) => new VRMLoaderPlugin(p));
const warnai = (tex, fn) => {
  const im = tex.image,
    c = document.createElement('canvas');
  c.width = im.width;
  c.height = im.height;
  const x = c.getContext('2d', { willReadFrequently: true });
  x.drawImage(im, 0, 0);
  const d = x.getImageData(0, 0, c.width, c.height),
    a = d.data;
  for (let i = 0; i < a.length; i += 4) {
    const n = i / 4,
      r = fn(a[i] / 255, a[i + 1] / 255, a[i + 2] / 255, (n % c.width) / c.width, Math.floor(n / c.width) / c.height);
    if (r) {
      a[i] = r[0] * 255;
      a[i + 1] = r[1] * 255;
      a[i + 2] = r[2] * 255;
    }
  }
  x.putImageData(d, 0, 0);
  const t = new THREE.CanvasTexture(c);
  t.flipY = tex.flipY;
  t.colorSpace = tex.colorSpace;
  t.wrapS = tex.wrapS;
  t.wrapT = tex.wrapT;
  t.anisotropy = 4;
  return t;
};
const C = (h) => new THREE.Color(h),
  tangga = (l, a, b) => [0, 1, 2].map((i) => a[i] + (b[i] - a[i]) * l),
  rgb = (h) => [((h >> 16) & 255) / 255, ((h >> 8) & 255) / 255, (h & 255) / 255];
export const GAYA = {
  pahlawan: {
    atas: [0x8d92ad, 0xfbf6ee],
    celana: [0x11131f, 0x3a4160],
    sepatu: [0x15131a, 0x5a5262],
    sarung: [0x14141f, 0x3c4058],
    rambut: 0x3d4a78,
    rambutGelap: 0x131830,
    jubah: 0xf4eee4,
    jubahGelap: 0x7d86ad,
    dalam: 0x27306b,
    dalamGelap: 0x10153a,
    syal: 0xd22a3c,
    syalGelap: 0x5c0d2a,
    tepi: 0xd9a441,
    mata: null,
    bilah: 0xe9f3ff,
    sinar: 0x7fd0ff,
  },
  bayangan: {
    atas: [0x050509, 0x17151f],
    celana: [0x040407, 0x14121a],
    sepatu: [0x030305, 0x121016],
    sarung: [0x050508, 0x17141c],
    kulit: [0x07070b, 0x16131d],
    rambut: 0x0c0b12,
    rambutGelap: 0x030306,
    jubah: 0x14121b,
    jubahGelap: 0x050509,
    dalam: 0x3a0a12,
    dalamGelap: 0x120308,
    syal: 0x24101a,
    syalGelap: 0x0a0409,
    tepi: 0xff5a2a,
    mata: 0xff6a30,
    bilah: 0x2a2430,
    sinar: 0xff5a2a,
    bayang: true,
  },
};
export const bahanKain = (o) => {
  const m = new MToonMaterial({ side: o.sisi ?? THREE.FrontSide });
  m.color.copy(C(o.terang));
  m.shadeColorFactor.copy(C(o.gelap));
  m.shadingToonyFactor = 0.82;
  m.shadingShiftFactor = -0.02;
  m.giEqualizationFactor = 0.6;
  if (o.peta) {
    m.map = o.peta;
    m.shadeMultiplyTexture = o.peta;
  }
  m.parametricRimColorFactor = C(0x000000);
  m.parametricRimFresnelPowerFactor = 3.2;
  m.rimLightingMixFactor = 0.0;
  return m;
};
const petaTepi = (dasar, tepi, o = {}) => {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const x = c.getContext('2d');
  x.fillStyle = '#ffffff';
  x.fillRect(0, 0, 512, 512); // lipatan halus
  for (let i = 0; i < 40; i++) {
    const a = Math.sin(i * 12.9) * 0.5 + 0.5;
    x.fillStyle = `rgba(60,70,120,${0.03 + 0.05 * a})`;
    x.fillRect(i * 13, 0, 4 + a * 8, 512);
  }
  x.strokeStyle = tepi;
  x.lineWidth = o.lebar ?? 16;
  const j = o.jarak ?? 16;
  x.beginPath();
  if (o.samping !== false) {
    x.moveTo(j, 0);
    x.lineTo(j, 512 - j);
    x.lineTo(512 - j, 512 - j);
    x.lineTo(512 - j, 0);
  } else {
    x.moveTo(0, 512 - j);
    x.lineTo(512, 512 - j);
  }
  x.stroke();
  x.lineWidth = 3;
  x.beginPath();
  if (o.samping !== false) {
    x.moveTo(j + 22, 0);
    x.lineTo(j + 22, 512 - j - 22);
    x.lineTo(512 - j - 22, 512 - j - 22);
    x.lineTo(512 - j - 22, 0);
  } else {
    x.moveTo(0, 512 - j - 22);
    x.lineTo(512, 512 - j - 22);
  }
  x.stroke();
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
};
export function buatPedang(g) {
  const G = new THREE.Group();
  const s = new THREE.Shape();
  s.moveTo(-0.021, 0);
  s.lineTo(-0.024, 0.95);
  s.quadraticCurveTo(-0.02, 1.08, 0.02, 1.17);
  s.lineTo(0.018, 0.96);
  s.lineTo(0.019, 0);
  s.closePath();
  const geo = new THREE.ExtrudeGeometry(s, {
    depth: 0.005,
    bevelEnabled: true,
    bevelThickness: 0.004,
    bevelSize: 0.005,
    bevelSegments: 1,
    curveSegments: 8,
  });
  geo.translate(0, 0.1, -0.0025);
  const logam = new THREE.MeshStandardMaterial({
    color: g.bilah,
    metalness: 0.55,
    roughness: 0.22,
    emissive: g.sinar,
    emissiveIntensity: 0.12,
  });
  const B = new THREE.Mesh(geo, logam);
  G.add(B);
  const garis = new THREE.Mesh(
    new THREE.PlaneGeometry(0.0045, 0.98),
    new THREE.MeshBasicMaterial({ color: C(g.sinar).multiplyScalar(2.2), side: THREE.DoubleSide }),
  );
  garis.position.set(-0.002, 0.62, 0.0072);
  const g2 = garis.clone();
  g2.position.z = -0.0072;
  G.add(garis, g2);
  const emas = new THREE.MeshStandardMaterial({
    color: g.tepi,
    metalness: 0.8,
    roughness: 0.32,
    emissive: g.tepi,
    emissiveIntensity: 0.08,
  });
  const cincin = new THREE.Mesh(new THREE.TorusGeometry(0.052, 0.0085, 8, 28, Math.PI * 1.72), emas);
  cincin.position.y = 0.085;
  cincin.rotation.z = 0.45;
  const palang = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.03, 0.022), emas);
  palang.position.y = 0.085;
  const gagang = new THREE.Mesh(
    new THREE.CylinderGeometry(0.0125, 0.0145, 0.27, 10),
    new THREE.MeshStandardMaterial({ color: 0x1d1b2a, roughness: 0.7 }),
  );
  gagang.position.y = -0.06;
  const pom = new THREE.Mesh(new THREE.OctahedronGeometry(0.021), emas);
  pom.position.y = -0.2;
  G.add(cincin, palang, gagang, pom);
  G.userData = { logam, garis, g2, warna: C(g.sinar) };
  G.traverse((o) => {
    if (o.isMesh) o.castShadow = true;
  });
  return G;
}
export class Tokoh {
  static async muat(url, namaGaya) {
    const g = await muatGltf.loadAsync(url);
    const T = new Tokoh();
    T.gaya = GAYA[namaGaya];
    const v = (T.vrm = g.userData.vrm);
    VRMUtils.rotateVRM0(v);
    T.v0 = v.meta.metaVersion === '0';
    T.grup = new THREE.Group();
    T.grup.add(v.scene);
    T.lain = new THREE.Group();
    T._bahan(v);
    v.scene.updateMatrixWorld(true);
    const H = v.humanoid,
      re = {};
    for (const n of [
      'hips',
      'spine',
      'chest',
      'upperChest',
      'neck',
      'head',
      ...['left', 'right'].flatMap((s) =>
        ['Shoulder', 'UpperArm', 'LowerArm', 'Hand', 'UpperLeg', 'LowerLeg', 'Foot', 'Toes'].map((b) => s + b),
      ),
    ])
      re[n] = H.getNormalizedBoneNode(n).getWorldPosition(V());
    T.rehat = re;
    T.rk = new Rangka(re);
    T.pedang = buatPedang(T.gaya);
    T.lain.add(T.pedang);
    T._busana();
    T.waktu = -1;
    return T;
  }
  _bahan(v) {
    const g = this.gaya,
      terang = (r, gg, b) => r * 0.3 + gg * 0.59 + b * 0.11;
    const hasil = {};
    const gantiPeta = (m, fn) => {
      const k = m.map.uuid;
      const t = (hasil[k] ??= warnai(m.map, fn));
      m.map = t;
      m.shadeMultiplyTexture = t;
    };
    this.mt = [];
    const rambut = {};
    v.scene.traverse((o) => {
      if (!o.isMesh) return;
      o.frustumCulled = false;
      o.castShadow = true;
      o.receiveShadow = true;
      const L = Array.isArray(o.material) ? o.material : [o.material];
      for (const m of L) {
        const n = m.name;
        if (/AccessoryNeck/.test(n)) {
          o.visible = false;
        } else if (/Tops/.test(n)) {
          const [a, b] = g.atas.map(rgb);
          gantiPeta(m, (r, gr, bl, x, y) => {
            let l = terang(r, gr, bl);
            if (l < 0.42 && !g.bayang) l = 0.55 + l * 1.25;
            else if (l < 0.62 && bl - r > 0.2) l = 0.42;
            l = Math.min(1, l);
            if (y > 0.36) {
              const dx = Math.abs(x - 0.5),
                e = rgb(g.tepi);
              const lb = 0.052 + Math.max(0, 0.62 - y) * 0.2;
              if (Math.abs(dx - lb) < 0.0065 || Math.abs(y - 0.9) < 0.006) return e.map((c) => c * (0.55 + l * 0.5));
              if (dx < lb) return tangga(l * 0.8, rgb(g.dalamGelap), rgb(g.dalam));
              if (Math.abs(dx - lb - 0.02) < 0.0022) return tangga(l * 0.6, a, b);
              if (y > 0.905) return tangga(l * 0.7, rgb(g.dalamGelap), rgb(g.dalam));
            }
            return tangga(l, a, b);
          });
          m.color.set(0xffffff);
          m.shadeColorFactor.set(g.bayang ? 0x333344 : 0x8c93bd);
        } else if (/Bottoms/.test(n)) {
          const [a, b] = g.celana.map(rgb);
          gantiPeta(m, (r, gr, bl) => tangga(Math.min(1, terang(r, gr, bl) * 3.2), a, b));
          m.color.set(0xffffff);
        } else if (/Shoes/.test(n)) {
          const [a, b] = g.sepatu.map(rgb);
          gantiPeta(m, (r, gr, bl) => tangga(Math.min(1, terang(r, gr, bl) * 3), a, b));
          m.color.set(0xffffff);
        } else if (/Body_00_SKIN/.test(n)) {
          const [a, b] = g.sarung.map(rgb),
            K = g.kulit?.map(rgb);
          gantiPeta(m, (r, gr, bl, x, y) => {
            const l = terang(r, gr, bl);
            return tangga(Math.min(1, Math.max(0, (l - 0.45) * 1.7)), a, b);
          });
        } else if (/Face_00_SKIN/.test(n) && g.kulit) {
          const K = g.kulit.map(rgb);
          gantiPeta(m, (r, gr, bl) => tangga(terang(r, gr, bl) * 0.8, K[0], K[1]));
        } else if (/HAIR/i.test(n)) {
          m.color.set(g.rambut);
          m.shadeColorFactor.set(g.rambutGelap);
          m.emissive?.set(0);
        } else if (/FaceBrow|Eyelash|Eyeline/.test(n)) {
          m.color.set(g.bayang ? 0x050508 : 0x1c2036);
          m.shadeColorFactor.set(g.bayang ? 0x020204 : 0x10132a);
        } else if (/EyeIris/.test(n) && g.mata) {
          m.emissive.set(g.mata);
          m.emissiveIntensity = 3;
        } else if (/EyeWhite/.test(n) && g.bayang) {
          m.color.set(0x110c12);
          m.shadeColorFactor.set(0x08060a);
        }
        if (m.outlineColorFactor) {
          m.outlineColorFactor.set(g.bayang ? 0x000000 : /SKIN/.test(n) ? 0x6b3440 : 0x1a1c33);
          m.outlineLightingMixFactor = 0.2;
        }
        if (m.isMToonMaterial) {
          m.userData.dasarEmisi = m.emissive.clone();
          m.userData.dasarKuat = m.emissiveIntensity;
          m.parametricRimFresnelPowerFactor = 2.6;
          m.parametricRimLiftFactor = 0;
          m.rimLightingMixFactor = 0;
          if (!this.mt.includes(m)) this.mt.push(m);
        }
      }
      if (L.length === 1 && /HAIR/i.test(L[0].name) && o.isSkinnedMesh && o.parent) {
        const k = o.skeleton.uuid + L[0].name;
        (rambut[k] ??= []).push(o);
      }
    });
    // gabung puluhan helai rambut yang berbagi geometri supaya digambar sekali
    for (const L of Object.values(rambut)) {
      if (L.length < 2) continue;
      const a = L[0],
        ix = [];
      for (const o of L) {
        const s = o.geometry.index;
        const d = o.geometry.drawRange;
        const n = d.count === Infinity ? s.count : d.count;
        for (let i = 0; i < n; i++) ix.push(s.array[(d.start || 0) + i]);
      }
      const geo = a.geometry.clone();
      geo.setIndex(ix);
      geo.setDrawRange(0, Infinity);
      geo.clearGroups();
      a.geometry = geo;
      for (const o of L.slice(1)) o.parent.remove(o);
    }
  }
  _busana() {
    const g = this.gaya,
      L = this.lain;
    const buat = (k, terang, gelap, dT, dG, peta, peta2, tebal = 0.03) => {
      for (const [sisi, t, gl, p] of [
        [THREE.FrontSide, terang, gelap, peta],
        [THREE.BackSide, dT, dG, peta2],
      ]) {
        const m = bahanKain({ sisi, terang: t, gelap: gl, peta: p });
        const o = new THREE.Mesh(k.g, m);
        o.castShadow = sisi === THREE.FrontSide;
        o.receiveShadow = true;
        o.frustumCulled = false;
        L.add(o);
        m.userData.dasarEmisi = C(0);
        m.userData.dasarKuat = 1;
        this.mt.push(m);
        // sisi luar kain menang beberapa sentimeter dari badan, kain di bawahnya, dan lapisan dalamnya sendiri, jadi tembusan kecil tidak terlihat (selendang dikecualikan: kedua sisinya bisa menghadap luar)
        m.polygonOffset = true;
        o.onBeforeRender = (_, __, kam) => {
          const d = Math.max(0.3, kam.position.distanceTo(k.g.boundingSphere.center));
          m.polygonOffsetUnits =
            ((-kam.near * (sisi === THREE.FrontSide || tebal > 0.06 ? tebal : tebal - 0.15)) / (d * d)) * 16777216;
        };
      }
    };
    const tepi = '#' + g.tepi.toString(16).padStart(6, '0');
    // ekor jubah: terbuka di depan
    const n = 30,
      b = 15;
    this.jubah = new Kain({ kolom: n, baris: b, redam: 0.972, ulang: 9, kaku: 0.5 });
    this.jJubah = (i, j, v) => {
      const u = i / (n - 1),
        a = ((20 + u * 320) * Math.PI) / 180,
        w = j / (b - 1),
        R = 0.128 + w * 0.19 + Math.sin(u * Math.PI * 7) * 0.012 * w;
      const y =
        this.rehat.hips.y +
        0.085 -
        w * 0.83 * (1 - 0.13 * Math.pow(Math.abs(u - 0.5) * 2, 3) * 0 + 0.12 * Math.cos((u - 0.5) * Math.PI * 2) * 0.6);
      v.set(Math.sin(a) * R * 1.18, y, Math.cos(a) * R * 0.93 - 0.004);
      const h = this.rehat.hips;
      v.sub(h);
      v.applyQuaternion(this.hasil.q.hips).add(this.hasil.p.hips);
      return this.keDunia(v);
    };
    buat(
      this.jubah,
      g.jubah,
      g.jubahGelap,
      g.dalam,
      g.dalamGelap,
      petaTepi(0, tepi, { lebar: 9, jarak: 9 }),
      petaTepi(0, '#8f97d8', { lebar: 5 }),
    );
    // jubah setengah di bahu kiri
    const cn = 12,
      cb = 11;
    this.bahu = new Kain({ kolom: cn, baris: cb, redam: 0.968, ulang: 8, kaku: 0.4 });
    this.jBahu = (i, j, v) => {
      const u = i / (cn - 1),
        a = ((48 + u * 150) * Math.PI) / 180,
        w = j / (cb - 1),
        R = 0.095 + w * 0.1;
      v.set(
        0.052 + Math.sin(a) * (R + 0.075 * Math.min(1, w * 3 + 0.45)),
        0.142 - w * 0.6 - 0.02 * Math.sin(u * Math.PI),
        Math.cos(a) * R * 0.95 - 0.012,
      );
      v.applyQuaternion(this.hasil.q.upperChest).add(this.hasil.p.upperChest);
      return this.keDunia(v);
    };
    buat(this.bahu, g.dalam, g.dalamGelap, g.jubah, g.jubahGelap, petaTepi(0, tepi, { lebar: 20 }), null, 0.055);
    // syal: lilitan di leher dan dua ekor panjang
    const lilit = new THREE.TorusGeometry(0.074, 0.034, 10, 28);
    lilit.rotateX(Math.PI / 2);
    const p = lilit.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i),
        y = p.getY(i),
        z = p.getZ(i),
        a = Math.atan2(x, z);
      p.setXYZ(i, x * 1.05, y * 1.05 + Math.cos(a) * -0.02 + Math.sin(a * 5) * 0.006, z * 1.08);
    }
    lilit.computeVertexNormals();
    const ms = bahanKain({ terang: g.syal, gelap: g.syalGelap, sisi: THREE.DoubleSide });
    this.lilit = new THREE.Mesh(lilit, ms);
    this.lilit.castShadow = true;
    ms.userData.dasarEmisi = C(0);
    ms.userData.dasarKuat = 1;
    this.mt.push(ms);
    L.add(this.lilit);
    this.syal = [0, 1].map((e) => {
      const kb = [4, 22],
        pj = e ? 1.12 : 1.38,
        k = new Kain({ kolom: kb[0], baris: kb[1], redam: 0.982, ulang: 8, kaku: 0.25, berat: -6.2, seret: 1.7 });
      k.j = (i, j, v) => {
        const w = j / (kb[1] - 1);
        v.set(
          (e ? 0.05 : -0.015) + (i / (kb[0] - 1) - 0.5) * (0.085 + 0.05 * w),
          0.02 - w * 0.25 * 0,
          -0.088 - 0.01 * j * 0,
        );
        v.y -= w * pj * 0.55;
        v.z -= w * pj * 0.8;
        v.applyQuaternion(this.hasil.q.neck).add(this.hasil.p.neck);
        return this.keDunia(v);
      };
      buat(
        k,
        g.syal,
        g.syalGelap,
        g.syal,
        g.syalGelap,
        petaTepi(0, tepi, { samping: false, lebar: 26, jarak: 22 }),
        petaTepi(0, tepi, { samping: false, lebar: 26, jarak: 22 }),
        0.08,
      );
      return k;
    });
    // sabuk dan pelindung lengan
    const emas = new THREE.MeshStandardMaterial({ color: g.tepi, metalness: 0.75, roughness: 0.35 });
    const kulit = bahanKain({ terang: 0x2b2c42, gelap: 0x0f1022, sisi: THREE.DoubleSide });
    this.pasangan = [];
    const tempel = (m, tulang, pos, rot) => {
      m.castShadow = true;
      L.add(m);
      this.pasangan.push([m, tulang, V(...pos), Qe(rot)]);
    };
    const sabuk = new THREE.Mesh(new THREE.CylinderGeometry(0.128, 0.133, 0.05, 28, 1, true), kulit);
    sabuk.scale.set(1.13, 1, 0.9);
    tempel(sabuk, 'hips', [0, 0.075, -0.003], [0, 0, 0]);
    const kep = new THREE.Mesh(new THREE.TorusGeometry(0.026, 0.006, 6, 20, Math.PI * 1.7), emas);
    tempel(kep, 'hips', [0, 0.075, 0.12], [0, 0, 40]);
    for (const s of ['left', 'right']) {
      const t = s === 'left' ? 1 : -1;
      const lp = new THREE.Mesh(new THREE.CylinderGeometry(0.043, 0.034, 0.125, 14, 1, true), kulit);
      tempel(lp, s + 'LowerArm', [t * 0.165, 0, 0.008], [0, 0, t * 90]);
      for (const x of [0.11, 0.225]) {
        const r = new THREE.Mesh(new THREE.TorusGeometry(x < 0.2 ? 0.0435 : 0.0345, 0.0042, 6, 20), emas);
        tempel(r, s + 'LowerArm', [t * x, 0, 0.008], [0, 90, 0]);
      }
      const bt = new THREE.Mesh(new THREE.CylinderGeometry(0.061, 0.05, 0.3, 16, 1, true), kulit);
      tempel(bt, s + 'LowerLeg', [0, -0.27, -0.012], [0, 0, 0]);
      const r = new THREE.Mesh(new THREE.TorusGeometry(0.0615, 0.005, 6, 22), emas);
      tempel(r, s + 'LowerLeg', [0, -0.12, -0.012], [90, 0, 0]);
    }
    const pundak = new THREE.Mesh(
      new THREE.SphereGeometry(0.083, 20, 10, 0, Math.PI * 2, 0, Math.PI * 0.52),
      bahanKain({ terang: g.jubah, gelap: g.jubahGelap, sisi: THREE.DoubleSide }),
    );
    pundak.scale.set(1, 0.72, 1.05);
    tempel(pundak, 'leftUpperArm', [0.035, 0.012, 0], [0, 0, -14]);
    const rp = new THREE.Mesh(new THREE.TorusGeometry(0.083, 0.0055, 6, 28), emas);
    rp.scale.set(1, 1.05, 1);
    tempel(rp, 'leftUpperArm', [0.035, 0.01, 0], [90, -14, 0]);
    if (g.bayang) {
      // topeng dan tanduk untuk lawan
      const tm = new THREE.MeshStandardMaterial({ color: 0x0d0b12, roughness: 0.35, metalness: 0.4 });
      const tp = new THREE.Mesh(new THREE.SphereGeometry(0.098, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.62), tm);
      tp.rotation.x = Math.PI / 2;
      tp.scale.set(0.86, 1.1, 1);
      const G = new THREE.Group();
      G.add(tp);
      for (const s of [-1, 1]) {
        const kt = [
          V(s * 0.05, 0.09, 0.02),
          V(s * 0.11, 0.17, -0.01),
          V(s * 0.12, 0.27, -0.08),
          V(s * 0.07, 0.36, -0.17),
        ];
        const c = new THREE.CatmullRomCurve3(kt);
        const tg = new THREE.TubeGeometry(c, 14, 0.017, 7);
        const pp = tg.attributes.position;
        for (let i = 0; i <= 14; i++) {
          const pt = c.getPoint(i / 14);
          for (let j = 0; j <= 7; j++) {
            const a = i * 8 + j;
            const f = 1 - (i / 14) * 0.93;
            pp.setXYZ(
              a,
              pt.x + (pp.getX(a) - pt.x) * f,
              pt.y + (pp.getY(a) - pt.y) * f,
              pt.z + (pp.getZ(a) - pt.z) * f,
            );
          }
        }
        tg.computeVertexNormals();
        G.add(new THREE.Mesh(tg, tm));
        const m = new THREE.Mesh(
          new THREE.PlaneGeometry(0.045, 0.009),
          new THREE.MeshBasicMaterial({ color: C(g.mata).multiplyScalar(5), side: THREE.DoubleSide }),
        );
        m.position.set(s * 0.036, 0.035, 0.112);
        m.rotation.set(-0.25, s * 0.35, s * 0.32);
        G.add(m);
      }
      tempel(G, 'head', [0, 0.045, 0.02], [0, 0, 0]);
    }
    this.L = L;
  }
  keDunia(v) {
    return v.applyAxisAngle(Yy, this.hadap).add(this.akar);
  }
  bilahDi(lakon, t, panjang = 1.2) {
    const P = lakon.di(t),
      r = this.rk.hitung(P),
      a = P.akar,
      h = (P.hadap * Math.PI) / 180;
    const q = r.p.genggam
        .clone()
        .applyAxisAngle(Yy, h)
        .add(V(...a)),
      b = r.p.bilah.clone().applyAxisAngle(Yy, h);
    return {
      pangkal: q.clone().addScaledVector(b, 0.25),
      ujung: q.clone().addScaledVector(b, panjang),
      arah: b,
      pegang: q,
    };
  }
  titik(n, geser = [0, 0, 0]) {
    return this.keDunia(
      V(...geser)
        .applyQuaternion(this.hasil.q[n])
        .add(this.hasil.p[n]),
    );
  }
  langkah(t, dt, lakon, angin) {
    const P = (this.P = lakon.di(t));
    this.akar = V(...P.akar);
    this.hadap = (P.hadap * Math.PI) / 180;
    this.hasil = this.rk.hitung(P);
    this.grup.position.copy(this.akar);
    this.grup.rotation.y = this.hadap;
    terapkan(this.vrm, this.hasil, P, this.rehat);
    const v = this.vrm;
    v.humanoid.update();
    const X = v.expressionManager;
    if (X) {
      X.setValue('angry', P.marah * 0.45);
      X.setValue('blink', P.mata);
      X.update();
    }
    this.grup.updateMatrixWorld(true);
    if (!this.pernah) {
      v.springBoneManager?.reset();
      this.pernah = true;
    }
    v.springBoneManager?.update(dt);
    const T = (n) => this.titik(n);
    const kaps = [];
    for (const s of ['left', 'right']) {
      const a = T(s + 'UpperLeg'),
        b = T(s + 'LowerLeg'),
        c = T(s + 'Foot');
      kaps.push([a, b, 0.092], [b, c, 0.066]);
    }
    kaps.push([T('hips'), T('chest'), 0.135]);
    const kb = [
      [T('hips'), T('upperChest'), 0.15],
      [T('leftUpperArm'), T('leftLowerArm'), 0.07],
      [T('leftLowerArm'), T('leftHand'), 0.055],
      ...kaps.slice(0, 4).map(([a, b, R], i) => [a, b, R + (i % 2 ? 0.05 : 0.085)]),
    ];
    const ks = [
      [T('hips'), T('upperChest'), 0.165],
      [T('upperChest'), T('neck'), 0.1],
      ...kaps.slice(0, 4).map(([a, b, R], i) => [a, b, R + (i % 2 ? 0.1 : 0.12)]),
    ];
    this.jubah.langkah(dt, this.jJubah, angin, kaps, this.lantai ?? 0);
    this.bahu.langkah(dt, this.jBahu, angin, kb, this.lantai ?? 0);
    for (const k of this.syal) k.langkah(dt, k.j, angin, ks, this.lantai ?? 0);
    const h = new THREE.Quaternion().setFromAxisAngle(Yy, this.hadap);
    for (const [m, n, p, q] of this.pasangan) {
      m.position.copy(this.keDunia(p.clone().applyQuaternion(this.hasil.q[n]).add(this.hasil.p[n])));
      m.quaternion.copy(h).multiply(this.hasil.q[n]).multiply(q);
    }
    this.lilit.position.copy(this.titik('neck', [0, 0.018, 0.006]));
    this.lilit.quaternion.copy(h).multiply(this.hasil.q.neck);
    const g = this.keDunia(this.hasil.p.genggam.clone());
    this.pedang.position.copy(g);
    const b = this.hasil.p.bilah.clone().applyAxisAngle(Yy, this.hadap),
      e = V(-1, 0, 0).applyQuaternion(this.hasil.q.rightHand).applyAxisAngle(Yy, this.hadap);
    this.pedang.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(e, b, e.clone().cross(b)));
  }
  // sesudah potongan kamera: kain dan rambut dimulai lagi pada pose baru, lalu dibiarkan jatuh sebentar
  ulang(t, lakon, angin, n = 36) {
    this.jubah.siap = this.bahu.siap = false;
    this.syal.forEach((k) => (k.siap = false));
    this.pernah = false;
    for (let i = 0; i < n; i++) this.langkah(t, 1 / 60, lakon, angin);
  }
  lihat(ya) {
    this.grup.visible = this.lain.visible = ya;
  }
  segarkan() {
    this.jubah.segarkan();
    this.bahu.segarkan();
    this.syal.forEach((k) => k.segarkan());
  }
  // kilat tepi badan: warna sRGB, kuat 0..3
  kilau(warna, kuat, isi = 0) {
    for (const m of this.mt) {
      if (!m.isMToonMaterial) continue;
      m.parametricRimColorFactor.copy(C(warna)).multiplyScalar(kuat);
      m.emissive.copy(m.userData.dasarEmisi).lerp(C(warna), Math.min(1, isi));
      m.emissiveIntensity = isi > 0 ? Math.max(m.userData.dasarKuat, isi) : m.userData.dasarKuat;
    }
  }
}
const Yy = V(0, 1, 0);
export { Lakon };
