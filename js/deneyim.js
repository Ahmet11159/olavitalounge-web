// O Lavita Lounge · 3D tatlı deneyimi
// Solda: menüdeki fotoğrafın kendisi 3D'dir. Arka planı ayrılmış fotoğraf + yapay zekâ derinlik
// haritası + yüzey normalleri bir rölyef yüzeyi olur (araclar/rolyef-uret.py). Dinlenme anında görüntü
// fotoğrafın birebir aynısıdır; sürükleyince derinlik, ışık ve parlama gerçek yüzey gibi davranır.
// Kendi kendine oynamaz.
// Sağda: tatlının bütünü hiç görünmez. Kodla kurulmuş katmanlar (tatli-model.js) ayrık bir yığın
// olarak, tabandan tepeye birer birer yerine süzülür; her katman bir kez görünür (tekrar edenler ×n).
import * as THREE from 'three';
import { tatliModeli } from './tatli-model.js?v=20261214b';

const { clamp, degToRad } = THREE.MathUtils;
const yaklas = (a, b, hiz, dt) => b + (a - b) * Math.exp(-hiz * dt);
const yumus = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const cikis = (t) => 1 - (1 - t) ** 3;

// katman anlatımı (saniye)
const ILK = 0.2, SURE = 1.05;

export function webglVar() {
  try {
    const c = document.createElement('canvas');
    return !!(window.WebGL2RenderingContext && c.getContext('webgl2'));
  } catch {
    return false;
  }
}

// ================================================================= rölyef gölgelendiricileri
const ROLYEF_KOSE = /* glsl */`
  uniform sampler2D harita;   // R derinlik, G parlaklık, B katman no
  uniform float R;            // derinlik aralığı (genişliğe oranla)
  uniform float uD;           // dinlenme anında kameranın düzleme uzaklığı (yerel birim)
  uniform vec2 adim;          // eğim ölçümü için harita adımı (uv)
  uniform float oran;         // yükseklik / genişlik
  varying vec2 vUv;
  varying float vDik;
  void main() {
    vUv = uv;
    float z = (textureLod(harita, uv, 0.0).r - 0.5) * R;
    // derinliğin ani düştüğü yerler (kenar, delik) döndürünce perde gibi uzamasın: dikliği ölç
    float zx = (textureLod(harita, uv + vec2(adim.x, 0.0), 0.0).r - textureLod(harita, uv - vec2(adim.x, 0.0), 0.0).r) * R / (2.0 * adim.x);
    float zy = (textureLod(harita, uv + vec2(0.0, adim.y), 0.0).r - textureLod(harita, uv - vec2(0.0, adim.y), 0.0).r) * R / (2.0 * adim.y * oran);
    vDik = length(vec2(zx, zy));
    // perspektif büyütmesini geri al: dinlenme anında ekrandaki görüntü fotoğrafla birebir aynı olsun
    float k = (uD - z) / uD;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position.xy * k, z, 1.0);
  }
`;
const ROLYEF_PARCA = /* glsl */`
  uniform sampler2D renk;
  uniform sampler2D harita;
  uniform sampler2D normalH;
  uniform mat3 donus;         // rölyefin görüş uzayındaki dönüşü
  uniform vec3 anaIsik;       // fotoğrafın ışığına yakın sabit ışık
  uniform vec3 parlakIsik;    // parlamayı veren ışık (fareyi izler)
  uniform float isikG;        // 0: fotoğrafın aynısı, 1: canlı ışık
  uniform float gorun;
  uniform float dikEtki;      // 0: fotoğraf duruşu (hiç dokunma), 1: belirgin dönüş
  varying vec2 vUv;
  varying float vDik;
  void main() {
    vec4 c = texture(renk, vUv);
    c.a *= 1.0 - smoothstep(2.2, 5.0, vDik) * dikEtki;
    if (c.a < 0.01) discard;
    vec3 col = c.rgb;
    vec3 nt = texture(normalH, vUv).rgb;
    vec3 n0 = vec3(nt.xy * 2.0 - 1.0, 0.0);
    n0.z = sqrt(max(0.0, 1.0 - dot(n0.xy, n0.xy)));
    vec3 n = normalize(donus * n0);
    float parla = texture(harita, vUv).g;
    // yön değişince gölgelenme: fotoğraftaki ışığa göre oran (dinlenmede 1)
    float a0 = 0.5 + 0.5 * max(dot(n0, anaIsik), 0.0);
    float a1 = 0.5 + 0.5 * max(dot(n, anaIsik), 0.0);
    col *= mix(1.0, a1 / a0, isikG);
    // parlak yüzeylerde (sır, çikolata, meyve) gezinen ışık
    vec3 h = normalize(parlakIsik + vec3(0.0, 0.0, 1.0));
    float nh = max(dot(n, h), 0.0);
    col += vec3(1.0, 0.95, 0.86) * parla * (pow(nh, 90.0) * 0.45 + pow(nh, 16.0) * 0.05) * isikG;
    // kenarlarda sıcak kontur ışığı
    col += vec3(1.0, 0.88, 0.72) * pow(1.0 - clamp(n.z, 0.0, 1.0), 3.0) * 0.1 * isikG;
    gl_FragColor = vec4(col, c.a * gorun);
    #include <colorspace_fragment>
  }
`;
const GOLGE_KOSE = /* glsl */`
  uniform float R;
  uniform float uD;
  varying vec2 vUv;
  void main() {
    vUv = uv;
    float z = -0.5 * R - 0.015;
    float k = (uD - z) / uD;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position.xy * k, z, 1.0);
  }
`;
const GOLGE_PARCA = /* glsl */`
  uniform sampler2D normalH;
  uniform float kayma;
  uniform float guc;
  varying vec2 vUv;
  void main() {
    float a = texture(normalH, vUv + vec2(0.0, kayma)).b;
    gl_FragColor = vec4(0.0, 0.0, 0.0, a * a * guc);
  }
`;

