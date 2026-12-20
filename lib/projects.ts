export type ProjectSection = {
  heading: string;
  body: string;
};

/** A gallery screenshot plus a caption describing the capability it shows. */
export type Screenshot = {
  src: string;
  /** What the screen enables (a business capability), not the screen's name. */
  caption: string;
};

/** A single outcome number for the <MetricsStrip />. */
export type Metric = {
  /**
   * The large stat, e.g. "40%", "1.2s", "3×". Leave "" until you have a real,
   * defensible number — empty metrics are hidden, never invented.
   */
  value: string;
  /** Short label under the number, e.g. "Faster checkout". */
  label: string;
};

/** A business guarantee card for the "What This Protects" grid. */
export type ProtectItem = {
  /** Outcome-language headline (what the owner gets, not how it's built). */
  title: string;
  /** One plain-language sentence explaining the guarantee. */
  body: string;
};

/** Optional client testimonial for a project. */
export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  company: string;
  /** Optional /public image path; the component renders fine without it. */
  avatar?: string;
};

export type Project = {
  slug: string;
  title: string; // descriptive title (card + detail heading)
  category: string; // eyebrow, e.g. "Full-Stack · E-Commerce"
  role: string;
  type: string;
  /** True for concept/demo builds (not client work). Drives the Demo badge and the client-vs-capability copy framing. */
  demo?: boolean;
  tagline: string;
  gallery: Screenshot[];
  overview: string;
  /** Plain-language, jargon-free statement of what the business was losing/risking. */
  businessProblem?: string;
  /** Outcome numbers. Values start empty (TODO) so nothing is fabricated. */
  metrics?: Metric[];
  /** Business guarantees, translated from the engineering highlights. */
  protects?: ProtectItem[];
  /** Optional — when absent, the testimonial block renders nothing. */
  testimonial?: Testimonial;
  sections: ProjectSection[];
  tech: string[];
  liveLink: string;
  liveLabel: string;
  /** Public repo link. Empty for client work with private code. */
  codeLink: string;
  /** Arabic copy. Any field left out falls back to the English one. */
  ar?: ProjectArabic;
};

/** The translatable part of a project, for the Arabic site. */
export type ProjectArabic = Partial<
  Pick<Project, "title" | "category" | "role" | "type" | "tagline" | "overview" | "businessProblem" | "protects" | "sections" | "liveLabel">
> & {
  /** Gallery captions, in the same order as the English gallery. */
  captions?: string[];
};

// Frontend skills get the spotlight treatment on badges; everything else is muted.
export const FRONTEND_STACK = new Set([
  "Next.js 16",
  "React 19",
  "TypeScript",
  "Tailwind v4",
  "Framer Motion",
  "shadcn/ui",
  "Radix UI",
  "Zustand",
]);

/** The Arabic version of a project, with English as the fallback for anything missing. */
export function localizeProject(p: Project, lang: "en" | "ar"): Project {
  if (lang !== "ar" || !p.ar) return p;
  const { captions, ...rest } = p.ar;
  const filled = Object.fromEntries(
    Object.entries(rest).filter(([, v]) => (Array.isArray(v) ? v.length > 0 : Boolean(v)))
  );
  return {
    ...p,
    ...filled,
    gallery: p.gallery.map((g, i) => ({ ...g, caption: captions?.[i] || g.caption })),
  };
}

/**
 * Bump when the built-in project copy changes. The site then rewrites the
 * built-in projects in the database once (matched by slug), keeping each
 * project's visibility, and hides the retired ones below.
 */
export const SEED_REVISION = 6;

/** Projects that were on the site before and are now hidden (not deleted). */
export const RETIRED_SLUGS = ["patisserie", "bistro", "ali-baba"];

/**
 * Starting content: client work only. The ready-made website demos live in
 * lib/demos.ts. The live site reads projects from the database (managed in
 * /admin); this list seeds an empty database and is the fallback whenever the
 * database is unreachable, so the site never renders without work to show.
 */
