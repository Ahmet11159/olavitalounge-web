// O Lavita Lounge · tatlıların kodla kurulan 3D modelleri
// Tarif (tatli-tarifleri.js) → three.js nesnesi: katmanlar alttan üste dizilir, süsler yüzeye yerleşir.
// Dokular tuvalde üretilir (renk + kabartma); ölçüler santimetre, doku tekrarları da santimetreyle.
import * as THREE from 'three';
import { toCreasedNormals, mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { TARIFLER } from './tatli-tarifleri.js?v=20261214b';

const V2 = THREE.Vector2;
const V3 = THREE.Vector3;
const TAU = Math.PI * 2;
const YUKARI = new V3(0, 1, 0);

// ---------------------------------------------------------------- yardımcılar
function karma(s) {
  let h = 2166136261;
  for (const c of s) { h ^= c.codePointAt(0); h = Math.imul(h, 16777619); }
  return h >>> 0;
}
function rastgele(tohum) {
  let a = tohum >>> 0 || 1;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const ara = (R, a, b) => a + (b - a) * R();
const sec = (R, l) => l[Math.floor(R() * l.length) % l.length];
const sinir = (x, a, b) => Math.min(b, Math.max(a, x));
const yumus = (a, b, x) => { const t = sinir((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const hex = (h) => { const n = parseInt(h.slice(1), 16); return [(n >> 16 & 255) / 255, (n >> 8 & 255) / 255, (n & 255) / 255]; };
const karis = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const css = (c, a = 1) => `rgba(${Math.round(c[0] * 255)},${Math.round(c[1] * 255)},${Math.round(c[2] * 255)},${a})`;

function quatYaw(y, x = 0, z = 0) { return new THREE.Quaternion().setFromEuler(new THREE.Euler(x, y, z, 'YXZ')); }

// ---------------------------------------------------------------- dokular
const S = 512;
function gurultu(boy, periyot, oktav, R) {
  const out = new Float32Array(boy * boy);
  let g = 1;
  for (let o = 0; o < oktav; o++, g *= 0.5) {
    const p = periyot << o;
    const iz = new Float32Array(p * p);
    for (let i = 0; i < iz.length; i++) iz[i] = R();
    const k = p / boy;
    for (let y = 0; y < boy; y++) {
      const fy = y * k, y0 = fy | 0, ty = fy - y0, sy = ty * ty * (3 - 2 * ty);
      const r0 = (y0 % p) * p, r1 = ((y0 + 1) % p) * p;
      for (let x = 0; x < boy; x++) {
        const fx = x * k, x0 = fx | 0, tx = fx - x0, sx = tx * tx * (3 - 2 * tx);
        const xa = x0 % p, xb = (x0 + 1) % p;
        const a = iz[r0 + xa], b = iz[r0 + xb], c = iz[r1 + xa], d = iz[r1 + xb];
        out[y * boy + x] += g * (a + (b - a) * sx + (c - a) * sy + (a - b - c + d) * sx * sy);
      }
    }
  }
  let mn = Infinity, mx = -Infinity;
  for (let i = 0; i < out.length; i++) { const v = out[i]; if (v < mn) mn = v; if (v > mx) mx = v; }
  const s = 1 / (mx - mn || 1);
  for (let i = 0; i < out.length; i++) out[i] = (out[i] - mn) * s;
  return out;
}
function tuvalAc(boy) { const c = document.createElement('canvas'); c.width = c.height = boy; return c; }
// fn(i, o): o = [r, g, b, yükselti] (0..1)
function haritalar(boy, fn) {
  const c1 = tuvalAc(boy), c2 = tuvalAc(boy);
  const x1 = c1.getContext('2d'), x2 = c2.getContext('2d');
  const d1 = x1.createImageData(boy, boy), d2 = x2.createImageData(boy, boy);
  const o = [0, 0, 0, 0];
  for (let i = 0, j = 0; i < boy * boy; i++, j += 4) {
    fn(i, o);
    d1.data[j] = o[0] * 255; d1.data[j + 1] = o[1] * 255; d1.data[j + 2] = o[2] * 255; d1.data[j + 3] = 255;
    const h = o[3] * 255;
    d2.data[j] = d2.data[j + 1] = d2.data[j + 2] = h; d2.data[j + 3] = 255;
  }
  x1.putImageData(d1, 0, 0); x2.putImageData(d2, 0, 0);
  return [c1, c2];
}
const carp = (o, a, f) => { o[0] = a[0] * f; o[1] = a[1] * f; o[2] = a[2] * f; };

// Her doku: kaç cm'de tekrarlar, malzeme ayarları ve üretici
const DOKU = {
  sunger: {
    cm: 4.5, mat: { roughness: 0.92 }, kabart: 2.2,
    uret(R, a) {
      const n1 = gurultu(S, 4, 4, R), n2 = gurultu(S, 20, 3, R), n3 = gurultu(S, 56, 2, R);
      return haritalar(S, (i, o) => {
        const p = yumus(0.58, 0.74, n3[i]);
        carp(o, a, (0.9 + 0.18 * n1[i]) * (0.95 + 0.1 * n2[i]) * (1 - 0.42 * p));
        o[3] = 0.6 + 0.2 * n2[i] - 0.55 * p;
      });
    },
  },
  krema: {
    cm: 7, mat: { roughness: 0.58, sheen: 0.35, sheenRoughness: 0.6 }, kabart: 0.6,
    uret(R, a) {
      const n1 = gurultu(S, 3, 4, R), n2 = gurultu(S, 16, 2, R);
      return haritalar(S, (i, o) => { carp(o, a, 0.965 + 0.06 * n1[i]); o[3] = 0.5 + 0.3 * n1[i] + 0.06 * n2[i]; });
    },
  },
  cikolata: {
    cm: 9, mat: { roughness: 0.3, clearcoat: 0.85, clearcoatRoughness: 0.14 }, kabart: 0.25,
    uret(R, a) {
      const n1 = gurultu(S, 3, 4, R);
      return haritalar(S, (i, o) => { carp(o, a, 0.96 + 0.07 * n1[i]); o[3] = 0.5 + 0.12 * n1[i]; });
    },
  },
  kirinti: {
    cm: 3.5, mat: { roughness: 0.95 }, kabart: 3,
    uret(R, a) {
      const n1 = gurultu(S, 4, 3, R), n3 = gurultu(S, 48, 3, R);
      return haritalar(S, (i, o) => { carp(o, a, (0.74 + 0.46 * n3[i]) * (0.94 + 0.12 * n1[i])); o[3] = n3[i]; });
    },
  },
  toz: {
    cm: 2.5, mat: { roughness: 1 }, kabart: 1.4,
    uret(R, a) {
      const n1 = gurultu(S, 4, 3, R), n3 = gurultu(S, 64, 2, R);
      return haritalar(S, (i, o) => { carp(o, a, (0.84 + 0.26 * n3[i]) * (0.95 + 0.1 * n1[i])); o[3] = 0.25 * n1[i] + 0.75 * n3[i]; });
    },
  },
  jole: {
    cm: 9, mat: { roughness: 0.14, clearcoat: 1, clearcoatRoughness: 0.05, sheen: 0.2 }, kabart: 0.15,
    uret(R, a) {
      const n1 = gurultu(S, 3, 4, R);
      return haritalar(S, (i, o) => { carp(o, a, 0.9 + 0.18 * n1[i]); o[3] = 0.5 + 0.1 * n1[i]; });
    },
  },
  cheesecake: {
    cm: 5, mat: { roughness: 0.72, sheen: 0.2 }, kabart: 0.9,
    uret(R, a) {
      const n1 = gurultu(S, 4, 4, R), n3 = gurultu(S, 48, 2, R);
      return haritalar(S, (i, o) => {
        const p = yumus(0.7, 0.8, n3[i]);
        carp(o, a, (0.965 + 0.06 * n1[i]) * (1 - 0.1 * p));
        o[3] = 0.55 + 0.15 * n1[i] - 0.35 * p;
      });
    },
  },
  yanik: {
    cm: 7, mat: { roughness: 0.55, clearcoat: 0.35, clearcoatRoughness: 0.3 }, kabart: 1.6,
    uret(R, a, b) {
      const n1 = gurultu(S, 4, 4, R), n2 = gurultu(S, 12, 3, R), n3 = gurultu(S, 48, 2, R);
      return haritalar(S, (i, o) => {
        const m = yumus(0.32, 0.68, n1[i] * 0.7 + n2[i] * 0.3);
        const c = karis(b, a, m);
        carp(o, c, 0.9 + 0.16 * n3[i]);
        o[3] = 0.35 + 0.4 * m + 0.2 * n3[i];
      });
    },
  },
  brownie: {
    cm: 5, mat: { roughness: 0.6, clearcoat: 0.25, clearcoatRoughness: 0.35 }, kabart: 1.4,
    uret(R, a) {
      const n1 = gurultu(S, 4, 4, R), n2 = gurultu(S, 24, 3, R);
      return haritalar(S, (i, o) => {
        const c = 1 - yumus(0, 0.035, Math.abs(n1[i] - 0.5));
        carp(o, a, (0.9 + 0.16 * n2[i]) * (1 - 0.3 * c));
        o[3] = 0.55 + 0.2 * n2[i] - 0.4 * c;
      });
    },
  },
  waffle: {
    cm: 5, mat: { roughness: 0.66, clearcoat: 0.15 }, kabart: 1,
    uret(R, a) {
      const n1 = gurultu(S, 4, 4, R), n3 = gurultu(S, 40, 2, R);
      return haritalar(S, (i, o) => { carp(o, a, (0.86 + 0.22 * n1[i]) * (0.94 + 0.1 * n3[i])); o[3] = 0.5 + 0.3 * n3[i]; });
    },
  },
  muhallebi: {
    cm: 5, mat: { roughness: 0.45, clearcoat: 0.3, clearcoatRoughness: 0.25, sheen: 0.25 }, kabart: 0.8,
    uret(R, a) {
      const n1 = gurultu(S, 4, 4, R), n3 = gurultu(S, 36, 2, R);
      return haritalar(S, (i, o) => {
        const g = yumus(0.72, 0.86, n3[i]);
        carp(o, a, (0.97 + 0.05 * n1[i]) * (1 + 0.035 * g));
        o[3] = 0.45 + 0.15 * n1[i] + 0.35 * g;
      });
    },
  },
  pirinc: {
    // sütlaç: kremamsı süt, içinde yumuşak pirinç taneleri
    cm: 4, mat: { roughness: 0.5, clearcoat: 0.25, clearcoatRoughness: 0.3, sheen: 0.3, sheenRoughness: 0.5 }, kabart: 1.1,
    uret(R, a) {
      const c1 = tuvalAc(S), c2 = tuvalAc(S);
      const x1 = c1.getContext('2d'), x2 = c2.getContext('2d');
      const n1 = gurultu(S, 4, 4, R);
      const [t1, t2] = haritalar(S, (i, o) => { carp(o, a, 0.95 + 0.06 * n1[i]); o[3] = 0.42 + 0.1 * n1[i]; });
      x1.drawImage(t1, 0, 0); x2.drawImage(t2, 0, 0);
      const acik = karis(a, [1, 1, 0.98], 0.35);
      for (let i = 0; i < 420; i++) {
        const x = R() * S, y = R() * S, aci = R() * Math.PI, L = 15 + R() * 9, W = 5 + R() * 2.5;
        for (const ox of [-S, 0, S]) for (const oy of [-S, 0, S]) {
          const sx = x + ox, sy = y + oy;
          if (sx < -30 || sx > S + 30 || sy < -30 || sy > S + 30) continue;
          const g1 = x1.createRadialGradient(sx, sy, 0, sx, sy, L);
          g1.addColorStop(0, css(acik, 0.55)); g1.addColorStop(1, css(acik, 0));
          x1.save(); x1.translate(sx, sy); x1.rotate(aci); x1.scale(1, W / L);
          x1.fillStyle = g1; x1.beginPath(); x1.arc(0, 0, L, 0, TAU); x1.fill(); x1.restore();
          x2.save(); x2.translate(sx, sy); x2.rotate(aci); x2.scale(1, W / L);
          const g2 = x2.createRadialGradient(0, 0, 0, 0, 0, L);
          g2.addColorStop(0, 'rgba(255,255,255,0.55)'); g2.addColorStop(1, 'rgba(255,255,255,0)');
          x2.fillStyle = g2; x2.beginPath(); x2.arc(0, 0, L, 0, TAU); x2.fill(); x2.restore();
        }
      }
      return [c1, c2];
    },
  },
  firin: {
    // fırın sütlacın yüzü: krem zeminde kenarı koyu, leopar gibi kızarmış benekler
    cm: 5, mat: { roughness: 0.5, clearcoat: 0.35, clearcoatRoughness: 0.3 }, kabart: 1.2,
    uret(R, a, b) {
      const n1 = gurultu(S, 6, 4, R), n2 = gurultu(S, 3, 3, R), n3 = gurultu(S, 40, 2, R);
      const altin = karis(a, b, 0.45);
      return haritalar(S, (i, o) => {
        // geniş altın kızarıklık + içinde küçük, kenarı yumuşak kahve benekler
        const genel = yumus(0.35, 0.75, n2[i]);
        const v = n1[i] * 0.85 + n3[i] * 0.15;
        const benek = yumus(0.5, 0.64, v);
        const yanik = yumus(0.64, 0.8, v);           // beneklerin ortası koyu, neredeyse kömür
        let c = karis(a, altin, 0.15 + genel * 0.6);
        c = karis(c, b, benek * 0.85);
        c = karis(c, [0.24, 0.1, 0.035], yanik * 0.65);
        carp(o, c, 0.95 + 0.08 * n3[i]);
        o[3] = 0.42 + 0.3 * benek + 0.1 * genel + 0.1 * n3[i];
      });
    },
  },
  kraft: {
    // kraft kağıt kova: lifli, benekli, mat
    cm: 6, mat: { roughness: 0.88, sheen: 0.15 }, kabart: 0.7,
    uret(R, a) {
      const n1 = gurultu(S, 5, 4, R), n2 = gurultu(S, 64, 2, R), n3 = gurultu(S, 128, 1, R);
      return haritalar(S, (i, o) => {
        const lif = yumus(0.66, 0.8, n2[i]);
        const benek = yumus(0.86, 0.95, n3[i]);
        carp(o, a, (0.9 + 0.14 * n1[i]) * (1 - 0.1 * lif) * (1 - 0.3 * benek));
        o[3] = 0.5 + 0.2 * n2[i] - 0.2 * benek;
      });
    },
  },
  karamel: {
    cm: 7, mat: { roughness: 0.2, clearcoat: 1, clearcoatRoughness: 0.08 }, kabart: 0.2,
    uret(R, a) {
      const n1 = gurultu(S, 3, 4, R), n2 = gurultu(S, 10, 2, R);
      return haritalar(S, (i, o) => { carp(o, a, 0.86 + 0.2 * n1[i] * (0.7 + 0.3 * n2[i])); o[3] = 0.5 + 0.1 * n1[i]; });
    },
  },
  kadayif: {
    cm: 3.5, mat: { roughness: 0.68, clearcoat: 0.2, clearcoatRoughness: 0.4 }, kabart: 3.5,
    uret(R, a) {
      // ince tel kadayıf: kısa, kıvrık, iç içe geçmiş teller
      const c1 = tuvalAc(S), c2 = tuvalAc(S);
      const x1 = c1.getContext('2d'), x2 = c2.getContext('2d');
      x1.fillStyle = css(karis(a, [0.25, 0.2, 0.08], 0.45)); x1.fillRect(0, 0, S, S);
      x2.fillStyle = '#2a2a2a'; x2.fillRect(0, 0, S, S);
      x1.lineCap = x2.lineCap = 'round';
      const altin = [0.86, 0.69, 0.36];
      for (let i = 0; i < 2400; i++) {
        const x = R() * S, y = R() * S, aci = (R() - 0.5) * 2.6, L = 26 + R() * 60, bk = (R() - 0.5) * 30;
        const ton = 0.72 + R() * 0.5;
        const c = R() < 0.3 ? karis(a, altin, 0.6 + R() * 0.3) : a;
        const dx = Math.cos(aci) * L, dy = Math.sin(aci) * L;
        const nx = -Math.sin(aci) * bk, ny = Math.cos(aci) * bk;
        const w = 2 + R() * 1.6;
        for (const ox of [-S, 0, S]) for (const oy of [-S, 0, S]) {
          const sx = x + ox, sy = y + oy;
          if (sx + L < 0 || sx - L > S || sy + L < 0 || sy - L > S) continue;
          for (const [ctx, renk] of [[x1, css(c.map((v) => Math.min(1, v * ton)))], [x2, `rgb(${Math.round(120 + 130 * R())},${0},${0})`]]) {
            ctx.strokeStyle = renk; ctx.lineWidth = w;
            ctx.beginPath(); ctx.moveTo(sx, sy);
            ctx.quadraticCurveTo(sx + dx / 2 + nx, sy + dy / 2 + ny, sx + dx, sy + dy);
            ctx.stroke();
          }
        }
      }
      // kabartma: kırmızı kanaldan gri
      const d = x2.getImageData(0, 0, S, S);
      for (let j = 0; j < d.data.length; j += 4) d.data[j + 1] = d.data[j + 2] = d.data[j];
      x2.putImageData(d, 0, 0);
      return [c1, c2];
    },
  },
};

const _dokular = new Map();
function dokuAl(tur, renk, renk2) {
  const k = `${tur}|${renk}|${renk2 || ''}`;
  if (!_dokular.has(k)) {
    const D = DOKU[tur];
    const R = rastgele(karma(k));
    const [c1, c2] = D.uret(R, hex(renk), renk2 ? hex(renk2) : null);
    const map = new THREE.CanvasTexture(c1);
    map.colorSpace = THREE.SRGBColorSpace;
    const bump = new THREE.CanvasTexture(c2);
    for (const t of [map, bump]) {
      t.wrapS = t.wrapT = THREE.RepeatWrapping;
      t.repeat.set(1 / D.cm, 1 / D.cm);
      t.anisotropy = 8;
    }
    _dokular.set(k, { map, bump });
  }
  return _dokular.get(k);
}
function katmanMalzeme(tanim) {
  const D = DOKU[tanim.doku] || DOKU.krema;
  const { map, bump } = dokuAl(tanim.doku in DOKU ? tanim.doku : 'krema', tanim.renk, tanim.renk2);
  return new THREE.MeshPhysicalMaterial({ map, bumpMap: bump, bumpScale: D.kabart, ...D.mat, ...(tanim.mat || {}) });
}

// ---------------------------------------------------------------- taban biçimleri (x, y düzleminde; dünyada y → -z)
function daireN(r, n = 112) {
  const p = [];
  for (let i = 0; i < n; i++) { const a = (i / n) * TAU; p.push(new V2(Math.cos(a) * r, Math.sin(a) * r)); }
  return p;
}
function yuvarlakDortgen(w, h, k, n = 12) {
  k = Math.max(0.02, Math.min(k, w / 2 - 0.001, h / 2 - 0.001));
  const p = [];
  const koseler = [[w / 2 - k, h / 2 - k, 0], [-w / 2 + k, h / 2 - k, 1], [-w / 2 + k, -h / 2 + k, 2], [w / 2 - k, -h / 2 + k, 3]];
  for (const [cx, cy, q] of koseler) {
    for (let i = 0; i <= n; i++) { const a = (q + i / n) * (Math.PI / 2); p.push(new V2(cx + Math.cos(a) * k, cy + Math.sin(a) * k)); }
  }
  return p;
}
function kalpN(boy, d) {
  const s0 = boy / 32, f = (boy / 2 + d) / (boy / 2);
  const p = [];
  for (let i = 0; i < 160; i++) {
    const t = (i / 160) * TAU;
    const x = 16 * Math.sin(t) ** 3;
    const y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
    p.push(new V2(x * s0 * f, (y + 2.5) * s0 * f));
  }
  return p.reverse();
}
function dilimHam(r, aci, d) {
  const h = (aci * Math.PI) / 360;
  const p = [new V2(-d / Math.sin(h), 0)];
  const Rr = r + d;
  const t = Math.sqrt(Math.max(0.0001, Rr * Rr - d * d));
  const p1 = new V2(-Math.sin(h) * d + Math.cos(h) * t, -Math.cos(h) * d - Math.sin(h) * t);
  const f1 = Math.atan2(p1.y, p1.x);
  const n = 48;
  for (let i = 0; i <= n; i++) { const f = f1 - (2 * f1 * i) / n; p.push(new V2(Math.cos(f) * Rr, Math.sin(f) * Rr)); }
  return p;
}
function cokgen(t, d = 0) {
  const [tip, a, b, c] = t;
  if (tip === 'daire') return daireN(Math.max(0.05, a + d));
  if (tip === 'dikdortgen') return yuvarlakDortgen(a + 2 * d, b + 2 * d, (c ?? 0.3) + d);
  if (tip === 'stadyum') return yuvarlakDortgen(a + 2 * d, b + 2 * d, (b + 2 * d) / 2);
  if (tip === 'kalp') return kalpN(a, d);
  if (tip === 'dilim') {
    // dilimin kutusunu ortala (taban biçimine göre)
    const ham = dilimHam(a, b, 0);
    const bx = ham.reduce((m, q) => [Math.min(m[0], q.x), Math.max(m[1], q.x)], [Infinity, -Infinity]);
    const cx = (bx[0] + bx[1]) / 2;
    return dilimHam(a, b, d).map((q) => new V2(q.x - cx, q.y));
  }
  return daireN(4 + d);
}
function icinde(p, x, y) {
  let ic = false;
  for (let i = 0, j = p.length - 1; i < p.length; j = i++) {
    const a = p[i], b = p[j];
    if ((a.y > y) !== (b.y > y) && x < ((b.x - a.x) * (y - a.y)) / (b.y - a.y) + a.x) ic = !ic;
  }
  return ic;
}
function kutu2(p) {
  const k = { x0: Infinity, x1: -Infinity, y0: Infinity, y1: -Infinity };
  for (const q of p) { k.x0 = Math.min(k.x0, q.x); k.x1 = Math.max(k.x1, q.x); k.y0 = Math.min(k.y0, q.y); k.y1 = Math.max(k.y1, q.y); }
  return k;
}

// ---------------------------------------------------------------- geometri
function uzat(poly, y0, h, b, delikler = []) {
  const s = new THREE.Shape(poly);
  for (const d of delikler) s.holes.push(new THREE.Path(d));
  b = Math.max(0, Math.min(b, h * 0.45));
  const pah = b > 0.004;
  let g = new THREE.ExtrudeGeometry(s, {
    depth: Math.max(0.002, h - (pah ? 2 * b : 0)), bevelEnabled: pah, bevelThickness: b, bevelSize: b,
    bevelOffset: -b, bevelSegments: pah ? 4 : 0, curveSegments: 1,
  });
  g.rotateX(-Math.PI / 2);
  g.translate(0, y0 + (pah ? b : 0), 0);
  g = toCreasedNormals(g, Math.PI / 4.5);
  return g;
}
// Doku tekrarı santimetreyle: yüzey yönüne göre kutu izdüşümü
function kutuUV(g) {
  const p = g.attributes.position, n = g.attributes.normal;
  const uv = new Float32Array(p.count * 2);
  for (let i = 0; i < p.count; i++) {
    const nx = Math.abs(n.getX(i)), ny = Math.abs(n.getY(i)), nz = Math.abs(n.getZ(i));
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    if (ny >= nx && ny >= nz) { uv[i * 2] = x; uv[i * 2 + 1] = z; }
    else if (nx >= nz) { uv[i * 2] = z; uv[i * 2 + 1] = y; }
    else { uv[i * 2] = x; uv[i * 2 + 1] = y; }
  }
  g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  return g;
}
// Kap içindeki katman: kabın iç yüzeyine uyan dönel disk
function puk(rf, y0, y1, b, seg = 112) {
  b = Math.min(b, (y1 - y0) * 0.45);
  const p = [new V2(0, y0)];
  const r0 = rf(y0), r1 = rf(y1);
  for (let i = 0; i <= 4; i++) { const a = -Math.PI / 2 + (i / 4) * (Math.PI / 2); p.push(new V2(r0 - b + Math.cos(a) * b, y0 + b + Math.sin(a) * b)); }
  const n = 8;
  for (let i = 1; i < n; i++) { const y = y0 + b + ((y1 - y0 - 2 * b) * i) / n; p.push(new V2(rf(y), y)); }
  for (let i = 0; i <= 4; i++) { const a = (i / 4) * (Math.PI / 2); p.push(new V2(r1 - b + Math.cos(a) * b, y1 - b + Math.sin(a) * b)); }
  p.push(new V2(0, y1));
  return kutuUV(new THREE.LatheGeometry(p, seg));
}

function golgeli(m) { m.castShadow = true; m.receiveShadow = true; return m; }
function tekli(geo, mat) { return golgeli(new THREE.Mesh(geo, mat)); }
function coklu(geo, mat, ogeler) {
  const m = new THREE.InstancedMesh(geo, mat, Math.max(1, ogeler.length));
  const M = new THREE.Matrix4();
  ogeler.forEach((o, i) => {
    M.compose(o.p, o.q, o.s);
    m.setMatrixAt(i, M);
    if (o.c) m.setColorAt(i, o.c);
  });
  if (!ogeler.length) m.count = 0;
  m.instanceMatrix.needsUpdate = true;
  if (m.instanceColor) m.instanceColor.needsUpdate = true;
  m.computeBoundingBox();
  m.computeBoundingSphere();
  return golgeli(m);
}
function renkVaryant(R, renk, oyna = 0.06) {
  const c = new THREE.Color(renk);
  c.offsetHSL((R() - 0.5) * 0.02, (R() - 0.5) * oyna, (R() - 0.5) * oyna);
  return c;
}

// ---------------------------------------------------------------- süs geometrileri ve malzemeleri (önbellekli)
const _on = new Map();
function onbellek(k, f) { if (!_on.has(k)) _on.set(k, f()); return _on.get(k); }

function kirikGeo() {
  return onbellek('kirikGeo', () => {
    const g = new THREE.IcosahedronGeometry(0.5, 1);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
      const h = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453;
      const f = 1 + 0.32 * ((h - Math.floor(h)) - 0.5);
      p.setXYZ(i, x * f, y * f, z * f);
    }
    g.computeVertexNormals();
    return g;
  });
}
const mat = (k, o) => onbellek(`mat:${k}`, () => new THREE.MeshPhysicalMaterial(o));

function cilekProfil(R, H, n = 30) {
  const f = (t) => Math.pow(Math.sin(Math.PI * t), 0.62) * (0.34 + 0.66 * t);
  let fm = 0;
  for (let i = 0; i <= 100; i++) fm = Math.max(fm, f(i / 100));
  const p = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    p.push(new V2(i === 0 || i === n ? 0 : (R * f(t)) / fm, H * t));
  }
  return p;
}
function cilekKabukDoku() {
  return onbellek('cilekKabuk', () => {
    const B = 256;
    const c1 = tuvalAc(B), c2 = tuvalAc(B);
    const x1 = c1.getContext('2d'), x2 = c2.getContext('2d');
    const g = x1.createLinearGradient(0, 0, 0, B);
    g.addColorStop(0, '#f2a08a'); g.addColorStop(0.08, '#e8453f'); g.addColorStop(0.3, '#d41a30'); g.addColorStop(1, '#a90d24');
    x1.fillStyle = g; x1.fillRect(0, 0, B, B);
    x2.fillStyle = '#9a9a9a'; x2.fillRect(0, 0, B, B);
    const sat = 12, sut = 11;
    for (let r = 0; r < sat; r++) {
      for (let c = 0; c < sut; c++) {
        const u = ((c + (r % 2) * 0.5) / sut) * B, v = B - (0.06 + (r / sat) * 0.88) * B;
        x1.fillStyle = 'rgba(120,8,22,0.55)'; x1.beginPath(); x1.ellipse(u, v, 4.6, 6, 0, 0, TAU); x1.fill();
        x1.fillStyle = '#f2cf66'; x1.beginPath(); x1.ellipse(u, v, 2.2, 3.2, 0, 0, TAU); x1.fill();
        x2.fillStyle = '#3a3a3a'; x2.beginPath(); x2.ellipse(u, v, 5, 6.4, 0, 0, TAU); x2.fill();
        x2.fillStyle = '#d0d0d0'; x2.beginPath(); x2.ellipse(u, v, 2, 3, 0, 0, TAU); x2.fill();
      }
    }
    const map = new THREE.CanvasTexture(c1); map.colorSpace = THREE.SRGBColorSpace;
    const bump = new THREE.CanvasTexture(c2);
    for (const t of [map, bump]) { t.wrapS = THREE.RepeatWrapping; t.anisotropy = 8; }
    return { map, bump };
  });
}
function cilekIcDoku() {
  // kesit: dış kırmızı kenar, açık pembe et, beyaz öz ve ışınlar
  return onbellek('cilekIc', () => {
    const B = 256, c = tuvalAc(B), x = c.getContext('2d');
    x.fillStyle = '#c8142e'; x.fillRect(0, 0, B, B);
    const prof = cilekProfil(1, 1);
    const yol = (k) => {
      x.beginPath();
      prof.forEach((q, i) => { const px = B / 2 + q.x * k * B / 2, py = B - (0.5 + (q.y - 0.5) * k) * B; i ? x.lineTo(px, py) : x.moveTo(px, py); });
      for (let i = prof.length - 1; i >= 0; i--) { const q = prof[i]; x.lineTo(B / 2 - q.x * k * B / 2, B - (0.5 + (q.y - 0.5) * k) * B); }
      x.closePath();
    };
    const g = x.createRadialGradient(B / 2, B * 0.42, 4, B / 2, B * 0.45, B * 0.5);
    g.addColorStop(0, '#fff4f0'); g.addColorStop(0.35, '#ffc7c6'); g.addColorStop(0.72, '#f06574'); g.addColorStop(1, '#d72a43');
    yol(0.84); x.fillStyle = g; x.fill();
    x.save(); x.filter = 'blur(5px)';
    x.fillStyle = 'rgba(255,246,242,0.9)'; x.beginPath(); x.ellipse(B / 2, B * 0.44, 14, 66, 0, 0, TAU); x.fill();
    x.restore();
    x.strokeStyle = 'rgba(255,236,236,0.35)'; x.lineWidth = 2;
    for (let i = 0; i < 22; i++) {
      const a = (i / 22) * TAU;
      x.beginPath(); x.moveTo(B / 2 + Math.cos(a) * 10, B * 0.44 + Math.sin(a) * 40);
      x.lineTo(B / 2 + Math.cos(a) * 88, B * 0.44 + Math.sin(a) * 100); x.stroke();
    }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
    return t;
  });
}
function cilekMalzemeleri() {
  return onbellek('cilekMat', () => {
    const { map, bump } = cilekKabukDoku();
    return {
      kabuk: new THREE.MeshPhysicalMaterial({ map, bumpMap: bump, bumpScale: 1.4, roughness: 0.3, clearcoat: 0.8, clearcoatRoughness: 0.18, sheen: 0.3, sheenColor: new THREE.Color('#ff9a9a') }),
      ic: new THREE.MeshPhysicalMaterial({ map: cilekIcDoku(), roughness: 0.4, clearcoat: 0.6, clearcoatRoughness: 0.2, side: THREE.DoubleSide }),
      yaprak: new THREE.MeshPhysicalMaterial({ color: '#3f7f2a', roughness: 0.5, sheen: 0.4, sheenColor: new THREE.Color('#9fd37a'), side: THREE.DoubleSide }),
    };
  });
}
function cilekGeo(yarim) {
  return onbellek(`cilekGeo${yarim ? 'Y' : ''}`, () => {
    const prof = cilekProfil(0.42, 1);
    const govde = new THREE.LatheGeometry(prof, yarim ? 24 : 40, 0, yarim ? Math.PI : TAU);
    govde.attributes.uv.array.forEach((_, i, a) => { if (i % 2 === 0) a[i] *= yarim ? 2 : 4; });
    if (!yarim) return { govde };
    const sekil = new THREE.Shape([...prof.map((q) => new V2(q.x, q.y)), ...prof.slice(1, -1).reverse().map((q) => new V2(-q.x, q.y))]);
    const yuz = new THREE.ShapeGeometry(sekil);
    const p = yuz.attributes.position, uv = yuz.attributes.uv;
    for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / 0.84 + 0.5, p.getY(i));
    yuz.rotateY(-Math.PI / 2);
    return { govde, yuz };
  });
}
function canakGeo() {
  // çilek çanağı: yedi yaprak ve sap (birleşik)
  return onbellek('canak', () => {
    const parca = [];
    for (let i = 0; i < 7; i++) {
      const g = new THREE.SphereGeometry(1, 10, 6);
      g.scale(0.07, 0.016, 0.22); g.translate(0, 0, 0.2);
      g.rotateX(0.38); g.rotateY((i / 7) * TAU);
      parca.push(g);
    }
    const sap = new THREE.CylinderGeometry(0.018, 0.028, 0.16, 8); sap.translate(0, 0.08, 0);
    parca.push(sap);
    const g = mergeGeometries(parca.map((x) => x.toNonIndexed()));
    g.translate(0, 0.99, 0);
    return g;
  });
}

// ---------------------------------------------------------------- yerleşim
function alan(s, ctx) {
  if (s.merkez) {
    const cx = s.merkezX || 0, cz = s.merkezZ || 0, r = s.merkez;
    return { x0: cx - r, x1: cx + r, z0: cz - r, z1: cz + r, ic: (x, z) => (x - cx) ** 2 + (z - cz) ** 2 <= r * r, cx, cz, r };
  }
  if (ctx.ic) {
    const r = ctx.ic(ctx.ust) - (s.kenar ?? 0.3);
    return { x0: -r, x1: r, z0: -r, z1: r, ic: (x, z) => x * x + z * z <= r * r, cx: 0, cz: 0, r };
  }
  const p = ctx.poly(-(s.kenar ?? 0.3));
  const k = kutu2(p);
  return { x0: k.x0, x1: k.x1, z0: -k.y1, z1: -k.y0, ic: (x, z) => icinde(p, x, -z), cx: 0, cz: 0, r: Math.max(k.x1 - k.x0, k.y1 - k.y0) / 2, poly: p };
}
function yerler(s, ctx, n, araMin = false) {
  const R = ctx.R;
  if (s.yer) return s.yer.map(([x, z]) => ({ x, z }));
  if (s.halka != null) {
    const yr = s.halka <= 1 ? s.halka * ctx.yaricap() : s.halka;
    const o = R() * TAU;
    return Array.from({ length: n }, (_, i) => {
      const a = o + (i / n) * TAU + (R() - 0.5) * (TAU / n) * 0.25;
      const r = yr + (R() - 0.5) * (s.genislik ?? 0.35);
      return { x: Math.cos(a) * r, z: Math.sin(a) * r, a };
    });
  }
  const A = alan(s, ctx);
  if (s.izgara) {
    const [nx, nz] = s.izgara, out = [];
    for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) {
      out.push({ x: A.x0 + ((i + 0.5) / nx) * (A.x1 - A.x0), z: A.z0 + ((j + 0.5) / nz) * (A.z1 - A.z0) });
    }
    return out;
  }
  const rast = () => {
    for (let k = 0; k < 400; k++) {
      const x = ara(R, A.x0, A.x1), z = ara(R, A.z0, A.z1);
      if (A.ic(x, z)) return { x, z };
    }
    return { x: A.cx, z: A.cz };
  };
  const out = [];
  for (let i = 0; i < n; i++) {
    if (!araMin) { out.push(rast()); continue; }
    let en = null, ed = -1;
    for (let k = 0; k < 16; k++) {
      const p = rast();
      let d = Infinity;
      for (const q of out) d = Math.min(d, (p.x - q.x) ** 2 + (p.z - q.z) ** 2);
      if (d > ed) { ed = d; en = p; }
    }
    out.push(en);
  }
  // yığın: ortası kabarık tepecik
  if (s.yigin && !s.dolu) {
    for (const p of out) {
      const r = Math.hypot(p.x - A.cx, p.z - A.cz) / (A.r || 1);
      p.dy = s.yigin * Math.max(0, 1 - r * r) * (0.55 + 0.45 * R());
    }
  }
  return out;
}
// Yığın sonrası yüzey: tepeciğin üstü
function tepecikEkle(s, ctx) {
  if (!s.yigin || s.halka != null) return;
  const A = alan(s, ctx);
  const once = ctx.yuzey;
  const taban = s.dolu ? ctx.kapBoy : null;
  ctx.yuzey = (x, z) => {
    const r = Math.hypot(x - A.cx, z - A.cz) / (A.r || 1);
    const t = s.yigin * Math.max(0, 1 - r * r);
    return taban != null ? Math.max(once(x, z), taban + t) : once(x, z) + t * 0.9;
  };
}

// ---------------------------------------------------------------- süsler
const SUS = {
  kirik(s, ctx) {
    const R = ctx.R;
    const yer = s.kubbe ? kubbeYerleri(ctx, s.adet) : yerler(s, ctx, s.adet);
    const renkler = [].concat(s.renk);
    const ogeler = yer.map((p) => {
      const b = ara(R, ...s.boy);
      const sc = new V3(b * ara(R, 0.8, 1.25), b * ara(R, 0.45, 0.75), b * ara(R, 0.75, 1.1));
      let q, pos;
      if (p.n) {
        q = new THREE.Quaternion().setFromUnitVectors(YUKARI, p.n).multiply(quatYaw(R() * TAU, ara(R, -0.3, 0.3)));
        pos = new V3(p.x, p.y, p.z).addScaledVector(p.n, sc.y * 0.25);
      } else {
        q = quatYaw(R() * TAU, ara(R, -0.45, 0.45), ara(R, -0.45, 0.45));
        pos = new V3(p.x, ctx.yuzey(p.x, p.z) + (p.dy || 0) + sc.y * 0.28, p.z);
      }
      return { p: pos, q, s: sc, c: renkVaryant(R, sec(R, renkler), 0.08) };
    });
    return coklu(kirikGeo(), mat('kirik', { color: '#ffffff', roughness: 0.62, clearcoat: 0.15, clearcoatRoughness: 0.5, sheen: 0.2 }), ogeler);
  },

  seker(s, ctx) {
    const R = ctx.R;
    const geo = onbellek('seker', () => new THREE.CapsuleGeometry(0.13, 0.74, 4, 10));
    const ogeler = yerler(s, ctx, s.adet).map((p) => {
      const b = ara(R, ...s.boy);
      return { p: new V3(p.x, ctx.yuzey(p.x, p.z) + (p.dy || 0) + 0.12 * b, p.z), q: quatYaw(R() * TAU, Math.PI / 2 + ara(R, -0.2, 0.2)), s: new V3(b, b, b), c: renkVaryant(R, sec(R, s.renk), 0.04) };
    });
    return coklu(geo, mat('seker', { color: '#ffffff', roughness: 0.32, clearcoat: 0.6, clearcoatRoughness: 0.2 }), ogeler);
  },

  damla(s, ctx) {
    const R = ctx.R;
    const geo = onbellek('damla', () => {
      const pr = [[0, 0], [0.5, 0], [0.49, 0.07], [0.42, 0.2], [0.3, 0.42], [0.18, 0.65], [0.08, 0.86], [0.02, 0.98], [0, 1]].map(([x, y]) => new V2(x, y));
      return new THREE.LatheGeometry(new THREE.SplineCurve(pr).getPoints(24).map((q, i, a) => (i === 0 || i === a.length - 1 ? new V2(0, q.y) : q)), 32);
    });
    const ogeler = yerler(s, ctx, s.adet, true).map((p) => {
      const b = ara(R, ...s.boy);
      return { p: new V3(p.x, ctx.yuzey(p.x, p.z) + (p.dy || 0) - 0.04 * b, p.z), q: quatYaw(R() * TAU, ara(R, -0.15, 0.15)), s: new V3(b, b * 0.72, b), c: renkVaryant(R, sec(R, s.renk), 0.03) };
    });
    return coklu(geo, mat('damla', { color: '#ffffff', roughness: 0.28, clearcoat: 0.9, clearcoatRoughness: 0.12 }), ogeler);
  },

  cizgi(s, ctx) { return cizgiler(s, ctx, [s.aci ?? 0.95]); },
  ag(s, ctx) { return cizgiler({ ...s, duz: true }, ctx, [0.78, -0.78]); },

  'cilek-yarim'(s, ctx) {
    const R = ctx.R, M = cilekMalzemeleri(), G = cilekGeo(true);
    const yer = yerler(s, ctx, s.adet, true);
    const ogeler = yer.map((p) => {
      const H = ara(R, ...s.boy), r = H * 0.42;
      const q = quatYaw(R() * TAU).multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(ara(R, -0.55, 0.55), 0, -Math.PI / 2 + ara(R, -0.25, 0.1))));
      // yarım çileğin gövdesi kesit yüzeyinin altında kalır
      return { p: new V3(p.x, ctx.yuzey(p.x, p.z) + (p.dy || 0) + r * (s.gom ?? 0.78), p.z), q, s: new V3(H, H, H) };
    });
    const g = new THREE.Group();
    g.add(coklu(G.govde, M.kabuk, ogeler), coklu(G.yuz, M.ic, ogeler));
    return g;
  },

  cilek(s, ctx) {
    const R = ctx.R, M = cilekMalzemeleri(), G = cilekGeo(false);
    const yer = yerler(s, ctx, s.adet, true);
    const ogeler = yer.map((p) => {
      const H = ara(R, ...s.boy);
      let q, y;
      if (s.yatik) {
        // yan yatmış çilek: ucu dışa, çanağı içe bakar; gövdesinin ortası halkanın üstünde
        const a = p.a ?? Math.atan2(p.z, p.x);
        q = quatYaw(-a - Math.PI / 2 + ara(R, -0.2, 0.2)).multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(Math.PI / 2 - 0.12, 0, 0)));
        y = ctx.yuzey(p.x, p.z) + H * 0.38;
        return { p: new V3(p.x + Math.cos(a) * H * 0.5, y, p.z + Math.sin(a) * H * 0.5), q, s: new V3(H, H, H) };
      } else {
        // ucu yukarıda, çanağı kremaya gömülü
        q = quatYaw(R() * TAU, Math.PI + ara(R, -0.3, 0.3), ara(R, -0.3, 0.3));
        y = ctx.yuzey(p.x, p.z) + (p.dy || 0) + H * 0.74;
      }
      return { p: new V3(p.x, y, p.z), q, s: new V3(H, H, H) };
    });
    const g = new THREE.Group();
    g.add(coklu(G.govde, M.kabuk, ogeler), coklu(canakGeo(), M.yaprak, ogeler));
    return g;
  },

  'cilek-dilim'(s, ctx) {
    // bardağın iç yüzeyine yaslanmış ince dilimler (kesit dışa bakar)
    const R = ctx.R, M = cilekMalzemeleri();
    const H = (s.boy[0] + s.boy[1]) / 2;
    const geo = onbellek(`cilekDilim${H}`, () => {
      const prof = cilekProfil(0.42 * H, H);
      const sekil = new THREE.Shape([...prof, ...prof.slice(1, -1).reverse().map((q) => new V2(-q.x, q.y))]);
      const g = new THREE.ExtrudeGeometry(sekil, { depth: 0.18, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.03, bevelOffset: -0.03, bevelSegments: 2, curveSegments: 1 });
      const p = g.attributes.position, uv = g.attributes.uv;
      for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / (0.84 * H) + 0.5, p.getY(i) / H);
      g.translate(0, -H / 2, -0.21);
      return toCreasedNormals(g, Math.PI / 4);
    });
    const y = ctx.ust;
    const r = ctx.ic ? ctx.ic(y + H / 2) - 0.02 : ctx.yaricap() - 0.02;
    const o = R() * TAU;
    const g = new THREE.Group();
    for (let i = 0; i < s.adet; i++) {
      const a = o + (i / s.adet) * TAU;
      const m = golgeli(new THREE.Mesh(geo, [M.ic, M.kabuk]));
      m.position.set(Math.cos(a) * r, y + H / 2 + 0.02, Math.sin(a) * r);
      m.quaternion.copy(quatYaw(Math.PI / 2 - a, 0, Math.PI + ara(R, -0.15, 0.15)));
      g.add(m);
    }
    return g;
  },

  gofret(s, ctx) {
    const L = s.boy[0];
    const doku = onbellek('gofretDoku', () => {
      const B = 256, c = tuvalAc(B), x = c.getContext('2d');
      x.fillStyle = '#efd9a8'; x.fillRect(0, 0, B, B);
      x.strokeStyle = '#8a4f2a'; x.lineWidth = 22;
      for (let i = -4; i < 8; i++) { x.beginPath(); x.moveTo(i * 64, 0); x.lineTo(i * 64 + B, B); x.stroke(); }
      const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1, 6); t.anisotropy = 8;
      return t;
    });
    const geo = new THREE.CylinderGeometry(0.42, 0.42, L, 32, 1);
    const m = tekli(geo, [
      new THREE.MeshPhysicalMaterial({ map: doku, roughness: 0.55, clearcoat: 0.3 }),
      new THREE.MeshPhysicalMaterial({ color: '#c99a5c', roughness: 0.7 }),
      new THREE.MeshPhysicalMaterial({ color: '#c99a5c', roughness: 0.7 }),
    ]);
    const [x, z] = s.yer[0];
    m.position.set(x, ctx.yuzey(x, z) + L * 0.32, z);
    m.quaternion.copy(quatYaw(0.6, 0, 0.42));
    return m;
  },

  tepe(s, ctx) {
    // sıkma krem şanti: yıldız uçlu, hafif burgulu
    const b = s.boy[0];
    const geo = onbellek(`tepe${b}`, () => {
      const Rb = b / 2, Ht = b * 0.82;
      const pr = new THREE.SplineCurve([[0.0, 0], [1, 0], [1.02, 0.12], [0.9, 0.34], [0.66, 0.58], [0.38, 0.82], [0.12, 0.96], [0, 1]].map(([x, y]) => new V2(x * Rb, y * Ht))).getPoints(40);
      pr[0].x = 0; pr[pr.length - 1].x = 0;
      const g = new THREE.LatheGeometry(pr, 96);
      const p = g.attributes.position;
      for (let i = 0; i < p.count; i++) {
        const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
        const r = Math.hypot(x, z);
        if (r < 1e-4) continue;
        const t = y / Ht;
        const a = Math.atan2(x, z) + t * 1.8;
        const k = 1 + 0.13 * Math.cos(8 * a) * (1 - yumus(0.85, 1, t)) * yumus(0, 0.08, t);
        p.setX(i, x * k); p.setZ(i, z * k);
      }
      g.computeVertexNormals();
      return kutuUV(g);
    });
    const malz = katmanMalzeme({ doku: 'krema', renk: s.renk || '#f7f2e8' });
    const ogeler = yerler(s, ctx, 0).map((p) => ({ p: new V3(p.x, ctx.yuzey(p.x, p.z) - 0.02, p.z), q: quatYaw(ctx.R() * TAU), s: new V3(1, 1, 1) }));
    return coklu(geo, malz, ogeler);
  },

  top(s, ctx) {
    // profiterol topları: altın rengi hamur, üstü parlak çikolata
    const R = ctx.R;
    const b = (s.boy[0] + s.boy[1]) / 2, r = b / 2;
    const hamur = katmanMalzeme({ doku: 'waffle', renk: s.renk || '#c98f52' });
    const cik = katmanMalzeme({ doku: 'cikolata', renk: '#3a2014' });
    const govde = onbellek('top', () => kutuUV(new THREE.SphereGeometry(1, 48, 32)));
    const sapka = onbellek('topSapka', () => kutuUV(new THREE.SphereGeometry(1.035, 48, 20, 0, TAU, 0, Math.PI * 0.38)));
    const n = s.adet, yer = [];
    const halka = n - 1;
    for (let i = 0; i < halka; i++) {
      const a = (i / halka) * TAU + 0.3;
      yer.push({ x: Math.cos(a) * s.merkez * 0.72, z: Math.sin(a) * s.merkez * 0.72, dy: 0 });
    }
    yer.push({ x: 0, z: 0, dy: r * 1.15 });
    const ogeler = yer.map((p) => {
      const k = r * ara(R, 0.92, 1.06);
      const sc = new V3(k, k * 0.8, k);
      return { p: new V3(p.x, ctx.yuzey(p.x, p.z) + p.dy + sc.y * (1 - 2 * s.gom), p.z), q: quatYaw(R() * TAU, ara(R, -0.15, 0.15), ara(R, -0.15, 0.15)), s: sc };
    });
    const g = new THREE.Group();
    g.add(coklu(govde, hamur, ogeler));
    if (s.sapka !== false) g.add(coklu(sapka, cik, ogeler));   // sos ayrı katmansa top sade
    ctx.yuzey = ((once) => (x, z) => {
      let y = once(x, z);
      for (const o of ogeler) {
        const d = Math.hypot(x - o.p.x, z - o.p.z) / o.s.x;
        if (d < 1) y = Math.max(y, o.p.y + o.s.y * Math.sqrt(1 - d * d));
      }
      return y;
    })(ctx.yuzey);
    return g;
  },

  talas(s, ctx) {
    const R = ctx.R;
    const geo = onbellek('talas', () => new THREE.CylinderGeometry(0.22, 0.22, 1, 14, 1, true, 0, Math.PI * 1.5));
    const ogeler = yerler(s, ctx, s.adet).map((p) => {
      const b = ara(R, ...s.boy);
      return { p: new V3(p.x, ctx.yuzey(p.x, p.z) + 0.1 * b, p.z), q: quatYaw(R() * TAU, ara(R, -1.2, 1.2), Math.PI / 2 + ara(R, -0.4, 0.4)), s: new V3(b * 0.55, b * 0.45, b * 0.55), c: renkVaryant(R, sec(R, s.renk), 0.05) };
    });
    return coklu(geo, mat('talas', { color: '#ffffff', roughness: 0.4, clearcoat: 0.6, clearcoatRoughness: 0.25, side: THREE.DoubleSide }), ogeler);
  },

  lotus(s, ctx) {
    // Lotus (karamelli) bisküvi: dişli kenarlı yuvarlak köşeli dikdörtgen, üstünde kabartma çerçeve
    const [L, W] = s.boy, h = s.kalinlik ?? 0.42;
    const geo = onbellek(`lotus${L}x${W}`, () => {
      const ham = yuvarlakDortgen(L, W, 0.4, 10);
      const n = ham.length, adim = 0.04, dis = [];
      let yol = 0;
      for (let i = 0; i < n; i++) {
        const a = ham[i], b = ham[(i + 1) % n], d = a.distanceTo(b), k = Math.max(1, Math.ceil(d / adim));
        const tx = (b.x - a.x) / d, ty = (b.y - a.y) / d;
        for (let j = 0; j < k; j++) {
          const t = j / k, o = 0.045 * Math.sin(((yol + d * t) / 0.42) * TAU);
          dis.push(new V2(a.x + (b.x - a.x) * t + ty * o, a.y + (b.y - a.y) * t - tx * o));
        }
        yol += d;
      }
      const govde = uzat(dis, 0, h, 0.07);
      const cerceve = uzat(yuvarlakDortgen(L - 0.75, W - 0.75, 0.3), h - 0.03, 0.08, 0.02, [yuvarlakDortgen(L - 1.0, W - 1.0, 0.22)]);
      return kutuUV(mergeGeometries([govde, cerceve].map((g) => (g.index ? g.toNonIndexed() : g))));
    });
    const malz = katmanMalzeme({ doku: 'kirinti', renk: s.renk || '#c4823f' });
    const ogeler = (s.yer || [[0, 0]]).map(([x, z]) => ({ p: new V3(x, ctx.yuzey(x, z) - 0.03, z), q: quatYaw(s.aci ?? 0), s: new V3(1, 1, 1) }));
    return coklu(geo, malz, ogeler);
  },

  ahududu(s, ctx) {
    const R = ctx.R;
    const geo = onbellek('drupe', () => new THREE.SphereGeometry(1, 14, 10));
    const ogeler = [];
    for (const p of yerler(s, ctx, s.adet, true)) {
      const b = ara(R, ...s.boy), rb = b * 0.46, hb = b * 0.54;
      const kok = new V3(p.x, ctx.yuzey(p.x, p.z) + 0.02, p.z);
      const egim = quatYaw(R() * TAU, ara(R, -0.25, 0.25));
      const n = 64;
      for (let i = 0; i < n; i++) {
        // fibonacci küresi; alt kısım (sapın yeri) boş
        const t = (i + 0.5) / n;
        const ph = Math.acos(1 - 2 * t * 0.86);
        const th = i * 2.39996;
        const v = new V3(Math.sin(ph) * Math.cos(th) * rb, hb + Math.cos(ph) * hb * 0.98, Math.sin(ph) * Math.sin(th) * rb).applyQuaternion(egim);
        const k = rb * 0.29 * ara(R, 0.9, 1.08);
        ogeler.push({ p: kok.clone().add(v), q: new THREE.Quaternion(), s: new V3(k, k, k), c: renkVaryant(R, sec(R, ['#b3123c', '#c01845', '#a50f34']), 0.06) });
      }
    }
    return coklu(geo, mat('ahududu', { color: '#ffffff', roughness: 0.26, clearcoat: 0.8, clearcoatRoughness: 0.15, sheen: 0.5, sheenColor: new THREE.Color('#ff6f8f') }), ogeler);
  },

  muz(s, ctx) { return dilimler(s, ctx, 'muz'); },
  kivi(s, ctx) { return dilimler(s, ctx, 'kivi'); },

  'waffle-kup'(s, ctx) {
    // bardağı dolduran waffle parçaları, üstte tepecik
    const R = ctx.R;
    const geo = onbellek('waffleKup', () => new RoundedBoxGeometry(1, 0.62, 1, 3, 0.1));
    const malz = onbellek('waffleKupMat', () => {
      const B = 256, c1 = tuvalAc(B), c2 = tuvalAc(B), x1 = c1.getContext('2d'), x2 = c2.getContext('2d');
      x1.fillStyle = '#dca457'; x1.fillRect(0, 0, B, B); x2.fillStyle = '#e0e0e0'; x2.fillRect(0, 0, B, B);
      const h = B / 3;
      for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) {
        const g = x1.createRadialGradient(i * h + h / 2, j * h + h / 2, 4, i * h + h / 2, j * h + h / 2, h * 0.5);
        g.addColorStop(0, '#b97a34'); g.addColorStop(1, '#cf9447');
        x1.fillStyle = g; x1.fillRect(i * h + 10, j * h + 10, h - 20, h - 20);
        x2.fillStyle = '#505050'; x2.fillRect(i * h + 10, j * h + 10, h - 20, h - 20);
      }
      const m = new THREE.CanvasTexture(c1); m.colorSpace = THREE.SRGBColorSpace;
      return new THREE.MeshPhysicalMaterial({ map: m, bumpMap: new THREE.CanvasTexture(c2), bumpScale: 2, roughness: 0.62, clearcoat: 0.2 });
    });
    const ogeler = [];
    const H = ctx.kapBoy, ic = ctx.ic;
    let deneme = 0;
    while (ogeler.length < s.adet && deneme++ < 4000) {
      const b = ara(R, ...s.boy);
      const y = ara(R, b * 0.3, H + s.yigin);
      const rmax = (ic ? ic(Math.min(y, H)) : 4) - b * 0.42;
      const tepe = y > H ? Math.sqrt(Math.max(0, 1 - (y - H) / s.yigin)) : 1;
      const rr = Math.sqrt(R()) * rmax * tepe;
      const a = R() * TAU;
      const p = new V3(Math.cos(a) * rr, y, Math.sin(a) * rr);
      if (ogeler.some((o) => o.p.distanceTo(p) < (o.s.x + b) * 0.36)) continue;
      ogeler.push({ p, q: quatYaw(R() * TAU, ara(R, -0.7, 0.7), ara(R, -0.7, 0.7)), s: new V3(b, b, b) });
    }
    const A = { r: ic ? ic(H) : 4 };
    ctx.yuzey = (x, z) => H + s.yigin * Math.max(0, 1 - (x * x + z * z) / (A.r * A.r)) * 0.85;
    return coklu(geo, malz, ogeler);
  },

  'waffle-parca'(s, ctx) {
    // kovanın ağzından taşan waffle parçaları: kenarı yuvarlak, üstü kare cepli
    const R = ctx.R;
    const geo = onbellek('wafflePar', () => {
      const W = 1, D = 0.78, c = 0.3, sirt = 0.085;
      const dis = yuvarlakDortgen(W, D, 0.1);
      const alt = uzat(dis, -0.26, 0.28, 0.07);
      const delik = [];
      for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) {
        const cx = (i - 1) * c, cy = (j - 0.5) * c;
        delik.push(yuvarlakDortgen(c - sirt, c - sirt, 0.035, 3).map((q) => new V2(q.x + cx, q.y + cy)).reverse());
      }
      const ust = uzat(dis, -0.02, 0.26, 0.05, delik);
      return kutuUV(mergeGeometries([alt.toNonIndexed(), ust.toNonIndexed()]));
    });
    const malz = onbellek('waffleParMat', () => {
      const { map, bump } = dokuAl('waffle', '#d9a35a');
      return new THREE.MeshPhysicalMaterial({ map, bumpMap: bump, bumpScale: 1.2, roughness: 0.6, clearcoat: 0.2, clearcoatRoughness: 0.4 });
    });
    const H = ctx.kapBoy, ic = ctx.ic;
    const ogeler = [];
    let deneme = 0;
    while (ogeler.length < s.adet && deneme++ < 5000) {
      const b = ara(R, ...s.boy);
      const y = ara(R, H - 1.3, H + s.yigin);
      const rmax = (ic ? ic(Math.min(y, H)) : 4) - b * 0.62;   // köşesi kovanın duvarından taşmasın
      const tepe = y > H ? Math.sqrt(Math.max(0, 1 - (y - H) / s.yigin)) : 1;
      const rr = Math.sqrt(R()) * rmax * tepe;
      const a = R() * TAU;
      const p = new V3(Math.cos(a) * rr, y, Math.sin(a) * rr);
      if (ogeler.some((o) => o.p.distanceTo(p) < (o.s.x + b) * 0.3)) continue;
      ogeler.push({ p, q: quatYaw(R() * TAU, ara(R, -0.75, 0.75), ara(R, -0.75, 0.75)), s: new V3(b, b, b), c: renkVaryant(R, '#ffffff', 0.1) });
    }
    // yüzey: parçaların gerçek tepeleri (üstüne dökülen sos parçaları sarar, aralara çöker)
    const taban = H - 0.25;
    ctx.yuzey = (x, z) => {
      let y = taban;
      for (const o of ogeler) {
        const d2 = ((x - o.p.x) ** 2 + (z - o.p.z) ** 2) / (o.s.x * 0.7) ** 2;
        if (d2 < 1) y = Math.max(y, o.p.y + o.s.x * 0.42 * Math.sqrt(1 - d2));
      }
      return y;
    };
    return coklu(geo, malz, ogeler);
  },

  ortu(s, ctx) {
    // yüzeye dökülmüş sos örtüsü: tümsekli, kenarı dalgalı, kenarından damlayan; "delik" ile yer yer açık
    const R = ctx.R;
    const A = alan(s, ctx);
    const once = ctx.yuzey;
    const th = s.kalinlik, NR = 44, NA = 176;
    const f = Array.from({ length: 8 }, () => R() * TAU);
    const tumsek = (x, z) => 0.5 + 0.25 * Math.sin(1.7 * x + f[0]) * Math.sin(1.5 * z + f[1]) + 0.25 * Math.sin(3.1 * x - 2.3 * z + f[2]);
    const maske = (x, z) => 0.5 + 0.3 * Math.sin(0.9 * x + f[3]) * Math.cos(1.1 * z + f[4]) + 0.2 * Math.sin(2.2 * x + 1.7 * z + f[5]);
    const kenarR = (a) => A.r * (s.kapsa ?? 1) * (0.86 + 0.07 * Math.sin(3 * a + f[6]) + 0.05 * Math.sin(7 * a + f[7]) + 0.02 * Math.sin(13 * a + f[0]));
    const pos = [], idx = [];
    const v = (x, y, z) => { pos.push(x, y, z); return pos.length / 3 - 1; };
    const grid = [];
    for (let i = 0; i <= NR; i++) {
      const row = [];
      for (let j = 0; j < NA; j++) {
        const a = (j / NA) * TAU, rr = kenarR(a) * (i / NR);
        const x = A.cx + Math.cos(a) * rr, z = A.cz + Math.sin(a) * rr;
        const kenar = yumus(NR, NR - 6, i);
        row.push(v(x, once(x, z) + th * (0.35 + 0.65 * tumsek(x, z)) * (0.35 + 0.65 * kenar), z));
      }
      grid.push(row);
    }
    const acik = (i, j) => !s.delik || i < 2 || maske(pos[grid[i][j] * 3], pos[grid[i][j] * 3 + 2]) > s.delik;
    for (let i = 0; i < NR; i++) for (let j = 0; j < NA; j++) {
      const j2 = (j + 1) % NA;
      const a = grid[i][j], b = grid[i][j2], c = grid[i + 1][j], d = grid[i + 1][j2];
      if (!(acik(i, j) && acik(i + 1, j) && acik(i, j2) && acik(i + 1, j2))) continue;
      idx.push(a, c, b, b, c, d);
    }
    // dış kenar: kalınlık ve aşağı sarkan damlalar
    const sarkma = Array.from({ length: NA }, (_, j) => {
      const k = Math.max(0, Math.sin((j / NA) * TAU * (s.damla ?? 5) + f[2]));
      return th * 1.1 + (s.damlaBoy ?? 0.9) * Math.pow(k, 6);
    });
    const etek = [];
    for (let j = 0; j < NA; j++) {
      const o = grid[NR][j];
      const x = pos[o * 3], y = pos[o * 3 + 1], z = pos[o * 3 + 2];
      const dx = x - A.cx, dz = z - A.cz, L = Math.hypot(dx, dz) || 1;
      etek.push(v(x + (dx / L) * th * 0.3, y - sarkma[j], z + (dz / L) * th * 0.3));
    }
    for (let j = 0; j < NA; j++) {
      const j2 = (j + 1) % NA;
      if (!(acik(NR, j) && acik(NR, j2))) continue;
      idx.push(grid[NR][j], grid[NR][j2], etek[j], grid[NR][j2], etek[j2], etek[j]);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geo.setIndex(idx);
    geo.computeVertexNormals();
    const beyaz = hex(s.renk).reduce((x, y) => x + y) / 3 > 0.6;
    const malz = new THREE.MeshPhysicalMaterial({
      color: s.renk, roughness: beyaz ? 0.34 : 0.22, clearcoat: 1, clearcoatRoughness: beyaz ? 0.2 : 0.07,
      sheen: beyaz ? 0.4 : 0.1, side: THREE.DoubleSide,
    });
    ctx.yuzey = (x, z) => once(x, z) + th * 0.8;
    return tekli(geo, malz);
  },

  'meyve-halka'(s, ctx) { return meyveHalkasi(ctx); },
  ananas(s, ctx) { return ananas(ctx); },
  tac(s, ctx) { return ananasTaci(ctx); },
};

