// O Lavita Lounge · site: menünün tamamı, arama, ürün ayrıntısı, iletişim ve tatlılar için 3D deneyim
import { TARIFLER, katmanListesi as tarifKatmanlari } from './tatli-tarifleri.js?v=20261214b';
const WA_NO = '905012494904';

const METIN = {
  tr: {
    baslik: 'O Lavita Lounge · Başakşehir | Menü, Kahve, Tatlı ve Nargile',
    atla: 'Menüye geç', dilSecimi: 'Dil', bolumler: 'Bölümler', altMenu: 'Alt menü',
    navMenu: 'Menü', nav3d: '3D Tatlılar', navZiyaret: 'Ziyaret', yazin: 'Bize yazın',
    konumKisa: 'Başakşehir · İstanbul',
    kapakAlt: 'Güne kahvaltıyla başlayın, kahveyle mola verin, akşamı el yapımı bir tatlı ve nargileyle tamamlayın.',
    kisayolEtiket: 'Menüye hızlı geçiş',
    menuyuGor: 'Menüyü keşfet', sayiMenu: 'menü', sayiUrun: 'lezzet', sayi3d: "tatlı 3D'de",
    menuUst: 'Menümüz', menuBaslik: 'Ne arzu edersiniz?', kdv: 'Fiyatlarımıza KDV dahildir.',
    sonFiyat: (t) => `Son fiyat güncellemesi: ${t}.`,
    menuAd: { yiyecek: 'Yiyecek', icecek: 'İçecek', tatli: 'Tatlı', nargile: 'Nargile', ekstra: 'Ekstralar', fincan: 'Fincanlar' },
    fincanKart: 'Koleksiyon', fincanAc: (n) => `Fincanlar: ${n} model, 3D koleksiyon sayfasını aç`, navFincan: 'Fincanlar', rezKisa: 'Rezervasyon', rezOlustur: 'Rezervasyon oluştur',
    yakindaBaslik: 'Sistem geliştirmesi yapılıyor', yakindaMetin: "Kısa süre içerisinde hizmetinizdeyiz. Fincan modellerini incelemek için Arzuhal Züccaciye'nin Instagram hesabını ziyaret edebilir veya WhatsApp üzerinden ulaşabilirsiniz.", yakindaIg: 'Arzuhal Züccaciye Instagram',
    urunSayisi: (n) => `${n} ürün`, kategoriler: 'Kategoriler',
    aramaEtiket: 'Menüde ara', aramaYer: 'Ara: latte, burger, tiramisu…', temizle: 'Aramayı temizle',
    sonuc: (n, q) => `“${q}” için ${n} sonuç`, sonucYok: (q) => `“${q}” ile eşleşen bir şey bulamadık.`,
    sonucYokAlt: 'Başka bir kelime deneyin ya da bize WhatsApp’tan sorun.',
    dakika: (s) => `${s} dk`, kalori: (s) => `${s} kcal`, porsiyon: 'Porsiyon', sure: 'Hazırlanma', enerji: 'Enerji',
    dugme3d: '3D deneyim', ac3d: (ad) => `${ad}: 3D deneyimi aç`, ayrinti: (ad) => `${ad}: ayrıntılar`,
    uc3dAc: '3D deneyimde aç', icindekiler: 'İçindekiler', cesitler: 'Çeşitler', sor: 'WhatsApp’tan sor', yanina: 'Yanına iyi gider', tukendi: 'Tükendi',
    waSelam: 'Merhaba O Lavita Lounge,', waUrun: (ad) => `Merhaba, ${ad} hakkında bilgi almak istiyorum.`,
    yeni3d: '3D deneyim', tatli3dBaslik: 'Tatlılarımız, katman katman.',
    tatli3dAlt: 'Her el yapımı tatlıyı 3D açın: bir yanda menüdeki halini 3D olarak çevirin, öbür yanda katmanlarını tek tek tanıyın.',
    yanSol: 'Menüdeki hali', yanSag: 'Katman katman',
    girisDugme: '3D deneyimi başlat', tatliMenusu: 'Tatlı menüsü',
    ziyaretUst: 'Ziyaret', ziyaretBaslik: 'Sizi bekliyoruz.', konum: 'Konum', yolTarifi: 'Yol tarifi al',
    haritadaAc: 'Haritada aç', telefon: 'Telefon', waNot: 'Sorularınız ve özel istekleriniz için bize yazın.',
    haritaBaslik: 'O Lavita Lounge harita', icMekanAlt: 'O Lavita Lounge iç mekân',
    altSlogan: 'Başakşehir’de kahve, lezzet ve keyif.', gorselNot: 'Ürün görselleri temsilidir.',
    katmanlar: 'Katmanlar', katmanSayisi: (n) => `${n} katman`,
    kapat: 'Kapat', onceki: 'Önceki tatlı', sonraki: 'Sonraki tatlı',
    ipucu: 'Sürükleyip çevirin · Katmana dokunun',
    ipucuFare: 'Sürükleyip çevirin · Katmana tıklayın',
    hazirlaniyor: 'Hazırlanıyor…',
    hata: '3D görünüm bu cihazda açılamadı. Tatlının fotoğrafını ve katmanlarını gösteriyoruz.',
  },
  en: {
    baslik: 'O Lavita Lounge · Başakşehir | Menu, Coffee, Desserts & Hookah',
    atla: 'Skip to menu', dilSecimi: 'Language', bolumler: 'Sections', altMenu: 'Footer menu',
    navMenu: 'Menu', nav3d: '3D Desserts', navZiyaret: 'Visit', yazin: 'Message us',
    konumKisa: 'Başakşehir · Istanbul',
    kapakAlt: 'Start the day with breakfast, pause for coffee, and finish the evening with a handmade dessert and hookah.',
    kisayolEtiket: 'Jump to the menu',
    menuyuGor: 'Explore the menu', sayiMenu: 'menus', sayiUrun: 'items', sayi3d: 'desserts in 3D',
    menuUst: 'Our menu', menuBaslik: 'What would you like?', kdv: 'Prices include VAT.',
    sonFiyat: (t) => `Prices last updated ${t}.`,
    menuAd: { yiyecek: 'Food', icecek: 'Drinks', tatli: 'Desserts', nargile: 'Hookah', ekstra: 'Extras', fincan: 'Cups' },
    fincanKart: 'Collection', fincanAc: (n) => `Cups: ${n} models, open the 3D collection page`, navFincan: 'Cups', rezKisa: 'Reserve', rezOlustur: 'Make a reservation',
    yakindaBaslik: 'This section is being developed', yakindaMetin: "We'll be with you shortly. To see the cup models, visit Arzuhal Züccaciye on Instagram or reach them on WhatsApp.", yakindaIg: 'Arzuhal Züccaciye on Instagram',
    urunSayisi: (n) => `${n} items`, kategoriler: 'Categories',
    aramaEtiket: 'Search the menu', aramaYer: 'Search: latte, burger, tiramisu…', temizle: 'Clear search',
    sonuc: (n, q) => `${n} results for “${q}”`, sonucYok: (q) => `Nothing matches “${q}”.`,
    sonucYokAlt: 'Try another word, or ask us on WhatsApp.',
    dakika: (s) => `${s} min`, kalori: (s) => `${s} kcal`, porsiyon: 'Portion', sure: 'Preparation', enerji: 'Energy',
    dugme3d: '3D experience', ac3d: (ad) => `${ad}: open the 3D experience`, ayrinti: (ad) => `${ad}: details`,
    uc3dAc: 'Open in 3D', icindekiler: 'Ingredients', cesitler: 'Options', sor: 'Ask on WhatsApp', yanina: 'Goes well with', tukendi: 'Sold out',
    waSelam: 'Hello O Lavita Lounge,', waUrun: (ad) => `Hello, I'd like to ask about ${ad}.`,
    yeni3d: '3D experience', tatli3dBaslik: 'Our desserts, layer by layer.',
    tatli3dAlt: 'Open any handmade dessert in 3D: turn the dessert exactly as it is served on one side, and get to know its layers one by one on the other.',
    yanSol: 'As served', yanSag: 'Layer by layer',
    girisDugme: 'Start the 3D experience', tatliMenusu: 'Dessert menu',
    ziyaretUst: 'Visit', ziyaretBaslik: 'We look forward to seeing you.', konum: 'Location', yolTarifi: 'Get directions',
    haritadaAc: 'Open in Maps', telefon: 'Phone', waNot: 'Message us with questions and special requests.',
    haritaBaslik: 'O Lavita Lounge map', icMekanAlt: 'Inside O Lavita Lounge',
    altSlogan: 'Coffee, food and good times in Başakşehir.', gorselNot: 'Product photos are for illustration.',
    katmanlar: 'Layers', katmanSayisi: (n) => `${n} layers`,
    kapat: 'Close', onceki: 'Previous dessert', sonraki: 'Next dessert',
    ipucu: 'Drag to turn · Tap a layer',
    ipucuFare: 'Drag to turn · Click a layer',
    hazirlaniyor: 'Preparing…',
    hata: 'The 3D view could not open on this device. Here are the photo and the layers.',
  },
  ar: {
    baslik: 'O Lavita Lounge · باشاك شهير | القائمة والقهوة والحلويات والشيشة',
    atla: 'انتقل إلى القائمة', dilSecimi: 'اللغة', bolumler: 'الأقسام', altMenu: 'قائمة التذييل',
    navMenu: 'القائمة', nav3d: 'حلويات ثلاثية الأبعاد', navZiyaret: 'الزيارة', yazin: 'راسلنا',
    konumKisa: 'باشاك شهير · إسطنبول',
    kapakAlt: 'ابدأ يومك بالفطور، وخذ استراحة مع القهوة، واختم المساء بحلوى مصنوعة يدويًا وشيشة.',
    kisayolEtiket: 'انتقل إلى القائمة',
    menuyuGor: 'اكتشف القائمة', sayiMenu: 'قوائم', sayiUrun: 'صنفًا', sayi3d: 'حلوى بتقنية 3D',
    menuUst: 'قائمتنا', menuBaslik: 'ماذا تحب أن تطلب؟', kdv: 'أسعارنا تشمل ضريبة القيمة المضافة.',
    sonFiyat: (t) => `آخر تحديث للأسعار: ${t}.`,
    menuAd: { yiyecek: 'الطعام', icecek: 'المشروبات', tatli: 'الحلويات', nargile: 'الشيشة', ekstra: 'إضافات', fincan: 'الفناجين' },
    fincanKart: 'المجموعة', fincanAc: (n) => `الفناجين: ${n} موديل، افتح صفحة المجموعة`, navFincan: 'الفناجين', rezKisa: 'احجز', rezOlustur: 'إنشاء حجز',
    yakindaBaslik: 'القسم قيد التطوير', yakindaMetin: 'سنكون في خدمتكم قريبًا. لمشاهدة موديلات الفناجين يمكنكم زيارة حساب Arzuhal Züccaciye على إنستغرام أو التواصل عبر واتساب.', yakindaIg: 'Arzuhal Züccaciye على إنستغرام',
    urunSayisi: (n) => `${n} صنف`, kategoriler: 'الفئات',
    aramaEtiket: 'ابحث في القائمة', aramaYer: 'ابحث: لاتيه، برجر، تيراميسو…', temizle: 'مسح البحث',
    sonuc: (n, q) => `${n} نتيجة لـ «${q}»`, sonucYok: (q) => `لا توجد نتائج لـ «${q}».`,
    sonucYokAlt: 'جرّب كلمة أخرى أو اسألنا عبر واتساب.',
    dakika: (s) => `${s} دقيقة`, kalori: (s) => `${s} سعرة`, porsiyon: 'الحصة', sure: 'التحضير', enerji: 'الطاقة',
    dugme3d: 'تجربة ثلاثية الأبعاد', ac3d: (ad) => `${ad}: افتح التجربة ثلاثية الأبعاد`, ayrinti: (ad) => `${ad}: التفاصيل`,
    uc3dAc: 'افتح بتقنية 3D', icindekiler: 'المكونات', cesitler: 'الخيارات', sor: 'اسأل عبر واتساب', yanina: 'يناسبه أيضًا', tukendi: 'نفدت الكمية',
    waSelam: 'مرحبًا O Lavita Lounge،', waUrun: (ad) => `مرحبًا، أود الاستفسار عن ${ad}.`,
    yeni3d: 'تجربة ثلاثية الأبعاد', tatli3dBaslik: 'حلوياتنا، طبقة بعد طبقة.',
    tatli3dAlt: 'افتح أي حلوى مصنوعة يدويًا بالأبعاد الثلاثية: دوّرها كما تُقدَّم من جهة، وتعرّف على طبقاتها واحدة تلو الأخرى من الجهة الأخرى.',
    yanSol: 'كما تُقدَّم', yanSag: 'طبقة طبقة',
    girisDugme: 'ابدأ التجربة ثلاثية الأبعاد', tatliMenusu: 'قائمة الحلويات',
    ziyaretUst: 'الزيارة', ziyaretBaslik: 'بانتظاركم.', konum: 'الموقع', yolTarifi: 'احصل على الاتجاهات',
    haritadaAc: 'افتح في الخرائط', telefon: 'الهاتف', waNot: 'راسلنا لأسئلتك وطلباتك الخاصة.',
    haritaBaslik: 'خريطة O Lavita Lounge', icMekanAlt: 'داخل O Lavita Lounge',
    altSlogan: 'قهوة وطعام وأوقات ممتعة في باشاك شهير.', gorselNot: 'صور المنتجات للتوضيح.',
    katmanlar: 'الطبقات', katmanSayisi: (n) => `${n} طبقات`,
    kapat: 'إغلاق', onceki: 'الحلوى السابقة', sonraki: 'الحلوى التالية',
    ipucu: 'اسحب للتدوير · المس طبقة',
    ipucuFare: 'اسحب للتدوير · انقر على طبقة',
    hazirlaniyor: 'جارٍ التحضير…',
    hata: 'تعذّر فتح العرض ثلاثي الأبعاد على هذا الجهاز. إليك الصورة والطبقات.',
  },
};
const YEREL = { tr: 'tr-TR', en: 'en-GB', ar: 'ar-u-nu-latn' };
const GIRIS_TATLI = 'cikolata-marlenka';
const KUCUK_KELIME = new Set(['ve', 'ile', 'veya', 'de', 'da', 'and', 'with', 'or', 'of', 'the', 'a', 'in', 'on']);