export const SEED_PROJECTS: Project[] = [
  {
    slug: "dentnord",
    title: "Dentnord — Dental Lab Website & Portal",
    category: "Dental Lab · Denmark",
    role: "Design & development",
    type: "Website, client portal and admin dashboard",
    tagline:
      "A two-language platform for a dental lab in Denmark: a website that brings in dentists, a portal where they send cases and follow them, and a dashboard where the lab runs everything.",
    gallery: [
      {
        src: "/images/dentnord-home.webp",
        caption: "The home page, with one clear action: send a case.",
      },
      {
        src: "/images/dentnord-guide.webp",
        caption: "The home page lets dentists turn the surgical guide in 3D before anything is printed.",
      },
      {
        src: "/images/dentnord-admin-dashboard.webp",
        caption: "The lab's dashboard: every case by stage, and what is waiting on the lab, with upcoming surgeries flagged.",
      },
      {
        src: "/images/dentnord-implant-sites.webp",
        caption: "Dentists tap the teeth on a chart and pick the implant system and sizes for each one, so the lab gets a complete, clear order every time.",
      },
      {
        src: "/images/dentnord-portal.webp",
        caption: "A preview of the dentist portal: send a case, follow it, see the estimate.",
      },
    ],
    overview:
      "Dentnord makes surgical guides for dental implants. The platform has three parts: a public website in Danish and English, a private portal where dentists upload scans, follow each case and approve the plan, and an admin dashboard where the lab moves cases forward, replies to dentists and edits every word and photo on the site. The link opens the lab's own live site.",
    businessProblem:
      "The lab ran on email: large scan files, no clear status and a lot of back-and-forth. Every slow reply was a dentist who might send the next case to another lab.",
    protects: [
      {
        title: "Clients send work without emailing.",
        body: "Dentists sign up and upload large scan files, and the upload carries on by itself if the connection drops.",
      },
      {
        title: "Everyone knows where each case is.",
        body: "Each case moves through clear stages, and the dentist approves the 3D plan in the browser before anything is produced.",
      },
      {
        title: "The lab edits the site itself.",
        body: "Every text, photo, service and price is managed from the dashboard, in both languages.",
      },
    ],
    sections: [
      {
        heading: "What the owner got",
        body: "A professional website, a client portal and an admin dashboard in one system, in two languages, with private data stored in the EU and two-step sign-in for the admin.",
      },
      {
        heading: "How it's built",
        body: "Next.js with Server Actions, PostgreSQL on Neon through Prisma, and Cloudflare R2 for files. Large files upload straight from the browser to storage, and a 3D viewer shows models in the browser.",
      },
    ],
    tech: ["Next.js 16", "React 19", "TypeScript", "Tailwind v4", "Prisma 7", "PostgreSQL", "Better Auth", "Three.js", "Cloudflare R2"],
    liveLink: "https://www.dentnord.dk",
    liveLabel: "www.dentnord.dk",
    codeLink: "",
    ar: {
      title: "دنت نورد — موقع وبوابة لمعمل أسنان",
      category: "معمل أسنان · الدنمارك",
      role: "تصميم وتنفيذ",
      type: "موقع، بوابة عملاء ولوحة تحكم",
      tagline:
        "منصة بلغتين لمعمل أسنان في الدنمارك: موقع بيجيب دكاترة، وبوابة بيبعتوا منها الحالات ويتابعوها، ولوحة تحكم المعمل بيدير منها كل حاجة.",
      captions: [
        "الصفحة الرئيسية، وفيها خطوة واحدة واضحة: ابعت حالة.",
        "الصفحة الرئيسية بتخلي الدكتور يلف الدليل الجراحي 3D قبل ما يتطبع.",
        "لوحة تحكم المعمل: كل الحالات حسب المرحلة، واللي مستني المعمل، والعمليات القريبة متعلّمة.",
        "الدكتور بيدوس على السنة من الرسمة ويختار نوع الزرعة ومقاساتها، فالمعمل بيستلم طلب كامل وواضح من أول مرة.",
        "شكل بوابة الدكتور: يبعت الحالة، يتابعها، ويشوف التكلفة.",
      ],
      overview:
        "دنت نورد معمل بيعمل دلائل جراحية لزراعة الأسنان. المنصة فيها 3 أجزاء: موقع بالدنماركي والإنجليزي، وبوابة خاصة الدكتور بيرفع فيها الأشعة ويتابع كل حالة ويوافق على الخطة، ولوحة تحكم المعمل بيحرك منها الحالات ويرد على الدكاترة ويعدل أي كلمة أو صورة في الموقع. اللينك بيفتح موقع المعمل الحقيقي.",
      businessProblem:
        "المعمل كان شغال بالإيميل: ملفات أشعة تقيلة، ومحدش عارف الحالة وصلت لفين، ورايح جاي كتير. وكل رد متأخر كان ممكن يخلي الدكتور يبعت الحالة الجاية لمعمل تاني.",
      protects: [
        { title: "العملاء بيبعتوا الشغل من غير إيميلات.", body: "الدكتور بيسجل ويرفع ملفات الأشعة الكبيرة، والرفع بيكمل لوحده لو النت فصل." },
        { title: "الكل عارف كل حالة وصلت لفين.", body: "كل حالة ماشية بمراحل واضحة، والدكتور بيوافق على الخطة ثلاثية الأبعاد من المتصفح قبل التنفيذ." },
        { title: "المعمل بيعدل موقعه بنفسه.", body: "كل نص وصورة وخدمة وسعر بيتعدل من لوحة التحكم، باللغتين." },
      ],
      sections: [
        { heading: "صاحب المعمل خد إيه", body: "موقع احترافي وبوابة للعملاء ولوحة تحكم في سيستم واحد، بلغتين، والبيانات الخاصة متخزنة في أوروبا، ودخول الأدمن بخطوتين." },
        { heading: "اتعمل إزاي", body: "Next.js مع Server Actions، وقاعدة بيانات PostgreSQL على Neon عن طريق Prisma، وCloudflare R2 للملفات. الملفات الكبيرة بتترفع من المتصفح للتخزين على طول، وفيه عارض ثلاثي الأبعاد جوه المتصفح." },
      ],
    },
  },
  {
    slug: "rose-misk",
    title: "Rose Misk — Perfume Store",
    category: "Perfume Brand · Online Store",
    role: "Design & development",
    type: "Online store",
    tagline:
      "A full perfume store: customers pick a scent and a bottle size, pay at checkout and follow their order, while the owner runs stock, offers and orders from one dashboard.",
    gallery: [
      {
        src: "/images/rose-home.webp",
        caption: "The home page leads with new arrivals and best sellers.",
      },
      {
        src: "/images/rose-fragrances.webp",
        caption: "The whole collection, filtered by men, women, unisex, niche or designer.",
      },
      {
        src: "/images/rose-product.webp",
        caption: "Each perfume has its own page with sizes, prices and customer reviews.",
      },
    ],
    overview:
      "Rose Misk sells inspired perfumes across Egypt. The store has a page for every perfume with 30, 50 and 100 ml sizes, customer accounts, a cart and checkout, and an orders page where buyers follow what they bought. Behind it is a dashboard where the owner adds perfumes, changes prices, tracks stock, runs promotions and approves reviews.",
    businessProblem:
      "Selling through Instagram posts and DMs meant answering the same price question all day, losing track of orders, and no way to see what sells. The brand needed a real shop that takes orders by itself and a simple way to run it.",
    protects: [
      {
        title: "Orders come in on their own.",
        body: "Customers choose a size, see the price and check out without a single message to the owner.",
      },
      {
        title: "The owner runs it from one place.",
        body: "Products, stock, promotions, orders, users and reviews, all in one dashboard that works on a phone.",
      },
      {
        title: "The brand looks premium.",
        body: "A clean black and gold store with a dark mode, made for a perfume house, not a generic template.",
      },
    ],
    sections: [
      {
        heading: "What the owner got",
        body: "A store to link from Instagram and Facebook, accounts so customers come back, and a dashboard that shows every order and what's running low.",
      },
      {
        heading: "How it's built",
        body: "Next.js with server-rendered pages, a PostgreSQL database through Prisma, secure sign-in with email verification, and image uploads for new perfumes.",
      },
    ],
    tech: ["Next.js 16", "React 19", "TypeScript", "Tailwind v4", "Prisma 7", "PostgreSQL", "Better Auth"],
    liveLink: "https://rose-misk.vercel.app",
    liveLabel: "rose-misk.vercel.app",
    codeLink: "",
    ar: {
      title: "روز مسك — متجر عطور",
      category: "براند عطور · متجر أونلاين",
      role: "تصميم وتنفيذ",
      type: "متجر أونلاين",
      tagline:
        "متجر عطور كامل: العميل بيختار الريحة والحجم ويطلب ويتابع أوردره، وصاحب البراند بيدير المخزون والعروض والطلبات من داشبورد واحدة.",
      captions: [
        "الصفحة الرئيسية بتبدأ بالجديد والأكتر مبيعًا.",
        "كل العطور، مع فلاتر رجالي وحريمي ويونيسكس ونيش وديزاينر.",
        "كل عطر ليه صفحة فيها الأحجام والأسعار وتقييمات العملاء.",
      ],
      overview:
        "روز مسك براند بيبيع عطور مستوحاة في كل مصر. المتجر فيه صفحة لكل عطر بأحجام 30 و50 و100 مل، وحسابات للعملاء، وسلة ودفع، وصفحة طلبات العميل يتابع منها أوردره. ووراه داشبورد صاحب البراند بيضيف منها العطور ويغيّر الأسعار ويتابع المخزون ويعمل عروض ويوافق على التقييمات.",
      businessProblem:
        "البيع من بوستات إنستجرام والرسايل كان معناه إنك ترد على سؤال «بكام؟» طول اليوم، والطلبات بتضيع، ومفيش أي طريقة تعرف إيه اللي بيتباع. البراند كان محتاج متجر حقيقي ياخد الأوردرات لوحده، وطريقة سهلة يديره بيها.",
      protects: [
        { title: "الأوردرات بتيجي لوحدها.", body: "العميل بيختار الحجم ويشوف السعر ويطلب، من غير ولا رسالة لصاحب البراند." },
        { title: "صاحب البراند بيدير كله من مكان واحد.", body: "المنتجات والمخزون والعروض والطلبات والعملاء والتقييمات، في داشبورد واحدة شغالة على الموبايل." },
        { title: "البراند شكله فخم.", body: "متجر أسود ودهبي ومعاه وضع ليلي، معمول لبراند عطور مش قالب عادي." },
      ],
      sections: [
        { heading: "صاحب البراند خد إيه", body: "متجر يحط لينكه على إنستجرام وفيسبوك، وحسابات للعملاء عشان يرجعوا تاني، وداشبورد بتوريه كل أوردر وإيه اللي قرّب يخلص." },
        { heading: "اتعمل إزاي", body: "Next.js مع صفحات بتتجهز على السيرفر، وقاعدة بيانات PostgreSQL عن طريق Prisma، وتسجيل دخول آمن بتأكيد الإيميل، ورفع صور للعطور الجديدة." },
      ],
    },
  },
];
