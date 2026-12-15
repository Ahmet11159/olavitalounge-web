// O Lavita Lounge · 3D tatlı tarifleri
// Her tatlı, kodla kurulan temiz bir 3D model: taban biçimi + alttan üste katman yığını + süsler.
// Ölçüler santimetre. Ürün kartı olan 10 tatlının (araclar/tatli-icindekiler.json) katmanları
// karttaki içindekilerle adlandırıldı; fotoğrafta görünen süsler (fıstık, sos, talaş…) ayrıca durur.
// Kartı olmayan tatlıların katmanları fotoğraftan tahmin edildi (mutfak onaylayınca düzeltilir).
//
// taban: ['dilim', yarıçap, açı°] | ['daire', r] | ['dikdortgen', en, derinlik, köşe] |
//        ['stadyum', en, derinlik] | ['kalp', boy]
// kap (isteğe bağlı, yalnız bütün görünümde): { tip: 'kare-bardak'|'kadeh'|'guvec'|'kase'|'kova', ... }
// tanim: katman tanımları (patlamada her biri bir kez görünür)
//   doku: sunger | krema | cikolata | kirinti | toz | jole | kadayif | cheesecake | yanik | brownie |
//         waffle | muhallebi | karamel
//   tip: katman (varsayılan) | kabuk (öncekileri saran kaplama) | serpme (yalnız süs) | tablet | waffle | halka
//   ic: biçimi içeri (-) / dışarı (+) kaydırır (cm)
//   susler: katmanın üstüne yerleşen parçalar
// yigin: alttan üste [tanım, kalınlık] ya da tekrar(n, ...) ya da ['tanım'] (serpme)

const ad = (tr, en, ar) => ({ tr, en, ar });
const tekrar = (n, ...ogeler) => Array.from({ length: n }, () => ogeler).flat();

const FISTIK = ['#9bb54a', '#7d9a35', '#b5c66b', '#6c8a2c', '#c7c98a'];
const FINDIK = ['#b7864c', '#9a6a36', '#d2a46a', '#7d5228'];
const YER_FISTIGI = ['#d8b27a', '#c99a5c', '#e6c894', '#b98647'];
const SEKER = ['#e94b5b', '#f4c23d', '#3fb0e0', '#7ac74f', '#f18ac2', '#ffffff', '#f08a24'];