function kubbeYerleri(ctx, n) {
  const K = ctx.kubbeDis, R = ctx.R, out = [];
  if (!K) return out;
  const yan = TAU * K.r * (K.yd - K.yb), ust = TAU * K.r * K.h * 0.85;
  for (let i = 0; i < n; i++) {
    const th = R() * TAU;
    let x, y, z, nv;
    if (R() < yan / (yan + ust)) {
      y = ara(R, K.yb + 0.08, K.yd);
      x = Math.cos(th) * K.r; z = Math.sin(th) * K.r;
      nv = new V3(Math.cos(th), 0, Math.sin(th));
    } else {
      const c = R() * 0.96;
      const s = Math.sqrt(1 - c * c);
      x = Math.cos(th) * s * K.r; z = Math.sin(th) * s * K.r; y = K.yd + c * K.h;
      nv = new V3(x / (K.r * K.r), (y - K.yd) / (K.h * K.h), z / (K.r * K.r)).normalize();
    }
    out.push({ x, y, z, n: nv });
  }
  return out;
}

// Düzgün sos çizgileri: alan içinde paralel, uçları yuvarlak, yüzeyi izler
function cizgiler(s, ctx, acilar) {
  const R = ctx.R;
  const A = alan(s, ctx);
  const parca = [];
  const kal = s.kalinlik;
  const geoU = onbellek('cizgiUc', () => new THREE.SphereGeometry(1, 12, 8));
  const uclar = [];
  for (const aci of acilar) {
    const d = new V2(Math.cos(aci), Math.sin(aci)), nrm = new V2(-d.y, d.x);
    // alanın bu yöne dik genişliği
    const kose = [[A.x0, A.z0], [A.x1, A.z0], [A.x0, A.z1], [A.x1, A.z1]].map(([x, z]) => x * nrm.x + z * nrm.y);
    const lo = Math.min(...kose), hi = Math.max(...kose);
    const n = s.aralik ? Math.max(1, Math.floor((hi - lo) / s.aralik)) : s.adet;
    const L = Math.hypot(A.x1 - A.x0, A.z1 - A.z0);
    for (let i = 0; i < n; i++) {
      const o = lo + ((i + 0.5) / n) * (hi - lo);
      const faz = R() * TAU;
      const nokta = [];
      let en = [];
      for (let k = 0; k <= 160; k++) {
        const t = -L / 2 + (k / 160) * L;
        const dalga = s.duz ? 0 : Math.sin(t * 2.6 + faz) * 0.12 * (s.yukseklik || 1);
        const x = A.cx + d.x * t + nrm.x * (o + dalga), z = A.cz + d.y * t + nrm.y * (o + dalga);
        if (A.ic(x, z)) nokta.push(new V3(x, 0, z));
        else if (nokta.length) { if (nokta.length > en.length) en = nokta.slice(); nokta.length = 0; }
      }
      if (nokta.length > en.length) en = nokta;
      if (en.length < 3) continue;
      for (const p of en) p.y = ctx.yuzey(p.x, p.z) + kal * 0.55;
      const egri = new THREE.CatmullRomCurve3(en);
      parca.push(new THREE.TubeGeometry(egri, en.length * 2, kal, 10, false));
      uclar.push(en[0], en[en.length - 1]);
    }
  }
  if (!parca.length) return new THREE.Group();
  const geo = mergeGeometries(parca);
  const acik = hex(s.renk).reduce((a, b) => a + b) / 3 > 0.6;
  const malz = new THREE.MeshPhysicalMaterial({ color: s.renk, roughness: acik ? 0.38 : 0.24, clearcoat: 0.9, clearcoatRoughness: 0.1, sheen: acik ? 0.3 : 0 });
  const g = new THREE.Group();
  g.add(tekli(geo, malz));
  g.add(coklu(geoU, malz, uclar.map((p) => ({ p, q: new THREE.Quaternion(), s: new V3(kal, kal, kal) }))));
  return g;
}

