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
  /** Deployed on its own domain, so it stays out of this site's sitemap. */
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
        kind: "Restaurants & takeaways · Dublin demo",
        title: "Orders on your own site, straight to the kitchen",
        pitch:
          "Customers order from their phone on your website, not through a delivery app. Each order rings on the kitchen screen, the customer follows it live from cooking to delivered, and you see what sells at every branch.",
        bullets: [
          "Menu with photos, cart, delivery or pickup, per branch",
          "Pay by card or on delivery: Stripe checkout is built in, and the demo simulates the payment",
          "Kitchen screen that rings for every new order",
          "Live tracking page, so fewer “where's my food?” calls",
          "Sales by day, by branch and by dish",
          "Mark a dish sold out in one tap",
          "Runs on Supabase: a new order or a status change shows on screen in about a second, no refresh",
        ],
      },
      ar: {
        kind: "مطاعم وتيك أواي · ديمو من دبلن",
        title: "الأوردرات من موقعك انت، على المطبخ على طول",
        pitch:
          "العميل يطلب من موبايله على موقعك، مش من تطبيق توصيل. كل أوردر يرن على شاشة المطبخ، والعميل يتابعه لايف من التحضير لحد ما يوصله، وانت تشوف إيه اللي بيتباع في كل فرع.",
        bullets: [
          "منيو بالصور، سلة، ديليفري أو استلام، لكل فرع",
          "دفع بالكارت أو عند الاستلام: الربط مع Stripe جاهز، والدفع في الديمو محاكاة",
          "شاشة مطبخ بترن مع كل أوردر جديد",
          "صفحة تتبع لايف، فالتليفونات اللي بتسأل \"الأوردر فين؟\" تقل",
          "المبيعات كل يوم وكل فرع وكل صنف",
          "تقفل صنف خلص بضغطة واحدة",
          "شغال على Supabase: الأوردر الجديد وأي تغيير في حالته يظهروا في حوالي ثانية، من غير ما تعمل تحديث للصفحة",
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
        label: { en: "Best sellers", ar: "الأكتر مبيعًا" },
        alt: { en: "Best-selling products overall and per branch", ar: "المنتجات الأكتر مبيعًا في كل المحلات وفي كل فرع" },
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
        kind: "Bakeries, sweet shops & multi-branch stores",
        title: "One online shop for every branch",
        pitch:
          "For shops with more than one branch. Customers buy online with their own account, each order goes to the right branch with that branch's stock, and one dashboard shows you revenue, orders and which branch sells most.",
        bullets: [
          "Products with sizes, photos, reviews and a wishlist",
          "Customer accounts, checkout and order history",
          "Pay by card or on delivery: Stripe checkout is built in, and the demo simulates the payment",
          "Offers and discount codes by product, category or season",
          "Stock per branch, and each branch gets its own orders",
          "Revenue, orders, customers and best sellers per branch",
          "AI shopping assistant: customers say what they need, and it suggests real products from the shop at current prices, ready to add to the cart",
        ],
      },
      ar: {
        kind: "مخابز ومحلات حلويات ومتاجر بفروع",
        title: "متجر أونلاين واحد لكل فروعك",
        pitch:
          "لو عندك أكتر من فرع. العميل يشتري أونلاين من حسابه، وكل أوردر يروح للفرع الصح بمخزون الفرع ده، ولوحة تحكم واحدة تعرفك الإيرادات والأوردرات وأنهي فرع بيبيع أكتر.",
        bullets: [
          "منتجات بالأحجام والصور والتقييمات والمفضلة",
          "حسابات للعملاء، صفحة دفع، وتاريخ الأوردرات",
          "دفع بالكارت أو عند الاستلام: الربط مع Stripe جاهز، والدفع في الديمو محاكاة",
          "عروض وأكواد خصم على منتج أو قسم أو موسم",
          "مخزون لكل فرع، وكل فرع يستلم أوردراته",
          "الإيرادات والأوردرات والعملاء والأكتر مبيعًا في كل فرع",
          "مساعد تسوق بالـ AI: العميل يقول محتاج إيه، ويرشحله منتجات حقيقية من المتجر بأسعارها الحالية، يضيفها للسلة على طول",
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
    accent: "#7A2430",
    shots: [
      {
        src: "/demos/madar/home.webp",
        label: { en: "Home", ar: "الرئيسية" },
        alt: { en: "Madar home page", ar: "الصفحة الرئيسية لمدار" },
      },
      {
        src: "/demos/madar/lab.webp",
        label: { en: "Live experiments", ar: "تجارب تفاعلية" },
        alt: { en: "Pendulum experiment: drag a slider and the equation updates", ar: "تجربة البندول: تحرك السلايدر والمعادلة تتغير معاه" },
      },
      {
        src: "/demos/madar/groups.webp",
        label: { en: "Groups & booking", ar: "المجموعات والحجز" },
        alt: { en: "Group timetable with seats left and a confirmed booking", ar: "جدول المجموعات بالأماكن الفاضية وحجز اتأكد" },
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
        kind: "Tutors & learning centres · Copenhagen demo",
        title: "A tutor's site that fills your groups",
        pitch:
          "Students and parents see your groups with the seats left and book a free first session in a minute. Interactive experiments show how you teach before the first lesson, and your private dashboard holds lessons, notes, students and income.",
        bullets: [
          "Groups by course, place and time, with seats left",
          "Free first session booking that lands in your inbox",
          "Interactive experiments with the equation beside them",
          "Results and a weekly report for parents",
          "Your dashboard: upload lessons and notes, see students and this month's income",
        ],
      },
      ar: {
        kind: "مدرسين وسناتر · ديمو من كوبنهاجن",
        title: "موقع مدرّس يملا مجموعاتك",
        pitch:
          "الطالب وولي الأمر يشوفوا مجموعاتك والأماكن الفاضية ويحجزوا أول حصة مجانًا في دقيقة. التجارب التفاعلية بتوريهم طريقة شرحك قبل أول حصة، ولوحة التحكم الخاصة بيك فيها الحصص والمذكرات والطلاب والدخل.",
        bullets: [
          "المجموعات حسب الكورس والمكان والميعاد، والأماكن الفاضية",
          "حجز أول حصة مجانًا يوصلك على الإيميل",
          "تجارب تفاعلية والمعادلة جنبها",
          "النتايج وتقرير أسبوعي لولي الأمر",
          "لوحة تحكم: ترفع الحصص والمذكرات وتشوف طلابك ودخل الشهر",
        ],
      },
    },
  },
];
