/**
 * The site's two languages. English lives at /en, Arabic at /ar. Every
 * user-facing string on the public site comes from here, so both versions
 * always say the same thing.
 */
export const LANGS = ["en", "ar"] as const;
export type Lang = (typeof LANGS)[number];

export function isLang(value: string): value is Lang {
  return (LANGS as readonly string[]).includes(value);
}

export const dir = (lang: Lang) => (lang === "ar" ? "rtl" : "ltr");

const en = {
  meta: {
    title: "Mustafa Melake — Websites That Sell, for Restaurants, Shops & Teachers",
    description:
      "Online menus with ordering, online stores and teacher platforms, in Arabic and English, with a dashboard you control. Try the ready-made demos.",
    ogTitle: "Websites that sell, with a dashboard you control.",
    ogCategory: "Web Developer for Businesses",
  },
  nav: {
    home: "Mustafa Melake home",
    demos: "Ready-made sites",
    work: "Client work",
    process: "How it works",
    about: "About",
    cta: "Get in touch",
    switchLabel: "العربية",
    switchAria: "اقرأ الموقع بالعربي",
  },
  hero: {
    line1: "Websites",
    line2: "That Sell",
    greeting: "Hi, I'm Mustafa. I build websites that bring you orders.",
    bio: [
      "Online menus, ordering and online stores for ",
      "restaurants, shops and teachers",
      ", plus custom systems for businesses like clinics and labs. Your customers order from their phone, the order reaches you the second it's placed, and you change prices and photos yourself.",
    ],
    seeDemos: "Try the demos",
    portraitAlt: "Mustafa Melake, web developer",
    since: "/ Building since 2024",
  },
  demos: {
    title: "Full websites with a dashboard. Try one, then get yours.",
    intro:
      "Each one is a complete, working system: the site your customers order from, and the dashboard where you see every order, every sale and every branch. Open one on your phone and place a test order. Yours gets your name, your photos, your menu and your colours.",
    demoNote: "Demo with a made-up brand",
    newTab: " (opens in a new tab)",
    tryIt: "Open the demo",
    ask: "Ask for the price",
    included: "What you get",
    askMessage: (name: string) => `Hi Mustafa, I saw the ${name} demo and I want a site like it.`,
  },
  work: {
    title: "Sites I've delivered",
    intro: "Real businesses, live today. Open them and see for yourself.",
    howItWorks: "The full story",
    openLive: "Open the live site",
    newTab: " (opens in a new tab)",
    ctaTitle: "Want one like this for your business?",
    ctaBody:
      "Tell me what you sell and how orders reach you today. I'll reply with what I'd build and what it costs.",
  },
  process: {
    title: "From first message to live site",
    steps: [
      {
        title: "We talk on WhatsApp",
        body: "You tell me what you sell, your branches and how you take orders today. I send you a clear price.",
      },
      {
        title: "I build your site",
        body: "Your name, menu or products, photos and colours, in Arabic, English or both. You see it on your phone as it grows.",
      },
      {
        title: "You review and change",
        body: "We adjust until it feels right. Nothing goes live before you approve it.",
      },
      {
        title: "Live, and yours to run",
        body: "Your site goes live on your own link, with a dashboard to change prices, offers and photos yourself.",
      },
    ],
  },
  about: {
    label: "About",
    stats: [
      { value: "02", label: "Businesses live with my sites" },
      { value: "03", label: "Ready-made sites you can try" },
      { value: "AR/EN", label: "Arabic, English, or both" },
      { value: "24h", label: "I reply to every message within a day" },
    ],
    name: "Mustafa Melake",
    role: "Web developer, Cairo",
    statement:
      "I build websites that do one job: turn visitors into orders. Clear prices, a big order button, and pages that open fast on a normal phone connection.",
    body:
      "I design and build the whole thing myself, from the page your customer sees to the dashboard you use. Arabic and right-to-left layouts are built in from the start, not translated at the end.",
    builtWith: "What I build with",
    seeWork: "See the demos",
    promises: [
      {
        title: "Made for the phone",
        body: "Your customers order from their phones, so every page is designed for a small screen first.",
      },
      {
        title: "Orders straight to you",
        body: "Every order lands on your dashboard or kitchen screen the moment it's placed, with items, quantities and total, at the right branch.",
      },
      {
        title: "You stay in control",
        body: "Change prices, offers and photos from your own dashboard, without calling a developer.",
      },
      {
        title: "Found on Google",
        body: "Clean pages, fast loading and proper titles, so people searching for you find you.",
      },
      {
        title: "Screens that update themselves",
        body: "I can build your site on Supabase: a new order shows on the kitchen screen by itself, the customer watches it move, and the database lets each person see only what is theirs.",
      },
      {
        title: "An AI assistant, if you want one",
        body: "I can add a chat that answers from your own menu or products, day or night: what has no meat, what fits the budget. It's an optional extra.",
      },
    ],
  },
  contact: {
    label: "Get in touch",
    title1: "READY TO",
    title2: "SELL ONLINE?",
    intro1:
      "Tell me about your restaurant, shop or classes: what you sell, how many branches, and how orders reach you today. I'll reply with ",
    introStrong: "what I'd build and what it costs",
    emailLabel: "Email me",
    copyAria: "Copy email address to clipboard",
    copied: "Email copied.",
    locationLabel: "Location",
    location: "Cairo, Egypt",
    locationExtra: "| Working with clients everywhere",
    or: "or send a message",
    name: "Name",
    namePh: "Your name",
    email: "Email",
    subject: "Subject",
    subjectPh: "e.g. Online menu for my restaurant",
    message: "Message",
    messagePh: "What do you sell, how many branches, and how do orders reach you today?",
    send: "Send message",
    sending: "Sending…",
    sentTitle: "Message received!",
    sentBody: "I'll get back to you within 24 hours.",
    error: "The message didn't send. Check your connection and try again, or message me on WhatsApp.",
  },
  footer: {
    title: ["LET'S GET YOU ", "ORDERS", "."],
    contact: "Contact me",
    rights: "All rights reserved.",
  },
  project: {
    back: "Back to the work",
    category: "Category",
    role: "Role",
    type: "Type",
    visitLive: "Visit the live site",
    tryDemo: "Try the live demo",
    source: "View source",
    problemEyebrow: "The problem",
    problemTitle: "What was at stake",
    protectsEyebrow: "What the owner gets",
    protectsTitle: "In plain terms",
    under: "The full story",
    builtWith: "Built with",
    outcomesEyebrow: "Outcomes",
    outcomesTitle: "The results that matter",
    notFound: "Project not found",
  },
  contactAction: {
    whatsapp: "Chat on WhatsApp",
    booking: "Book a call",
    message: "Send me a message",
  },
  demoBadge: "Demo",
};

