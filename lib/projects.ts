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

/**
 * Starting content. The live site reads projects from MongoDB (managed in
 * /admin); this list seeds an empty database and is the fallback whenever the
 * database is unreachable, so the site never renders without work to show.
 */
export const SEED_PROJECTS: Project[] = [
  {
    slug: "patisserie",
    title: "Multi-Branch Patisserie — Online Store",
    category: "Bakery & Café · Multi-Branch",
    role: "Designer & Developer",
    type: "Online store and branch dashboard",
    tagline:
      "One online store for a patisserie with several branches: each branch handles its own orders, and the owner sees every sale in one dashboard.",
    gallery: [
      {
        src: "/images/patisserie-home.png",
        caption:
          "The customer storefront — a fast, server-rendered shopfront for the patisserie brand.",
      },
      {
        src: "/images/patisserie-dashboard.png",
        caption:
          "The branch control room — live per-branch sales, peak-hour demand, and best-sellers in one view.",
      },
      {
        src: "/images/patisserie-catalog.png",
        caption:
          "The product catalog — category filtering with live, server-set discount pricing.",
      },
    ],
    overview:
      "A production-grade e-commerce platform for an oriental-pastry business with several branches, pairing a customer storefront with a role-gated admin console. It's built entirely on the Next.js 16 App Router with React Server Components and Server Actions — every page renders fully populated on first load, with no client-side data-fetching layer.",
    businessProblem:
      "Running one online store across several physical branches usually means orders land at the wrong kitchen, managers can see each other's numbers, and the day's totals never quite add up — and every one of those is lost money or lost trust. The business needed a single system where each branch runs itself, prices can't be tampered with, and the revenue figures are simply correct.",
    protects: [
      {
        title: "You get paid the right amount, every time.",
        body: "Prices and discounts are calculated and locked on the server, so a customer physically cannot alter a total to pay less than the price you set.",
      },
      {
        title: "Every branch stays in its lane.",
        body: "Each manager sees and controls only their own branch's orders, stock, and customers — never another location's.",
      },
      {
        title: "Your revenue reports are trustworthy.",
        body: "Money is tracked to the exact cent and counted only once an order is actually delivered, so your figures match reality — and your bank.",
      },
    ],
    // TODO: add a real client testimonial to make the quote block appear.
    // Until this exists, <Testimonial /> renders nothing. Example shape:
    // testimonial: {
    //   quote: "Mustafa rebuilt our checkout and the pricing errors simply stopped.",
    //   name: "Full Name",
    //   role: "Founder",
    //   company: "Company",
    //   avatar: "/images/testimonials/example.jpg", // optional
    // },
    sections: [
      {
        heading: "Architecture & Approach",
        body: "The whole app is server-rendered and server-validated. Prisma queries run directly inside Server Components; every mutation goes through a Server Action guarded by a role check. A pure, dependency-free Discount Engine resolves the best live promotion identically on product cards, the cart, and at checkout — so a customer is always billed exactly what they were shown.",
      },
      {
        heading: "Engineering Highlights",
        body: "Branch-scoped RBAC resolved live from the database; financial-grade Decimal money end to end; race-safe atomic stock control; cursor-based pagination; request-level query dedupe with React cache(); and timezone-exact, DELIVERED-only revenue reporting pinned to Africa/Cairo.",
      },
    ],
    tech: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind v4",
      "Prisma 7",
      "PostgreSQL",
      "Better Auth",
      "Zustand",
      "Zod",
    ],
    // Client name kept private until they agree to be featured, so no live
    // or code link (both show the brand). Add them from /admin later.
    liveLink: "",
    liveLabel: "",
    codeLink: "",
  },
  {
    slug: "rose-misk",
    title: "Rose Misk — Luxury Fragrance Storefront",
    category: "Perfume Brand · Online Store",
    role: "Designer & Developer",
    type: "Online store with admin dashboard",
    tagline:
      "A luxury perfume store with its own admin dashboard, where every price is checked on the server and the last bottle can only be sold once.",
    gallery: [
      {
        src: "/images/rose-misk.png",
        caption:
          "The luxury storefront — a branded shopfront leading with best-sellers and new collections.",
      },
      {
        src: "/images/rosemisk1.png",
        caption:
          "Faceted product browsing — filter fragrances by category and type, resolved on the server.",
      },
      {
        src: "/images/rosemisk2.png",
        caption:
          "The admin command center — revenue, orders, customers, and pending fulfilment at a glance.",
      },
    ],
    overview:
      "Rose Misk is a full-stack storefront and admin dashboard for premium fragrances, built on the Next.js 16 App Router. Its defining trait is a layered security architecture where authentication and validation “live next to the data.”",
    businessProblem:
      "For a premium brand, a checkout that can be tricked into the wrong price — or that oversells stock it doesn't actually have — turns straight into refunds, chargebacks, and reputation damage. The business needed a storefront where the price a customer pays is always the price you set, the last item in stock can only be sold once, and the experience holds together even when the small details go wrong.",
    protects: [
      {
        title: "Checkout can't be gamed.",
        body: "Every price is re-calculated on the server at the moment of payment; whatever the shopper's device claims is discarded. They pay your price — never a forged one.",
      },
      {
        title: "You never sell stock you don't have.",
        body: "Inventory is locked at the instant of purchase, so two shoppers can't both buy the last bottle — no oversells, no refund-and-apology emails.",
      },
      {
        title: "No sale is lost at sign-in.",
        body: "A guest's cart survives logging in — items merged, nothing dropped — so you don't lose the order at the very last step.",
      },
    ],
    sections: [
      {
        heading: "Architecture & Approach",
        body: "Every privileged read and write is a guarded, Zod-validated Server Action; an optimistic edge middleware handles routing while DB-backed guards enforce the real authorization. Checkout re-derives every price from the database and decrements stock with atomic conditional updates, so two shoppers can never buy the last unit.",
      },
      {
        heading: "Engineering Highlights",
        body: "Server-authoritative pricing (client totals discarded); Decimal(10,2) money end to end; idempotent, race-safe cancel-restock; a transactional guest→user cart merge that never loses items; server-derived review ratings; and one canonical revenue rule. The commerce core is regression-tested with Vitest (60/60 passing) under strict TypeScript.",
      },
    ],
    tech: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind v4",
      "Prisma 7",
      "PostgreSQL",
      "Better Auth",
      "Zod",
      "Vitest",
    ],
    liveLink: "https://rosemisk.store",
    liveLabel: "rosemisk.store",
    codeLink: "https://github.com/MustafaMelake/Rose-Misk-Store-E-commerce",
  },
  {
    slug: "bistro",
    title: "Bistro — Restaurant Online Ordering",
    category: "Restaurant · Online Ordering",
    role: "Designer & Developer",
    type: "Arabic ordering site for a 3-branch restaurant",
    demo: true,
    tagline:
      "An Arabic, mobile-first menu and ordering site that sends every order straight to the right branch — no phone tag, no lost Messenger chats.",
    gallery: [
      {
        src: "/images/bistro-home.png",
        caption:
          "The first screen a hungry customer sees — the offer, the brand, and an order button, in Arabic.",
      },
      {
        src: "/images/bistro-menu.png",
        caption:
          "The full menu with photos and prices, so customers choose without waiting for a reply.",
      },
      {
        src: "/images/bistro-branches.png",
        caption:
          "Every branch with one-tap call and WhatsApp, so the order reaches the nearest kitchen.",
      },
    ],
    overview:
      "A demo built for a fried-chicken restaurant with three branches in Menouf and Sers El Layan. It's an Arabic, right-to-left, mobile-first site: home, full menu with a cart, and a branch picker. The customer's order is sent to the chosen branch on WhatsApp, already written out.",
    businessProblem:
      "Most local restaurants take orders through Facebook Messenger and phone calls. Customers wait for someone to send the menu, ask about prices one by one, and give up when nobody answers during the rush. Orders for one branch land at another. This demo shows the restaurant what it looks like when the menu, the prices and the order button are always there.",
    protects: [
      {
        title: "No order lost in the inbox.",
        body: "The customer picks items and a branch, and the order arrives on that branch's WhatsApp fully written: items, quantities and total.",
      },
      {
        title: "Your menu answers the questions.",
        body: "Photos, prices and today's offer are on the page, so staff stop typing the same price list a hundred times a day.",
      },
      {
        title: "Built for the phone in their hand.",
        body: "Arabic, right-to-left and designed for mobile first, because that is where your customers order from.",
      },
    ],
    sections: [
      {
        heading: "How it's built",
        body: "Next.js App Router with server-rendered Arabic pages and Arabic web fonts, a small client-side cart, and WhatsApp deep links per branch. No database is needed to start; a full order dashboard can be added when the restaurant is ready.",
      },
    ],
    tech: ["Next.js 16", "React 19", "TypeScript", "Tailwind v4", "Zustand"],
    liveLink: "https://bistro-demo-seven.vercel.app",
    liveLabel: "bistro-demo-seven.vercel.app",
    codeLink: "",
  },
  {
    slug: "dentnord",
    title: "Dentnord — Dental Lab Platform",
    category: "B2B Platform · Healthcare",
    role: "Sole designer & engineer",
    type: "Marketing site, dentist portal and admin dashboard",
    tagline:
      "A bilingual platform for a Danish dental-implant lab: dentists send cases online, track them, and approve the 3D plan — and the lab runs everything from one dashboard.",
    gallery: [
      {
        src: "/images/dentnord-home.png",
        caption:
          "The lab's new home page — a clear pitch to dentists with one action: submit a case.",
      },
      {
        src: "/images/dentnord-services.png",
        caption:
          "Every service the lab sells, with content the lab edits itself — no developer needed.",
      },
      {
        src: "/images/dentnord-planning.png",
        caption:
          "Service pages that explain the process, in Danish and English.",
      },
    ],
    overview:
      "Dentnord makes custom surgical guides for dental implants and sells to dentists across Denmark. I replaced a static site that kept going down with one platform: a premium marketing site, a private portal where dentists upload scans and follow each case, and an admin dashboard where the lab moves cases forward, messages dentists and edits every word on the site.",
    businessProblem:
      "The lab's old website was a static page on a server that kept running out of space and going offline. Dentists had no way to send a case or see where it was, so everything ran over email, with large scan files and a lot of back-and-forth. Every slow reply was a dentist who might send the next case to another lab.",
    protects: [
      {
        title: "Dentists send cases without emailing you.",
        body: "They sign up, upload scans up to 2 GB each, and the upload resumes by itself if the connection drops.",
      },
      {
        title: "Everyone knows where each case is.",
        body: "Each case moves through clear stages, and the dentist reviews and approves the 3D plan in the browser before anything is produced.",
      },
      {
        title: "Patient data stays private.",
        body: "Built to EU GDPR rules: data stored in the EU, files only reachable through short-lived links, and the admin protected with two-factor sign-in.",
      },
    ],
    sections: [
      {
        heading: "Architecture & Approach",
        body: "Next.js 16 with Server Actions, PostgreSQL on Neon (EU) through Prisma, and Cloudflare R2 for files. Scans upload straight from the browser to storage with signed multipart URLs, so the server never carries the bytes. Every case status change runs through one state machine inside a database transaction, with an audit trail.",
      },
      {
        heading: "Engineering Highlights",
        body: "In-browser 3D viewer for STL/PLY/OBJ models (React Three Fiber), bilingual routing with next-intl, tag-based cache invalidation so content edits go live instantly, Better Auth with roles and admin 2FA, strict security headers, and Playwright end-to-end tests.",
      },
    ],
    tech: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind v4",
      "Prisma 7",
      "PostgreSQL",
      "Better Auth",
      "Three.js",
      "Cloudflare R2",
    ],
    liveLink: "https://dentnord.vercel.app",
    liveLabel: "dentnord.vercel.app",
    codeLink: "",
  },
];