const $ = (s, k = document) => k.querySelector(s);
const $$ = (s, k = document) => [...k.querySelectorAll(s)];
const sakin = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const kolay = 'cubic-bezier(0.22, 1, 0.36, 1)';
const bekle = (ms) => new Promise((r) => setTimeout(r, ms));
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const el = (etiket, sinif, metin) => {
  const e = document.createElement(etiket);
  if (sinif) e.className = sinif;
  if (metin != null) e.textContent = metin;
  return e;
};
const simge = (ad, sinif = '') => {
  const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  s.setAttribute('aria-hidden', 'true');
  if (sinif) s.setAttribute('class', sinif);
  const u = document.createElementNS('http://www.w3.org/2000/svg', 'use');
  u.setAttribute('href', `#i-${ad}`);
  s.appendChild(u);
  return s;
};

const durum = {
  dil: 'tr', veri: null, parca: {}, menu: 'yiyecek', arama: '',
  urunler: new Map(), d3: new Map(),
  acik: null, motor: null, motorSoz: null, yukNo: 0,
};
document.documentElement.classList.add('js');

const t = (k, ...a) => {
  const v = METIN[durum.dil][k] ?? METIN.tr[k];
  return typeof v === 'function' ? v(...a) : v;
};
// çok dilli alan: seçili dil yoksa Türkçe (yanında hangi dilde olduğu)
const secDil = (o) => {
  const v = (o?.[durum.dil] || '').trim();
  return v ? [v, durum.dil] : [(o?.tr || '').trim(), 'tr'];
};
const yazi = (o) => secDil(o)[0];
// TABPAD adları büyük harfle; sitede okunaklı başlık biçimine çevrilir (Türkçe İ/ı kuralıyla)
function basHarf(s, dil) {
  if (dil === 'ar' || !s) return s;
  const loc = dil === 'tr' ? 'tr-TR' : 'en-GB';
  let ilk = true;
  return s.toLocaleLowerCase(loc).replace(/[\p{L}\p{N}']+/gu, (k) => {
    const kucuk = !ilk && KUCUK_KELIME.has(k);
    ilk = false;
    return kucuk ? k : k.charAt(0).toLocaleUpperCase(loc) + k.slice(1);
  }).replace(/\bO Lavita\b/gi, 'O Lavita');
}
const ad = (o) => { const [v, d] = secDil(o); return basHarf(v, d); };
// ürün çeşitleri (ör. Magnolya: çilekli, muzlu, çilekli & muzlu): başlık + renk noktalı çipler
function cesitler(u) {
  if (!u.secenekler?.length) return null;
  const k = el('span', 'cesitler');
  k.appendChild(el('span', 'cesit-baslik', t('cesitler')));
  const l = el('span', 'cesit-liste');
  for (const s of u.secenekler) {
    const c = el('span', 'cesit');
    const r = s.renk || [];
    if (r.length) c.style.setProperty('--nokta', r.length > 1 ? `linear-gradient(90deg, ${r[0]} 50%, ${r[1]} 50%)` : r[0]);
    c.append(el('span', 'cesit-nokta'), document.createTextNode(aciklama(s)));
    l.appendChild(c);
  }
  k.appendChild(l);
  return k;
}
function aciklama(o) {
  const [v, d] = secDil(o);
  if (!v || /[a-zçğıöşü]/.test(v) || d === 'ar') return v;
  const loc = d === 'tr' ? 'tr-TR' : 'en-GB';
  const k = v.toLocaleLowerCase(loc);
  return k.charAt(0).toLocaleUpperCase(loc) + k.slice(1);
}
// fiyatı henüz bilinmeyen ürün (ek-urunler.json'da fiyat: null): fiyat yazılmaz
const fiyatMetni = (n) => (n == null ? '' : `${new Intl.NumberFormat(YEREL[durum.dil], { maximumFractionDigits: 0 }).format(n)} ₺`);
const sayi = (n) => new Intl.NumberFormat(YEREL[durum.dil]).format(n);
const sureMetni = (s) => {
  const m = String(s).match(/(\d+)\s*-\s*(\d+)|(\d+)/);
  return m ? t('dakika', m[3] ? m[3] : `${m[1]}–${m[2]}`) : s;
};
const kaloriMetni = (s) => { const m = String(s).match(/\d+/); return m ? t('kalori', sayi(+m[0])) : s; };
const waLink = (metin) => `https://wa.me/${WA_NO}?text=${encodeURIComponent(metin)}`;

// Fincanlar sayfası şimdilik kapalı (fiyatlar güncel değil; kullanıcı isteği, 15 Aralık 2026):
// sayfaya giden her bağlantı yerine "geliştiriliyor" penceresi açılır. Açmak için false yap.
const FINCAN_KAPALI = false;
const fincanSayfasi = (href) => /^\/?fincanlar\//.test(href || '');
function fincanYakinda() {
  const d = document.querySelector('.yakinda');
  if (!d || d.open) return;
  d.showModal();
  document.body.classList.add('kilitli');
}
function fincanYakindaKapat() {
  const d = document.querySelector('.yakinda');
  if (!d?.open) return;
  d.close();
}
if (FINCAN_KAPALI) {
  document.addEventListener('click', (e) => {
    const a = e.target.closest?.('a[href]');
    if (!a || !fincanSayfasi(a.getAttribute('href'))) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    fincanYakinda();
  }, true);
  {
    const d = document.querySelector('.yakinda');
    d?.addEventListener('close', () => { if (!document.querySelector('.urun-pencere[open]')) document.body.classList.remove('kilitli'); });
    d?.addEventListener('click', (e) => { if (e.target === d || e.target.closest('.yakinda-kapat')) fincanYakindaKapat(); });
  }
}
const urun = (anahtar) => durum.d3.get(anahtar)?.u;
const ucBoyutVar = (u) => !!(u?.d3 && TARIFLER[u.d3]);
const menuBul = (k) => durum.veri.menuler.find((m) => m.anahtar === k);

