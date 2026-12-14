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
export const SEED_REVISION = 2;

/** Projects that were on the site before and are now hidden (not deleted). */
export const RETIRED_SLUGS = ["patisserie", "bistro", "ali-baba"];

/**
 * Starting content: client work only. The ready-made website demos live in
 * lib/demos.ts. The live site reads projects from MongoDB (managed in
 * /admin); this list seeds an empty database and is the fallback whenever the
 * database is unreachable, so the site never renders without work to show.
 */
export const SEED_PROJECTS: Project[] = [
  {
    slug: "rose-misk",
    title: "Rose Misk — Perfume Store",
    category: "Perfume Brand · Online Store",
    role: "Design & development",
    type: "Online store",
    tagline:
      "A perfume store with more than 200 fragrances that helps each customer find a scent they'll love, then order it in a few taps.",
    gallery: [
      {
        src: "/images/rose-home.webp",
        caption: "The home page sets the brand's mood from the first second.",
      },
      {
        src: "/images/rose-fragrances.webp",
        caption: "The full collection, filtered by who it's for, season, size and scent family.",
      },
      {
        src: "/images/rose-families.webp",
        caption: "Customers start from the notes they already love.",
      },
    ],
    overview:
      "Rose Misk sells oil-based and designer-inspired perfumes across Egypt. Customers browse the whole collection, filter it by season, gender and scent family, and use a scent finder that suggests perfumes from the ones they already wear. Orders and questions go straight to the brand on WhatsApp.",
    businessProblem:
      "With hundreds of perfumes, customers don't know where to start, and a long list of Instagram posts doesn't help them choose. Every unanswered “what do you recommend?” was a lost sale. The brand needed a store that does the recommending for them.",
    protects: [
      {
        title: "Customers find a scent faster.",
        body: "Filters and scent families narrow 200+ perfumes down to a handful in a few taps.",
      },
      {
        title: "The brand looks premium.",
        body: "Photography, type and motion made for a perfume house, not a generic shop template.",
      },
      {
        title: "Every visit can turn into an order.",
        body: "A WhatsApp button is always on screen, so a curious visitor becomes a conversation with the brand.",
      },
    ],
    sections: [
      {
        heading: "What the owner got",
        body: "One link for Instagram and Facebook that shows the whole collection, recommends perfumes on its own, and sends buyers to WhatsApp ready to order.",
      },
      {
        heading: "How it's built",
        body: "Next.js with server-rendered pages, optimised images for a large catalogue, and filtering on the server so the collection stays fast on a phone.",
      },
    ],
    tech: ["Next.js 16", "React 19", "TypeScript", "Tailwind v4", "Prisma 7", "PostgreSQL", "Framer Motion"],
    liveLink: "https://rosemisk.store",
    liveLabel: "rosemisk.store",
    codeLink: "",
    ar: {
      title: "روز مسك — متجر عطور",
      category: "براند عطور · متجر أونلاين",
      role: "تصميم وتنفيذ",
      type: "متجر أونلاين",
      tagline:
        "متجر لأكتر من 200 عطر، بيساعد كل عميل يلاقي الريحة اللي هتعجبه ويطلبها في كام ضغطة.",
      captions: [
        "الصفحة الرئيسية بتعرّف العميل بروح البراند من أول ثانية.",
        "كل العطور، مع فلاتر للنوع والموسم والحجم وعيلة الريحة.",
        "العميل بيبدأ من الروايح اللي بيحبها أصلًا.",
      ],
      overview:
        "روز مسك براند بيبيع عطور زيتية وعطور مستوحاة من الماركات العالمية في كل مصر. العميل بيتصفح كل العطور، ويفلترها حسب الموسم والنوع وعيلة الريحة، وفيه أداة بتقترح عليه عطور شبه اللي بيستخدمها. الطلبات والأسئلة بتوصل للبراند على واتساب على طول.",
      businessProblem:
        "مع مئات العطور، العميل مش عارف يبدأ منين، وبوستات إنستجرام الكتير مش بتساعده يختار. وكل سؤال «تنصحني بإيه؟» ملوش رد كان بيعة ضايعة. البراند كان محتاج متجر يرشّح للعميل بداله.",
      protects: [
        { title: "العميل بيلاقي ريحته أسرع.", body: "الفلاتر وعيلات الروايح بتقلل الـ200 عطر لكام اختيار في ثواني." },
        { title: "البراند شكله فخم.", body: "صور وخطوط وحركة معمولة لبراند عطور، مش قالب متجر عادي." },
        { title: "كل زيارة ممكن تبقى أوردر.", body: "زرار واتساب ظاهر دايمًا، فأي زائر مهتم بيتحول لمحادثة مع البراند." },
      ],
      sections: [
        { heading: "صاحب البراند خد إيه", body: "لينك واحد لإنستجرام وفيسبوك بيعرض كل العطور، ويرشّح لوحده، ويبعت المشتري على واتساب جاهز يطلب." },
        { heading: "اتعمل إزاي", body: "Next.js مع صفحات بتتجهز على السيرفر، وصور متظبطة لكتالوج كبير، وفلترة على السيرفر عشان الموقع يفضل سريع على الموبايل." },
      ],
    },
  },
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
        src: "/images/dentnord-portal.webp",
        caption: "A preview of the dentist portal: send a case, follow it, see the estimate.",
      },
      {
        src: "/images/dentnord-cases.webp",
        caption: "Case studies the lab adds and edits from its own dashboard.",
      },
    ],
    overview:
      "Dentnord makes surgical guides for dental implants. The platform has three parts: a public website in Danish and English, a private portal where dentists upload scans, follow each case and approve the plan, and an admin dashboard where the lab moves cases forward, replies to dentists and edits every word and photo on the site. The version linked here runs with example content.",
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
    liveLink: "https://dentnord.vercel.app",
    liveLabel: "dentnord.vercel.app",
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
        "شكل بوابة الدكتور: يبعت الحالة، يتابعها، ويشوف التكلفة.",
        "حالات سابقة المعمل بيضيفها ويعدلها من لوحة التحكم.",
      ],
      overview:
        "دنت نورد معمل بيعمل دلائل جراحية لزراعة الأسنان. المنصة فيها 3 أجزاء: موقع بالدنماركي والإنجليزي، وبوابة خاصة الدكتور بيرفع فيها الأشعة ويتابع كل حالة ويوافق على الخطة، ولوحة تحكم المعمل بيحرك منها الحالات ويرد على الدكاترة ويعدل أي كلمة أو صورة في الموقع. النسخة اللي في اللينك شغالة ببيانات تجريبية.",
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
];