function meyveDoku(tur) {
  return onbellek(`meyve:${tur}`, () => {
    const B = 256, c = tuvalAc(B), x = c.getContext('2d'), m = B / 2;
    if (tur === 'muz') {
      const g = x.createRadialGradient(m, m, 0, m, m, m);
      g.addColorStop(0, '#efe0a6'); g.addColorStop(0.32, '#f6ecc4'); g.addColorStop(0.9, '#f3e6b8'); g.addColorStop(1, '#e6d197');
      x.fillStyle = g; x.fillRect(0, 0, B, B);
      x.fillStyle = 'rgba(150,110,60,0.55)';
      for (let i = 0; i < 6; i++) { const a = (i / 6) * TAU; x.beginPath(); x.ellipse(m + Math.cos(a) * 14, m + Math.sin(a) * 14, 3, 5, a, 0, TAU); x.fill(); }
      x.strokeStyle = 'rgba(210,190,130,0.5)'; x.lineWidth = 2;
      for (let i = 0; i < 3; i++) { const a = (i / 3) * TAU; x.beginPath(); x.moveTo(m, m); x.lineTo(m + Math.cos(a) * 40, m + Math.sin(a) * 40); x.stroke(); }
    } else {
      // kivi: beyaz öz, siyah çekirdek halkası, yeşil et
      const g = x.createRadialGradient(m, m, 0, m, m, m);
      g.addColorStop(0, '#f4f1d6'); g.addColorStop(0.2, '#e6ecb6'); g.addColorStop(0.3, '#9ccc4f'); g.addColorStop(0.92, '#6fae2e'); g.addColorStop(1, '#5a8f26');
      x.fillStyle = g; x.fillRect(0, 0, B, B);
      x.strokeStyle = 'rgba(220,240,170,0.35)'; x.lineWidth = 1.5;
      for (let i = 0; i < 60; i++) { const a = (i / 60) * TAU; x.beginPath(); x.moveTo(m + Math.cos(a) * 30, m + Math.sin(a) * 30); x.lineTo(m + Math.cos(a) * 118, m + Math.sin(a) * 118); x.stroke(); }
      x.fillStyle = '#1d1712';
      for (let i = 0; i < 46; i++) {
        const a = (i / 46) * TAU + (i % 2) * 0.05, r = 36 + (i % 3) * 5;
        x.beginPath(); x.ellipse(m + Math.cos(a) * r, m + Math.sin(a) * r, 4.2, 1.8, a, 0, TAU); x.fill();
      }
    }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
    return t;
  });
}
function dilimMalzeme(tur) {
  return onbellek(`dilimMat:${tur}`, () => {
    const yuz = new THREE.MeshPhysicalMaterial({ map: meyveDoku(tur), roughness: 0.35, clearcoat: 0.7, clearcoatRoughness: 0.15 });
    const yan = new THREE.MeshPhysicalMaterial({ color: tur === 'muz' ? '#efe1ae' : '#6aa52f', roughness: 0.45, clearcoat: 0.4 });
    return [yan, yuz, yuz];
  });
}
function dilimler(s, ctx, tur) {
  const R = ctx.R;
  const geo = onbellek('dilimGeo', () => new THREE.CylinderGeometry(0.5, 0.5, 1, 48, 1));
  const kal = tur === 'muz' ? 0.36 : 0.32;
  const ogeler = yerler(s, ctx, s.adet, true).map((p) => {
    const b = ara(R, ...s.boy);
    const egim = ara(R, 0.05, 0.28);
    return { p: new V3(p.x, ctx.yuzey(p.x, p.z) + kal / 2 + egim * b * 0.3 + 0.02, p.z), q: quatYaw(R() * TAU, egim), s: new V3(b, kal, b) };
  });
  return coklu(geo, dilimMalzeme(tur), ogeler);
}