// Patlamada görünen katmanlar, üstten alta (her biri bir kez; tekrar edenler ×n)
const katmanGruplari = (anahtar) => tarifKatmanlari(anahtar);

// ---------------------------------------------------------------- dil
function dilUygula() {
  const d = durum.dil;
  document.documentElement.lang = d;
  document.documentElement.dir = d === 'ar' ? 'rtl' : 'ltr';
  document.title = t('baslik');
  $$('[data-t]').forEach((e) => { e.textContent = t(e.dataset.t); });
  $$('[data-t-aria]').forEach((e) => e.setAttribute('aria-label', t(e.dataset.tAria)));
  $$('[data-t-ph]').forEach((e) => e.setAttribute('placeholder', t(e.dataset.tPh)));
  $$('[data-t-alt]').forEach((e) => e.setAttribute('alt', t(e.dataset.tAlt)));
  $$('[data-t-title]').forEach((e) => e.setAttribute('title', t(e.dataset.tTitle)));
  $$('.dil button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.dil === d)));
  $$('a[data-wa]').forEach((a) => { a.href = waLink(t('waSelam')); });
  try { localStorage.setItem('olavita-dil', d); } catch {}
  if (!durum.veri) return;
  const ft = durum.veri.fiyat_tarihi?.split('-');
  const tarih = ft ? t('sonFiyat', new Intl.DateTimeFormat(YEREL[d], { day: 'numeric', month: 'long', year: 'numeric' })
    .format(new Date(+ft[0], +ft[1] - 1, +ft[2]))) : '';
  $$('.fiyat-tarih').forEach((e) => { e.textContent = tarih; });
  sayilariYaz();
  kisayolCiz();
  menuSecimCiz();
  menuCiz({ ilk: false });
  if (durum.pencere) urunDoldur(durum.pencere);
  if (giris.v) girisKur();
  if (durum.acik) {
    deneyimBilgi();
    if (durum.motor) durum.motor.rtl = d === 'ar';
    etiketleriKur();
    kenarlariOlc();
  }
}

// açılıştaki menü kısayolları: kemer biçimli küçük kapaklar, tıklayınca o menü açılır
const KISAYOL = ['yiyecek', 'icecek', 'tatli', 'nargile'];
function kisayolCiz() {
  const liste = $('.kapak-kisayol ul');
  if (!liste) return;
  liste.replaceChildren();
  KISAYOL.forEach((k, i) => {
    const m = menuBul(k);
    if (!m?.kapak) return;
    const n = m.kategoriler.reduce((a, x) => a + x.urunler.length, 0);
    const li = el('li');
    li.style.setProperty('--i', i);
    const a = el('a', 'kisayol');
    a.href = `#menu-${k}`;
    const f = el('span', 'kisayol-foto');
    const img = el('img');
    img.src = m.kapak; img.alt = ''; img.decoding = 'async';
    f.appendChild(img);
    a.append(f, el('span', 'kisayol-ad', t('menuAd')[k] || ad(m.ad)), el('span', 'kisayol-sayi', t('urunSayisi', sayi(n))));
    a.addEventListener('click', (e) => { e.preventDefault(); menuSec(k); });
    li.appendChild(a);
    liste.appendChild(li);
  });
}

function sayilariYaz() {
  const v = durum.veri;
  const toplam = v.menuler.reduce((a, m) => a + m.kategoriler.reduce((b, k) => b + k.urunler.length, 0), 0);
  $('.sayi-menu').textContent = sayi(v.menuler.length);
  $('.sayi-urun').textContent = sayi(toplam);
  $('.sayi-3d').textContent = sayi([...durum.d3.values()].filter((x) => ucBoyutVar(x.u)).length);
}

// ---------------------------------------------------------------- menü seçimi (5 menü)
function menuSecimCiz() {
  const kutu = $('.menu-secim');
  kutu.innerHTML = '';
  for (const m of durum.veri.menuler) {
    const urunN = m.kategoriler.reduce((a, k) => a + k.urunler.length, 0);
    // Fincanlar kendi sayfasında açılır (Arzuhal Züccaciye koleksiyonu, 3D)
    const sayfa = !!m.sayfa;
    const b = el(sayfa ? 'a' : 'button', 'menu-kart' + (sayfa ? ' menu-kart-sayfa' : '') + (m.kapak ? '' : ' gorselsiz'));
    if (sayfa) {
      b.href = m.sayfa;
      b.setAttribute('aria-label', t('fincanAc', sayi(urunN)));
    } else {
      b.type = 'button';
      b.setAttribute('role', 'tab');
      b.setAttribute('aria-selected', String(m.anahtar === durum.menu && !durum.arama));
    }
    b.dataset.menu = m.anahtar;
    if (m.kapak) {
      const img = el('img');
      img.src = m.kapak; img.alt = ''; img.loading = 'lazy'; img.decoding = 'async';
      b.appendChild(img);
    }
    const yazi_ = el('span', 'menu-kart-yazi');
    yazi_.append(el('span', 'menu-kart-ad', t('menuAd')[m.anahtar] || ad(m.ad)),
      el('span', 'menu-kart-sayi', sayfa ? `${t('urunSayisi', sayi(urunN))} · ${t('fincanKart')}` : t('urunSayisi', sayi(urunN))));
    if (sayfa) yazi_.appendChild(Object.assign(el('span', 'menu-kart-ok'), { textContent: '→' }));
    b.appendChild(yazi_);
    if (m.anahtar === 'tatli' || sayfa) b.appendChild(Object.assign(el('span', 'menu-kart-rozet'), { textContent: '3D' }));
    if (!sayfa) b.addEventListener('click', () => menuSec(m.anahtar));
    kutu.appendChild(b);
  }
}

function menuSec(anahtar, { kaydir = true } = {}) {
  if (durum.arama) aramaTemizle({ ciz: false });
  durum.menu = anahtar;
  $$('.menu-kart[role="tab"]').forEach((b) => b.setAttribute('aria-selected', String(b.dataset.menu === anahtar)));
  menuCiz({ ilk: true });
  if (kaydir) menuBasinaGit();
}

function menuBasinaGit() {
  const cubuk = $('.menu-cubuk');
  const hedef = cubuk.getBoundingClientRect().top + scrollY - ustBoy() + 1;
  if (Math.abs(scrollY - hedef) > 4) window.scrollTo({ top: hedef, behavior: sakin ? 'auto' : 'smooth' });
}
const ustBoy = () => $('.ust').getBoundingClientRect().height;
const cubukBoy = () => $('.menu-cubuk').getBoundingClientRect().height;

// ---------------------------------------------------------------- menü gövdesi
let gozcu, casus;
function menuCiz({ ilk = true } = {}) {
  const govde = $('.menu-govde');
  govde.innerHTML = '';
  govde.classList.toggle('arama-modu', !!durum.arama);
  if (durum.arama) return aramaCiz(govde);
  const m = menuBul(durum.menu);
  kategorileriCiz(m);
  const aciklamaM = aciklama(m.aciklama);
  if (aciklamaM) govde.appendChild(el('p', 'menu-aciklama', aciklamaM));
  m.kategoriler.forEach((k) => govde.appendChild(kategoriBolumu(k, m)));
  gozlemle(govde, ilk);
  casusKur();
}

function kategorileriCiz(m) {
  const nav = $('.kategoriler');
  nav.innerHTML = '';
  nav.hidden = !m || m.kategoriler.length < 2;
  if (!m) return;
  m.kategoriler.forEach((k, i) => {
    const a = el('a', 'cip', ad(k.ad));
    a.href = `#kat-${k.anahtar}`;
    a.dataset.kat = k.anahtar;
    if (i === 0) a.setAttribute('aria-current', 'true');
    a.addEventListener('click', (e) => {
      e.preventDefault();
      const s = document.getElementById(`kat-${k.anahtar}`);
      if (!s) return;
      const y = s.getBoundingClientRect().top + scrollY - ustBoy() - cubukBoy() - 12;
      window.scrollTo({ top: y, behavior: sakin ? 'auto' : 'smooth' });
      cipSec(k.anahtar);
    });
    nav.appendChild(a);
  });
}

function cipSec(anahtar) {
  const nav = $('.kategoriler');
  let secili = null;
  $$('.cip', nav).forEach((c) => {
    const on = c.dataset.kat === anahtar;
    if (on) { c.setAttribute('aria-current', 'true'); secili = c; } else c.removeAttribute('aria-current');
  });
  if (secili) {
    const n = nav.getBoundingClientRect(), c = secili.getBoundingClientRect();
    nav.scrollBy({ left: c.left - n.left - (n.width - c.width) / 2, behavior: sakin ? 'auto' : 'smooth' });
  }
}

function casusKur() {
  casus?.disconnect();
  if (!('IntersectionObserver' in window)) return;
  const ust = Math.round(ustBoy() + cubukBoy() + 16);
  casus = new IntersectionObserver((girdiler) => {
    const gorunen = girdiler.filter((g) => g.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
    if (gorunen) cipSec(gorunen.target.dataset.kat);
  }, { rootMargin: `-${ust}px 0px -55% 0px` });
  $$('.kat').forEach((s) => casus.observe(s));
}

function gozlemle(kok, ilk) {
  gozcu?.disconnect();
  const bolumler = $$('.kat, .sonuc-grup', kok);
  if (!ilk || sakin || !('IntersectionObserver' in window)) return;
  bolumler.forEach((b) => b.classList.add('bekliyor'));
  gozcu = new IntersectionObserver((girdiler) => {
    for (const g of girdiler) {
      if (g.isIntersecting) { g.target.classList.remove('bekliyor'); gozcu.unobserve(g.target); }
    }
  }, { rootMargin: '0px 0px -6% 0px' });
  bolumler.forEach((b) => gozcu.observe(b));
}

function kategoriBolumu(k, m) {
  const s = el('section', 'kat' + (m.anahtar === 'tatli' ? ' vitrin-kat' : ''));
  s.id = `kat-${k.anahtar}`;
  s.dataset.kat = k.anahtar;
  s.setAttribute('aria-labelledby', `kb-${k.anahtar}`);
  const bas = el('header', 'kat-ust' + (k.kapak ? ' kapakli' : ''));
  if (k.kapak) {
    const f = el('figure', 'kat-kapak');
    const img = el('img');
    img.src = k.kapak; img.alt = ''; img.loading = 'lazy'; img.decoding = 'async';
    f.appendChild(img);
    bas.appendChild(f);
  }
  const yazi_ = el('div', 'kat-yazi');
  if (k.ust) yazi_.appendChild(el('p', 'kat-ust-ad', ad(k.ust)));
  const h = el('h3', 'kat-ad', ad(k.ad));
  h.id = `kb-${k.anahtar}`;
  yazi_.append(h, el('p', 'kat-sayi', t('urunSayisi', sayi(k.urunler.length))));
  bas.appendChild(yazi_);
  s.appendChild(bas);
  const ul = el('ul', m.anahtar === 'tatli' ? 'vitrin-izgara' : 'urun-listesi');
  k.urunler.forEach((u, i) => ul.appendChild(m.anahtar === 'tatli' ? vitrinKarti(u, i) : urunSatiri(u, i)));
  s.appendChild(ul);
  return s;
}

function urunSatiri(u, i) {
  const li = el('li', 'urun' + (u.gorsel ? '' : ' fotosuz') + (u.tukendi ? ' tukendi' : ''));
  li.style.setProperty('--i', Math.min(i, 10));
  li.dataset.id = u.id;
  const b = el(u.sayfa ? 'a' : 'button', 'urun-ac');
  if (u.sayfa) b.href = u.sayfa;
  else {
    b.type = 'button';
    b.setAttribute('aria-haspopup', 'dialog');
  }
  b.setAttribute('aria-label', t('ayrinti', ad(u.ad)));
  if (u.gorsel) {
    const f = el('span', 'urun-kucuk');
    const img = el('img');
    img.src = u.gorsel.k; img.alt = ''; img.loading = 'lazy'; img.decoding = 'async';
    img.width = u.gorsel.en; img.height = u.gorsel.boy;
    f.appendChild(img);
    b.appendChild(f);
  }
  const g = el('span', 'urun-yazi');
  const ust = el('span', 'urun-satir');
  ust.append(el('span', 'urun-isim', ad(u.ad)), el('span', 'urun-nokta'),
    el('span', 'urun-tutar', u.tukendi ? t('tukendi') : fiyatMetni(u.fiyat)));
  g.appendChild(ust);
  const acik = u.icindekiler ? aciklama(u.icindekiler) : aciklama(u.aciklama);
  if (acik) g.appendChild(el('span', 'urun-not', acik));
  const cs = cesitler(u);
  if (cs) g.appendChild(cs);
  const bilgi = [];
  if (u.sure) bilgi.push(['saat', sureMetni(u.sure)]);
  if (u.kalori) bilgi.push(['alev', kaloriMetni(u.kalori)]);
  if (bilgi.length) {
    const r = el('span', 'urun-rozetler');
    for (const [s, m] of bilgi) { const x = el('span', 'rozet'); x.append(simge(s), document.createTextNode(m)); r.appendChild(x); }
    g.appendChild(r);
  }
  b.appendChild(g);
  if (!u.sayfa) b.addEventListener('click', () => urunAc(u.id, { dugme: b }));
  li.appendChild(b);
  return li;
}

function vitrinKarti(u, i) {
  const li = el('li', 'kart' + (u.tukendi ? ' tukendi' : ''));
  li.style.setProperty('--i', Math.min(i % 3, 3));
  li.dataset.id = u.id;
  if (u.d3) li.dataset.d3 = u.d3;
  const ac = el('button', 'kart-ac');
  ac.type = 'button';
  ac.setAttribute('aria-label', t('ayrinti', ad(u.ad)));
  ac.setAttribute('aria-haspopup', 'dialog');
  const f = el('span', 'kart-foto');
  if (u.gorsel) {
    const img = el('img');
    img.src = u.gorsel.k;
    img.srcset = `${u.gorsel.k} 480w, ${u.gorsel.b} 960w`;
    img.sizes = '(max-width: 640px) 92vw, (max-width: 1100px) 46vw, 30vw';
    img.alt = ''; img.loading = 'lazy'; img.decoding = 'async'; img.width = u.gorsel.en; img.height = u.gorsel.boy;
    f.appendChild(img);
  }
  ac.appendChild(f);
  const gv = el('span', 'kart-govde');
  const ust = el('span', 'kart-ust');
  ust.append(el('span', 'kart-ad', ad(u.ad)), el('span', 'kart-fiyat', u.tukendi ? t('tukendi') : fiyatMetni(u.fiyat)));
  gv.appendChild(ust);
  const acik = u.icindekiler ? aciklama(u.icindekiler) : aciklama(u.aciklama);
  if (acik) gv.appendChild(el('span', 'kart-aciklama', acik));
  const cs = cesitler(u);
  if (cs) gv.appendChild(cs);
  ac.appendChild(gv);
  ac.addEventListener('click', () => urunAc(u.id, { dugme: ac }));
  li.appendChild(ac);
  if (ucBoyutVar(u)) {
    const alt = el('div', 'kart-alt');
    const n = katmanGruplari(u.d3).length;
    alt.appendChild(el('span', 'kart-katman', t('katmanSayisi', sayi(n))));
    const b = el('button', 'dugme-3d');
    b.type = 'button';
    b.append(simge('kup'), el('span', '', t('dugme3d')));
    b.setAttribute('aria-label', t('ac3d', ad(u.ad)));
    b.addEventListener('click', () => deneyimAc(u.d3, { kaynak: $('img', f), dugme: b }));
    b.addEventListener('pointerenter', motoruHazirla, { once: true });
    b.addEventListener('touchstart', motoruHazirla, { once: true, passive: true });
    alt.appendChild(b);
    li.appendChild(alt);
  }
  return li;
}

// ---------------------------------------------------------------- arama
const sade = (s) => (s || '').toLocaleLowerCase('tr-TR').normalize('NFD').replace(/\p{M}/gu, '')
  .replace(/ı/g, 'i').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
function aramaCiz(govde) {
  kategorileriCiz(null);
  $('.kategoriler').hidden = true;
  const q = durum.arama;
  const kelimeler = sade(q).split(' ').filter(Boolean);
  const gruplar = [];
  let n = 0;
  for (const m of durum.veri.menuler) {
    for (const k of m.kategoriler) {
      const kat = sade([k.ad.tr, k.ad.en, k.ad.ar, k.ust?.tr, k.ust?.en].join(' '));
      const bulunan = k.urunler.filter((u) => {
        const metin = u._ara || (u._ara = sade([u.ad.tr, u.ad.en, u.ad.ar, u.aciklama.tr, u.aciklama.en, u.aciklama.ar,
          ...(u.icindekiler ? [u.icindekiler.tr, u.icindekiler.en, u.icindekiler.ar] : []),
          ...(u.secenekler || []).flatMap((x) => [x.tr, x.en, x.ar])].join(' ')));
        return kelimeler.every((w) => metin.includes(w) || kat.includes(w));
      });
      if (bulunan.length) { gruplar.push({ m, k, bulunan }); n += bulunan.length; }
    }
  }
  if (!n) {
    const bos = el('div', 'sonuc-yok');
    bos.append(el('p', 'sonuc-yok-baslik', t('sonucYok', q)), el('p', '', t('sonucYokAlt')));
    const a = el('a', 'dugme cizgili kucuk');
    a.href = waLink(t('waSelam')); a.target = '_blank'; a.rel = 'noopener';
    a.append(simge('wa'), el('span', '', 'WhatsApp'));
    bos.appendChild(a);
    govde.appendChild(bos);
    return;
  }
  govde.appendChild(el('p', 'sonuc-sayi', t('sonuc', sayi(n), q)));
  for (const { m, k, bulunan } of gruplar) {
    const s = el('section', 'sonuc-grup');
    s.appendChild(el('h3', 'sonuc-baslik', `${t('menuAd')[m.anahtar] || ad(m.ad)} · ${ad(k.ad)}`));
    const ul = el('ul', 'urun-listesi');
    bulunan.forEach((u, i) => ul.appendChild(urunSatiri(u, i)));
    s.appendChild(ul);
    govde.appendChild(s);
  }
}

let aramaZaman;
function aramaKur() {
  const g = $('#arama');
  const temizle = $('.arama-temizle');
  g.addEventListener('input', () => {
    clearTimeout(aramaZaman);
    temizle.hidden = !g.value;
    aramaZaman = setTimeout(() => {
      const q = g.value.trim();
      if (q === durum.arama) return;
      const onceki = !!durum.arama;
      durum.arama = q.length >= 2 ? q : '';
      if (!durum.arama && !onceki) return;
      $$('.menu-kart').forEach((b) => b.setAttribute('aria-selected', String(!durum.arama && b.dataset.menu === durum.menu)));
      menuCiz({ ilk: false });
    }, 140);
  });
  g.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && g.value) { e.preventDefault(); aramaTemizle(); }
    if (e.key === 'Enter') g.blur();
  });
  g.addEventListener('focus', () => {
    // klavye açılınca arama çubuğu görünür kalsın
    const r = $('.menu-cubuk').getBoundingClientRect();
    if (r.top > ustBoy() + 4) menuBasinaGit();
  });
  temizle.addEventListener('click', () => { aramaTemizle(); g.focus(); });
}
function aramaTemizle({ ciz = true } = {}) {
  const g = $('#arama');
  g.value = '';
  $('.arama-temizle').hidden = true;
  durum.arama = '';
  $$('.menu-kart').forEach((b) => b.setAttribute('aria-selected', String(b.dataset.menu === durum.menu)));
  if (ciz) menuCiz({ ilk: false });
}

