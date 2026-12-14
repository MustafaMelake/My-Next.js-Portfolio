import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { GOLD } from "@/lib/site";

/**
 * What a business owner can hire me for, each tied to a live example so the
 * claim can be checked in one click. Example slugs must match projects in
 * the dashboard; a missing one simply renders without the link.
 */
const SERVICES = [
  {
    title: "Online menu & ordering",
    body: "Your full menu with photos and prices, and an order button that sends the order to the right branch, already written out. No more typing the price list into Messenger all day.",
    example: { label: "Restaurant ordering demo", slug: "bistro" },
  },
  {
    title: "An online store you control",
    body: "Products, stock, offers and orders in your own dashboard. Prices are checked on the server, so nobody pays less than you set and you never sell an item you don't have.",
    example: { label: "Rose Misk perfume store", slug: "rose-misk" },
  },
  {
    title: "One system for all your branches",
    body: "Each branch manager sees only their own orders and numbers. You see everything, with daily sales you can trust.",
    example: { label: "Multi-branch patisserie", slug: "patisserie" },
  },
  {
    title: "Portals for your clients",
    body: "Customers send files, follow their requests and approve the work in one place, instead of long email threads.",
    example: { label: "Dental lab platform", slug: "dentnord" },
  },
];

export default function ServicesSection({ liveSlugs }: { liveSlugs: string[] }) {
  const live = new Set(liveSlugs);

  return (
    <section id="services" className="border-t border-slate-200 bg-white py-24 md:py-32">
      <div className="container mx-auto grid grid-cols-1 gap-12 px-6 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:h-fit">
          <h2 className="text-4xl font-bold tracking-tight text-slate-900 md:text-5xl">
            What I can build for your business
          </h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-slate-600">
            Websites for restaurants, shops and service businesses, in Arabic, English or
            both. Every one comes with a dashboard, so you change prices and products yourself.
          </p>
          <span aria-hidden className="mt-8 block h-1 w-14 rounded-full" style={{ backgroundColor: GOLD }} />
        </div>

        <ul className="divide-y divide-slate-200 border-y border-slate-200">
          {SERVICES.map((s) => (
            <li key={s.title} className="py-8">
              <h3 className="text-2xl font-bold tracking-tight text-slate-900">{s.title}</h3>
              <p className="mt-3 max-w-xl leading-relaxed text-slate-600">{s.body}</p>
              {live.has(s.example.slug) ? (
                <Link
                  href={`/projects/${s.example.slug}`}
                  className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-slate-900 underline decoration-slate-300 underline-offset-4 hover:decoration-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                >
                  See it: {s.example.label}
                  <ArrowUpRight size={15} aria-hidden />
                </Link>
              ) : null}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
