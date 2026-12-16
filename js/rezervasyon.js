// O Lavita Lounge · rezervasyon: tür seçimi → bilgiler → WhatsApp'ta hazır mesaj.
// Mesaj otomatik gönderilmez: wa.me bağlantısı WhatsApp'ı mesaj yazılmış halde açar, gönderme kullanıcıda.
// Mesaj işletme için her zaman Türkçe hazırlanır; arayüz seçili dilde (TR/EN/AR).
// Açılış: [data-rez] bağlantıları ve #rezervasyon adresi (ör. Instagram profilindeki bağlantı).

const WA_NO = '905012494904';

// Saat aralıkları (çalışma saatleri kesin değil; işletme onaylamalı): [ilk, son] saat, 30 dk adım
const TURLER = {
  kahvalti: { ikon: 'i-kahvalti', saat: [8, 14], kisi: 2 },
  aksam: { ikon: 'i-aksam', saat: [17, 23.5], kisi: 2 },
  mac: { ikon: 'i-mac', saat: [12, 23.5], kisi: 4 },
  organizasyon: { ikon: 'i-kutlama', saat: [9, 23], kisi: 20, saatSecmeli: true },
};
const ETKINLIKLER = ['dogum', 'nisan', 'kutlama', 'toplanti', 'diger'];

const METIN = {
  tr: {
    baslik: 'Rezervasyon oluştur', turSor: 'Nasıl bir rezervasyon?', kapat: 'Kapat', degistir: 'Değiştir',
    tur: { kahvalti: 'Kahvaltı', aksam: 'Akşam Yemeği', mac: 'Maç Saati', organizasyon: 'Organizasyon Teklifi' },
    turAlt: { kahvalti: 'Güne güzel bir başlangıç', aksam: 'Akşam sofrası', mac: 'Maçı birlikte izleyelim', organizasyon: 'Doğum günü, kutlama, toplantı' },
    tarih: 'Tarih', saat: 'Saat', saatSec: 'Saat seçin', saatFark: 'Henüz belli değil', kisi: 'Kişi sayısı', kisiTahmini: 'Tahmini kişi sayısı',
    azalt: 'Bir kişi azalt', arttir: 'Bir kişi arttır',
    ad: 'Adınız soyadınız', adYer: 'Ör. Ayşe Yılmaz', mac: 'Hangi maç? (isteğe bağlı)', macYer: 'Ör. Galatasaray – Fenerbahçe',
    etkinlik: 'Etkinlik türü',
    etk: { dogum: 'Doğum günü', nisan: 'Nişan / Söz', kutlama: 'Kutlama', toplanti: 'İş toplantısı', diger: 'Diğer' },
    not: 'Notunuz (isteğe bağlı)', notYer: 'Ör. bebek sandalyesi, alerji, pasta isteği',
    onizleme: 'WhatsApp mesajınız', gonder: 'WhatsApp ile görüş',
    bilgi: 'WhatsApp mesaj yazılmış olarak açılır; göndermek size kalır. Rezervasyonunuz işletme onayladığında kesinleşir.',
    eksik: { tarih: 'Bir tarih seçin.', saat: 'Bir saat seçin.', ad: 'Adınızı yazın.', gecmis: 'Geçmiş bir tarih seçilemez.' },
  },
  en: {
    baslik: 'Make a reservation', turSor: 'What would you like to book?', kapat: 'Close', degistir: 'Change',
    tur: { kahvalti: 'Breakfast', aksam: 'Dinner', mac: 'Match Night', organizasyon: 'Event Quote' },
    turAlt: { kahvalti: 'A good start to the day', aksam: 'An evening table', mac: 'Watch the match with us', organizasyon: 'Birthday, celebration, meeting' },
    tarih: 'Date', saat: 'Time', saatSec: 'Choose a time', saatFark: 'Not decided yet', kisi: 'Guests', kisiTahmini: 'Estimated guests',
    azalt: 'One guest fewer', arttir: 'One guest more',
    ad: 'Your full name', adYer: 'e.g. Jane Smith', mac: 'Which match? (optional)', macYer: 'e.g. Galatasaray – Fenerbahçe',
    etkinlik: 'Type of event',
    etk: { dogum: 'Birthday', nisan: 'Engagement', kutlama: 'Celebration', toplanti: 'Business meeting', diger: 'Other' },
    not: 'Note (optional)', notYer: 'e.g. high chair, allergies, cake request',
    onizleme: 'Your WhatsApp message', gonder: 'Continue on WhatsApp',
    bilgi: 'WhatsApp opens with the message written; you send it yourself. The message is in Turkish for our staff. Your booking is confirmed once we reply.',
    eksik: { tarih: 'Choose a date.', saat: 'Choose a time.', ad: 'Enter your name.', gecmis: 'Please choose a future date.' },
  },
  ar: {
    baslik: 'إنشاء حجز', turSor: 'ما نوع الحجز؟', kapat: 'إغلاق', degistir: 'تغيير',
    tur: { kahvalti: 'فطور', aksam: 'عشاء', mac: 'وقت المباراة', organizasyon: 'عرض لمناسبة' },
    turAlt: { kahvalti: 'بداية جميلة لليوم', aksam: 'مائدة المساء', mac: 'شاهد المباراة معنا', organizasyon: 'عيد ميلاد، احتفال، اجتماع' },
    tarih: 'التاريخ', saat: 'الوقت', saatSec: 'اختر الوقت', saatFark: 'لم يُحدد بعد', kisi: 'عدد الأشخاص', kisiTahmini: 'العدد التقريبي',
    azalt: 'تقليل شخص', arttir: 'زيادة شخص',
    ad: 'الاسم الكامل', adYer: 'مثال: أحمد علي', mac: 'أي مباراة؟ (اختياري)', macYer: 'مثال: غلطة سراي – فنربخشة',
    etkinlik: 'نوع المناسبة',
    etk: { dogum: 'عيد ميلاد', nisan: 'خطوبة', kutlama: 'احتفال', toplanti: 'اجتماع عمل', diger: 'أخرى' },
    not: 'ملاحظة (اختياري)', notYer: 'مثال: كرسي أطفال، حساسية، طلب كعكة',
    onizleme: 'رسالتك على واتساب', gonder: 'تواصل عبر واتساب',
    bilgi: 'يفتح واتساب والرسالة مكتوبة؛ الإرسال بيدك. الرسالة بالتركية لفريقنا. يُؤكَّد الحجز بعد ردّنا.',
    eksik: { tarih: 'اختر التاريخ.', saat: 'اختر الوقت.', ad: 'اكتب اسمك.', gecmis: 'اختر تاريخًا قادمًا.' },
  },
};
// İşletmeye giden mesaj (Türkçe)
const TR = METIN.tr;