// ---------------------------------------------------------------- ürün ayrıntısı
const P = {};
function urunAc(id, { dugme = null, gecmis = true } = {}) {
  const x = durum.urunler.get(+id);
  if (!x) return;
  if (x.u.sayfa) { if (FINCAN_KAPALI && fincanSayfasi(x.u.sayfa)) fincanYakinda(); else location.href = x.u.sayfa; return; }
  durum.pencere = x.u.id;
  if (dugme) durum.pencereDonus = dugme;
  urunDoldur(x.u.id);
  if (!P.kok.open) {
    if (gecmis) history.pushState({ urun: x.u.id }, '', `#urun-${x.u.id}`);
    P.kok.showModal();
    document.body.classList.add('kilitli');
    P.ic.scrollTop = 0;
  } else {
    if (gecmis) history.replaceState({ urun: x.u.id }, '', `#urun-${x.u.id}`);
    P.ic.scrollTo({ top: 0, behavior: sakin ? 'auto' : 'smooth' });
  }
}

function urunDoldur(id) {
  const { u, k, m } = durum.urunler.get(id);
  const isim = ad(u.ad);
  P.kok.classList.toggle('fotosuz', !u.gorsel);
  P.foto.hidden = !u.gorsel;
  if (u.gorsel) {
    P.img.src = u.gorsel.b;
    P.img.alt = isim;
    P.img.width = u.gorsel.en * 2; P.img.height = u.gorsel.boy * 2;
  }
  P.galeri.innerHTML = '';
  const tum = u.gorsel ? [u.gorsel, ...(u.galeri || [])] : [];
  P.galeri.hidden = tum.length < 2;
  tum.forEach((g, i) => {
    const b = el('button', 'galeri-kucuk');
    b.type = 'button';
    b.setAttribute('aria-label', `${isim} ${i + 1}`);
    b.setAttribute('aria-pressed', String(i === 0));
    const img = el('img'); img.src = g.k; img.alt = '';
    b.appendChild(img);
    b.addEventListener('click', () => {
      P.img.src = g.b;
      $$('.galeri-kucuk', P.galeri).forEach((x, j) => x.setAttribute('aria-pressed', String(j === i)));
    });
    P.galeri.appendChild(b);
  });
  P.kategori.textContent = [t('menuAd')[m.anahtar], k.ust ? ad(k.ust) : null, ad(k.ad)].filter(Boolean).join(' · ');
  P.ad.textContent = isim;
  P.fiyat.textContent = u.tukendi ? t('tukendi') : fiyatMetni(u.fiyat);
  const acik = aciklama(u.aciklama);
  P.aciklama.textContent = acik;
  P.aciklama.hidden = !acik;
  const icerik = u.icindekiler ? aciklama(u.icindekiler) : '';
  P.icerik.hidden = !icerik;
  P.icerik.replaceChildren(el('span', 'urun-icerik-baslik', t('icindekiler')), document.createTextNode(icerik));
  const cs = cesitler(u);
  P.cesit.hidden = !cs;
  P.cesit.replaceChildren(...(cs ? [cs] : []));
  P.bilgi.innerHTML = '';
  const bilgi = [];
  if (u.sure) bilgi.push(['saat', t('sure'), sureMetni(u.sure)]);
  if (u.kalori) bilgi.push(['alev', t('enerji'), kaloriMetni(u.kalori)]);
  if (u.porsiyon) bilgi.push(['kup', t('porsiyon'), u.porsiyon]);
  for (const [s, baslik, deger] of bilgi) {
    const li = el('li');
    li.append(simge(s), el('span', 'bilgi-ad', baslik), el('span', 'bilgi-deger', deger));
    P.bilgi.appendChild(li);
  }
  P.bilgi.hidden = !bilgi.length;
  P.eylem.innerHTML = '';
  if (ucBoyutVar(u)) {
    const b = el('button', 'dugme koyu');
    b.type = 'button';
    b.append(simge('kup'), el('span', '', t('uc3dAc')));
    b.addEventListener('pointerenter', motoruHazirla, { once: true });
    b.addEventListener('click', () => pencedenUcBoyut(u));
    P.eylem.appendChild(b);
  }
  const sor = el('a', 'dugme cizgili');
  sor.href = waLink(t('waUrun', isim)); sor.target = '_blank'; sor.rel = 'noopener';
  sor.append(simge('wa'), el('span', '', t('sor')));
  P.eylem.appendChild(sor);
  // yanına iyi gider
  const oneriler = (u.onerilen || []).map((i) => durum.urunler.get(i)).filter(Boolean);
  P.oneri.hidden = !oneriler.length;
  const ul = $('ul', P.oneri);
  ul.innerHTML = '';
  for (const o of oneriler) {
    const li = el('li');
    const b = el('button', 'oneri');
    b.type = 'button';
    if (o.u.gorsel) { const img = el('img'); img.src = o.u.gorsel.k; img.alt = ''; img.loading = 'lazy'; b.appendChild(img); }
    const y = el('span', 'oneri-yazi');
    y.append(el('span', 'oneri-ad', ad(o.u.ad)), el('span', 'oneri-fiyat', fiyatMetni(o.u.fiyat)));
    b.appendChild(y);
    b.addEventListener('click', () => urunAc(o.u.id, { gecmis: true }));
    li.appendChild(b);
    ul.appendChild(li);
  }
}

