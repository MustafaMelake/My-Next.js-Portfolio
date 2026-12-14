/** Products and branches for the "Sukkariya" sweet-shop demo. Fictional brand, example prices. */

export type Size = { label: string; price: number };
export type Product = { id: string; name: string; desc: string; image: string; sizes: Size[]; tag?: string };
export type Category = { id: string; title: string; blurb: string; products: Product[] };

const img = (n: string) => `/demos/sweets/${n}.webp`;
const byKilo = (kilo: number): Size[] => [
  { label: "ربع كيلو", price: Math.round(kilo / 4 / 5) * 5 },
  { label: "نص كيلو", price: Math.round(kilo / 2 / 5) * 5 },
  { label: "كيلو", price: kilo },
];

export const CATEGORIES: Category[] = [
  {
    id: "oriental",
    title: "حلويات شرقي",
    blurb: "بالسمنة البلدي والفستق الحلبي، طازة من الصبح.",
    products: [
      { id: "konafa", name: "عش البلبل بالفستق", desc: "كنافة مقرمشة محشية فستق حلبي", image: img("konafa"), sizes: byKilo(640), tag: "الأكتر طلبًا" },
      { id: "baklava", name: "بقلاوة بالفستق", desc: "رقايق بالسمنة وشربات خفيف", image: img("baklava"), sizes: byKilo(720) },
      { id: "fingers", name: "أصابع بقلاوة", desc: "ملفوفة بالمكسرات المشكلة", image: img("fingers"), sizes: byKilo(560) },
      { id: "basbousa", name: "بسبوسة باللوز", desc: "بالقشطة والسمنة البلدي", image: img("basbousa"), sizes: byKilo(260) },
      { id: "goulash", name: "جلاش باللحمة الحلوة", desc: "جلاش بالقشطة والمكسرات", image: img("goulash"), sizes: byKilo(380) },
    ],
  },
  {
    id: "cakes",
    title: "التورت",
    blurb: "مقاسات من 6 لـ 20 فرد، والتسليم في نفس اليوم لو طلبت قبل 12 الضهر.",
    products: [
      {
        id: "forest",
        name: "بلاك فورست",
        desc: "شوكولاتة وكريز وكريمة طازة",
        image: img("forest"),
        sizes: [
          { label: "6 أفراد", price: 450 },
          { label: "10 أفراد", price: 690 },
          { label: "16 فرد", price: 980 },
        ],
      },
      {
        id: "drip",
        name: "تورتة الدريب",
        desc: "فانيليا وصوص شوكولاتة سايح",
        image: img("drip"),
        sizes: [
          { label: "6 أفراد", price: 480 },
          { label: "10 أفراد", price: 720 },
          { label: "16 فرد", price: 1050 },
        ],
        tag: "جديد",
      },
      {
        id: "choco",
        name: "فدج شوكولاتة",
        desc: "طبقات شوكولاتة غامقة وجناش",
        image: img("choco"),
        sizes: [
          { label: "6 أفراد", price: 420 },
          { label: "10 أفراد", price: 650 },
          { label: "16 فرد", price: 940 },
        ],
      },
      {
        id: "birthday",
        name: "تورتة عيد ميلاد",
        desc: "بالكلام اللي تحبه مكتوب عليها",
        image: img("birthday"),
        sizes: [
          { label: "8 أفراد", price: 560 },
          { label: "12 فرد", price: 820 },
          { label: "20 فرد", price: 1300 },
        ],
      },
    ],
  },
  {
    id: "bakery",
    title: "مخبوزات",
    blurb: "من الفرن للعلبة، كل يوم الساعة 8 الصبح.",
    products: [
      {
        id: "croissant",
        name: "كرواسون بالزبدة",
        desc: "زبدة فرنساوي، مقرمش من بره",
        image: img("croissant"),
        sizes: [
          { label: "قطعة", price: 35 },
          { label: "علبة 6", price: 195 },
        ],
      },
      {
        id: "cookies",
        name: "كوكيز شوكولاتة",
        desc: "طرية من جوه وبقطع شوكولاتة",
        image: img("cookies"),
        sizes: [
          { label: "علبة 6", price: 150 },
          { label: "علبة 12", price: 280 },
        ],
      },
    ],
  },
];

export const BRANCHES = [
  { name: "فرع مصر الجديدة", address: "ميدان الكوربة، شارع بغداد", hours: "من 9 الصبح لحد 12 بالليل" },
  { name: "فرع الدقي", address: "شارع التحرير، قدام سينما التحرير", hours: "من 9 الصبح لحد 12 بالليل" },
  { name: "فرع التجمع الخامس", address: "شارع التسعين الشمالي، داون تاون مول", hours: "من 10 الصبح لحد 1 بالليل" },
];

export const DELIVERY_FEE = 30;
