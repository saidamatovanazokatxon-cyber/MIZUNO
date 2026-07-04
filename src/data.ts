import { Product } from './types';

export const MIZUNO_PRODUCTS: Product[] = [
  {
    id: 'mizuno-wave-rider-27',
    name: 'Mizuno Wave Rider 27',
    category: 'running',
    price: 1850000,
    description: 'Mizuno-ning eng mashhur va ishonchli professional yugurish poyabzali. Yumshoqlik va barqarorlikning mukammal uyg\'unligi bo\'lib, uzoq masofalarga yugurish uchun maxsus mo\'ljallangan. Yangilangan nafas oluvchi mesh ustki qismi oyoqni qisib qo\'ymaydi va maksimal qulaylik beradi.',
    features: [
      'Mizuno Wave Plate barqarorlik va qaytariluvchi energiya beradi',
      'Mizuno Enerzy Foam o\'rta daxshatli yumshoqlik ta\'minlaydi',
      'SmoothRide texnologiyasi yugurish davomida ravon o\'tishni beradi',
      'Durable X10 uglerodli rezina taglik uzoq umr ko\'rishni ta\'minlaydi'
    ],
    image: '/src/assets/images/mizuno_running_1782996236582.jpg',
    sizes: [40, 41, 42, 43, 44, 45],
    colors: ['Moviy-To\'q sariq', 'Qora-Kumush', 'Oq-Ko\'k'],
    rating: 4.8,
    reviewsCount: 142,
    inStock: true
  },
  {
    id: 'mizuno-wave-momentum-3',
    name: 'Mizuno Wave Momentum 3',
    category: 'volleyball',
    price: 2150000,
    description: 'Professional voleybolchilar uchun maxsus yaratilgan premium poyabzal. Sakrash paytida yuqori darajadagi amortizatsiya va yon harakatlarda misli ko\'rilmagan barqarorlikni ta\'minlaydi. Oyoqni paypoqdek o\'rab oluvchi Bootie dizayni jarohatlardan himoya qiladi.',
    features: [
      'Mizuno Enerzy Core texnologiyasi yuqori sakrash kuchini beradi',
      'DynamotionFit bootie konstruktsiyasi oyoq bilan birga harakatlanadi',
      'Kengaytirilgan taglik lateral barqarorlikni maksimal darajaga ko\'taradi',
      'Dura Shield oyoq barmoqlarini himoya qiluvchi mustahkam qobiq'
    ],
    image: '/src/assets/images/mizuno_volleyball_1782996257207.jpg',
    sizes: [39, 40, 41, 42, 43, 44],
    colors: ['Oq-Oltin', 'To\'q ko\'k-Kumush', 'Neon yashil-Qora'],
    rating: 4.9,
    reviewsCount: 96,
    inStock: true
  },
  {
    id: 'mizuno-morelia-neo-iv-japan',
    name: 'Mizuno Morelia Neo IV Beta Japan',
    category: 'football',
    price: 3450000,
    description: 'Yaponiyada qo\'lda ishlangan eng premium darajadagi professional futbol butsasi (Cleats). Yuqori sifatli "Washable Kangaroo Leather" (Kenguru terisi) oyoq formasini mukammal oladi. Haqiqiy "barefoot" (yalangoyoq) hissini beruvchi o\'ta yengil konstruktsiya.',
    features: [
      'Made in Japan - Yaponiyalik usta hunarmandlar tomonidan qo\'lda tayyorlangan',
      'Premium Washable Kangaroo Leather o\'ta yumshoqlik va chidamlilik beradi',
      'Engineered Fit Last mukammal o\'tirishni ta\'minlaydi',
      'Ultra-lightweight neylon taglik va mustahkamlangan shiplar'
    ],
    image: '/src/assets/images/mizuno_football_1782996276364.jpg',
    sizes: [39, 40, 41, 42, 43, 44, 45],
    colors: ['Oq-Qora-Qizil', 'Qora-Oltin', 'Moviy-Oq'],
    rating: 5.0,
    reviewsCount: 188,
    inStock: true
  },
  {
    id: 'mizuno-wave-enforce-tour',
    name: 'Mizuno Wave Enforce Tour',
    category: 'tennis',
    price: 1980000,
    description: 'Kortda agressiv harakat qiladigan professional tennischilar uchun eng kuchli poyabzal. Og\'ir lateral yuklamalarga chidamli bo\'lib, kuchli sirpanishlar va to\'xtashlarda oyoq to\'pig\'ini mukammal himoya qiladi. Chidamliligi yuqori bo\'lgan taglik qoplamasiga ega.',
    features: [
      '3D-SOLID ustki konstruktsiyasi pishiqlik va havoni yaxshi o\'tkazishni birlashtiradi',
      'Mizuno Enerzy Foam butun maydon bo\'ylab tezkor qaytarilish beradi',
      'Outrigger taglik dizayni yon tomonga yiqilishlarning oldini oladi',
      'DuRubber o\'ta mustahkam rezina taglik kort yuzasiga maksimal yopishadi'
    ],
    image: '/src/assets/images/mizuno_tennis_1782996295279.jpg',
    sizes: [40, 41, 42, 43, 44, 45],
    colors: ['Qizil-To\'q kulrang', 'Neon sariq-Ko\'k', 'Qora-Oq'],
    rating: 4.7,
    reviewsCount: 54,
    inStock: true
  }
];

export const CATEGORIES = [
  { id: 'all', name: 'Barcha mahsulotlar', icon: 'Sparkles' },
  { id: 'running', name: 'Yugurish (Running)', icon: 'Activity' },
  { id: 'volleyball', name: 'Voleybol (Volleyball)', icon: 'Flame' },
  { id: 'football', name: 'Futbol (Football)', icon: 'Trophy' },
  { id: 'tennis', name: 'Tennis', icon: 'Target' }
];