let pencereGecmissiz = false;
function urunKapat() {
  if (!P.kok.open) return;
  if (history.state?.urun) history.back(); // popstate pencereyi kapatır
  else pencereyiKapat();
}
function pencereyiKapat() {
  if (!P.kok.open) return;
  pencereGecmissiz = true;
  P.kok.classList.add('kapaniyor');
  const bitir = () => {
    P.kok.classList.remove('kapaniyor');
    P.kok.close();
    pencereGecmissiz = false;
  };
  if (sakin) bitir(); else setTimeout(bitir, 220);
}

// Telefonda alttan açılan ürün sayfası: aşağı çekince kapanır. Yalnız içerik en üstteyken
// (scrollTop 0) aşağı sürükleme sayfayı taşır; yukarı ya da içerik kaydırılmışken normal kaydırma.
function pencereSurukle() {
  const dar = matchMedia('(max-width: 899px)');
  let y0 = 0, t0 = 0, dy = 0, aday = false, surukle = false;
  P.kok.addEventListener('touchstart', (e) => {
    if (!dar.matches || e.touches.length !== 1 || P.kok.classList.contains('kapaniyor')) { aday = false; return; }
    y0 = e.touches[0].clientY; t0 = performance.now(); dy = 0; surukle = false;
    aday = P.ic.scrollTop <= 0;
  }, { passive: true });
  P.kok.addEventListener('touchmove', (e) => {
    if (!aday) return;
    dy = e.touches[0].clientY - y0;
    if (!surukle) {
      if (dy < 0 || P.ic.scrollTop > 0) { aday = false; return; }
      if (dy < 6) return;
      surukle = true;
      P.kok.style.transition = 'none';
    }
    e.preventDefault();
    P.kok.style.transform = `translateY(${Math.max(0, dy)}px)`;
  }, { passive: false });
  const birak = () => {
    if (!surukle) { aday = false; return; }
    surukle = false; aday = false;
    const hiz = dy / Math.max(1, performance.now() - t0);   // px/ms
    if (dy > Math.min(140, P.kok.offsetHeight * 0.22) || (hiz > 0.6 && dy > 40)) {
      P.kok.style.transition = 'transform 220ms ease-in';
      P.kok.style.transform = 'translateY(100%)';
      setTimeout(urunKapat, 200);
    } else {
      P.kok.style.transition = 'transform 320ms cubic-bezier(0.22, 1, 0.36, 1)';
      P.kok.style.transform = '';
      setTimeout(() => { if (!surukle) P.kok.style.transition = ''; }, 340);
    }
  };
  P.kok.addEventListener('touchend', birak);
  P.kok.addEventListener('touchcancel', birak);
}

function pencedenUcBoyut(u) {
  // pencereyi kapat, fotoğrafı oradan 3D sahneye uçur; 3D geçmişte pencerenin yerini alır
  const r = P.img.getBoundingClientRect();
  const satir = $(`.kart[data-id="${u.id}"] .dugme-3d`) || durum.pencereDonus;
  history.replaceState({ d3: u.d3 }, '', `#3d-${u.d3}`);
  P.kok.close();
  document.body.classList.remove('kilitli');
  durum.pencere = null;
  deneyimAc(u.d3, { rect: r, dugme: satir, gecmis: false });
}