// ---------------------------------------------------------------- meyve tabağı (tabaksız)
function hilal(Ro, Ri, yarim, kal) {
  const p = [];
  const n = 36;
  for (let i = 0; i <= n; i++) { const a = Math.PI / 2 - yarim + (2 * yarim * i) / n; p.push(new V2(Math.cos(a) * Ro, Math.sin(a) * Ro)); }
  for (let i = n; i >= 0; i--) { const a = Math.PI / 2 - yarim * 0.92 + (2 * yarim * 0.92 * i) / n; p.push(new V2(Math.cos(a) * Ri, Math.sin(a) * Ri + (Ro - Ri) * 0.1)); }
  const g = new THREE.ExtrudeGeometry(new THREE.Shape(p), { depth: kal, bevelEnabled: true, bevelThickness: 0.06, bevelSize: 0.06, bevelOffset: -0.06, bevelSegments: 3, curveSegments: 1 });
  return toCreasedNormals(g, Math.PI / 4);
}
function hilalDoku(tur, Ro) {
  return onbellek(`hilalDoku:${tur}`, () => {
    const B = 256, c = tuvalAc(B), x = c.getContext('2d');
    const R = rastgele(karma(tur));
    const renk = tur === 'kavun' ? [[0, '#f6b25e'], [0.72, '#f39a43'], [0.86, '#f2c98a'], [0.9, '#e3eab0'], [0.95, '#7aa03c'], [1, '#4d7424']]
      : [[0, '#f7f0d8'], [0.85, '#f2e8c8'], [0.93, '#f6efd4'], [0.96, '#c2283a'], [1, '#8e1426']];
    // doku koordinatı: u = x/(2Ro)+0.5, v = y/Ro → merkezden uzaklığa göre renk
    const g = x.createRadialGradient(B / 2, B, 0, B / 2, B, B);
    for (const [t, r] of renk) g.addColorStop(t, r);
    x.fillStyle = g; x.fillRect(0, 0, B, B);
    for (let i = 0; i < 900; i++) { x.fillStyle = `rgba(255,255,255,${R() * 0.08})`; x.fillRect(R() * B, R() * B, 2, 6); }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
    t.repeat.set(1 / (2 * Ro), 1 / Ro); t.offset.set(0.5, 0);
    return t;
  });
}
function meyveHalkasi(ctx) {
  const R = ctx.R;
  const g = new THREE.Group();
  const halkaR = 5.6;
  const turler = [
    { tur: 'kavun', Ro: 2.3, Ri: 1.45, yarim: 0.86, kal: 0.85, yan: '#6c9a32' },
    { tur: 'elma', Ro: 1.75, Ri: 0.85, yarim: 0.78, kal: 0.7, yan: '#b8263a' },
  ];
  const n = 12;
  for (let i = 0; i < n; i++) {
    const T = turler[i % 2];
    const geo = onbellek(`hilal:${T.tur}`, () => hilal(T.Ro, T.Ri, T.yarim, T.kal));
    const yuz = onbellek(`hilalMat:${T.tur}`, () => new THREE.MeshPhysicalMaterial({ map: hilalDoku(T.tur, T.Ro), roughness: 0.4, clearcoat: 0.6, clearcoatRoughness: 0.2 }));
    const yan = onbellek(`hilalYan:${T.tur}`, () => new THREE.MeshPhysicalMaterial({ color: T.yan, roughness: 0.45, clearcoat: 0.5 }));
    const m = golgeli(new THREE.Mesh(geo, [yuz, yan]));
    const th = (i / n) * TAU + R() * 0.08;
    // hilal düz yatar (yüzü yukarı), kavisli kenarı dışa bakar
    m.rotation.order = 'YXZ';
    m.rotation.set(-Math.PI / 2 - 0.22, Math.atan2(-Math.cos(th), -Math.sin(th)) + Math.PI, 0);
    const d = halkaR - (T.Ri + T.Ro) / 2;
    m.position.set(Math.cos(th) * d, 0.25 + (i % 2) * 0.35, Math.sin(th) * d);
    g.add(m);
  }
  // aralara yaslanmış kivi dilimleri
  const geo = onbellek('dilimGeo', () => new THREE.CylinderGeometry(0.5, 0.5, 1, 48, 1));
  const kiviler = [];
  for (let i = 0; i < 6; i++) {
    const th = ((i + 0.5) / 6) * TAU;
    kiviler.push({ p: new V3(Math.cos(th) * 4.6, 1.35, Math.sin(th) * 4.6), q: quatYaw(-th + Math.PI / 2, -0.5), s: new V3(2.6, 0.32, 2.6) });
  }
  g.add(coklu(geo, dilimMalzeme('kivi'), kiviler));
  return g;
}
function ananas(ctx) {
  const H = 5.8, Rg = 2.3;
  const doku = onbellek('ananasDoku', () => {
    const B = 256, c1 = tuvalAc(B), c2 = tuvalAc(B), x1 = c1.getContext('2d'), x2 = c2.getContext('2d');
    x1.fillStyle = '#6e4a17'; x1.fillRect(0, 0, B, B); x2.fillStyle = '#202020'; x2.fillRect(0, 0, B, B);
    const n = 8, h = B / n;
    for (let r = 0; r <= n; r++) for (let k = 0; k <= n; k++) {
      const cx = (k + (r % 2) * 0.5) * h, cy = r * h;
      for (const [x, renk] of [[x1, null], [x2, null]]) {
        x.save(); x.translate(cx, cy); x.rotate(Math.PI / 4);
        const g = x.createRadialGradient(0, 0, 2, 0, 0, h * 0.6);
        if (x === x1) { g.addColorStop(0, '#e2b552'); g.addColorStop(0.6, '#b98a2f'); g.addColorStop(1, '#6e4a17'); }
        else { g.addColorStop(0, '#f0f0f0'); g.addColorStop(1, '#303030'); }
        x.fillStyle = g; x.fillRect(-h * 0.36, -h * 0.36, h * 0.72, h * 0.72);
        x.restore();
      }
      x1.fillStyle = '#4a3110'; x1.beginPath(); x1.arc(cx, cy - h * 0.18, 2.4, 0, TAU); x1.fill();
    }
    const m = new THREE.CanvasTexture(c1); m.colorSpace = THREE.SRGBColorSpace;
    const b = new THREE.CanvasTexture(c2);
    for (const t of [m, b]) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(5, 4); t.anisotropy = 8; }
    return { m, b };
  });
  const pr = [];
  for (let i = 0; i <= 32; i++) {
    const t = i / 32;
    const r = Rg * Math.pow(Math.sin(Math.PI * (0.06 + t * 0.88)), 0.55) * (1 - 0.12 * t);
    pr.push(new V2(i === 0 ? 0 : i === 32 ? 0 : r, H * t));
  }
  const m = tekli(new THREE.LatheGeometry(pr, 64), new THREE.MeshPhysicalMaterial({ map: doku.m, bumpMap: doku.b, bumpScale: 3, roughness: 0.55, clearcoat: 0.3 }));
  ctx.ananasUst = H;
  return m;
}
function ananasTaci(ctx) {
  const R = ctx.R;
  const parca = [];
  const y0 = (ctx.ananasUst || 5.8) - 0.2;
  const yaprak = (L, W, bk) => {
    const g = new THREE.PlaneGeometry(1, 1, 2, 12);
    const p = g.attributes.position;
    const renk = new Float32Array(p.count * 3);
    const c0 = new THREE.Color('#9db84a'), c1 = new THREE.Color('#2f6a2a');
    for (let i = 0; i < p.count; i++) {
      const t = p.getY(i) + 0.5, x = p.getX(i);
      const w = W * (Math.pow(1 - t, 0.8) * 0.9 + 0.06);
      p.setXYZ(i, x * w, t * L, t * t * bk * L - Math.abs(x * w) * 0.25);
      const c = c0.clone().lerp(c1, Math.min(1, t * 1.6));
      renk[i * 3] = c.r; renk[i * 3 + 1] = c.g; renk[i * 3 + 2] = c.b;
    }
    g.setAttribute('color', new THREE.BufferAttribute(renk, 3));
    g.computeVertexNormals();
    return g;
  };
  const n = 22;
  for (let i = 0; i < n; i++) {
    const k = i / n;
    const L = 4.6 - k * 2.2 + R() * 0.6;
    const g = yaprak(L, 0.75, 0.25 + k * 0.4);
    g.rotateX(-(0.1 + k * 0.85));
    g.rotateY(i * 2.39996);
    g.translate(0, y0, 0);
    parca.push(g);
  }
  const geo = mergeGeometries(parca);
  return tekli(geo, new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.48, clearcoat: 0.3, side: THREE.DoubleSide, sheen: 0.3, sheenColor: new THREE.Color('#cfe8a0') }));
}