// ================================================================= katman sahnesi
// Stüdyo ortamı: karanlık oda, yumuşak ışık panoları (yansımalar ve dolgu ışığı bundan gelir)
function studyoOrtami(renderer) {
  const s = new THREE.Scene();
  s.add(new THREE.Mesh(new THREE.SphereGeometry(30, 32, 16), new THREE.MeshBasicMaterial({ color: 0x120e0b, side: THREE.BackSide })));
  const pano = (w, h, renk, guc, p) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(renk).multiplyScalar(guc), side: THREE.DoubleSide }));
    m.position.set(...p);
    m.lookAt(0, 0, 0);
    s.add(m);
  };
  pano(16, 8, 0xffffff, 2.6, [0, 16, 3]);       // tepe
  pano(8, 11, 0xffe0c0, 4.2, [-14, 7, 11]);     // sıcak ana ışık, sol ön
  pano(2.6, 18, 0xf2f0ff, 3.4, [15, 5, 3]);     // sağda ince şerit
  pano(14, 4, 0xffffff, 2.2, [0, 6, -16]);      // arka kontur
  pano(20, 5, 0x9a6a46, 0.5, [0, -8, 6]);       // sıcak zemin yansıması
  const pm = new THREE.PMREMGenerator(renderer);
  const rt = pm.fromScene(s, 0.04);
  pm.dispose();
  return rt.texture;
}

function temasDokusu() {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const x = c.getContext('2d');
  const g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, 'rgba(0,0,0,0.75)');
  g.addColorStop(0.45, 'rgba(0,0,0,0.38)');
  g.addColorStop(1, 'rgba(0,0,0,0)');
  x.fillStyle = g;
  x.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(c);
}

// ana ışık sol önden, kontur arkadan, dolgu sağdan (kameraya göre sabit; yığın döner)
const ISIK_ANA = new THREE.Vector3(-0.55, 0.78, 0.5).normalize();
const ISIK_ARKA = new THREE.Vector3(0.45, 0.55, -0.75).normalize();
const ISIK_DOLGU = new THREE.Vector3(0.9, 0.3, 0.35).normalize();

export class Deneyim {
  constructor(tuval, { rtl = false, sakin = false } = {}) {
    this.tuval = tuval;
    this.rtl = rtl;
    this.sakin = sakin;
    this.dokunmatik = matchMedia('(pointer: coarse)').matches;
    const r = (this.renderer = new THREE.WebGLRenderer({ canvas: tuval, antialias: true, alpha: true, powerPreference: 'high-performance' }));
    r.setPixelRatio(Math.min(window.devicePixelRatio || 1, this.dokunmatik ? 1.75 : 2));
    r.outputColorSpace = THREE.SRGBColorSpace;
    r.toneMapping = THREE.NeutralToneMapping;
    r.toneMappingExposure = 1.04;
    r.shadowMap.enabled = true;
    r.shadowMap.type = THREE.PCFShadowMap;
    r.setClearColor(0x000000, 0);
    this.ortam = studyoOrtami(r);
    this.temas = temasDokusu();
    this.B = this._katmanSahnesi();
    this.F = this._rolyefSahnesi();
    this.yukleyici = new THREE.TextureLoader();

    this.W = 1; this.H = 1;
    this.kenar = { ust: 80, alt: 160, yan: 24 };
    this.egim = 0.36;
    this.yaw = -0.5;
    this.yawHiz = 0;
    this.t = 0;
    this.hiz = 0;
    this.son = 0;
    this.etiketler = [];
    this.secili = null;
    this.uzerinde = null;
    this.yuklu = false;
    this.hazir = false;
    this.calisiyor = false;
    this.sonEtkilesim = -1e9;
    this.ray = new THREE.Raycaster();
    this._olaylar();
  }