// ---------------------------------------------------------------- giriş: katman anatomisi
// Tatlının arka planı ayrılmış fotoğrafı; katmanları iğneler ve ince çizgilerle adlandırılır.
const giris = {};
function girisKur() {
  const v = durum.parca?.[GIRIS_TATLI]?.rolyef;
  const yigin = $('.giris-yigin');
  if (!v || !yigin) return;
  yigin.innerHTML = '';
  const tatli = el('div', 'giris-tatli');
  const img = el('img');
  img.src = v.renk; img.alt = ''; img.decoding = 'async'; img.loading = 'lazy';
  img.width = v.boyut[0]; img.height = v.boyut[1];
  tatli.appendChild(img);
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('class', 'giris-cizgi');
  const etiketler = el('div', 'giris-etiketler');
  yigin.append(tatli, svg, etiketler);
  giris.v = v; giris.tatli = tatli; giris.svg = svg;
  giris.katmanlar = v.katmanlar.filter((k) => k.capa).map((k, i) => {
    const etiket = el('p', 'giris-etiket');
    etiket.style.setProperty('--i', i);
    etiket.append(el('span', 'no', v.katmanlar.indexOf(k) + 1), el('span', 'ad', yazi(k.ad)));
    etiketler.appendChild(etiket);
    const yol = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    const nokta = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    const no = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    nokta.setAttribute('r', '3');
    no.textContent = v.katmanlar.indexOf(k) + 1;
    for (const x of [yol, nokta, no]) x.style.setProperty('--i', i);
    svg.append(yol, nokta, no);
    return { k, etiket, yol, nokta, no };
  });
  girisOlc();
  const sahne = $('.giris-sahne');
  if (sakin || !('IntersectionObserver' in window)) { sahne.classList.add('acik'); return; }
  const io = new IntersectionObserver(([g]) => {
    if (!g.isIntersecting) return;
    io.disconnect();
    sahne.classList.add('acik');
  }, { threshold: 0.35 });
  io.observe(sahne);
  // fare üstündeyken tatlı imlece doğru hafifçe döner
  if (!sakin && matchMedia('(hover: hover)').matches) {
    sahne.addEventListener('pointermove', (e) => {
      const r = sahne.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      tatli.style.setProperty('--ry', `${x * 7}deg`);
      tatli.style.setProperty('--rx', `${-y * 5}deg`);
    });
    sahne.addEventListener('pointerleave', () => { tatli.style.setProperty('--ry', '0deg'); tatli.style.setProperty('--rx', '0deg'); });
  }
}
function girisOlc() {
  const sahne = $('.giris-sahne');
  if (!giris.v || !sahne) return;
  const S = sahne.getBoundingClientRect();
  const rtl = durum.dil === 'ar';
  const yan = S.width >= 520;
  const [W, H] = giris.v.boyut;
  // geniş: tatlı bir yanda, etiketler öbür yanda; dar: etiketler altta
  const etiketAlan = yan ? Math.min(220, S.width * 0.34) : 0;
  sahne.classList.toggle('dar', !yan);
  const kutu = giris.svg.nextElementSibling;
  kutu.style.top = '';
  const altAlan = yan ? 0 : kutu.offsetHeight + 28;
  const s = Math.min((S.width - etiketAlan - 24) / W, (S.height - altAlan - 24) / H);
  const w = W * s, h = H * s;
  const x = yan ? (rtl ? S.width - w - 8 : 8) : (S.width - w) / 2;
  const y = (S.height - altAlan - h) / 2;
  if (!yan) kutu.style.top = `${y + h + 28}px`;
  Object.assign(giris.tatli.style, { width: `${w}px`, height: `${h}px`, transform: '' });
  giris.tatli.style.left = `${x}px`; giris.tatli.style.top = `${y}px`;
  giris.svg.setAttribute('viewBox', `0 0 ${S.width} ${S.height}`);
  const liste = giris.katmanlar.map((g) => ({ g, nx: x + g.k.capa[0] * w, ny: y + g.k.capa[1] * h }));
  if (yan) {
    // etiketleri iğnelerin hizasına koy, çakışırsa aşağı it
    liste.sort((a, b) => a.ny - b.ny);
    let son = 8;
    for (const o of liste) {
      const eh = o.g.etiket.offsetHeight || 40;
      o.ly = Math.max(o.ny - eh / 2, son); son = o.ly + eh + 10;
    }
    const tasma = son - S.height;
    if (tasma > 0) for (const o of liste) o.ly -= tasma;
    const lx = rtl ? x - 28 : x + w + 28;
    for (const o of liste) {
      const eh = o.g.etiket.offsetHeight || 40;
      const ey = o.ly + eh / 2;
      Object.assign(o.g.etiket.style, { top: `${o.ly}px`, left: rtl ? '' : `${lx}px`, right: rtl ? `${S.width - lx}px` : '', width: `${etiketAlan - 12}px` });
      const ex = rtl ? lx + 6 : lx - 6;
      o.g.yol.setAttribute('d', `M${o.nx},${o.ny} L${(o.nx + ex) / 2},${ey} L${ex},${ey}`);
      o.g.nokta.setAttribute('cx', o.nx); o.g.nokta.setAttribute('cy', o.ny);
      o.g.no.setAttribute('x', o.nx); o.g.no.setAttribute('y', o.ny);
    }
  } else {
    // dar ekran: numaralı iğneler, adlar altta iki sütun
    liste.forEach((o, i) => {
      Object.assign(o.g.etiket.style, { top: '', left: '', right: '', width: '' });
      o.g.yol.setAttribute('d', '');
      o.g.nokta.setAttribute('cx', o.nx); o.g.nokta.setAttribute('cy', o.ny);
      o.g.no.setAttribute('x', o.nx + 9); o.g.no.setAttribute('y', o.ny - 7);
    });
  }
}

// ---------------------------------------------------------------- 3D deneyim
const D = {};
function motoruHazirla() {
  if (!durum.motorSoz) {
    durum.motorSoz = import('./deneyim.js?v=20261214b').then((m) => {
      if (!m.webglVar()) throw new Error('webgl yok');
      const motor = new m.Deneyim(D.tuval, { rtl: durum.dil === 'ar', sakin });
      durum.motor = motor;
      motor.kareSonrasi = etiketleriYerlestir;
      motor.etkilesti = () => D.ipucu.classList.add('gitti');
      motor.dokundu = (i) => vurgula(i == null || i === motor.secili ? null : i);
      motor.uzerindeDegisti = () => {};
      return motor;
    });
    durum.motorSoz.catch(() => {});
  }
  return durum.motorSoz;
}

function deneyimBilgi() {
  const u = urun(durum.acik);
  if (!u) return;
  D.ad.textContent = ad(u.ad);
  D.fiyat.textContent = u.tukendi ? t('tukendi') : fiyatMetni(u.fiyat);
  if (!durum.yedek) D.ipucu.textContent = t(matchMedia('(hover: hover) and (pointer: fine)').matches ? 'ipucuFare' : 'ipucu');
}

function kenarlariOlc() {
  const m = durum.motor;
  if (!m) return;
  const dar = innerWidth < 641;
  const altPanel = D.alt.getBoundingClientRect().top;
  const ust = D.ust.getBoundingClientRect().bottom + 18;
  const alt = innerHeight - altPanel + (dar ? 64 : 18);
  const kenar = parseFloat(getComputedStyle(D.kok).paddingLeft) || (dar ? 20 : 48);
  D.kok.style.setProperty('--dok', `${innerHeight - altPanel}px`);
  m.rtl = durum.dil === 'ar';
  m.kenarlar({ ust, alt, yan: dar ? 14 : kenar + 64 });
}

const KILITLI = ['main', '.ust', '.alt', '.wa-yuzen'];
async function deneyimAc(anahtar, { kaynak = null, rect = null, dugme = null, gecmis = true } = {}) {
  if (durum.acik === anahtar || !TARIFLER[anahtar]) return;
  const yeniAcilis = !durum.acik;
  durum.acik = anahtar;
  if (dugme) durum.donus = dugme;
  const no = ++durum.yukNo;
  const r0 = rect || (kaynak && kaynak.getBoundingClientRect());
  if (yeniAcilis) {
    if (gecmis) history.pushState({ d3: anahtar }, '', `#3d-${anahtar}`);
    document.body.classList.add('kilitli');
    D.kok.hidden = false;
    D.kok.classList.add('giriyor');
    D.durum.textContent = '';
    D.ipucu.classList.remove('gitti');
    D.zemin.animate([{ opacity: 0 }, { opacity: 1 }], { duration: sakin ? 1 : 520, easing: kolay, fill: 'forwards' });
    for (const s of KILITLI) { const e = $(s); if (e) e.inert = true; }
  }
  deneyimBilgi();
  katmanListesi(anahtar);
  etiketGizle();

  // kart fotoğrafı sahneye uçar
  const u = urun(anahtar);
  let foto = null;
  if (yeniAcilis && r0 && r0.width) {
    foto = D.foto;
    foto.getAnimations().forEach((a) => a.cancel());
    foto.src = u.gorsel.b;
    foto.hidden = false;
    Object.assign(foto.style, { width: `${r0.width}px`, height: `${r0.height}px`, opacity: 1, filter: '', borderRadius: '14px', transform: `translate(${r0.left}px, ${r0.top}px)` });
  }

  let motor;
  try {
    motor = await motoruHazirla();
  } catch {
    return yedekGoster(anahtar);
  }
  if (no !== durum.yukNo) return;
  if (!yeniAcilis) {
    motor.vurgula(null);
    await D.tuval.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 280, easing: 'ease-in', fill: 'forwards' }).finished;
  }
  motor.calis();
  motor.boyut();
  kenarlariOlc();
  if (!foto) D.durum.textContent = t('hazirlaniyor');
  try {
    await motor.yukle(anahtar, durum.parca?.[anahtar]);
  } catch {
    return yedekGoster(anahtar);
  }
  if (no !== durum.yukNo) return;
  D.durum.textContent = '';
  etiketleriKur();
  motor.vurgula(null);

  if (foto) {
    // fotoğraf sahnedeki tam yerine taşınır, sonra arka planı erir ve tatlının kendisi kalır
    const h = motor.fotoDortgen();
    const r1 = foto.getBoundingClientRect();
    const sx = h.w / r1.width, sy = h.h / r1.height;
    await foto.animate([
      { transform: `translate(${r1.left}px, ${r1.top}px)`, borderRadius: '14px' },
      { transform: `translate(${h.x}px, ${h.y}px) scale(${sx}, ${sy})`, borderRadius: '2px' },
    ], { duration: sakin ? 1 : 820, easing: kolay, fill: 'forwards' }).finished;
    if (no !== durum.yukNo) return;
    // rölyef dinlenirken fotoğrafın birebir aynısıdır: önce altına gelir, sonra fotoğrafın arka planı erir
    await D.tuval.animate([{ opacity: 0 }, { opacity: 1 }], { duration: sakin ? 1 : 260, easing: 'linear', fill: 'forwards' }).finished;
    await foto.animate([{ opacity: 1 }, { opacity: 0 }], { duration: sakin ? 1 : 800, easing: 'ease-out', fill: 'forwards' }).finished;
    foto.hidden = true;
    foto.getAnimations().forEach((a) => a.cancel());
  } else {
    await D.tuval.animate([{ opacity: 0 }, { opacity: 1 }], { duration: sakin ? 1 : 600, easing: kolay, fill: 'forwards' }).finished;
  }
  if (no !== durum.yukNo) return;
  D.kok.classList.remove('giriyor');
  if (yeniAcilis) D.kapat.focus({ preventScroll: true });
  // solda fotoğrafın ışığı canlanır, sağda katmanlar birer birer gelir (bir kez)
  if (no === durum.yukNo) motor.sahnele();
}

