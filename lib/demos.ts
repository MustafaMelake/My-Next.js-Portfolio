import type { Lang } from "@/lib/i18n";

/**
 * The ready-made websites shown as services. Each is a complete demo that
 * lives under /demos/<slug> with its own fictional brand, so no real business
 * is shown or copied.
 */
type Text = { title: string; kind: string; pitch: string; bullets: string[] };

export type Demo = {
  slug: string;
  name: Record<Lang, string>;
  href: string;
  cover: string;
  accent: string;
  text: Record<Lang, Text>;
};

export const DEMOS: Demo[] = [
  {
    slug: "jamr",
    name: { en: "Jamr Grill", ar: "جمر للمشويات" },
    href: "/demos/jamr",
    cover: "/demos/grill/hero.webp",
    accent: "#E2552B",
    text: {
      en: {
        kind: "Restaurants & cafés",
        title: "Menu & online ordering",
        pitch:
          "Your full menu with photos and prices, a cart, and orders that land on the nearest branch's WhatsApp, already written out. No more typing the price list into Messenger all day.",
        bullets: [
          "Menu with photos, prices and today's offers",
          "Cart, delivery or pickup, and branch choice",
          "Orders arrive on WhatsApp, fully written",
          "Branches with hours, call and map buttons",
        ],
      },
      ar: {
        kind: "مطاعم وكافيهات",
        title: "منيو وطلب أونلاين",
        pitch:
          "المنيو كله بالصور والأسعار، وسلة طلبات، والأوردر يوصل على واتساب أقرب فرع مكتوب جاهز. خلاص مفيش كتابة الأسعار على ماسنجر طول اليوم.",
        bullets: [
          "منيو بالصور والأسعار وعروض النهارده",
          "سلة، ديليفري أو استلام، واختيار الفرع",
          "الأوردر يوصل على واتساب مكتوب كامل",
          "الفروع بالمواعيد وزرار اتصال وخريطة",
        ],
      },
    },
  },
  {
    slug: "sukkariya",
    name: { en: "Sukkariya Sweets", ar: "سُكّرية للحلويات" },
    href: "/demos/sukkariya",
    cover: "/demos/sweets/hero.webp",
    accent: "#C98A2B",
    text: {
      en: {
        kind: "Sweet shops & bakeries",
        title: "Sweet shop with branches",
        pitch:
          "Oriental sweets, cakes and pastries by the kilo or the piece, custom cake orders for every occasion, and every branch with its own orders.",
        bullets: [
          "Products by kilo, box or piece",
          "Custom cake orders with date and message",
          "Seasonal offers for Ramadan and Eid",
          "Each branch gets its own orders",
        ],
      },
      ar: {
        kind: "محلات حلويات ومخابز",
        title: "محل حلويات بفروعه",
        pitch:
          "حلويات شرقي وتورت ومخبوزات بالكيلو أو بالقطعة، وطلب تورتة مخصوصة لأي مناسبة، وكل فرع بيستلم أوردراته.",
        bullets: [
          "المنتجات بالكيلو أو العلبة أو القطعة",
          "طلب تورتة مخصوصة بالميعاد والكلام اللي عليها",
          "عروض المواسم: رمضان والعيد",
          "كل فرع بيوصله أوردراته لوحده",
        ],
      },
    },
  },
  {
    slug: "madar",
    name: { en: "Madar Physics", ar: "مدار للفيزياء" },
    href: "/demos/madar",
    cover: "/demos/edu/hero.webp",
    accent: "#F2D14B",
    text: {
      en: {
        kind: "Teachers & learning centres",
        title: "Teacher's site & sign-up",
        pitch:
          "A professional page with your name on it: your groups and times, online lessons, students' results, and a sign-up form that fills your groups without a hundred phone calls.",
        bullets: [
          "Groups by grade, centre and time, with seats left",
          "Sign-up that lands on your WhatsApp",
          "Online lessons and exams section",
          "Results and parents' follow-up",
        ],
      },
      ar: {
        kind: "مدرسين وسناتر",
        title: "موقع مدرّس وحجز مجموعات",
        pitch:
          "صفحة محترمة باسمك: مجموعاتك ومواعيدها، والحصص الأونلاين، ونتايج طلابك، وفورم حجز بيملا المجموعات من غير مية مكالمة.",
        bullets: [
          "المجموعات حسب الصف والسنتر والميعاد، والأماكن الفاضية",
          "الحجز يوصلك على واتساب",
          "قسم للحصص والامتحانات الأونلاين",
          "النتايج ومتابعة ولي الأمر",
        ],
      },
    },
  },
];