export type Dict = typeof en;

const ar: Dict = {
  meta: {
    title: "مصطفى مليك — مواقع بتبيع للمطاعم والمحلات والمدرسين",
    description:
      "منيو أونلاين بالطلب، ومتاجر أونلاين، ومنصات للمدرسين، بالعربي والإنجليزي، ومعاها لوحة تحكم في إيدك. جرّب المواقع الجاهزة.",
    ogTitle: "مواقع بتبيع، ولوحة التحكم في إيدك.",
    ogCategory: "مطوّر مواقع للبيزنس",
  },
  nav: {
    home: "الرئيسية — مصطفى مليك",
    demos: "مواقع جاهزة",
    work: "شغل للعملاء",
    process: "إزاي بنشتغل",
    about: "عنّي",
    cta: "كلّمني",
    switchLabel: "English",
    switchAria: "Read the site in English",
  },
  hero: {
    line1: "مواقع",
    line2: "بتبيع",
    greeting: "أهلًا، أنا مصطفى. بعمل مواقع بتجيبلك أوردرات.",
    bio: [
      "منيو أونلاين بالطلب ومتاجر أونلاين لـ",
      "المطاعم والمحلات والمدرسين",
      "، وسيستمات مخصوصة لعيادات ومعامل وغيرها. عميلك يطلب من موبايله، الأوردر يوصلك في نفس اللحظة، وإنت تغيّر الأسعار والصور بنفسك.",
    ],
    seeDemos: "جرّب المواقع الجاهزة",
    portraitAlt: "مصطفى مليك، مطوّر مواقع",
    since: "/ شغّال من 2024",
  },
  demos: {
    title: "مواقع كاملة بلوحة تحكم. جرّبها، وخد زيها لشغلك.",
    intro:
      "كل واحد فيهم سيستم كامل وشغّال: الموقع اللي عميلك بيطلب منه، ولوحة التحكم اللي بتشوف فيها كل أوردر وكل مبيعات وكل فرع. افتحه من موبايلك وابعت أوردر تجريبي. موقعك هيبقى باسمك وصورك ومنيوك وألوانك.",
    demoNote: "ديمو باسم وهمي",
    newTab: " (بيفتح في تاب جديدة)",
    tryIt: "افتح الموقع",
    ask: "اسأل عن السعر",
    included: "هتاخد إيه",
    askMessage: (name: string) => `أهلًا مصطفى، شفت ديمو ${name} وعايز موقع زيه.`,
  },
  work: {
    title: "مواقع سلّمتها",
    intro: "بيزنس حقيقي، مواقعه شغالة النهارده. افتحها وشوف بنفسك.",
    howItWorks: "الحكاية كاملة",
    openLive: "افتح الموقع",
    newTab: " (بيفتح في تاب جديدة)",
    ctaTitle: "عايز موقع زي ده لشغلك؟",
    ctaBody: "قولّي بتبيع إيه والأوردرات بتوصلك إزاي النهارده، وأنا أرد عليك بالموقع اللي هعمله وتكلفته.",
  },
  process: {
    title: "من أول رسالة لحد ما موقعك يشتغل",
    steps: [
      {
        title: "نتكلم على واتساب",
        body: "تقولّي بتبيع إيه، وعندك كام فرع، وبتاخد الأوردرات إزاي. وأبعتلك سعر واضح.",
      },
      {
        title: "أبني موقعك",
        body: "باسمك ومنيوك أو منتجاتك وصورك وألوانك، بالعربي أو الإنجليزي أو الاتنين. وتتابعه على موبايلك وهو بيكبر.",
      },
      {
        title: "تراجع وتعدّل",
        body: "بنظبط لحد ما يعجبك. مفيش حاجة بتنزل قبل ما توافق.",
      },
      {
        title: "يشتغل، وتديره بنفسك",
        body: "موقعك بينزل على لينك باسمك، ومعاه لوحة تحكم تغيّر منها الأسعار والعروض والصور.",
      },
    ],
  },
  about: {
    label: "عنّي",
    stats: [
      { value: "02", label: "بيزنس شغالين بمواقعي" },
      { value: "03", label: "مواقع جاهزة تقدر تجرّبها" },
      { value: "AR/EN", label: "عربي أو إنجليزي أو الاتنين" },
      { value: "24 ساعة", label: "برد على أي رسالة في نفس اليوم" },
    ],
    name: "مصطفى مليك",
    role: "مطوّر مواقع، القاهرة",
    statement:
      "بعمل مواقع ليها هدف واحد: الزائر يبقى أوردر. أسعار واضحة، وزرار طلب كبير، وصفحات بتفتح بسرعة على نت الموبايل العادي.",
    body:
      "بصمم وببني كل حاجة بنفسي، من الصفحة اللي عميلك بيشوفها لحد لوحة التحكم اللي إنت بتستخدمها. والعربي واتجاه الكتابة من اليمين معمولين من الأول، مش ترجمة في الآخر.",
    builtWith: "بشتغل بإيه",
    seeWork: "شوف المواقع الجاهزة",
    promises: [
      {
        title: "معمول للموبايل",
        body: "عملاءك بيطلبوا من موبايلاتهم، فكل صفحة متصممة للشاشة الصغيرة الأول.",
      },
      {
        title: "الأوردر يوصلك على طول",
        body: "كل أوردر بيظهر على لوحة التحكم أو شاشة المطبخ في نفس اللحظة، بالأصناف والكميات والإجمالي، وللفرع الصح.",
      },
      {
        title: "التحكم في إيدك",
        body: "غيّر الأسعار والعروض والصور من لوحة التحكم بتاعتك، من غير ما تكلم مبرمج.",
      },
      {
        title: "يظهر على جوجل",
        body: "صفحات نضيفة وسريعة وعناوين مظبوطة، فاللي بيدوّر عليك يلاقيك.",
      },
      {
        title: "شاشات بتتحدّث لوحدها",
        body: "أقدر أبني موقعك على Supabase: الأوردر الجديد يظهر على شاشة المطبخ لوحده، والعميل يتابعه خطوة بخطوة، وقاعدة البيانات نفسها متخليش حد يشوف غير اللي يخصه.",
      },
      {
        title: "مساعد AI لو تحب",
        body: "أقدر أضيفلك شات يرد من المنيو أو المنتجات بتاعتك في أي وقت: إيه اللي من غير لحمة، وإيه اللي على قد الميزانية. إضافة اختيارية.",
      },
    ],
  },
  contact: {
    label: "كلّمني",
    title1: "جاهز",
    title2: "تبيع أونلاين؟",
    intro1:
      "احكيلي عن مطعمك أو محلك أو دروسك: بتبيع إيه، وعندك كام فرع، والأوردرات بتوصلك إزاي النهارده. وأنا أرد عليك بـ",
    introStrong: "الموقع اللي هعمله وتكلفته",
    emailLabel: "ابعتلي إيميل",
    copyAria: "انسخ الإيميل",
    copied: "اتنسخ الإيميل.",
    locationLabel: "المكان",
    location: "القاهرة، مصر",
    locationExtra: "| بشتغل مع عملاء من أي مكان",
    or: "أو ابعت رسالة",
    name: "الاسم",
    namePh: "اسمك",
    email: "الإيميل",
    subject: "الموضوع",
    subjectPh: "مثلًا: منيو أونلاين لمطعمي",
    message: "الرسالة",
    messagePh: "بتبيع إيه، وعندك كام فرع، والأوردرات بتوصلك إزاي النهارده؟",
    send: "ابعت الرسالة",
    sending: "بيتبعت…",
    sentTitle: "الرسالة وصلت!",
    sentBody: "هرد عليك خلال 24 ساعة.",
    error: "الرسالة متبعتتش. اتأكد من النت وجرّب تاني، أو كلّمني على واتساب.",
  },
  footer: {
    title: ["يلا ", "نجيبلك", " أوردرات."],
    contact: "كلّمني",
    rights: "كل الحقوق محفوظة.",
  },
  project: {
    back: "ارجع للشغل",
    category: "المجال",
    role: "دوري",
    type: "النوع",
    visitLive: "افتح الموقع",
    tryDemo: "جرّب الديمو",
    source: "الكود",
    problemEyebrow: "المشكلة",
    problemTitle: "كان إيه على المحك",
    protectsEyebrow: "صاحب الشغل خد إيه",
    protectsTitle: "بالبلدي",
    under: "الحكاية كاملة",
    builtWith: "اتعمل بـ",
    outcomesEyebrow: "النتايج",
    outcomesTitle: "النتايج اللي تفرق",
    notFound: "المشروع مش موجود",
  },
  contactAction: {
    whatsapp: "كلّمني على واتساب",
    booking: "احجز مكالمة",
    message: "ابعتلي رسالة",
  },
  demoBadge: "ديمو",
};

export function getDict(lang: Lang): Dict {
  return lang === "ar" ? ar : en;
}

/** Path of the same page in the other language. */
export function otherLangPath(lang: Lang, path = ""): string {
  return `/${lang === "ar" ? "en" : "ar"}${path}`;
}