// ---------------------------------------------------------------- kaplar (yalnız bütün görünümde)
const CAM = () => onbellek('cam', () => new THREE.MeshPhysicalMaterial({
  color: '#000000', roughness: 0.04, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.02, envMapIntensity: 2.4,
  transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide,
}));
function kapProfili(kap) {
  const { tip } = kap;
  if (tip === 'kadeh') {
    const { ust, alt, boy, ayak } = kap;
    const ic = (y) => alt + (ust - alt) * Math.pow(Math.sin((Math.PI / 2) * sinir(y / boy, 0, 1)), 0.85);
    const w = 0.14, yA = -ayak - 0.45;
    const p = [[0, yA], [2.9, yA], [2.96, yA + 0.08], [2.8, yA + 0.2], [1.1, yA + 0.34], [0.42, yA + 0.75], [0.3, yA + 1.4], [0.3, -1.6], [0.36, -1.15], [0.6, -0.72], [alt * 0.72, -0.32], [alt + w, -0.02]];
    for (let i = 1; i <= 24; i++) { const y = (boy * i) / 24; p.push([ic(y) + w, y]); }
    p.push([ust + w * 0.55, boy + 0.06], [ust, boy]);
    for (let i = 24; i >= 0; i--) { const y = (boy * i) / 24; p.push([ic(y), y]); }
    p.push([0, 0]);
    return { ic, profil: p, cam: true };
  }
  if (tip === 'kupa') {
    // ayaklı, dışı dikey yivli cam tatlı kasesi (tahinli muhallebi)
    const { ust, alt, boy, ayak, ayakR } = kap;
    const ic = (y) => alt + (ust - alt) * Math.pow(Math.sin((Math.PI / 2) * sinir(y / boy, 0, 1)), 0.9);
    const w = 0.2, yA = -ayak - 0.45;
    const p = [[0, yA], [ayakR, yA], [ayakR + 0.05, yA + 0.1], [ayakR - 0.15, yA + 0.3], [ayakR * 0.7, yA + 0.55],
      [ayakR * 0.6, -0.55], [alt * 0.92, -0.5], [alt + w * 0.7, -0.3]];
    const j0 = p.length;
    for (let i = 0; i <= 24; i++) { const y = -0.15 + ((boy * 0.9 + 0.15) * i) / 24; p.push([ic(Math.max(0, y)) + w, y]); }
    const j1 = p.length;
    p.push([ic(boy) + w, boy - 0.06], [ust + w * 0.55, boy + 0.06], [ust, boy]);
    for (let i = 24; i >= 0; i--) { const y = (boy * i) / 24; p.push([ic(y), y]); }
    p.push([0, 0]);
    return { ic, profil: p, cam: true, yiv: { n: 40, derin: 0.08, j0, j1 } };
  }
  if (tip === 'kase') {
    const { ust, alt, boy } = kap;
    const ic = (y) => alt + (ust - alt) * Math.pow(Math.sin((Math.PI / 2) * sinir(y / boy, 0, 1)), 0.8);
    const w = 0.22;
    const p = [[0, -0.5], [alt * 0.82, -0.5], [alt * 0.86, -0.44], [alt + w * 0.5, -0.12]];
    for (let i = 1; i <= 24; i++) { const y = (boy * i) / 24; p.push([ic(y) + w, y]); }
    p.push([ust + w * 0.55, boy + 0.07], [ust, boy]);
    for (let i = 24; i >= 0; i--) { const y = (boy * i) / 24; p.push([ic(y), y]); }
    p.push([0, 0]);
    return { ic, profil: p, cam: true };
  }
  if (tip === 'kova') {
    const { ust, alt, boy } = kap;
    const ic = (y) => alt + (ust - alt) * sinir(y / boy, 0, 1);
    const w = 0.16;
    const p = [[0, -0.45], [alt + w - 0.1, -0.45], [alt + w, -0.35], [alt + w, -0.1]];
    for (let i = 0; i <= 8; i++) { const y = (boy * i) / 8; p.push([ic(y) + w, y]); }
    p.push([ust + w * 0.6, boy + 0.06], [ust, boy]);
    for (let i = 8; i >= 0; i--) { const y = (boy * i) / 8; p.push([ic(y), y]); }
    p.push([0, 0]);
    return { ic, profil: p, cam: true };
  }
  if (tip === 'guvec') {
    const { ust, alt, boy } = kap;
    const ic = (y) => alt + (ust - alt) * sinir(y / boy, 0, 1);
    const w = 0.42;
    const p = [[0, -0.45], [alt + 0.05, -0.45], [alt + 0.25, -0.4], [alt + w - 0.05, -0.2]];
    for (let i = 1; i <= 12; i++) { const y = (boy * i) / 12; p.push([ic(y) + w + Math.sin((Math.PI * i) / 12) * 0.12, y - 0.12]); }
    p.push([ust + w + 0.16, boy - 0.08], [ust + w + 0.14, boy + 0.1], [ust + w * 0.5, boy + 0.16], [ust + 0.02, boy + 0.08], [ust, boy]);
    for (let i = 12; i >= 0; i--) { const y = (boy * i) / 12; p.push([ic(y), y]); }
    p.push([0, 0]);
    return { ic, profil: p, cam: false };
  }
  return null;
}
function kapKur(kap) {
  const g = new THREE.Group();
  g.userData.kap = true;
  if (kap.tip === 'kare-bardak') {
    const dis = yuvarlakDortgen(kap.en, kap.en, 0.9), ic = yuvarlakDortgen(kap.en - 0.6, kap.en - 0.6, 0.6);
    const duvar = uzat(dis, -0.55, kap.boy, 0.07, [ic]);
    const taban = uzat(yuvarlakDortgen(kap.en - 0.62, kap.en - 0.62, 0.6), -0.55, 0.55, 0.05);
    g.add(new THREE.Mesh(duvar, CAM()), new THREE.Mesh(taban, CAM()));
    for (const m of g.children) m.renderOrder = 2;
    return { nesne: g, ic: null, boy: kap.boy - 0.55 };
  }
  const P = kapProfili(kap);
  const geo = new THREE.LatheGeometry(P.profil.map(([x, y]) => new V2(x, y)), P.yiv ? 320 : 128);
  if (P.yiv) {
    // dış duvardaki dikey yivler: profilin j0..j1 noktaları açıya göre dışa/içe
    const { n, derin, j0, j1 } = P.yiv, np = P.profil.length, pos = geo.attributes.position;
    for (let v = 0; v < pos.count; v++) {
      const j = v % np;
      if (j < j0 || j >= j1) continue;
      const x = pos.getX(v), z = pos.getZ(v), r = Math.hypot(x, z);
      if (r < 1e-4) continue;
      const k = 1 + (derin * (Math.abs(Math.cos((Math.atan2(z, x) * n) / 2)) - 0.55)) / r;
      pos.setX(v, x * k); pos.setZ(v, z * k);
    }
    geo.computeVertexNormals();
  }
  if (kap.malz === 'kraft') {
    kutuUV(geo);
    const kr = katmanMalzeme({ doku: 'kraft', renk: kap.renk || '#9b6a44' });
    kr.side = THREE.DoubleSide;
    g.add(golgeli(new THREE.Mesh(geo, kr)));
  } else if (P.cam) {
    const m = new THREE.Mesh(geo, CAM());
    m.renderOrder = 2;
    g.add(m);
  } else {
    kutuUV(geo);
    const kil = katmanMalzeme({ doku: 'yanik', renk: '#9a4a26', renk2: '#c46a3a' });
    kil.roughness = 0.82; kil.clearcoat = 0.15;
    g.add(golgeli(new THREE.Mesh(geo, kil)));
  }
  return { nesne: g, ic: (y) => P.ic(y) - 0.03, boy: kap.boy };
}