function yedekGoster(anahtar) {
  // WebGL yoksa: fotoğraf ortada, katmanlar listede
  const u = urun(anahtar);
  D.kok.classList.remove('giriyor');
  D.tuval.style.opacity = 0;
  const f = D.foto;
  f.getAnimations().forEach((a) => a.cancel());
  f.hidden = false;
  f.src = u.gorsel.b;
  const w = Math.min(innerWidth - 40, 720), h = w * 2 / 3;
  Object.assign(f.style, { width: `${w}px`, height: `${h}px`, opacity: 1, filter: '', borderRadius: '14px', transform: `translate(${(innerWidth - w) / 2}px, ${(innerHeight - h) / 2 - 60}px)` });
  D.durum.textContent = '';
  D.ipucu.textContent = t('hata');
  D.ipucu.classList.remove('gitti');
  durum.yedek = true;
}

async function deneyimKapat({ gecmis = true } = {}) {
  if (!durum.acik) return;
  const anahtar = durum.acik;
  durum.yukNo++;
  durum.acik = null;
  if (gecmis && history.state?.d3) history.back();
  const m = durum.motor;
  const kart = !durum.arama && $(`.kart[data-d3="${anahtar}"]`);
  const hedefImg = kart && $('.kart-foto img', kart);
  D.kok.classList.add('giriyor');
  etiketGizle();
  if (m && m.yuklu && hedefImg && !sakin && !durum.yedek) {
    // katmanlar birleşir, tatlı ortaya döner; fotoğraf geri gelir ve karttaki yerine uçar
    await m.toparla();
    const h = m.fotoDortgen();
    const f = D.foto;
    f.getAnimations().forEach((a) => a.cancel());
    f.src = urun(anahtar).gorsel.b;
    f.hidden = false;
    Object.assign(f.style, { width: `${h.w}px`, height: `${h.h}px`, transform: `translate(${h.x}px, ${h.y}px)`, borderRadius: '2px', opacity: 0, filter: '' });
    await f.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 320, easing: 'ease-out', fill: 'forwards' }).finished;
    D.tuval.getAnimations().forEach((a) => a.cancel());
    D.tuval.style.opacity = 0;
    hedefImg.scrollIntoView({ block: 'center' });
    const r = hedefImg.getBoundingClientRect();
    D.zemin.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 640, easing: kolay, fill: 'forwards' });
    await f.animate([
      { transform: `translate(${h.x}px, ${h.y}px)`, borderRadius: '2px' },
      { transform: `translate(${r.left}px, ${r.top}px) scale(${r.width / h.w}, ${r.height / h.h})`, borderRadius: '14px' },
    ], { duration: 700, easing: kolay, fill: 'forwards' }).finished;
  } else {
    await D.kok.animate([{ opacity: 1 }, { opacity: 0 }], { duration: sakin ? 1 : 300, fill: 'forwards' }).finished;
  }
  if (durum.acik) return;
  m?.dur();
  D.kok.hidden = true;
  for (const e of [D.kok, D.zemin, D.tuval, D.foto]) e.getAnimations().forEach((a) => a.cancel());
  D.tuval.style.opacity = '';
  D.foto.hidden = true;
  durum.yedek = false;
  document.body.classList.remove('kilitli');
  for (const s of KILITLI) { const e = $(s); if (e) e.inert = false; }
  if (durum.donus?.isConnected) durum.donus.focus({ preventScroll: true });
}

function komsu(adim) {
  const liste = menuBul('tatli').kategoriler.flatMap((k) => k.urunler).filter(ucBoyutVar);
  const i = liste.findIndex((u) => u.d3 === durum.acik);
  const s = liste[(i + adim + liste.length) % liste.length];
  history.replaceState({ d3: s.d3 }, '', `#3d-${s.d3}`);
  durum.donus = $(`.kart[data-d3="${s.d3}"] .dugme-3d`) || durum.donus;
  deneyimAc(s.d3, { gecmis: false });
}

// ---------------------------------------------------------------- katman listesi ve etiketler
function katmanListesi(anahtar) {
  const ol = D.liste;
  ol.innerHTML = '';
  katmanGruplari(anahtar).forEach((g, i) => {
    const li = el('li');
    const b = el('button');
    b.type = 'button';
    b.setAttribute('aria-pressed', 'false');
    b.append(el('span', 'no', i + 1), el('span', '', yazi(g.ad) + (g.adet > 1 ? ` ×${g.adet}` : '')));
    b.addEventListener('click', () => vurgula(durum.motor?.secili === i ? null : i));
    li.appendChild(b);
    ol.appendChild(li);
  });
}

function vurgula(i) {
  const m = durum.motor;
  if (!m) return;
  m.vurgula(i);
  if (i != null) D.ipucu.classList.add('gitti');
  $$('button', D.liste).forEach((b, j) => b.setAttribute('aria-pressed', String(j === i)));
  if (i != null) $$('button', D.liste)[i]?.scrollIntoView({ inline: 'nearest', block: 'nearest', behavior: sakin ? 'auto' : 'smooth' });
}

function etiketleriKur() {
  const m = durum.motor;
  D.etiketler.innerHTML = '';
  D.cizgi.innerHTML = '';
  if (!m) return;
  const ns = 'http://www.w3.org/2000/svg';
  m.etiketler.forEach((e, i) => {
    const b = el('button', 'etiket');
    b.type = 'button';
    b.tabIndex = -1;
    b.append(el('span', 'no', i + 1), el('span', 'ad', yazi(e.ad)));
    if (e.adet > 1) b.appendChild(el('span', 'kac', `×${e.adet}`));
    b.addEventListener('click', () => vurgula(durum.motor?.secili === i ? null : i));
    D.etiketler.appendChild(b);
    const yol = document.createElementNS(ns, 'path');
    const halka = document.createElementNS(ns, 'circle');
    const nokta = document.createElementNS(ns, 'circle');
    halka.setAttribute('class', 'halka');
    halka.setAttribute('r', '0'); nokta.setAttribute('r', '0');
    D.cizgi.append(yol, halka, nokta);
    Object.assign(e, { el: b, yol, halka, nokta, s: 0 });
  });
  katmanListesi(durum.acik);
}
// iki yanın alt başlıkları ve aradaki ince ayraç (geniş ekranda)
function yanlariYerlestir(veri, giriyor) {
  const g = giriyor || !veri.genis ? 0 : veri.anlatim > 0 ? 1 : 0;
  D.yanSol.style.opacity = g; D.yanSag.style.opacity = g; D.ayrac.style.opacity = g;
  if (!g) return;
  const a = veri.yuvaA, b = veri.yuvaB;
  // iki başlık aynı hizada: hangisi daha aşağıda bitiyorsa onun altında
  const y = Math.min(Math.max(veri.fotoAlt, veri.altY) + 30, innerHeight - (parseFloat(D.kok.style.getPropertyValue('--dok')) || 150) - 64);
  D.yanSol.style.transform = `translate(calc(${a.x}px - 50%), ${y}px)`;
  D.yanSag.style.transform = `translate(calc(${b.x}px - 50%), ${y}px)`;
  D.ayrac.style.transform = `translate(${veri.sinir}px, ${b.y - b.h * 0.36}px)`;
  D.ayrac.style.height = `${b.h * 0.72}px`;
}

function etiketGizle() {
  for (const e of [D.yanSol, D.yanSag, D.ayrac]) if (e) e.style.opacity = 0;
  for (const e of durum.motor?.etiketler || []) {
    if (e.el) { e.el.style.opacity = 0; e.el.style.pointerEvents = 'none'; }
    e.yol?.setAttribute('d', '');
    e.halka?.setAttribute('r', '0');
    e.nokta?.setAttribute('r', '0');
  }
}

