/** Menu and branches for the "Jamr" restaurant demo. Fictional brand, example prices. */

export type Dish = {
  id: string;
  name: string;
  desc: string;
  price: number;
  image?: string;
  tag?: string;
};

export type Section = { id: string; title: string; note?: string; dishes: Dish[] };

const img = (n: string) => `/demos/grill/${n}.webp`;

export const MENU: Section[] = [
  {
    id: "grill",
    title: "المشويات على الفحم",
    note: "كل الأطباق معاها عيش بلدي وطحينة وسلطة.",
    dishes: [
      { id: "mix", name: "طبق مشكّل جمر", desc: "كباب وكفتة وشيش طاووق وريش، ربع كيلو لكل فرد", price: 420, image: img("mixed"), tag: "الأكتر طلبًا" },
      { id: "kofta", name: "كفتة على الفحم", desc: "نص كيلو كفتة بلدي متبّلة، مع رز بالشعرية", price: 260, image: img("kofta") },
      { id: "ribs", name: "ريش ضاني", desc: "ريش ضاني متتبّلة بالروزماري والتوم", price: 480, image: img("ribs") },
      { id: "steak", name: "ستيك ريب آي", desc: "300 جرام، مستوي على مزاجك، مع بطاطس", price: 520, image: img("steak") },
    ],
  },
  {
    id: "shawarma",
    title: "الشاورما",
    dishes: [
      { id: "sh-sand", name: "ساندوتش شاورما لحمة", desc: "عيش صاج، طحينة، بصل وطماطم ومخلل", price: 95, image: img("shawarma") },
      { id: "sh-plate", name: "طبق شاورما فراخ", desc: "شاورما فراخ وتومية وبطاطس وعيش", price: 165, image: img("shawarmaplate") },
    ],
  },
  {
    id: "burger",
    title: "البرجر",
    dishes: [
      { id: "b-classic", name: "برجر جمر الكلاسيك", desc: "200 جرام لحمة مشوية على الفحم، شيدر وصوص جمر", price: 175, image: img("burger") },
      { id: "b-double", name: "دبل سموك برجر", desc: "قطعتين لحمة، بيكون بقري مدخّن وبصل مكرمل", price: 235, image: img("burger2"), tag: "جديد" },
    ],
  },
  {
    id: "family",
    title: "وجبات العيلة",
    note: "تكفي من 4 لـ 6 أفراد.",
    dishes: [
      { id: "fam-big", name: "صينية العيلة الكبيرة", desc: "كيلو ونص مشويات مشكّلة، رز، 4 سلطات، عيش ومشروب لتر", price: 1450, image: img("family"), tag: "عرض" },
      { id: "fam-plat", name: "بلاتر جمر", desc: "كيلو مشويات مشكّلة ومقبلات ساخنة", price: 980, image: img("platter") },
    ],
  },
  {
    id: "sides",
    title: "إضافات ومشروبات",
    dishes: [
      { id: "s-rice", name: "رز بالشعرية", desc: "طبق", price: 35 },
      { id: "s-fries", name: "بطاطس محمّرة", desc: "طبق كبير", price: 45 },
      { id: "s-tahina", name: "طحينة وبابا غنوج", desc: "علبتين", price: 40 },
      { id: "s-soda", name: "مشروب غازي", desc: "كانز", price: 25 },
      { id: "s-lemon", name: "ليمون نعناع فريش", desc: "كوباية كبيرة", price: 45 },
    ],
  },
];

export const OFFER = {
  id: "fam-big",
  title: "عرض العيلة",
  body: "صينية العيلة الكبيرة بـ 1450 بدل 1700. يوميًا من 2 الضهر لحد 6 المغرب.",
};

export const BRANCHES = [
  {
    name: "فرع مدينة نصر",
    address: "شارع عباس العقاد، جنب النادي الأهلي",
    hours: "من 12 الضهر لحد 2 بالليل",
    phone: "01000000001",
  },
  {
    name: "فرع المعادي",
    address: "شارع 9، قدام محطة المترو",
    hours: "من 12 الضهر لحد 1 بالليل",
    phone: "01000000002",
  },
  {
    name: "فرع الشيخ زايد",
    address: "مول الحي الثامن، الدور الأرضي",
    hours: "من 1 الضهر لحد 2 بالليل",
    phone: "01000000003",
  },
];

export const DELIVERY_FEE = 25;