// ---------------------------------------------------------------- model
const PAH = { pirinc: 0.12, firin: 0.05, krema: 0.14, muhallebi: 0.1, cheesecake: 0.12, sunger: 0.07, kirinti: 0.06, brownie: 0.1, cikolata: 0.06, jole: 0.08, karamel: 0.08, yanik: 0.12, toz: 0.04, kadayif: 0.06, waffle: 0.12 };

/**
 * Tatlının tam modeli. Dönen yapı:
 *  kok: Group (bütün), kap: kabın nesnesi | null,
 *  parcalar: alttan üste her katman/süs [{ k, nesne, ilk, tip, y0, y1, kapsar? }]
 *  sira: patlamada görünen tanımlar (ilk görünüş sırasıyla, alttan üste)
 */
export function tatliModeli(anahtar) {
  const t = TARIFLER[anahtar];
  if (!t) throw new Error(`tarif yok: ${anahtar}`);
  const R = rastgele(karma(anahtar));
  const kok = new THREE.Group();
  const kap = t.kap ? kapKur(t.kap) : null;
  if (kap) kok.add(kap.nesne);
  const ctx = {
    t, R, ust: 0, yuzey: () => 0,
    poly: (d) => cokgen(t.taban, d),
    ic: kap?.ic || null,
    kapBoy: kap?.boy ?? 0,
    yaricap() {
      if (this.ic) return this.ic(this.ust);
      const k = kutu2(cokgen(t.taban, 0));
      return Math.min(k.x1 - k.x0, k.y1 - k.y0) / 2;
    },
  };
  const parcalar = [];
  const gorulen = new Set();
  for (const [k, h] of t.yigin) {
    const tanim = t.tanim[k];
    const tip = tanim.tip || (h == null ? 'serpme' : 'katman');
    const g = new THREE.Group();
    const y0 = ctx.ust;
    const ic = tanim.ic || 0;
    const parca = { k, nesne: g, tip, ilk: !gorulen.has(k), y0 };
    gorulen.add(k);
    const malz = () => katmanMalzeme(tanim);
    const b = PAH[tanim.doku] ?? 0.08;

    if (tip === 'katman' || tip === 'kubbe' || tip === 'halka' || tip === 'tablet' || tip === 'waffle' || tip === 'gol') {
      const y1 = y0 + h;
      if (tip === 'kubbe') {
        const Rk = cokgen(t.taban, ic).reduce((m, q) => Math.max(m, q.length()), 0);
        const pr = [new V2(0, y0), new V2(Rk - 0.06, y0), new V2(Rk, y0 + 0.06)];
        for (let i = 1; i <= 32; i++) { const f = (i / 32) * (Math.PI / 2); pr.push(new V2(Math.max(0, Rk * Math.cos(f)), y0 + 0.06 + (h - 0.06) * Math.sin(f))); }
        g.add(tekli(kutuUV(new THREE.LatheGeometry(pr, 112)), malz()));
        ctx.kubbe = { yd: y0, r: Rk, h };
        ctx.yuzey = (x, z) => { const r = Math.hypot(x, z) / Rk; return r < 1 ? y0 + h * Math.sqrt(1 - r * r) : y0; };
      } else if (tip === 'halka') {
        const dis = ctx.ic ? daireN(ctx.ic(y0) + ic) : cokgen(t.taban, ic);
        const Rd = kutu2(dis);
        const delik = daireN(((Rd.x1 - Rd.x0) / 2) * (tanim.delik ?? 0.5), 96).reverse();
        g.add(tekli(uzat(dis, y0, h, Math.min(0.05, h * 0.4), [delik]), malz()));
      } else if (tip === 'gol') {
        // sos gölü: kenarı dalgalı, yuvarlak pahlı, ortası dolgun
        const r0 = (ctx.ic ? ctx.ic(y0) : ctx.yaricap()) * (tanim.oran ?? 0.6);
        // üstü hafif kubbeli ve dalgalı: düz bir disk gibi stüdyo ışığını gri yansıtmasın
        const n = 160, NR = 28, f1 = R() * TAU, f2 = R() * TAU, f3 = R() * TAU, f4 = R() * TAU;
        const kenar = (a) => r0 * (1 + 0.1 * Math.sin(3 * a + f1) + 0.06 * Math.sin(5 * a + f2) + 0.035 * Math.sin(9 * a + f3));
        const pos = [], idx = [];
        pos.push(0, y0, 0);                                   // alt merkez
        for (let i = 0; i <= NR; i++) {
          const q = i / NR;
          for (let j = 0; j < n; j++) {
            const a = (j / n) * TAU, rr = kenar(a) * Math.sin(q * Math.PI / 2);
            const x = Math.cos(a) * rr, z = Math.sin(a) * rr;
            const dalga = 1 + 0.12 * Math.sin(2.3 * x + f4) * Math.sin(2.1 * z - f1);
            pos.push(x, y0 + h * Math.cos(q * Math.PI / 2) * dalga, z);
          }
        }
        const v = (i, j) => 1 + i * n + (j % n);
        const tepe = pos.length / 3; pos.push(0, y0 + h * 1.0, 0);
        for (let j = 0; j < n; j++) idx.push(tepe, v(1, j + 1), v(1, j));
        for (let i = 1; i < NR; i++) for (let j = 0; j < n; j++) idx.push(v(i, j), v(i, j + 1), v(i + 1, j), v(i, j + 1), v(i + 1, j + 1), v(i + 1, j));
        for (let j = 0; j < n; j++) idx.push(0, v(NR, j), v(NR, j + 1));
        let geo = new THREE.BufferGeometry();
        geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
        geo.setIndex(idx);
        geo.computeVertexNormals();
        g.add(tekli(kutuUV(geo), malz()));
      } else if (tip === 'tablet') {
        // dubai çikolatası: kanallı tablet (tabanı + bölmeler)
        const [, W, D] = t.taban;
        const [nx, nz] = tanim.bolme;
        g.add(tekli(uzat(cokgen(t.taban, ic), y0, h * 0.4, 0.05), malz()));
        const ara_ = 0.16, tw = (W - (nx - 1) * ara_) / nx, td = (D - (nz - 1) * ara_) / nz;
        const tile = yuvarlakDortgen(tw, td, 0.22);
        const geo = uzat(tile, y0 + h * 0.3, h * 0.7, 0.12);
        for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) {
          const m = tekli(geo, malz());
          m.position.set(-W / 2 + tw / 2 + i * (tw + ara_), 0, -D / 2 + td / 2 + j * (td + ara_));
          g.add(m);
        }
      } else if (tip === 'waffle') {
        // waffle: taban + kare cepli ızgara
        const [, W, D] = t.taban;
        g.add(tekli(uzat(cokgen(t.taban, ic), y0, h * 0.5, 0.14), malz()));
        const c = 1.3, sirt = 0.34, kenar = 0.5;
        const nx = Math.floor((W - 2 * kenar + sirt) / c), nz = Math.floor((D - 2 * kenar + sirt) / c);
        const delikler = [];
        for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) {
          const cx = (i - (nx - 1) / 2) * c, cy = (j - (nz - 1) / 2) * c;
          delikler.push(yuvarlakDortgen(c - sirt, c - sirt, 0.14, 4).map((q) => new V2(q.x + cx, q.y + cy)).reverse());
        }
        g.add(tekli(uzat(cokgen(t.taban, ic), y0 + h * 0.4, h * 0.6, 0.12, delikler), malz()));
      } else if (ctx.ic) {
        g.add(tekli(puk((y) => ctx.ic(y) + ic, y0, y1, b), malz()));
        if (tanim.yanik) {
          // fırında kızarmış yüz: katmanın üstünde ince, benekli yanık kabuk (ayrı katman değil)
          const yz = katmanMalzeme({ doku: 'firin', ...tanim.yanik });
          g.add(tekli(uzat(daireN(ctx.ic(y1) + ic - 0.03, 160), y1 - 0.06, 0.1, 0.04), yz));
        }
      } else {
        g.add(tekli(uzat(cokgen(t.taban, ic), y0, h, b), malz()));
      }
      if (tip !== 'kubbe') {
        ctx.ust = y1;
        ctx.yuzey = () => y1;
      } else ctx.ust = y1;
      parca.y1 = y1;
    } else if (tip === 'kabuk' || tip === 'kubbe-kabuk') {
      // kaplama: önceki katmanları saran kabuk (patlamada kapak gibi kalkar)
      const n = tanim.kapsar || 1;
      const ortu = parcalar.slice(-n);
      const yb = ortu[0].y0;
      const kal = tanim.kalinlik || 0.25;
      if (tip === 'kubbe-kabuk' && ctx.kubbe) {
        const K = ctx.kubbe;
        const Rin = K.r + 0.02, Rout = Rin + kal;
        const pr = [new V2(Rin, yb), new V2(Rout - 0.04, yb), new V2(Rout, yb + 0.05)];
        for (let i = 0; i <= 40; i++) { const f = (i / 40) * (Math.PI / 2); pr.push(new V2(Math.max(0, Rout * Math.cos(f)), K.yd + (K.h + kal) * Math.sin(f))); }
        for (let i = 40; i >= 0; i--) { const f = (i / 40) * (Math.PI / 2); pr.push(new V2(Math.max(0, Rin * Math.cos(f)), K.yd + (K.h + 0.02) * Math.sin(f))); }
        pr.push(new V2(Rin, yb));
        g.add(tekli(kutuUV(new THREE.LatheGeometry(pr, 128)), malz()));
        ctx.kubbeDis = { yb, yd: K.yd, r: Rout, h: K.h + kal };
        const top = K.yd + K.h + kal;
        ctx.yuzey = (x, z) => { const r = Math.hypot(x, z) / Rout; return r < 1 ? K.yd + (K.h + kal) * Math.sqrt(1 - r * r) : yb; };
        parca.y1 = top;
        ctx.ust = top;
      } else {
        const yt = ctx.ust;
        const dis = cokgen(t.taban, kal), icp = cokgen(t.taban, 0.015).reverse();
        g.add(tekli(uzat(dis, yb, yt - yb + kal * 0.5, 0.05, [icp]), malz()));
        g.add(tekli(uzat(dis, yt, kal, Math.min(0.16, kal * 0.48)), malz()));
        ctx.ust = yt + kal;
        ctx.yuzey = () => yt + kal;
        parca.y1 = yt + kal;
      }
      parca.y0 = yb;
      parca.kapsar = n;
    }
    if (tanim.kapla && t.kap) g.add(kapKur(t.kap).nesne);
    // süsler (serpme parçalarda ve kaplamalarda)
    for (const s of tanim.susler || []) {
      const yap = SUS[s.tip];
      if (!yap) continue;
      const once = ctx.yuzey;
      const nesne = yap(s, ctx);
      g.add(nesne);
      if (ctx.yuzey === once) tepecikEkle(s, ctx);
    }
    if (tip === 'serpme') {
      g.updateMatrixWorld(true);
      const kutu = new THREE.Box3().setFromObject(g);
      parca.y0 = Number.isFinite(kutu.min.y) ? kutu.min.y : y0;
      parca.y1 = Number.isFinite(kutu.max.y) ? kutu.max.y : y0;
      if (!t.tanim[k].susler?.some((s) => s.halka != null && s.alttan)) ctx.ust = Math.max(ctx.ust, y0);
    }
    // her parçanın kendi malzemeleri olsun (soldurma parça parça)
    const kopya = new Map();
    g.traverse((o) => {
      if (!o.isMesh) return;
      const al = (m) => { if (!kopya.has(m)) kopya.set(m, m.clone()); return kopya.get(m); };
      o.material = Array.isArray(o.material) ? o.material.map(al) : al(o.material);
    });
    parca.malzemeler = [...kopya.values()];
    for (const m of parca.malzemeler) m.userData.opak = m.opacity;
    g.userData.parca = parcalar.length;
    kok.add(g);
    parcalar.push(parca);
  }
  const sira = [];
  for (const p of parcalar) if (p.ilk) sira.push(p.k);
  return { kok, kap: kap?.nesne || null, parcalar, sira, tarif: t };
}

export { TARIFLER };