const $ = (s, k = document) => k.querySelector(s);
const dil = () => (METIN[document.documentElement.lang] ? document.documentElement.lang : 'tr');
const m = () => METIN[dil()];
const iki = (n) => String(n).padStart(2, '0');
const bugunISO = () => { const d = new Date(); return `${d.getFullYear()}-${iki(d.getMonth() + 1)}-${iki(d.getDate())}`; };
const ikon = (id) => `<svg aria-hidden="true"><use href="#${id}"/></svg>`;
const kac = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

const durum = { tur: null, tarih: '', saat: '', kisi: 2, ad: '', mac: '', etkinlik: 'dogum', not: '' };
let D = null; // <dialog>

function saatler(tur) {
  const [a, b] = TURLER[tur].saat, l = [];
  for (let s = a; s <= b; s += 0.5) l.push(`${iki(Math.floor(s))}:${s % 1 ? '30' : '00'}`);
  return l;
}
function tarihYazi(iso, d = 'tr') {
  if (!iso) return '';
  const [y, a, g] = iso.split('-').map(Number);
  const yer = { tr: 'tr-TR', en: 'en-GB', ar: 'ar' }[d];
  return new Intl.DateTimeFormat(yer, { day: 'numeric', month: 'long', year: 'numeric', weekday: 'long' }).format(new Date(y, a - 1, g));
}

function mesaj() {
  const T = durum.tur, org = T === 'organizasyon';
  const s = [org ? 'Merhaba O Lavita Lounge, bir organizasyon için teklif almak istiyorum.' : 'Merhaba O Lavita Lounge, rezervasyon yapmak istiyorum.', ''];
  s.push(`Rezervasyon türü: ${TR.tur[T]}`);
  if (org) s.push(`Etkinlik: ${TR.etk[durum.etkinlik]}`);
  if (T === 'mac' && durum.mac.trim()) s.push(`Maç: ${durum.mac.trim()}`);
  s.push(`Tarih: ${durum.tarih ? tarihYazi(durum.tarih) : '…'}`);
  if (!org || durum.saat) s.push(`Saat: ${durum.saat || '…'}`);
  s.push(`${org ? 'Tahmini kişi sayısı' : 'Kişi sayısı'}: ${durum.kisi}`);
  s.push(`Ad soyad: ${durum.ad.trim() || '…'}`);
  if (durum.not.trim()) s.push(`Not: ${durum.not.trim()}`);
  s.push('', org ? 'Detayları ve fiyat teklifini konuşabilir miyiz?' : 'Uygunluk durumunu bildirebilir misiniz? Teşekkürler.');
  return s.join('\n');
}