  // ---------------------------------------------------------------- sahneler
  _katmanSahnesi() {
    const sahne = new THREE.Scene();
    sahne.environment = this.ortam;
    sahne.environmentIntensity = 0.85;
    const kamera = new THREE.PerspectiveCamera(26, 1, 0.5, 600);
    const gok = new THREE.HemisphereLight(0xfff3e4, 0x24170f, 0.35);
    const ana = new THREE.DirectionalLight(0xfff0dc, 2.3);
    ana.castShadow = true;
    const boy = this.dokunmatik ? 1024 : 2048;
    ana.shadow.mapSize.set(boy, boy);
    ana.shadow.bias = -0.0004;
    ana.shadow.normalBias = 0.025;
    ana.shadow.radius = 4;
    const arka = new THREE.DirectionalLight(0xe2eaff, 1.35);
    const dolgu = new THREE.DirectionalLight(0xffe2c4, 0.42);
    sahne.add(gok, ana, ana.target, arka, arka.target, dolgu, dolgu.target);
    const zemin = new THREE.Mesh(new THREE.PlaneGeometry(600, 600), new THREE.ShadowMaterial({ opacity: 0.3, transparent: true, depthWrite: false }));
    zemin.rotation.x = -Math.PI / 2;
    zemin.receiveShadow = true;
    const temas = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: this.temas, transparent: true, depthWrite: false, opacity: 0 }));
    temas.rotation.x = -Math.PI / 2;
    temas.renderOrder = -1;
    // katmanları birbirine bağlayan ince eksen çizgisi (teknik çizim gibi)
    const eksen = new THREE.Line(new THREE.BufferGeometry(), new THREE.LineDashedMaterial({ color: 0xd3aa66, dashSize: 0.12, gapSize: 0.1, transparent: true, opacity: 0, depthWrite: false }));
    const tut = new THREE.Group();
    sahne.add(zemin, temas, tut);
    tut.add(eksen);
    return { sahne, kamera, ana, arka, dolgu, zemin, temas, eksen, tut, m: null };
  }

  _rolyefSahnesi() {
    const sahne = new THREE.Scene();
    const kamera = new THREE.PerspectiveCamera(22, 1, 0.1, 40);
    kamera.position.set(0, 0, 4);
    const kok = new THREE.Group();
    sahne.add(kok);
    // ışıklar yalnız fotoğrafı kullanılamayan tatlının 3D modeli için (rölyef gölgelendiricisi ışık kullanmaz);
    // sağ bölmedeki stüdyo ışığının aynısı
    sahne.environment = this.ortam;
    sahne.environmentIntensity = 0.85;
    const ana = new THREE.DirectionalLight(0xfff0dc, 2.3);
    ana.castShadow = true;
    const boy = this.dokunmatik ? 1024 : 2048;
    ana.shadow.mapSize.set(boy, boy);
    ana.shadow.bias = -0.0004;
    ana.shadow.normalBias = 0.02;
    ana.shadow.radius = 4;
    const arka = new THREE.DirectionalLight(0xe2eaff, 1.35);
    const dolgu = new THREE.DirectionalLight(0xffe2c4, 0.42);
    sahne.add(new THREE.HemisphereLight(0xfff3e4, 0x24170f, 0.35), ana, ana.target, arka, arka.target, dolgu, dolgu.target);
    return {
      sahne, kamera, kok, D: 4, ag: null, model: null, ana, arka, dolgu,
      yon: 0, egim: 0, hYon: 0, hEgim: 0, hizYon: 0, hizEgim: 0,
      isikG: 0, hIsik: 0, imlec: null, sonEl: 0, isik: new THREE.Vector3(0.3, 0.45, 0.8),
    };
  }

  _isiklariKur(G, merkez, yaricap) {
    const uz = 60;
    for (const [isik, yon] of [[G.ana, ISIK_ANA], [G.arka, ISIK_ARKA], [G.dolgu, ISIK_DOLGU]]) {
      isik.position.copy(merkez).addScaledVector(yon, uz);
      isik.target.position.copy(merkez);
    }
    const c = G.ana.shadow.camera;
    const k = yaricap * 1.25;
    c.left = -k; c.right = k; c.top = k; c.bottom = -k;
    c.near = uz - yaricap * 2.5; c.far = uz + yaricap * 2.5;
    c.updateProjectionMatrix();
  }

  // ---------------------------------------------------------------- yükleme
  _doku(yol, renkli) {
    return new Promise((ok, hata) => this.yukleyici.load(yol, (t) => {
      t.colorSpace = renkli ? THREE.SRGBColorSpace : THREE.NoColorSpace;
      if (renkli) {
        t.generateMipmaps = true;
        t.minFilter = THREE.LinearMipmapLinearFilter;
        t.anisotropy = Math.min(8, this.renderer.capabilities.getMaxAnisotropy());
      } else {
        t.generateMipmaps = false;
        t.minFilter = THREE.LinearFilter;
      }
      t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping;
      ok(t);
    }, undefined, hata));
  }

  /** @param veri deneyim.json kaydı ({ boyut, rolyef }) */
  async yukle(anahtar, veri) {
    const r = veri?.rolyef;
    if (!r) throw new Error('rölyef yok');
    const no = (this._yukNo = (this._yukNo || 0) + 1);
    const dokular = await Promise.all([this._doku(r.renk, true), this._doku(r.harita), this._doku(r.normal)]);
    if (no !== this._yukNo) { dokular.forEach((t) => t.dispose()); return; }
    await new Promise((ok) => setTimeout(ok, 0));
    this._rolyefKur(veri, r, dokular, anahtar);
    this._katmanlariKur(anahtar);
    this.anahtar = anahtar;
    this.t = 0;
    this.hiz = 0;
    this.secili = null;
    this.uzerinde = null;
    this.hazir = false;
    this.yuklu = true;
    this._yerlestir(0);
    try {
      await this.renderer.compileAsync(this.B.sahne, this.B.kamera);
      await this.renderer.compileAsync(this.F.sahne, this.F.kamera);
    } catch {}
  }

  _rolyefKur(veri, r, [renk, harita, normalH], anahtar) {
    const F = this.F;
    if (F.ag) {
      F.kok.remove(F.ag, F.golge);
      F.ag.geometry.dispose(); F.golge.geometry.dispose();
      F.ag.material.dispose(); F.golge.material.dispose();
      F.dokular.forEach((t) => t.dispose());
    }
    if (F.model) { F.kok.remove(F.model); F.model = null; }
    F.foto = veri.boyut;            // özgün fotoğraf boyutu
    F.kirp = r.kirp;                // [x, y, w, h] fotoğraf pikseli
    F.R = r.derinlik;
    F.oran = r.kirp[3] / r.kirp[2]; // yükseklik / genişlik (genişlik 1 birim)
    F.aci0 = r.model ? 0 : r.egim || 0;  // tam üstten çekilmişse sahnede geriye yatar (açılı görünüm)
    F.taban = 0;
    const seg = this.dokunmatik ? 200 : 320;
    const g = new THREE.PlaneGeometry(1, F.oran, seg, Math.max(8, Math.round(seg * F.oran)));
    const malzeme = new THREE.ShaderMaterial({
      uniforms: {
        renk: { value: renk }, harita: { value: harita }, normalH: { value: normalH },
        R: { value: F.R }, uD: { value: 4 }, donus: { value: new THREE.Matrix3() },
        adim: { value: new THREE.Vector2(2 / (harita.image?.width || 800), 2 / (harita.image?.height || 800)) },
        oran: { value: F.oran }, dikEtki: { value: 0 },
        anaIsik: { value: new THREE.Vector3(-0.35, 0.55, 0.76).normalize() },
        parlakIsik: { value: new THREE.Vector3(0.3, 0.5, 0.8).normalize() },
        isikG: { value: 0 }, gorun: { value: 1 },
      },
      vertexShader: ROLYEF_KOSE, fragmentShader: ROLYEF_PARCA,
      transparent: true, depthWrite: true, depthTest: true,
    });
    F.ag = new THREE.Mesh(g, malzeme);
    const golgeM = new THREE.ShaderMaterial({
      uniforms: { normalH: { value: normalH }, R: { value: F.R }, uD: { value: 4 }, kayma: { value: 0.018 }, guc: { value: 0 } },
      vertexShader: GOLGE_KOSE, fragmentShader: GOLGE_PARCA,
      transparent: true, depthWrite: false, depthTest: false,
    });
    F.golge = new THREE.Mesh(new THREE.PlaneGeometry(1, F.oran), golgeM);
    F.golge.renderOrder = -1;
    F.kok.add(F.golge, F.ag);
    F.ag.visible = F.golge.visible = !r.model;
    F.modelOlcu = null;
    if (r.model) {
      // fotoğrafı 3D'ye uygun olmayan tatlı (tam üstten çekilmiş): sağdaki modelin bütünü, kabıyla
      const b = tatliModeli(anahtar);
      if (b.kap) b.kok.remove(b.kap);          // kap, kendi katmanının içinde zaten var
      // sağ bölme katmanların malzemesini söndürüp yaktığından buradakiler ayrı kopya
      b.kok.traverse((o) => { if (o.isMesh) o.material = Array.isArray(o.material) ? o.material.map((m) => m.clone()) : o.material.clone(); });
      const k0 = new THREE.Box3().setFromObject(b.kok);
      const boyut = k0.getSize(new THREE.Vector3()), orta = k0.getCenter(new THREE.Vector3());
      const zemin = new THREE.Mesh(new THREE.CircleGeometry(Math.max(boyut.x, boyut.z) * 1.6, 64), new THREE.ShadowMaterial({ opacity: 0.32, transparent: true, depthWrite: false }));
      zemin.rotation.x = -Math.PI / 2;
      zemin.position.y = k0.min.y + 0.01;
      zemin.receiveShadow = true;
      const ic = new THREE.Group();
      ic.add(b.kok, zemin);
      ic.position.set(-orta.x, -orta.y, -orta.z);
      const olcek = new THREE.Group();
      olcek.add(ic);
      olcek.scale.setScalar(1 / Math.max(boyut.x, boyut.z));
      const dis = new THREE.Group();
      dis.add(olcek);
      dis.rotation.x = degToRad(r.model.aci ?? 24);   // üstü görünsün diye bize doğru eğik (hareketsiz)
      dis.updateMatrixWorld(true);
      const k1 = new THREE.Box3().setFromObject(b.kok);
      const s1 = k1.getSize(new THREE.Vector3()), o1 = k1.getCenter(new THREE.Vector3());
      dis.position.set(-o1.x, -o1.y, 0);
      F.model = dis;
      F.kok.add(dis);
      F.modelOlcu = { w: s1.x, h: s1.y };
    }
    F.dokular = [renk, harita, normalH];
    Object.assign(F, { yon: 0, egim: 0, hYon: 0, hEgim: 0, hizYon: 0, hizEgim: 0, isikG: 0, hIsik: 0, imlec: null });
  }

  _katmanlariKur(anahtar) {
    const B = this.B;
    const b = tatliModeli(anahtar);
    if (b.kap) b.kok.remove(b.kap);
    B.tut.clear();
    B.tut.add(b.kok, B.eksen);
    B.m = b;
    B.tut.rotation.set(0, 0, 0);
    B.tut.updateMatrixWorld(true);

    // her katman bir kez: temsilci görünür, tekrar edenler hiç çizilmez (etikette ×n)
    const adet = {};
    for (const p of b.parcalar) adet[p.k] = (adet[p.k] || 0) + 1;
    const ust = [...b.sira].reverse();
    this.etiketler = ust.map((k) => ({ k, ad: b.tarif.tanim[k].ad, adet: adet[k] }));
    const etiketNo = Object.fromEntries(ust.map((k, i) => [k, i]));
    const kutu = (o) => new THREE.Box3().setFromObject(o);
    for (const p of b.parcalar) {
      const k = kutu(p.nesne);
      p.kutu = k;
      p.y0 = Math.min(p.y0, k.min.y);
      p.y1 = Math.max(p.y1, k.max.y);
      p.no = etiketNo[p.k];
    }
    const kB = kutu(b.kok);
    const rB = Math.hypot(Math.max(-kB.min.x, kB.max.x), Math.max(-kB.min.z, kB.max.z)) * 0.86;

    // yerleşim: her katman, altındakilerin hepsinin üstünde ve aralarında eşit boşluk
    const G = b.tarif.bosluk ?? clamp(rB * 0.3, 0.9, 1.8);   // tarif kendi aralığını verebilir
    this.bosluk = G;
    const temsil = {};
    for (const p of b.parcalar) if (p.ilk) temsil[p.k] = p;
    const once = [];
    for (const k of b.sira) {
      const p = temsil[k];
      let y = p.y0;
      for (const q of once) y = Math.max(y, q.yeni + clamp(p.y0 - q.y0, 0, q.y1 - q.y0) + G);
      if (p.kapsar) {
        const i = b.parcalar.indexOf(p);
        for (const x of b.parcalar.slice(i - p.kapsar, i)) { const q = temsil[x.k]; y = Math.max(y, q.yeni + (q.y1 - q.y0) + G); }
      }
      p.yeni = y;
      p.yukseklik = p.y1 - p.y0;
      once.push(p);
    }
    let tepe = -Infinity, dip = Infinity;
    for (const k of b.sira) { const p = temsil[k]; tepe = Math.max(tepe, p.yeni + p.yukseklik); dip = Math.min(dip, p.yeni); }
    this.temsil = temsil;
    this.B.olcu = { y0: dip, y1: tepe, r: rB };
    const n = ust.length;
    this.ara = clamp(1.7 / Math.max(1, n), 0.22, 0.36);
    for (const p of b.parcalar) {
      p.hedef = p.ilk ? p.yeni - p.y0 : 0;
      // tabandan tepeye: en alttaki katman ilk gelir
      p.bas = ILK + (n - 1 - p.no) * this.ara;
      p.sec = 1; p.a = 0; p.g = 0; p._a = undefined;
      if (!p.ilk) { p.nesne.visible = false; this._opaklik(p, 0); }
    }
    this.anlatimSon = ILK + (n - 1) * this.ara + SURE;

    // eksen çizgisi: tabandan tepeye, katmanların ortasından
    B.eksen.geometry.dispose();
    B.eksen.geometry = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, dip - G * 0.25, 0), new THREE.Vector3(0, tepe + G * 0.35, 0)]);
    B.eksen.computeLineDistances();
    B.eksen.material.dashSize = G * 0.08;
    B.eksen.material.gapSize = G * 0.07;

    this._isiklariKur(B, new THREE.Vector3(0, (dip + tepe) / 2, 0), Math.max(rB, (tepe - dip) / 2) * 1.35);
    B.zemin.position.y = dip - 0.002;
    B.temas.position.y = dip + 0.004;
    B.temas.scale.set(rB * 2.6, rB * 2.6, 1);
    this.yaw = this.yawBas();
    this.egim = 0.36;
  }

  yawBas() {
    const tip = this.B.m?.tarif.taban[0];
    return tip === 'dilim' ? -0.95 : tip === 'kalp' ? 0.35 : -0.55;
  }

  // ---------------------------------------------------------------- zaman
  /** Katman anlatımı: bir kez oynar; solda fotoğrafın ışığı canlanır. */
  sahnele() {
    this.F.hIsik = 1;
    if (this.sakin) { this.t = this.anlatimSon + 1; this.hiz = 0; return Promise.resolve(); }
    this.hiz = 1;
    return new Promise((r) => { this._bitince = r; });
  }
  /** Kapanış: katmanlar ters sırayla çekilir, soldaki rölyef fotoğrafın aynısına döner. */
  toparla() {
    const F = this.F;
    Object.assign(F, { hYon: 0, hEgim: 0, hizYon: 0, hizEgim: 0, hIsik: 0, imlec: null });
    this.vurgula(null);
    if (this.sakin || !this.yuklu) { this.t = 0; this.hiz = 0; this._dinlendir(); return Promise.resolve(); }
    this._bitince?.();
    this.t = Math.min(this.t, this.anlatimSon);
    this.hiz = -2.6;
    return new Promise((r) => { this._bitince = () => { this._dinlendir(); r(); }; });
  }
  _dinlendir() {
    Object.assign(this.F, { yon: 0, egim: 0, hYon: 0, hEgim: 0 });
  }

  // ---------------------------------------------------------------- yerleşim
  boyut() {
    const w = this.tuval.clientWidth || innerWidth, h = this.tuval.clientHeight || innerHeight;
    if (w === this.W && h === this.H) return;
    this.W = w; this.H = h;
    this.renderer.setSize(w, h, false);
  }
  kenarlar(k) { Object.assign(this.kenar, k); }

  _yuvalar() {
    const { W, H } = this;
    const k = this.kenar;
    const x0 = k.yan, x1 = W - k.yan, y0 = k.ust, y1 = H - k.alt;
    const aw = Math.max(50, x1 - x0), ah = Math.max(50, y1 - y0);
    const genis = W >= 760 && aw / ah > 1.05;
    this.genis = genis;
    let a, b, etiket, sinir;
    if (genis) {
      const pay = 0.47;
      a = { x: x0 + (aw * pay) / 2, y: y0 + ah / 2, w: aw * pay * 0.94, h: ah * 0.84 };
      const bx = x0 + aw * pay, bw = aw * (1 - pay);
      etiket = Math.min(250, bw * 0.4);
      b = { x: bx + (bw - etiket) / 2, y: y0 + ah / 2, w: (bw - etiket) * 0.84, h: ah * 0.94 };
      sinir = bx;
    } else {
      const pay = 0.36;
      a = { x: x0 + aw / 2, y: y0 + (ah * pay) / 2, w: aw * 0.9, h: ah * pay * 0.9 };
      etiket = Math.min(160, aw * 0.42);
      b = { x: x0 + (aw - etiket) / 2, y: y0 + ah * pay + (ah * (1 - pay)) / 2, w: (aw - etiket) * 0.9, h: ah * (1 - pay) * 0.92 };
      sinir = y0 + ah * pay;
    }
    if (this.rtl) { a.x = W - a.x; b.x = W - b.x; if (genis) sinir = W - sinir; }
    this.sinir = sinir;
    return { a, b, etiket };
  }

  _sigdir(o, yuva) {
    const yatay = 2 * o.r;
    const dikey = (o.y1 - o.y0) * Math.cos(this.egim) + 2 * o.r * Math.sin(this.egim) * 0.92;
    return Math.min(yuva.w / yatay, yuva.h / dikey) / 1.06;
  }

  _kamera(G, cx, cy, s, hy) {
    const k = G.kamera;
    const d = this.H / (2 * Math.tan(degToRad(k.fov / 2)) * s);
    k.aspect = this.W / this.H;
    k.position.set(0, hy + d * Math.sin(this.egim), d * Math.cos(this.egim));
    k.near = Math.max(0.5, d * 0.3);
    k.far = d * 3 + 200;
    k.lookAt(0, hy, 0);
    k.setViewOffset(this.W, this.H, this.W / 2 - cx, this.H / 2 - cy, this.W, this.H);
    k.updateMatrixWorld();
  }

  _rolyefYerlesim(yuva) {
    const F = this.F;
    const ppw = this.H / (2 * F.D * Math.tan(degToRad(F.kamera.fov / 2)));
    // dönünce taşmasın diye biraz pay
    F.s0 = Math.min(yuva.w / ppw, yuva.h / (F.oran * ppw)) * 0.94;
    if (F.modelOlcu) F.s0 = Math.min(yuva.w / (F.modelOlcu.w * ppw), yuva.h / (F.modelOlcu.h * ppw)) * 0.86;
    if (F.aci0) {
      // yatan rölyef ekranda kısalır: yattıkça boşalan yere doğru büyüsün (dinlenmede fotoğrafla aynı)
      const a = degToRad(Math.abs(F.aci0));
      const yatik = Math.min(yuva.w / ppw, yuva.h / ((F.oran * Math.cos(a) + F.R * Math.sin(a)) * ppw)) * 0.9;
      F.s0 *= 1 + (Math.max(1, yatik / F.s0) - 1) * clamp(F.taban / F.aci0, 0, 1);
    }
    F.ppw = ppw;
    F.merkez = { x: yuva.x, y: yuva.y };
    F.kok.scale.setScalar(F.s0);
    const uD = F.D / F.s0;
    F.ag.material.uniforms.uD.value = uD;
    F.golge.material.uniforms.uD.value = uD;
    if (F.model) this._isiklariKur(F, new THREE.Vector3(), F.s0 * 0.75);
    const k = F.kamera;
    k.aspect = this.W / this.H;
    k.setViewOffset(this.W, this.H, this.W / 2 - yuva.x, this.H / 2 - yuva.y, this.W, this.H);
    k.updateProjectionMatrix();
  }

  _yerlestir(dt) {
    if (!this.yuklu) return;
    const Y = this._yuvalar();
    this.yuvaA = Y.a; this.yuvaB = Y.b; this.etiketGen = Y.etiket;
    this._rolyefYerlesim(Y.a);

    // katman yığını
    const B = this.B, t = this.t;
    B.tut.rotation.y = this.yaw;
    B.tut.updateMatrixWorld(true);
    const o = B.olcu;
    this._kamera(B, Y.b.x, Y.b.y, this._sigdir(o, Y.b), (o.y0 + o.y1) / 2);
    const zaman = performance.now() / 1000;
    const salin = this.sakin ? 0 : yumus(this.anlatimSon - 0.2, this.anlatimSon + 1, t);
    let toplam = 0;
    for (const p of B.m.parcalar) {
      if (!p.ilk) continue;
      const u = clamp((t - p.bas) / SURE, 0, 1);
      const e = cikis(u);
      // yukarıdan süzülerek yerine oturur, hafifçe dönerek
      p.nesne.position.y = p.hedef + (1 - e) * this.bosluk * 0.9 + Math.sin(zaman * 0.9 + p.no * 1.7) * 0.045 * this.bosluk * salin;
      p.nesne.rotation.y = (1 - e) * 0.5;
      p.a = yumus(0, 0.55, u);
      p.g = yumus(0.35, 0.95, u);
      toplam += p.a;
      const hedef = this.secili == null || p.no === this.secili ? 1 : 0.16;
      p.sec = dt && !this.sakin ? yaklas(p.sec, hedef, 9, dt) : hedef;
      this._opaklik(p, p.a * p.sec);
    }
    const g = toplam / Math.max(1, this.etiketler.length);
    B.zemin.material.opacity = 0.3 * g;
    B.temas.material.opacity = 0.32 * g;
    B.eksen.material.opacity = 0.5 * yumus(0, ILK + 0.6, t) * (this.secili == null ? 1 : 0.5);
  }

  _opaklik(p, a) {
    if (p._a !== undefined && Math.abs(p._a - a) < 0.002) return;
    p._a = a;
    const saydam = a < 0.995;
    for (const m of p.malzemeler) {
      if (m.transparent !== saydam) { m.transparent = saydam; m.needsUpdate = true; }
      m.opacity = (m.userData.opak ?? 1) * a;
      m.depthWrite = a > 0.6;
    }
    p.nesne.visible = a > 0.01;
    p.nesne.traverse((o) => { if (o.isMesh) o.castShadow = a > 0.5; });
  }

  /** Özgün fotoğrafın, soldaki rölyefle birebir örtüşen ekran dikdörtgeni (kart geçişi için). */
  fotoDortgen() {
    this._yerlestir(0);
    const F = this.F;
    const pw = F.s0 * F.ppw;            // kırpılan bölgenin ekran genişliği
    const px = pw / F.kirp[2];          // fotoğraf pikseli başına ekran pikseli
    const x = F.merkez.x - pw / 2 - F.kirp[0] * px;
    const y = F.merkez.y - (pw * F.oran) / 2 - F.kirp[1] * px;
    return { x, y, w: F.foto[0] * px, h: F.foto[1] * px };
  }

  // ---------------------------------------------------------------- seçim
  vurgula(i) { this.secili = i; }

  _bolge(e) {
    if (this.genis) return (e.clientX < this.sinir) !== this.rtl ? 'sol' : 'sag';
    return e.clientY < this.sinir ? 'sol' : 'sag';
  }

  _sec(e) {
    if (!this.yuklu || !this.hazir || this._bolge(e) !== 'sag') return null;
    const r = this.tuval.getBoundingClientRect();
    const v = new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    this.ray.setFromCamera(v, this.B.kamera);
    const nesneler = this.B.m.parcalar.filter((p) => p.ilk && p.nesne.visible && p.a * p.sec > 0.3).map((p) => p.nesne);
    const vur = this.ray.intersectObjects(nesneler, true)[0];
    if (!vur) return null;
    let o = vur.object;
    while (o && o.userData.parca === undefined) o = o.parent;
    return o ? this.B.m.parcalar[o.userData.parca].no : null;
  }

  // ---------------------------------------------------------------- etkileşim
  _olaylar() {
    const c = this.tuval;
    let bas = null, son = null, oynadi = false;
    c.addEventListener('pointerdown', (e) => {
      if (!this.yuklu) return;
      c.setPointerCapture(e.pointerId);
      bas = { x: e.clientX, y: e.clientY, bolge: this._bolge(e) };
      son = { x: e.clientX, y: e.clientY, z: performance.now() };
      oynadi = false;
      this.yawHiz = 0;
      this.F.hizYon = 0; this.F.hizEgim = 0;
    });
    c.addEventListener('pointermove', (e) => {
      const F = this.F;
      if (!bas) {
        if (this.dokunmatik || !this.yuklu) return;
        // fare: solda ışık ve ince paralaks imleci izler; sağda katmanın üstü belirginleşir
        const sol = this._bolge(e) === 'sol';
        if (sol && F.merkez) {
          const w = F.s0 * F.ppw, h = w * F.oran;
          F.imlec = { x: clamp((e.clientX - F.merkez.x) / (w * 0.6), -1, 1), y: clamp((e.clientY - F.merkez.y) / (h * 0.6), -1, 1) };
        } else F.imlec = null;
        const i = this._sec(e);
        if (i !== this.uzerinde) { this.uzerinde = i; this.uzerindeDegisti?.(i); }
        c.classList.toggle('katmanda', i != null);
        return;
      }
      const dx = e.clientX - son.x, dy = e.clientY - son.y;
      if (!oynadi && Math.hypot(e.clientX - bas.x, e.clientY - bas.y) > 6) {
        oynadi = true;
        this.surukle = bas.bolge;
        c.classList.add('surukle');
        this.etkilesti?.();
      }
      if (!oynadi) return;
      const zt = Math.max(1, performance.now() - son.z);
      if (bas.bolge === 'sol') {
        // fotoğraf rölyefi: sınırlı açı, sınırda direnç
        const ky = 60 / Math.max(320, this.yuvaA?.w || 400);
        const dYon = dx * ky * (Math.abs(F.hYon) > 24 ? 0.35 : 1);
        const dEgim = dy * ky * 0.6 * (Math.abs(F.hEgim) > 12 ? 0.35 : 1);
        F.hYon += dYon; F.hEgim += dEgim;
        F.hizYon = (dYon * 1000) / zt; F.hizEgim = (dEgim * 1000) / zt;
        F.sonEl = performance.now();
      } else {
        const k = 0.0085;
        this.yaw += dx * k;
        this.yawHiz = (dx * k * 1000) / zt;
        this.egim = clamp(this.egim + dy * 0.0035, 0.12, 0.72);
        this.sonEtkilesim = performance.now();
      }
      son = { x: e.clientX, y: e.clientY, z: performance.now() };
    });
    const bit = (e) => {
      if (!bas) return;
      this.surukle = null;
      c.classList.remove('surukle');
      if (!oynadi && e.type === 'pointerup' && bas.bolge === 'sag') {
        this.dokundu?.(this._sec(e));
        this.sonEtkilesim = performance.now();
      }
      if (performance.now() - son.z > 80) { this.yawHiz = 0; this.F.hizYon = 0; this.F.hizEgim = 0; }
      this.F.hizYon = clamp(this.F.hizYon, -120, 120);
      this.F.hizEgim = clamp(this.F.hizEgim, -60, 60);
      bas = null;
    };
    c.addEventListener('pointerup', bit);
    c.addEventListener('pointercancel', bit);
    c.addEventListener('pointerleave', () => {
      if (bas) return;
      this.F.imlec = null;
      if (this.uzerinde != null) { this.uzerinde = null; this.uzerindeDegisti?.(null); }
      c.classList.remove('katmanda');
    });
  }

  // ---------------------------------------------------------------- çizim
  calis() {
    if (this.calisiyor) return;
    this.calisiyor = true;
    this.son = performance.now();
    const dongu = () => {
      if (!this.calisiyor) return;
      this._kare();
      this.istek = requestAnimationFrame(dongu);
    };
    this.istek = requestAnimationFrame(dongu);
  }
  dur() {
    this.calisiyor = false;
    cancelAnimationFrame(this.istek);
  }

  _rolyefKare(dt, simdi) {
    const F = this.F;
    const surukluyor = this.surukle === 'sol';
    if (!surukluyor) {
      F.hYon += F.hizYon * dt; F.hEgim += F.hizEgim * dt;
      F.hizYon *= Math.exp(-4 * dt); F.hizEgim *= Math.exp(-4 * dt);
      // kendi kendine hareket etmez: bırakıldığı açıda durur (yalnız sınırı aşınca geri yaslanır)
      F.hYon = clamp(yaklas(F.hYon, clamp(F.hYon, -24, 24), 10, dt), -30, 30);
      F.hEgim = clamp(yaklas(F.hEgim, clamp(F.hEgim, -12, 12), 10, dt), -15, 15);
    }
    const yon = F.hYon, egim = F.hEgim;
    F.yon = yaklas(F.yon, yon, surukluyor ? 30 : 7, dt);
    F.egim = yaklas(F.egim, egim, surukluyor ? 30 : 7, dt);
    // üstten çekilmiş fotoğraf baştan açılı duruşta durur (hareketsiz)
    F.taban = F.aci0;
    F.kok.rotation.set(degToRad(F.egim + F.taban), degToRad(F.yon), 0, 'YXZ');
    F.kok.updateMatrixWorld();

    F.isikG = 1;   // ışık baştan yerinde: açılışta sönük/parlak geçişi yok
    const u = F.ag.material.uniforms;
    u.isikG.value = F.isikG;
    u.dikEtki.value = clamp(Math.hypot(F.egim + F.taban, F.yon) / 8, 0, 1);
    u.donus.value.setFromMatrix4(F.kok.matrixWorld).multiplyScalar(1 / F.s0);
    // parlama ışığı sol üstte sabit (fareyi izlemez); döndürünce yüzeyde gerçekçe kayar
    F.isik.x = -0.25; F.isik.y = 0.5;
    u.parlakIsik.value.set(F.isik.x, F.isik.y, 0.8).normalize();
    // yatan rölyefte gölge düzlemi tatlının altında siyah bir tabak gibi görünmesin
    F.golge.material.uniforms.guc.value = 0.55 * F.isikG * (1 - 0.8 * clamp(Math.abs(F.taban) / 30, 0, 1));
  }

  _kare() {
    const simdi = performance.now();
    const dt = Math.min(0.05, (simdi - this.son) / 1000);
    this.son = simdi;
    if (!this.yuklu) { this.renderer.clear(); return; }
    if (this.hiz) {
      const sonT = this.anlatimSon + 1;
      this.t = clamp(this.t + dt * this.hiz, 0, sonT);
      if ((this.hiz > 0 && this.t >= sonT) || (this.hiz < 0 && this.t <= 0)) {
        this.hiz = 0;
        const r = this._bitince;
        this._bitince = null;
        r?.();
      }
    }
    this.hazir = this.t >= this.anlatimSon - 0.3;
    // yığın: atalet ve boşta yavaş dönüş
    if (this.surukle !== 'sag') {
      this.yaw += this.yawHiz * dt;
      this.yawHiz = yaklas(this.yawHiz, 0, 3.2, dt);
      const bos = (simdi - this.sonEtkilesim) / 1000;
      if (this.t > 0 && this.hiz >= 0 && !this.sakin && bos > 3 && this.secili == null) this.yaw += dt * 0.12 * yumus(0, 2, Math.min(bos - 3, this.t));
    }
    this._yerlestir(dt);
    this._rolyefKare(dt, simdi);

    const r = this.renderer;
    r.autoClear = true;
    r.render(this.B.sahne, this.B.kamera);
    r.autoClear = false;
    r.clearDepth();
    r.render(this.F.sahne, this.F.kamera);
    r.autoClear = true;
    this.kareSonrasi?.(this._etiketVerisi());
  }

  // Etiket çapaları: her katmanın, etiket tarafındaki kenarı (orta yükseklikte)
  _etiketVerisi() {
    const v = new THREE.Vector3();
    const M = this.B.tut.matrixWorld;
    let sag = -Infinity, sol = Infinity;
    const noktalar = this.etiketler.map((e) => {
      const p = this.temsil[e.k];
      const k = p.kutu;
      const cx = (k.min.x + k.max.x) / 2, cz = (k.min.z + k.max.z) / 2;
      const hx = (k.max.x - k.min.x) / 2, hz = (k.max.z - k.min.z) / 2;
      const ic = p.tip === 'serpme' ? 0.8 : 0.96;
      const cy = (p.y0 + p.y1) / 2 + p.nesne.position.y;
      let en = null;
      for (let i = 0; i < 24; i++) {
        const a = (i / 24) * Math.PI * 2;
        v.set(cx + Math.cos(a) * hx * ic, cy, cz + Math.sin(a) * hz * ic).applyMatrix4(M).project(this.B.kamera);
        const x = ((v.x + 1) / 2) * this.W, y = ((1 - v.y) / 2) * this.H;
        if (!en || (this.rtl ? x < en.x : x > en.x)) en = { x, y };
      }
      // tüm katmanların en dış kenarı (oturmuş hâlde): etiket sütunu bunun dışında durur
      const oy = (p.y0 + p.y1) / 2 + p.hedef;
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        v.set(cx + Math.cos(a) * hx, oy, cz + Math.sin(a) * hz).applyMatrix4(M).project(this.B.kamera);
        const x = ((v.x + 1) / 2) * this.W;
        sag = Math.max(sag, x); sol = Math.min(sol, x);
      }
      return { x: en.x, y: en.y, g: this.sakin ? 1 : p.g };
    });
    // yığının ekrandaki alt kenarı (zemindeki taban)
    let altY = -Infinity;
    const { y0, r } = this.B.olcu;
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      v.set(Math.cos(a) * r, y0, Math.sin(a) * r).applyMatrix4(M).project(this.B.kamera);
      altY = Math.max(altY, ((1 - v.y) / 2) * this.H);
    }
    const F = this.F;
    return {
      altY,
      noktalar, sag, sol, secili: this.secili, genis: this.genis, sinir: this.sinir,
      yuvaA: this.yuvaA, yuvaB: this.yuvaB, etiketGen: this.etiketGen,
      fotoAlt: F.merkez.y + (F.s0 * F.ppw * F.oran) / 2,
      anlatim: clamp(this.t / Math.max(0.1, this.anlatimSon), 0, 1),
    };
  }
}