export const TARIFLER = {
  'cikolata-marlenka': {
    taban: ['dilim', 10, 36],
    tanim: {
      kek: { ad: ad('Kakaolu ballı kek', 'Cocoa honey sponge', 'كعكة العسل بالكاكاو'), doku: 'sunger', renk: '#4b2d1e' },
      krema: { ad: ad('Kremalı dolgu', 'Cream filling', 'حشوة الكريمة'), doku: 'krema', renk: '#ecdfcf', ic: -0.05 },
      kaplama: { ad: ad('Çikolata kaplama', 'Chocolate glaze', 'طبقة الشوكولاتة'), doku: 'cikolata', renk: '#3b2215' },
      ust: {
        ad: ad('Fındık ve kek kırıntısı', 'Hazelnut and sponge crumbs', 'فتات البندق والكعك'), tip: 'serpme',
        susler: [
          { tip: 'kirik', renk: FINDIK, adet: 150, boy: [0.3, 0.6], kenar: 0.35 },
          { tip: 'kirik', renk: ['#4a2c1e', '#3a2216', '#5c3a26'], adet: 120, boy: [0.18, 0.34], kenar: 0.3 },
        ],
      },
    },
    yigin: [['kek', 0.55], ...tekrar(4, ['krema', 0.62], ['kek', 0.34]), ['kaplama', 0.42], ['ust']],
  },

  'krokanli-pasta': {
    // sitede "Çikolatalı Pasta" (kullanıcı, 14 Aralık); anahtar fotoğrafın dosya adı olduğu için eski kaldı
    taban: ['daire', 5.4],
    tanim: {
      kek: { ad: ad('Mons kek', 'Mons cake', 'كعكة مونس'), doku: 'sunger', renk: '#3b2519', ic: -0.3 },
      ganaj: {
        ad: ad('Ganaj, parça çikolata', 'Ganache with chocolate chunks', 'غاناش مع قطع الشوكولاتة'), doku: 'cikolata', renk: '#4e2c1b', ic: -0.3,
        mat: { clearcoat: 0.3, clearcoatRoughness: 0.45, roughness: 0.55 },
      },
      kaplama: { ad: ad('Çikolata kaplaması', 'Chocolate coating', 'طبقة الشوكولاتة'), doku: 'cikolata', renk: '#3f2316', tip: 'kabuk', kapsar: 2, kalinlik: 0.3 },
    },
    yigin: [['kek', 1.8], ['ganaj', 1.5], ['kaplama']],
  },

  'lotuslu-pasta': {
    taban: ['daire', 5.0],
    tanim: {
      kek: { ad: ad('Mons kek', 'Mons cake', 'كعكة مونس'), doku: 'sunger', renk: '#3b2519', ic: -0.28 },
      krema: { ad: ad('Prenses ve lotus krema', 'Princess and Lotus cream', 'كريمة البرنسيس واللوتس'), doku: 'krema', renk: '#dcb184', ic: -0.28 },
      kaplama: { ad: ad('Lotus krema kaplama', 'Lotus cream coating', 'طبقة كريمة اللوتس'), doku: 'karamel', renk: '#b8722f', tip: 'kabuk', kapsar: 2, kalinlik: 0.28, mat: { clearcoat: 0.45, clearcoatRoughness: 0.3, roughness: 0.6 } },
      biskuvi: {
        ad: ad('Lotus bisküvi', 'Lotus biscuit', 'بسكويت اللوتس'), tip: 'serpme',
        susler: [{ tip: 'lotus', boy: [6.2, 3.0], yer: [[0.5, -0.7]], aci: 0.42 }],
      },
    },
    yigin: [['kek', 1.6], ['krema', 1.9], ['kaplama'], ['biskuvi']],
  },

  marlenka: {
    taban: ['dilim', 10.5, 38],
    tanim: {
      kek: { ad: ad('Ballı kek', 'Honey sponge', 'كعكة العسل'), doku: 'sunger', renk: '#cf9d55' },
      krema: { ad: ad('Prenses kreması', 'Princess cream', 'كريمة البرنسيس'), doku: 'krema', renk: '#efdfc0', ic: -0.05 },
      ust: {
        ad: ad('Ceviz ve çikolata', 'Walnut and chocolate', 'جوز وشوكولاتة'), tip: 'serpme',
        susler: [
          { tip: 'kirik', renk: ['#d9b27a', '#c29455', '#e8cd9c', '#a8773d'], adet: 170, boy: [0.16, 0.34], kenar: 0.3 },
          { tip: 'ag', renk: '#6a3a1e', kalinlik: 0.07, aralik: 1.3, kenar: 0.5 },
        ],
      },
    },
    yigin: [['kek', 0.42], ...tekrar(4, ['krema', 0.5], ['kek', 0.42]), ['krema', 0.22], ['ust']],
  },

  'cilekli-cheesecake': {
    taban: ['dikdortgen', 8.5, 7, 0.5],
    tanim: {
      biskuvi: { ad: ad('Bisküvi taban', 'Biscuit base', 'قاعدة البسكويت'), doku: 'kirinti', renk: '#b98a54' },
      cheesecake: { ad: ad('Cheesecake kreması', 'Cheesecake filling', 'حشوة التشيز كيك'), doku: 'cheesecake', renk: '#f2e2b8' },
      sos: { ad: ad('Çilek sos', 'Strawberry sauce', 'صلصة الفراولة'), doku: 'jole', renk: '#b3132a' },
      cilek: {
        ad: ad('Taze çilek', 'Fresh strawberries', 'فراولة طازجة'), tip: 'serpme',
        susler: [
          { tip: 'cilek-yarim', adet: 9, boy: [1.5, 1.9], kenar: 1.0 },
          { tip: 'cizgi', renk: '#f4efe6', adet: 6, kalinlik: 0.06, yukseklik: 1.2, kenar: 0.6 },
        ],
      },
    },
    yigin: [['biskuvi', 0.9], ['cheesecake', 3.6], ['sos', 0.3], ['cilek']],
  },

  'dubai-cikolatasi': {
    taban: ['dikdortgen', 13, 6.6, 0.35],
    tanim: {
      alt: { ad: ad('Sütlü çikolata alt kabuk', 'Milk chocolate base shell', 'القشرة السفلية من شوكولاتة الحليب'), doku: 'cikolata', renk: '#6e4127' },
      dolgu: { ad: ad('Fıstıklı kadayıf dolgu', 'Pistachio kadayif filling', 'حشوة الكنافة بالفستق'), doku: 'kadayif', renk: '#a3b04a', ic: -0.12 },
      ust: { ad: ad('Sütlü çikolata tablet', 'Milk chocolate top shell', 'لوح شوكولاتة الحليب'), doku: 'cikolata', renk: '#6e4127', tip: 'tablet', bolme: [4, 2] },
    },
    yigin: [['alt', 0.4], ['dolgu', 1.05], ['ust', 0.6]],
  },

  'dubai-magnolya': {
    taban: ['dikdortgen', 6.2, 6.2, 0.55],
    kap: { tip: 'kare-bardak', en: 7, boy: 8.4 },
    tanim: {
      sos: { ad: ad('Profiterol sos', 'Profiterole sauce', 'صلصة البروفيترول'), doku: 'cikolata', renk: '#3a2014' },
      kek: { ad: ad('Mons kek', 'Mons cake', 'كعكة مونس'), doku: 'kirinti', renk: '#3b2519' },
      fistik: { ad: ad('Fıstık ezmesi', 'Pistachio paste', 'معجون الفستق'), doku: 'krema', renk: '#b3bb63' },
      krema: { ad: ad('Magnolia kreması', 'Magnolia cream', 'كريمة الماغنوليا'), doku: 'krema', renk: '#f1e8d6' },
      cikolata: { ad: ad('Çikolata', 'Chocolate', 'شوكولاتة'), doku: 'cikolata', renk: '#6e4127' },
      ust: {
        ad: ad('Fıstık', 'Pistachio', 'فستق'), tip: 'serpme',
        susler: [{ tip: 'kirik', renk: FISTIK, adet: 220, boy: [0.14, 0.3], kenar: 0.15 }],
      },
    },
    yigin: [['sos', 0.7], ['kek', 1.3], ['fistik', 1.2], ['krema', 1.9], ['cikolata', 0.9], ['ust']],
  },

  'dubai-prenses': {
    taban: ['dikdortgen', 11, 6.2, 2.4],
    tanim: {
      krema: { ad: ad('Prenses krema', 'Princess cream', 'كريمة البرنسيس'), doku: 'krema', renk: '#f3ebdb', ic: -0.15 },
      dolgu: { ad: ad('Dubai harcı', 'Dubai filling', 'حشوة دبي'), doku: 'kadayif', renk: '#a7b350', ic: -0.05 },
      kaplama: { ad: ad('Çikolata', 'Chocolate', 'شوكولاتة'), doku: 'cikolata', renk: '#7a4a2c', tip: 'kabuk', kapsar: 2, kalinlik: 0.32 },
      fistik: {
        ad: ad('Fıstık', 'Pistachio', 'فستق'), tip: 'serpme',
        susler: [{ tip: 'kirik', renk: FISTIK, adet: 320, boy: [0.16, 0.36], kenar: 0.4 }],
      },
    },
    yigin: [['krema', 1.9], ['dolgu', 1.3], ['kaplama'], ['fistik']],
  },

  'firin-sutlac': {
    taban: ['daire', 4.4],
    kap: { tip: 'guvec', ust: 4.75, alt: 3.45, boy: 3.9 },
    tanim: {
      // güveç sütlacın katmanında durur: sütlaç kendi kabında görünür
      sutlac: { ad: ad('Sütlaç (süt, pirinç, şeker)', 'Rice pudding (milk, rice, sugar)', 'أرز بالحليب (حليب، أرز، سكر)'), doku: 'pirinc', renk: '#f3e8d2', kapla: true,
        yanik: { renk: '#efdcb4', renk2: '#8a4518' } },
      findik: {
        ad: ad('Fındık kırığı', 'Crushed hazelnuts', 'بندق مجروش'), tip: 'serpme',
        susler: [{ tip: 'kirik', renk: ['#e2c08a', '#cfa66a', '#f0d6a6', '#b98a4f', '#d9b27a'], adet: 240, boy: [0.14, 0.4], merkez: 2.0, yigin: 0.9 }],
      },
    },
    yigin: [['sutlac', 3.45], ['findik']],
  },

  'frambuaz-pasta': {
    taban: ['daire', 4.2],
    tanim: {
      kek: { ad: ad('Red Velvet keki', 'Red velvet cake', 'كعكة ريد فيلفيت'), doku: 'sunger', renk: '#8e1a2b', ic: -0.25 },
      mus: { ad: ad('Frambuazlı ganaj', 'Raspberry ganache', 'غاناش التوت'), doku: 'krema', renk: '#ec9fb1', ic: -0.25 },
      glaze: { ad: ad('Frambuazlı çikolata kaplama', 'Raspberry chocolate glaze', 'طلاء الشوكولاتة بالتوت'), doku: 'jole', renk: '#c21a4d', tip: 'kabuk', kapsar: 2, kalinlik: 0.25 },
      kirinti: {
        ad: ad('Frambuaz', 'Raspberry', 'توت العليق'), tip: 'serpme',
        susler: [{ tip: 'kirik', renk: ['#a3123c', '#c72a55', '#7e0f2e', '#e0597a'], adet: 160, boy: [0.14, 0.3], merkez: 2.4 }],
      },
    },
    yigin: [['kek', 0.8], ['mus', 2.6], ['glaze'], ['kirinti']],
  },

  'kova-waflle': {
    taban: ['daire', 5.4],
    // kraft kağıt kova (fotoğraftaki gibi); waffle katmanında görünür
    kap: { tip: 'kova', ust: 5.6, alt: 4.4, boy: 5.2, malz: 'kraft', renk: '#a06d45' },
    bosluk: 2.3,   // sosları ayrı ayrı görmek için katmanlar daha aralıklı
    tanim: {
      waffle: {
        ad: ad('Waffle parçaları', 'Waffle pieces', 'قطع الوافل'), tip: 'serpme', kapla: true,
        susler: [{ tip: 'waffle-parca', adet: 44, boy: [2.0, 2.5], yigin: 1.4 }],
      },
      sutlu: {
        ad: ad('Sütlü çikolata', 'Milk chocolate', 'شوكولاتة الحليب'), tip: 'serpme',
        susler: [{ tip: 'ortu', renk: '#5a321d', kalinlik: 0.28, merkez: 5.3, damla: 7, damlaBoy: 1.2 }],
      },
      cilek: {
        ad: ad('Taze çilek', 'Fresh strawberries', 'فراولة طازجة'), tip: 'serpme',
        susler: [{ tip: 'cilek-yarim', adet: 6, boy: [2.4, 2.9], merkez: 3.4, gom: 0.25 }],
      },
      beyaz: {
        ad: ad('Beyaz çikolata sos', 'White chocolate sauce', 'صلصة الشوكولاتة البيضاء'), tip: 'serpme',
        susler: [{ tip: 'cizgi', renk: '#f5eedf', adet: 7, kalinlik: 0.2, yukseklik: 2.2, merkez: 4.9, aci: 0.5 },
          { tip: 'cizgi', renk: '#f5eedf', adet: 5, kalinlik: 0.17, yukseklik: 2.6, merkez: 4.6, aci: 2.1 }],
      },
      seker: {
        ad: ad('Renkli şeker ve fıstık', 'Sprinkles and pistachio', 'حلوى ملونة وفستق'), tip: 'serpme',
        susler: [{ tip: 'seker', renk: SEKER, adet: 300, boy: [0.38, 0.52], merkez: 4.6 },
          { tip: 'kirik', renk: FISTIK, adet: 220, boy: [0.16, 0.32], merkez: 3.2, yigin: 0.4 }],
      },
    },
    yigin: [['waffle'], ['sutlu'], ['cilek'], ['beyaz'], ['seker']],
  },

  magnolya: {
    taban: ['daire', 4.6],
    kap: { tip: 'kadeh', ust: 4.6, alt: 2.2, boy: 5.6, ayak: 5.0 },
    tanim: {
      biskuvi: { ad: ad('Burçak bisküvi', 'Burçak biscuit', 'بسكويت بورتشاك'), doku: 'kirinti', renk: '#c9a268' },
      krema: { ad: ad('Magnolia kreması', 'Magnolia cream', 'كريمة الماغنوليا'), doku: 'krema', renk: '#f4ead2' },
      dilim: {
        ad: ad('Çilek dilimleri', 'Strawberry slices', 'شرائح الفراولة'), tip: 'serpme',
        susler: [{ tip: 'cilek-dilim', adet: 9, boy: [1.4, 1.7], halka: 0.86 }],
      },
      ust: {
        ad: ad('Taze çilek ve gofret', 'Fresh strawberries and wafer roll', 'فراولة طازجة ورقاقة ويفر'), tip: 'serpme',
        susler: [{ tip: 'cilek', adet: 2, boy: [2.6, 2.8], yer: [[0.6, 0.3], [-0.9, -0.5]] },
          { tip: 'gofret', boy: [7.5, 7.5], yer: [[-2.0, 0.9]] }],
      },
    },
    yigin: [['biskuvi', 0.7], ['krema', 1.6], ['dilim'], ['krema', 1.6], ['biskuvi', 0.45], ['ust']],
  },

  'meyve-tabagi': {
    taban: ['daire', 8],
    tanim: {
      halka: {
        ad: ad('Kivi, elma ve kavun', 'Kiwi, apple and melon', 'كيوي وتفاح وشمام'), tip: 'serpme',
        susler: [{ tip: 'meyve-halka', boy: [7, 7] }],
      },
      ananas: {
        ad: ad('Ananas', 'Pineapple', 'أناناس'), tip: 'serpme',
        susler: [{ tip: 'ananas', boy: [7.5, 7.5] }],
      },
      tac: {
        ad: ad('Ananas tacı', 'Pineapple crown', 'تاج الأناناس'), tip: 'serpme',
        susler: [{ tip: 'tac', boy: [7, 7] }],
      },
      cilek: {
        ad: ad('Taze çilek', 'Fresh strawberries', 'فراولة طازجة'), tip: 'serpme',
        susler: [{ tip: 'cilek', adet: 7, boy: [2.2, 2.6], halka: 3.75, yatik: true }],
      },
    },
    yigin: [['halka'], ['ananas'], ['cilek'], ['tac']],
  },

  'olavita-browni': {
    taban: ['dikdortgen', 11, 7.4, 0.5],
    tanim: {
      browni: { ad: ad('Islak browni', 'Fudgy brownie', 'براوني رطب'), doku: 'brownie', renk: '#3f2519' },
      santi: {
        ad: ad('Krem şanti', 'Whipped cream', 'كريمة مخفوقة'), tip: 'serpme',
        susler: [{ tip: 'tepe', renk: '#f7f2e8', boy: [2.0, 2.0], izgara: [4, 2], kenar: 1.35 }],
      },
      cilek: {
        ad: ad('Taze çilek', 'Fresh strawberries', 'فراولة طازجة'), tip: 'serpme',
        susler: [{ tip: 'cilek-yarim', adet: 6, boy: [1.6, 1.9], kenar: 1.4 }],
      },
      sos: {
        ad: ad('Sütlü çikolata sos', 'Milk chocolate sauce', 'صلصة شوكولاتة بالحليب'), tip: 'serpme',
        susler: [{ tip: 'cizgi', renk: '#7a4a2c', adet: 7, kalinlik: 0.16, yukseklik: 1.6, kenar: 0.8 }],
      },
    },
    yigin: [['browni', 1.7], ['santi'], ['cilek'], ['sos']],
  },

  profiterol: {
    taban: ['daire', 5.4],
    kap: { tip: 'kase', ust: 5.6, alt: 3.2, boy: 4.4 },
    tanim: {
      toplar: {
        ad: ad('Pataşu ve pişirme krema', 'Choux and cooked cream', 'عجينة الشو والكريمة المطبوخة'), tip: 'serpme',
        susler: [{ tip: 'top', renk: '#c98f52', adet: 7, boy: [2.4, 2.8], merkez: 3.3, gom: 0.1, sapka: false }],
      },
      sos: {
        ad: ad('Profiterol sos', 'Profiterole sauce', 'صلصة البروفيترول'), tip: 'serpme',
        susler: [{ tip: 'ortu', renk: '#3a2014', kalinlik: 0.34, merkez: 3.9, damla: 6, damlaBoy: 1.0 }],
      },
      talas: {
        ad: ad('Talaş çikolata', 'Chocolate shavings', 'رقائق الشوكولاتة'), tip: 'serpme',
        susler: [{ tip: 'talas', renk: ['#6e4430', '#8a5a3e', '#5a3524'], adet: 70, boy: [0.9, 1.5], merkez: 3.6 }],
      },
      fistik: {
        ad: ad('Fıstık', 'Pistachio', 'فستق'), tip: 'serpme',
        susler: [{ tip: 'kirik', renk: FISTIK, adet: 110, boy: [0.14, 0.3], merkez: 1.5, yigin: 0.5 }],
      },
    },
    yigin: [['toplar'], ['sos'], ['talas'], ['fistik']],
  },

  'red-velvet': {
    taban: ['kalp', 9.5],
    tanim: {
      sos: { ad: ad('Profiterol sos', 'Profiterole sauce', 'صلصة البروفيترول'), doku: 'cikolata', renk: '#3a2014', ic: -0.1 },
      kek: { ad: ad('Red Velvet kek', 'Red velvet cake', 'كعكة ريد فيلفيت'), doku: 'sunger', renk: '#8e1a2b' },
      krema: { ad: ad('Magnolia kreması', 'Magnolia cream', 'كريمة الماغنوليا'), doku: 'krema', renk: '#f6f0e6' },
      // üstteki kek fotoğraftaki gibi ufalanmış; ayrı tanım ki katman listesinde ikinci kez görünsün
      kek2: { ad: ad('Red Velvet kek', 'Red velvet cake', 'كعكة ريد فيلفيت'), doku: 'kirinti', renk: '#a8203a' },
      fistik: {
        ad: ad('Fıstık', 'Pistachio', 'فستق'), tip: 'serpme',
        susler: [{ tip: 'kirik', renk: FISTIK, adet: 70, boy: [0.14, 0.28], merkez: 0.9, yigin: 0.3, merkezX: 0, merkezZ: 0.6 }],
      },
    },
    yigin: [['sos', 0.25], ['kek', 1.2], ['krema', 1.9], ['kek2', 0.6], ['fistik']],
  },

  'san-sebastian': {
    taban: ['dilim', 11, 34],
    tanim: {
      cheesecake: { ad: ad('Beyaz peynir, yumurta ve krema', 'White cheese, egg and cream', 'جبنة بيضاء وبيض وكريمة'), doku: 'cheesecake', renk: '#f3dfac' },
      yanik: { ad: ad('Karamelize kabuk', 'Caramelised top', 'القشرة المكرملة'), doku: 'yanik', renk: '#5a3218', renk2: '#a8662c' },
      sos: { ad: ad('Sütlü çikolata sos', 'Milk chocolate sauce', 'صلصة شوكولاتة بالحليب'), doku: 'cikolata', renk: '#7a4a2c', ic: -0.45 },
      fistik: {
        ad: ad('Antep fıstığı', 'Pistachio', 'فستق حلبي'), tip: 'serpme',
        susler: [{ tip: 'kirik', renk: FISTIK, adet: 140, boy: [0.14, 0.3], kenar: 0.9 }],
      },
    },
    yigin: [['cheesecake', 4.4], ['yanik', 0.4], ['sos', 0.2], ['fistik']],
  },

  snickers: {
    taban: ['daire', 4.0],
    tanim: {
      taban: { ad: ad('Kakaolu kek taban', 'Cocoa sponge base', 'قاعدة كعكة الكاكاو'), doku: 'brownie', renk: '#4a2c1e' },
      karamel: { ad: ad('Karamel', 'Caramel', 'كراميل'), doku: 'karamel', renk: '#b8742e', ic: -0.35 },
      mus: { ad: ad('Fıstık ezmeli mus', 'Peanut butter mousse', 'موس زبدة الفول السوداني'), doku: 'krema', renk: '#d9b88a', tip: 'kubbe', ic: -0.35 },
      kaplama: {
        ad: ad('Sütlü çikolata ve yer fıstığı kaplama', 'Milk chocolate and peanut coating', 'غلاف شوكولاتة الحليب والفول السوداني'),
        doku: 'cikolata', renk: '#8a5636', tip: 'kubbe-kabuk', kapsar: 2, kalinlik: 0.22,
        susler: [{ tip: 'kirik', renk: ['#7a4a2c', '#8f5a35', '#a26a42'], adet: 260, boy: [0.3, 0.55], kubbe: true }],
      },
      fistik: {
        ad: ad('Yer fıstığı', 'Peanuts', 'فول سوداني'), tip: 'serpme',
        susler: [{ tip: 'kirik', renk: YER_FISTIGI, adet: 120, boy: [0.35, 0.6], halka: 4.25, yigin: 0.5, alttan: true }],
      },
    },
    yigin: [['fistik'], ['taban', 0.7], ['karamel', 0.5], ['mus', 2.4], ['kaplama']],
  },

  sufle: {
    taban: ['dikdortgen', 6.6, 6.6, 0.7],
    tanim: {
      kek: { ad: ad('Akışkan çikolatalı sufle', 'Molten chocolate soufflé', 'سوفليه الشوكولاتة السائلة'), doku: 'brownie', renk: '#3b2116' },
      santi: { ad: ad('Krem şanti', 'Whipped cream', 'كريمة مخفوقة'), doku: 'krema', renk: '#f6f1e7', ic: -0.15 },
      serit: {
        ad: ad('Çikolata şeritleri', 'Chocolate drizzle', 'خيوط الشوكولاتة'), tip: 'serpme',
        susler: [{ tip: 'cizgi', renk: '#5a3320', adet: 6, kalinlik: 0.12, yukseklik: 0.3, kenar: 0.4, duz: true }],
      },
      frambuaz: {
        ad: ad('Frambuaz', 'Raspberries', 'توت العليق'), tip: 'serpme',
        susler: [{ tip: 'ahududu', adet: 3, boy: [1.5, 1.7], yer: [[-1.8, 1.6], [1.7, 1.5], [0.2, -1.9]] }],
      },
    },
    yigin: [['kek', 3.2], ['santi', 1.3], ['serit'], ['frambuaz']],
  },

  'tahinli-muhallebi': {
    taban: ['daire', 4.5],
    kap: { tip: 'kupa', ust: 4.5, alt: 2.75, boy: 4.6, ayak: 1.3, ayakR: 2.5 },
    tanim: {
      // cam kase muhallebinin katmanında durur: muhallebi kendi kabında görünür
      muhallebi: { ad: ad('Süt ve labneli muhallebi', 'Milk and labneh pudding', 'مهلبية الحليب واللبنة'), doku: 'muhallebi', renk: '#f4efe4', kapla: true },
      tahin: { ad: ad('Tahin', 'Tahini', 'طحينة'), doku: 'krema', renk: '#a8824f' },
      ceviz: {
        ad: ad('Ceviz', 'Walnuts', 'جوز'), tip: 'serpme',
        susler: [{ tip: 'kirik', renk: ['#d4b07a', '#b88e57', '#e6caa0', '#8f6237', '#a87a45'], adet: 110, boy: [0.22, 0.62], merkez: 2.3, yigin: 0.55 }],
      },
    },
    yigin: [['muhallebi', 3.75], ['tahin', 0.6], ['ceviz']],
  },

  tiramisu: {
    taban: ['stadyum', 11, 5.4],
    tanim: {
      krema: { ad: ad('Labne ve beyaz çikolatalı krema', 'Labneh and white chocolate cream', 'كريمة اللبنة والشوكولاتة البيضاء'), doku: 'krema', renk: '#f1e6cc' },
      kedidili: { ad: ad('Kahveli kedi dili', 'Coffee-soaked ladyfingers', 'أصابع السيدة بالقهوة'), doku: 'sunger', renk: '#8a6040', ic: -0.12 },
      kakao: { ad: ad('Kakao', 'Cocoa powder', 'مسحوق الكاكاو'), doku: 'toz', renk: '#5b3522' },
    },
    yigin: [['kedidili', 1.0], ['krema', 1.4], ['kedidili', 0.45], ['krema', 1.3], ['kakao', 0.14]],
  },

  waffle: {
    taban: ['dikdortgen', 14, 9.5, 0.9],
    tanim: {
      waffle: { ad: ad('Çıtır waffle', 'Crispy waffle', 'وافل مقرمش'), doku: 'waffle', renk: '#d49a50', tip: 'waffle' },
      sos: {
        ad: ad('Çikolata sos', 'Chocolate sauce', 'صلصة الشوكولاتة'), tip: 'serpme',
        susler: [{ tip: 'ag', renk: '#4a2a1a', kalinlik: 0.16, aralik: 1.25, kenar: 0.7 }],
      },
      meyve: {
        ad: ad('Muz, çilek ve kivi', 'Banana, strawberry and kiwi', 'موز وفراولة وكيوي'), tip: 'serpme',
        susler: [{ tip: 'muz', adet: 7, boy: [2.2, 2.4], kenar: 1.6 },
          { tip: 'kivi', adet: 4, boy: [2.4, 2.6], kenar: 1.7 },
          { tip: 'cilek-yarim', adet: 6, boy: [1.6, 1.9], kenar: 1.5 }],
      },
      ust: {
        ad: ad('Beyaz çikolata ve fıstık', 'White chocolate and pistachio', 'شوكولاتة بيضاء وفستق'), tip: 'serpme',
        susler: [{ tip: 'damla', renk: ['#f5efe2', '#efe6d4'], adet: 40, boy: [0.45, 0.6], kenar: 1.0 },
          { tip: 'kirik', renk: FISTIK, adet: 90, boy: [0.14, 0.28], kenar: 1.0 }],
      },
    },
    yigin: [['waffle', 1.8], ['sos'], ['meyve'], ['ust']],
  },
};

/** Patlamada görünen katmanlar (her tanım bir kez), üstten alta, adetleriyle. */
export function katmanListesi(anahtar) {
  const t = TARIFLER[anahtar];
  if (!t) return [];
  const sira = [];
  const adet = {};
  for (const [k] of t.yigin) {
    if (!(k in adet)) { adet[k] = 0; sira.push(k); }
    adet[k]++;
  }
  return sira.reverse().map((k) => ({ k, ad: t.tanim[k].ad, adet: adet[k] }));
}