function kur() {
  D = document.createElement('dialog');
  D.className = 'rez';
  D.setAttribute('aria-labelledby', 'rez-baslik');
  document.body.appendChild(D);
  D.addEventListener('click', (e) => {
    if (e.target === D) kapat();
    const b = e.target.closest('button[data-is]');
    if (!b) return;
    const is = b.dataset.is;
    if (is === 'kapat') kapat();
    else if (is === 'tur') { durum.tur = b.dataset.tur; durum.kisi = TURLER[durum.tur].kisi; durum.saat = ''; ciz(); odakla('#rez-tarih'); }
    else if (is === 'geri') { durum.tur = null; ciz(); D.querySelector('[data-tur]')?.focus(); }
    else if (is === 'eksi' || is === 'arti') {
      durum.kisi = Math.min(200, Math.max(1, durum.kisi + (is === 'arti' ? 1 : -1)));
      $('#rez-kisi', D).value = durum.kisi; onizle();
    } else if (is === 'etkinlik') {
      durum.etkinlik = b.dataset.etk;
      D.querySelectorAll('[data-etk]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      onizle();
    }
  });
  D.addEventListener('input', (e) => {
    const a = e.target;
    if (a.id === 'rez-kisi') { const n = parseInt(a.value, 10); if (n > 0) durum.kisi = Math.min(200, n); }
    else if (a.name in durum) durum[a.name] = a.value;
    a.closest('.rez-alan')?.classList.remove('hatali');
    onizle();
  });
  D.addEventListener('change', (e) => { if (e.target.id === 'rez-kisi') e.target.value = durum.kisi; });
  D.addEventListener('close', () => {
    document.body.classList.remove('kilitli');
    if (location.hash === '#rezervasyon') history.replaceState(null, '', location.pathname + location.search);
  });
  D.addEventListener('submit', (e) => e.preventDefault());
  D.addEventListener('click', (e) => {
    const a = e.target.closest('a.rez-gonder');
    if (!a) return;
    const eksik = denetle();
    if (eksik) { e.preventDefault(); return; }
    a.href = `https://wa.me/${WA_NO}?text=${encodeURIComponent(mesaj())}`;
  });
  // dil değişince yeniden çiz
  new MutationObserver(() => { if (D.open) ciz(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
}

function denetle() {
  const M = m(), org = durum.tur === 'organizasyon';
  const sorun = [];
  if (!durum.tarih) sorun.push(['#rez-tarih', M.eksik.tarih]);
  else if (durum.tarih < bugunISO()) sorun.push(['#rez-tarih', M.eksik.gecmis]);
  if (!org && !durum.saat) sorun.push(['#rez-saat', M.eksik.saat]);
  if (!durum.ad.trim()) sorun.push(['#rez-ad', M.eksik.ad]);
  D.querySelectorAll('.rez-alan').forEach((x) => { x.classList.remove('hatali'); const h = x.querySelector('.rez-hata'); if (h) h.textContent = ''; });
  for (const [sec, yazi] of sorun) {
    const alan = $(sec, D).closest('.rez-alan');
    alan.classList.add('hatali');
    alan.querySelector('.rez-hata').textContent = yazi;
  }
  if (sorun.length) $(sorun[0][0], D).focus();
  return sorun.length > 0;
}

function odakla(sec) { requestAnimationFrame(() => $(sec, D)?.focus({ preventScroll: true })); }

function ciz() {
  const M = m(), T = durum.tur;
  const ust = `
    <header class="rez-ust">
      <p class="rez-etiket">${ikon('i-takvim')}<span>${M.baslik}</span></p>
      <button type="button" class="rez-kapat" data-is="kapat" aria-label="${M.kapat}">${ikon('i-kapat')}</button>
    </header>`;
  if (!T) {
    D.innerHTML = `<div class="rez-ic">${ust}
      <h2 id="rez-baslik" class="rez-baslik">${M.turSor}</h2>
      <div class="rez-turler">
        ${Object.keys(TURLER).map((k) => `
          <button type="button" class="rez-tur" data-is="tur" data-tur="${k}">
            <span class="rez-tur-ikon">${ikon(TURLER[k].ikon)}</span>
            <span class="rez-tur-ad">${M.tur[k]}</span>
            <span class="rez-tur-alt">${M.turAlt[k]}</span>
          </button>`).join('')}
      </div></div>`;
    return;
  }
  const org = T === 'organizasyon', B = TURLER[T];
  const saatSec = saatler(T).map((s) => `<option value="${s}"${s === durum.saat ? ' selected' : ''}>${s}</option>`).join('');
  D.innerHTML = `<div class="rez-ic">${ust}
    <div class="rez-secili">
      <span class="rez-tur-ikon">${ikon(B.ikon)}</span>
      <h2 id="rez-baslik" class="rez-baslik">${M.tur[T]}</h2>
      <button type="button" class="rez-degistir" data-is="geri">${M.degistir}</button>
    </div>
    <form class="rez-form" novalidate>
      ${org ? `<fieldset class="rez-alan rez-genis"><legend>${M.etkinlik}</legend><div class="rez-cipler">
        ${ETKINLIKLER.map((k) => `<button type="button" class="rez-cip" data-is="etkinlik" data-etk="${k}" aria-pressed="${k === durum.etkinlik}">${M.etk[k]}</button>`).join('')}
      </div></fieldset>` : ''}
      <div class="rez-alan"><label for="rez-tarih">${M.tarih}</label>
        <input id="rez-tarih" name="tarih" type="date" min="${bugunISO()}" value="${durum.tarih}" required><span class="rez-hata" aria-live="polite"></span></div>
      <div class="rez-alan"><label for="rez-saat">${M.saat}</label>
        <select id="rez-saat" name="saat"${org ? '' : ' required'}><option value="">${org ? M.saatFark : M.saatSec}</option>${saatSec}</select><span class="rez-hata" aria-live="polite"></span></div>
      <div class="rez-alan"><label for="rez-kisi">${org ? M.kisiTahmini : M.kisi}</label>
        <div class="rez-sayac">
          <button type="button" data-is="eksi" aria-label="${M.azalt}">−</button>
          <input id="rez-kisi" type="number" inputmode="numeric" min="1" max="200" value="${durum.kisi}">
          <button type="button" data-is="arti" aria-label="${M.arttir}">+</button>
        </div></div>
      <div class="rez-alan"><label for="rez-ad">${M.ad}</label>
        <input id="rez-ad" name="ad" type="text" autocomplete="name" placeholder="${M.adYer}" value="${kac(durum.ad)}" required><span class="rez-hata" aria-live="polite"></span></div>
      ${T === 'mac' ? `<div class="rez-alan rez-genis"><label for="rez-mac">${M.mac}</label>
        <input id="rez-mac" name="mac" type="text" placeholder="${M.macYer}" value="${kac(durum.mac)}"></div>` : ''}
      <div class="rez-alan rez-genis"><label for="rez-not">${M.not}</label>
        <textarea id="rez-not" name="not" rows="2" placeholder="${M.notYer}">${kac(durum.not)}</textarea></div>
    </form>
    <section class="rez-onizleme" aria-label="${M.onizleme}">
      <p class="rez-onizleme-baslik">${ikon('i-wa')}<span>${M.onizleme}</span></p>
      <pre class="rez-mesaj" dir="ltr" lang="tr"></pre>
    </section>
    <div class="rez-alt">
      <a class="dugme koyu rez-gonder" href="https://wa.me/${WA_NO}" target="_blank" rel="noopener">${ikon('i-wa')}<span>${M.gonder}</span></a>
      <p class="rez-bilgi">${M.bilgi}</p>
    </div></div>`;
  onizle();
}

function onizle() {
  const p = $('.rez-mesaj', D);
  if (p) p.textContent = mesaj();
  const a = $('.rez-gonder', D);
  if (a) a.href = `https://wa.me/${WA_NO}?text=${encodeURIComponent(mesaj())}`;
}

export function rezervasyonAc() {
  if (!D) kur();
  if (D.open) return;
  durum.tur = null;   // her açılışta tür seçimiyle başla; yazılan ad/tarih kalır
  ciz();
  D.showModal();
  document.body.classList.add('kilitli');
  if (location.hash !== '#rezervasyon') history.replaceState(history.state, '', '#rezervasyon');
  D.querySelector('.rez-tur, #rez-tarih')?.focus({ preventScroll: true });
}
function kapat() { D?.close(); }

document.addEventListener('click', (e) => {
  const a = e.target.closest('a[data-rez], a[href="#rezervasyon"]');
  if (!a || e.defaultPrevented) return;
  e.preventDefault();
  rezervasyonAc();
});
function adrestenAc() { if (location.hash === '#rezervasyon') rezervasyonAc(); }
window.addEventListener('hashchange', adrestenAc);
adrestenAc();