// Patlamış görünümde her katmanın adı, katmanın kenarına iğnelenmiş bir çizgiyle sütunda durur.
function etiketleriYerlestir(veri) {
  const m = durum.motor;
  if (!veri || !m || !durum.acik) return;
  const ls = m.etiketler;
  if (!ls.length || !ls[0].el) return;
  const giriyor = D.kok.classList.contains('giriyor');
  const rtl = durum.dil === 'ar';
  yanlariYerlestir(veri, giriyor);
  if (giriyor || veri.noktalar.every((n) => n.g < 0.005)) { etiketGizle(); return; }
  const ust = D.ust.getBoundingClientRect().bottom + 6;
  const alt = innerHeight - (parseFloat(D.kok.style.getPropertyValue('--dok')) || 150) - (veri.genis ? 10 : 58);
  const kenar = veri.genis ? 20 : 10;
  const bosluk = veri.genis ? 40 : 16;
  const enFazla = Math.max(96, Math.min(veri.genis ? 250 : 168, veri.etiketGen + (veri.genis ? 0 : 8)));
  const kutular = ls.map((e, i) => {
    e.el.style.maxWidth = `${enFazla}px`;
    const n = veri.noktalar[i];
    return { e, i, n, w: e.el.offsetWidth, h: e.el.offsetHeight };
  });
  // dikey: çapanın hizasında; çakışanlar itilir, alan dışına taşan yukarı alınır
  const sirali = [...kutular].sort((a, b) => a.n.y - b.n.y);
  const yerlestir = (alt0) => {
    let son = ust;
    for (const k of sirali) { k.y = Math.max(k.n.y - k.h / 2, son, alt0 ?? -Infinity); son = k.y + k.h + 6; }
    return son - 6;
  };
  const tasma = yerlestir() - alt;
  if (tasma > 0) {
    let son = alt;
    for (let j = sirali.length - 1; j >= 0; j--) { const k = sirali[j]; k.y = Math.min(k.y, son - k.h); son = k.y - 6; }
    if (sirali[0].y < ust) yerlestir();
  }
  for (const k of kutular) {
    const { e, i, n: c } = k;
    const gi = c.g;
    const sec = m.secili == null ? 1 : i === m.secili ? 1 : 0.4;
    const vurgu = i === m.secili || (m.secili == null && i === m.uzerinde);
    e.s += ((vurgu ? 1 : 0) - e.s) * (sakin ? 1 : 0.2);
    const sutun = rtl ? veri.sol - bosluk : veri.sag + bosluk;
    const lx = rtl ? Math.max(kenar, sutun - k.w) : Math.min(sutun, innerWidth - kenar - k.w);
    const ly = k.y;
    const ey = ly + k.h / 2;
    const ex = rtl ? lx + k.w + 6 : lx - 6;
    const diz = rtl ? ex + 14 : ex - 14;
    const a = gi * sec;
    e.el.style.opacity = a;
    e.el.style.pointerEvents = gi > 0.6 ? 'auto' : 'none';
    e.el.style.transform = `translate(${lx}px, ${ly + (1 - gi) * 10}px)`;
    e.el.classList.toggle('on', vurgu);
    e.yol.setAttribute('d', `M${c.x},${c.y} L${diz},${ey} L${ex},${ey}`);
    e.yol.style.opacity = a * 0.9;
    e.yol.style.strokeDasharray = '600';
    e.yol.style.strokeDashoffset = String(600 * (1 - gi));
    e.nokta.setAttribute('cx', c.x); e.nokta.setAttribute('cy', c.y); e.nokta.setAttribute('r', String(2.2 + e.s * 0.8));
    e.halka.setAttribute('cx', c.x); e.halka.setAttribute('cy', c.y); e.halka.setAttribute('r', String(e.s * 8));
    e.nokta.style.opacity = a; e.halka.style.opacity = e.s * a * 0.9;
  }
}

// ---------------------------------------------------------------- açılış videosu
function kapakVideo() {
  const v = $('.kapak-video');
  if (!v) return;
  if (sakin) { v.removeAttribute('autoplay'); v.pause(); return; }
  if (!('IntersectionObserver' in window)) return;
  new IntersectionObserver(([g]) => {
    if (g.isIntersecting && !durum.acik) v.play().catch(() => {});
    else v.pause();
  }, { threshold: 0.1 }).observe(v);
}

// ---------------------------------------------------------------- adres çubuğu
function hashUygula({ ilk = false } = {}) {
  const h = decodeURIComponent(location.hash);
  const d3 = (h.match(/^#3d-(.+)$/) || [])[1];
  const id = (h.match(/^#urun-(\d+)$/) || [])[1];
  const mk = (h.match(/^#menu-(\w+)$/) || [])[1];
  if (d3 && TARIFLER[d3]) {
    if (P.kok.open) { P.kok.close(); document.body.classList.remove('kilitli'); durum.pencere = null; }
    if (ilk) {
      history.replaceState(null, '', location.pathname + location.search);
      deneyimAc(d3, { dugme: $(`.kart[data-d3="${d3}"] .dugme-3d`) });
    } else deneyimAc(d3, { gecmis: false });
    return;
  }
  if (durum.acik) deneyimKapat({ gecmis: false });
  if (id && durum.urunler.has(+id)) {
    if (ilk) {
      const x = durum.urunler.get(+id);
      menuSec(x.m.anahtar, { kaydir: false });
      history.replaceState(null, '', location.pathname + location.search);
      urunAc(+id);
    } else urunAc(+id, { gecmis: false });
    return;
  }
  if (P.kok.open) pencereyiKapat();
  if (FINCAN_KAPALI && (h === '#fincanlar' || (mk && fincanSayfasi(menuBul(mk)?.sayfa)))) {
    history.replaceState(null, '', location.pathname + location.search);
    requestAnimationFrame(() => { document.getElementById('menu').scrollIntoView(); fincanYakinda(); });
    return;
  }
  if (mk && menuBul(mk)?.sayfa) { location.replace(menuBul(mk).sayfa); return; }
  if (mk && menuBul(mk)) {
    menuSec(mk, { kaydir: false });
    requestAnimationFrame(() => document.getElementById('menu').scrollIntoView());
  }
}

// ---------------------------------------------------------------- başlat
async function baslat() {
  Object.assign(D, {
    kok: $('.deneyim'), zemin: $('.deneyim-zemin'), tuval: $('.deneyim-tuval'), foto: $('.deneyim-foto'),
    cizgi: $('.deneyim-cizgi'), etiketler: $('.deneyim-etiketler'), ust: $('.deneyim-ust'),
    ad: $('.deneyim-ad'), fiyat: $('.deneyim-fiyat'), kapat: $('.deneyim-kapat'),
    ipucu: $('.deneyim-ipucu'), durum: $('.deneyim-durum'), alt: $('.deneyim-alt'),
    liste: $('.katman-listesi'), yanSol: $('.deneyim-yan.sol'), yanSag: $('.deneyim-yan.sag'), ayrac: $('.deneyim-ayrac'),
  });
  Object.assign(P, {
    kok: $('.urun-pencere'), ic: $('.urun-pencere-ic'), foto: $('.urun-foto'), img: $('.urun-foto img'),
    galeri: $('.urun-galeri'), kategori: $('.urun-kategori'), ad: $('.urun-ad'), fiyat: $('.urun-fiyat'),
    aciklama: $('.urun-aciklama'), icerik: $('.urun-icerik'), cesit: $('.urun-cesit'), bilgi: $('.urun-bilgi'), eylem: $('.urun-eylem'), oneri: $('.urun-oneri'),
  });
  D.foto.hidden = true;
  $('.yil').textContent = new Date().getFullYear();

  let kayitli = null;
  try { kayitli = localStorage.getItem('olavita-dil'); } catch {}
  const tarayici = (navigator.language || 'tr').slice(0, 2);
  durum.dil = METIN[kayitli] ? kayitli : METIN[tarayici] ? tarayici : 'tr';
  dilUygula();
  kapakVideo();

  const [veri, parca] = await Promise.all([
    fetch('veri/menu.json?v=20261214b').then((r) => r.json()),
    fetch('veri/deneyim.json?v=20261214a').then((r) => r.json()).catch(() => ({})),
  ]);
  durum.veri = veri; durum.parca = parca;
  for (const m of veri.menuler) {
    for (const k of m.kategoriler) {
      for (const u of k.urunler) {
        durum.urunler.set(u.id, { u, k, m });
        if (u.d3) durum.d3.set(u.d3, { u, k, m });
      }
    }
  }
  dilUygula();
  aramaKur();
  girisKur();

  $$('.dil button').forEach((b) => b.addEventListener('click', () => { durum.dil = b.dataset.dil; dilUygula(); }));
  $$('[data-menu-git]').forEach((a) => a.addEventListener('click', (e) => { e.preventDefault(); menuSec(a.dataset.menuGit); }));
  const girisDugme = $('[data-giris-3d]');
  girisDugme.addEventListener('click', () => deneyimAc(GIRIS_TATLI, { dugme: girisDugme }));
  girisDugme.addEventListener('pointerenter', motoruHazirla, { once: true });

  // ürün penceresi
  P.kok.querySelector('.urun-kapat').addEventListener('click', urunKapat);
  pencereSurukle();
  P.kok.addEventListener('cancel', (e) => { e.preventDefault(); urunKapat(); });
  P.kok.addEventListener('click', (e) => { if (e.target === P.kok) urunKapat(); });
  P.kok.addEventListener('close', () => {
    P.kok.style.transform = ''; P.kok.style.transition = '';
    document.body.classList.remove('kilitli');
    if (durum.pencere && !durum.acik) durum.pencereDonus?.isConnected && durum.pencereDonus.focus({ preventScroll: true });
    durum.pencere = null;
  });

  // 3D
  D.kapat.addEventListener('click', () => deneyimKapat());
  $('.deneyim-gec.onceki').addEventListener('click', () => komsu(-1));
  $('.deneyim-gec.sonraki').addEventListener('click', () => komsu(1));
  document.addEventListener('keydown', (e) => {
    if (!durum.acik) return;
    if (e.key === 'Escape') { e.preventDefault(); deneyimKapat(); }
    if (e.key === 'ArrowRight') komsu(durum.dil === 'ar' ? -1 : 1);
    if (e.key === 'ArrowLeft') komsu(durum.dil === 'ar' ? 1 : -1);
    if (e.key === 'Tab') {
      const odak = $$('button, input', D.kok).filter((x) => x.tabIndex >= 0 && x.offsetParent !== null);
      const i = odak.indexOf(document.activeElement);
      if (e.shiftKey && i <= 0) { e.preventDefault(); odak.at(-1).focus(); }
      else if (!e.shiftKey && i === odak.length - 1) { e.preventDefault(); odak[0].focus(); }
    }
  });
  window.addEventListener('popstate', () => hashUygula());

  let zamanlayici;
  window.addEventListener('resize', () => {
    clearTimeout(zamanlayici);
    zamanlayici = setTimeout(() => {
      girisOlc();
      casusKur();
      if (durum.acik && durum.motor) { durum.motor.boyut(); kenarlariOlc(); }
    }, 120);
  });
  const ust = $('.ust');
  const cubuk = $('.menu-cubuk');
  const kaydirma = () => {
    ust.classList.toggle('kaydi', scrollY > 8);
    cubuk.classList.toggle('yapisik', cubuk.getBoundingClientRect().top <= ustBoy() + 1);
    document.body.classList.toggle('kapak-gecti', scrollY > innerHeight * 0.6);
  };
  window.addEventListener('scroll', kaydirma, { passive: true });
  kaydirma();

  hashUygula({ ilk: true });
  if (location.hostname === 'localhost' || location.hostname === '127.0.0.1') window.__olavita = durum;
}

baslat();
