import type { Lang } from "@/lib/i18n";

/**
 * The ready-made websites shown as services. Each is a complete demo with its
 * own fictional brand, so no real business is shown or copied. Two are full
 * systems deployed on their own (storefront + admin dashboard), one lives
 * under /demos/<slug> on this site.
 */
type Text = { title: string; kind: string; pitch: string; bullets: string[] };

export type Shot = { src: string; label: Record<Lang, string>; alt: Record<Lang, string> };

export type Demo = {
  slug: string;
  name: Record<Lang, string>;
  href: string;
  /** Deployed on its own domain: opens in a new tab and stays out of the sitemap. */
  external: boolean;
  /** Where the dashboard's sign-in page is; every demo takes DEMO_LOGIN. */
  dashboard: string;
  accent: string;
  /** Desktop screenshots, shown as tabs. The first is the cover. */
  shots: Shot[];
  phone: Shot;
  text: Record<Lang, Text>;
};

/** One login for every demo dashboard, so a prospect needs a single line. */
export const DEMO_LOGIN = { email: "demo@demo.com", password: "demo1234" } as const;

export const DEMOS: Demo[] = [
  {
    slug: "hen-hearth",
    name: { en: "Hen & Hearth", ar: "Hen & Hearth" },
    href: "https://hen-hearth-web.vercel.app",
    external: true,
    dashboard: "https://hen-hearth-web.vercel.app/admin/login",
    accent: "#F2B33A",
    shots: [
      {
        src: "/demos/hen-hearth/home.webp",
        label: { en: "The website", ar: "الموقع" },
        alt: { en: "Hen & Hearth home page", ar: "الصفحة الرئيسية لمطعم Hen & Hearth" },
      },
      {
        src: "/demos/hen-hearth/live-orders.webp",
        label: { en: "Kitchen screen", ar: "شاشة المطبخ" },
        alt: { en: "Live orders board in the kitchen dashboard", ar: "شاشة الأوردرات اللايف في لوحة المطبخ" },
      },
      {
        src: "/demos/hen-hearth/analytics.webp",
        label: { en: "Sales", ar: "المبيعات" },
        alt: { en: "Sales analytics: sales by day, by restaurant and best sellers", ar: "تحليل المبيعات: كل يوم، كل فرع، والأكتر مبيعًا" },
      },
    ],
    phone: {
      src: "/demos/hen-hearth/phone-menu.webp",
      label: { en: "Menu on a phone", ar: "المنيو على الموبايل" },
      alt: { en: "The menu on a phone", ar: "المنيو على الموبايل" },
    },
    text: {
      en: {
        kind: "Restaurants & cafés · London demo",
        title: "Online ordering with a kitchen screen",
        pitch:
          "A restaurant with three branches. Customers order from their phone, the order pops up on the kitchen screen with a sound, and the customer follows it live: cooking, out for delivery, done.",
        bullets: [
          "Menu with photos, cart, delivery or pickup, branch choice",
          "Live kitchen screen: new, cooking, out, done",
          "Tracking page the customer can follow",
          "Sales by day, by branch, and best-selling dishes",
          "Mark a dish sold out in one tap",
        ],
      },
      ar: {
        kind: "مطاعم وكافيهات · ديمو من لندن",
        title: "طلب أونلاين وشاشة للمطبخ",
        pitch:
          "مطعم بتلات فروع. العميل يطلب من موبايله، الأوردر يظهر على شاشة المطبخ بصوت تنبيه، والعميل يتابع أوردره لحظة بلحظة: بيتعمل، خرج مع الدليفري، وصل.",
        bullets: [
          "منيو بالصور، سلة، ديليفري أو استلام، واختيار الفرع",
          "شاشة مطبخ لايف: جديد، بيتعمل، خرج، خلص",
          "صفحة تتبع العميل يتابع منها أوردره",
          "المبيعات كل يوم وكل فرع، والأصناف الأكتر مبيعًا",
          "تقفل صنف خلص بضغطة واحدة",
        ],
      },
    },
  },
  {
    slug: "saffron-honey",
    name: { en: "Saffron & Honey", ar: "Saffron & Honey" },
    href: "https://saffron-honey-web.vercel.app",
    external: true,
    dashboard: "https://saffron-honey-web.vercel.app/login",
    accent: "#D9962B",
    shots: [
      {
        src: "/demos/saffron-honey/dashboard.webp",
        label: { en: "Dashboard", ar: "لوحة التحكم" },
        alt: { en: "Store dashboard with revenue, orders and customers", ar: "لوحة تحكم المتجر بالإيرادات والأوردرات والعملاء" },
      },
      {
        src: "/demos/saffron-honey/orders.webp",
        label: { en: "Orders", ar: "الأوردرات" },
        alt: { en: "Orders list with status filters", ar: "قايمة الأوردرات بحالة كل أوردر" },
      },
      {
        src: "/demos/saffron-honey/analytics.webp",
        label: { en: "Branches", ar: "الفروع" },
        alt: { en: "Branch sales comparison and branch of the month", ar: "مقارنة مبيعات الفروع وفرع الشهر" },
      },
      {
        src: "/demos/saffron-honey/home.webp",
        label: { en: "The website", ar: "الموقع" },
        alt: { en: "Saffron & Honey home page", ar: "الصفحة الرئيسية لحلواني Saffron & Honey" },
      },
    ],
    phone: {
      src: "/demos/saffron-honey/phone-shop.webp",
      label: { en: "Shop on a phone", ar: "المتجر على الموبايل" },
      alt: { en: "The shop on a phone", ar: "المتجر على الموبايل" },
    },
    text: {
      en: {
        kind: "Sweet shops, bakeries & stores",
        title: "A full online store with branches",
        pitch:
          "For a shop with more than one branch: a complete store with customer accounts, checkout, offers and a dashboard with more than fifteen pages. Every branch has its own stock and its own orders, and you see which branch sells most.",
        bullets: [
          "Products with sizes, photos, reviews and wishlist",
          "Customer accounts, checkout and order history",
          "Offers and discount codes, by product, category or season",
          "Stock per branch, and each branch gets its own orders",
          "Revenue, orders, customers and a branch-of-the-month",
        ],
      },
      ar: {
        kind: "محلات حلويات ومخابز ومتاجر",
        title: "متجر أونلاين كامل بفروعه",
        pitch:
          "لو عندك أكتر من فرع: متجر كامل بحسابات للعملاء، ودفع، وعروض، ولوحة تحكم فيها أكتر من 15 صفحة. كل فرع ليه مخزونه وأوردراته، وتعرف أنهي فرع بيبيع أكتر.",
        bullets: [
          "منتجات بالأحجام والصور والتقييمات والمفضلة",
          "حسابات للعملاء، صفحة دفع، وتاريخ الأوردرات",
          "عروض وأكواد خصم على منتج أو قسم أو موسم",
          "مخزون لكل فرع، وكل فرع يستلم أوردراته",
          "الإيرادات والأوردرات والعملاء، وفرع الشهر",
        ],
      },
    },
  },
  {
    slug: "madar",
    name: { en: "Madar Physics", ar: "مدار للفيزياء" },
    href: "/demos/madar",
    external: false,
    dashboard: "/demos/madar/dashboard",
    accent: "#2347FF",
    shots: [
      {
        src: "/demos/madar/home.webp",
        label: { en: "Home", ar: "الرئيسية" },
        alt: { en: "Madar home page", ar: "الصفحة الرئيسية لمدار" },
      },
      {
        src: "/demos/madar/groups.webp",
        label: { en: "Groups & sign-up", ar: "المجموعات والحجز" },
        alt: { en: "Group timetable with seats left and the sign-up form", ar: "جدول المجموعات بالأماكن الفاضية وفورم الحجز" },
      },
      {
        src: "/demos/madar/dashboard.webp",
        label: { en: "Teacher dashboard", ar: "لوحة المدرس" },
        alt: { en: "Teacher dashboard with uploaded lessons, files, students and monthly income", ar: "لوحة تحكم المدرس بالفيديوهات والملفات المرفوعة والطلاب ودخل الشهر" },
      },
    ],
    phone: {
      src: "/demos/madar/phone-home.webp",
      label: { en: "On a phone", ar: "على الموبايل" },
      alt: { en: "Madar on a phone", ar: "مدار على الموبايل" },
    },
    text: {
      en: {
        kind: "Teachers & learning centres",
        title: "Teacher's site & sign-up",
        pitch:
          "A professional page with your name on it: your groups and times, online lessons, students' results, and a sign-up form that fills your groups without a hundred phone calls.",
        bullets: [
          "Groups by grade, centre and time, with seats left",
          "Sign-up that lands on your WhatsApp",
          "Online lessons and weekly exams",
          "Results and a weekly report for parents",
          "Your dashboard: upload lessons and notes, see students and this month's income",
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
          "حصص أونلاين وامتحان كل أسبوع",
          "النتايج وتقرير أسبوعي لولي الأمر",
          "لوحة تحكم: ترفع الحصص والمذكرات وتشوف طلابك ودخل الشهر",
        ],
      },
    },
  },
];
