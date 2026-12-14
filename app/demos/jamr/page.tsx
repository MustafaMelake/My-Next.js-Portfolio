import type { Metadata } from "next";
import Image from "next/image";
import { Lalezar, Tajawal } from "next/font/google";
import { Clock, MapPin, Phone, Truck } from "lucide-react";
import { DemoBar } from "@/components/demos/DemoBar";
import { CartProvider } from "@/components/demos/cart";
import { egp } from "@/components/demos/money";
import { CartButton, CartDrawer, MobileCartBar } from "@/components/demos/CartDrawer";
import { AddButton } from "@/components/demos/AddButton";
import { whatsappWith } from "@/lib/site";
import { BRANCHES, DELIVERY_FEE, MENU, OFFER } from "./data";

const display = Lalezar({ weight: "400", subsets: ["arabic", "latin"], variable: "--f-display" });
const body = Tajawal({ weight: ["400", "500", "700", "800"], subsets: ["arabic", "latin"] });

export const metadata: Metadata = {
  title: "جمر للمشويات — ديمو موقع مطعم",
  description: "ديمو موقع مطعم: منيو بالصور والأسعار، سلة، والطلب يوصل على واتساب الفرع.",
};

const theme = {
  "--panel": "#1C1714",
  "--ink": "#F4EEE6",
  "--muted": "#A89D94",
  "--line": "#3A322C",
  "--soft": "#26201B",
  "--accent": "#E2552B",
  "--accent-ink": "#FFFFFF",
} as React.CSSProperties;

const offerDish = MENU.flatMap((s) => s.dishes).find((d) => d.id === OFFER.id)!;

export default function JamrPage() {
  return (
    <CartProvider storageKey="demo-jamr-cart">
      <div style={theme} className={`${body.className} ${display.variable} min-h-dvh bg-[#15110E] text-[#F4EEE6]`}>
        <DemoBar name="مطعم جمر" />

        <header className="sticky top-0 z-40 border-b border-white/10 bg-[#15110E]/90 backdrop-blur">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
            <a href="#top" className="font-(family-name:--f-display) text-4xl leading-none text-[#E2552B]">
              جمر
            </a>
            <nav className="hidden gap-7 text-[15px] font-medium text-[#D9CFC6] md:flex">
              <a href="#menu" className="hover:text-white">المنيو</a>
              <a href="#offer" className="hover:text-white">العروض</a>
              <a href="#branches" className="hover:text-white">الفروع</a>
              <a href="#booking" className="hover:text-white">حجز العزومات</a>
            </nav>
            <CartButton />
          </div>
        </header>

        <main id="top">
          {/* Hero */}
          <section className="relative isolate overflow-hidden">
            <Image src="/demos/grill/hero.webp" alt="لحمة بتتشوي على الفحم" fill priority sizes="100vw" className="-z-10 object-cover" />
            <div className="absolute inset-0 -z-10 bg-gradient-to-l from-[#15110E] via-[#15110E]/75 to-[#15110E]/20" />
            <div className="mx-auto flex min-h-[78svh] max-w-6xl flex-col justify-end px-4 pb-14 pt-24 md:justify-center md:pb-24">
              <p className="text-lg font-bold text-[#E9B44C]">مشويات على الفحم · شاورما · برجر</p>
              <h1 className="mt-2 font-(family-name:--f-display) text-[7rem] leading-[0.9] text-white md:text-[11rem]">جمر</h1>
              <p className="mt-4 max-w-md text-xl leading-relaxed text-[#E8DED4]">
                ريحة الفحم بتوصلك لحد البيت. اختار من المنيو، والطلب يوصل أقرب فرع ليك في ثانية.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#menu" className="rounded-full bg-[#E2552B] px-7 py-3.5 text-lg font-bold text-white transition-transform hover:-translate-y-0.5">
                  اطلب دلوقتي
                </a>
                <a href="#branches" className="rounded-full border border-white/30 px-7 py-3.5 text-lg font-bold text-white hover:bg-white/10">
                  أقرب فرع ليك
                </a>
              </div>
              <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-[15px] text-[#D9CFC6]">
                <li className="flex items-center gap-2"><Truck size={18} className="text-[#E9B44C]" aria-hidden /> توصيل خلال 45 دقيقة</li>
                <li className="flex items-center gap-2"><Clock size={18} className="text-[#E9B44C]" aria-hidden /> مفتوحين لحد 2 بالليل</li>
                <li className="flex items-center gap-2"><MapPin size={18} className="text-[#E9B44C]" aria-hidden /> 3 فروع في القاهرة والجيزة</li>
              </ul>
            </div>
          </section>

          {/* Offer */}
          <section id="offer" className="scroll-mt-16 bg-[#E2552B] text-white">
            <div className="mx-auto grid max-w-6xl items-center gap-6 px-4 py-10 md:grid-cols-[auto_1fr_auto] md:gap-10">
              <p className="font-(family-name:--f-display) text-5xl leading-none">{OFFER.title}</p>
              <p className="max-w-xl text-lg font-medium leading-relaxed">{OFFER.body}</p>
              <AddButton
                item={{ id: offerDish.id, name: offerDish.name, price: offerDish.price }}
                label="أضف العرض"
                className="justify-self-start bg-[#15110E] px-6 py-3 text-base text-white"
              />
            </div>
          </section>

          {/* Menu */}
          <section id="menu" className="scroll-mt-16 bg-[#F4EEE6] text-[#1C1714]">
            <div className="sticky top-[61px] z-30 border-b border-[#E2D8CC] bg-[#F4EEE6]/95 backdrop-blur">
              <nav aria-label="أقسام المنيو" className="mx-auto flex max-w-6xl gap-2 overflow-x-auto px-4 py-3">
                {MENU.map((s) => (
                  <a key={s.id} href={`#${s.id}`} className="shrink-0 rounded-full border border-[#D8CCBF] px-4 py-2 text-sm font-bold hover:border-[#E2552B] hover:text-[#E2552B]">
                    {s.title}
                  </a>
                ))}
              </nav>
            </div>

            <div className="mx-auto max-w-6xl px-4 py-16">
              <h2 className="font-(family-name:--f-display) text-6xl leading-none">المنيو</h2>
              <p className="mt-3 text-lg text-[#6E625A]">الأسعار شاملة الضريبة. التوصيل {egp(DELIVERY_FEE)} لأي مكان في نطاق الفرع.</p>

              {MENU.map((section) => (
                <div key={section.id} id={section.id} className="scroll-mt-36 pt-14">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 border-b-2 border-[#1C1714] pb-3">
                    <h3 className="text-3xl font-extrabold">{section.title}</h3>
                    {section.note ? <p className="text-[#6E625A]">{section.note}</p> : null}
                  </div>

                  {section.dishes.some((d) => d.image) ? (
                    <ul className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                      {section.dishes.map((d) => (
                        <li key={d.id} className="group flex flex-col overflow-hidden rounded-3xl bg-white shadow-[0_1px_0_#E2D8CC]">
                          <div className="relative aspect-square overflow-hidden">
                            <Image src={d.image!} alt={d.name} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                            {d.tag ? (
                              <span className="absolute start-3 top-3 rounded-full bg-[#E2552B] px-3 py-1 text-xs font-bold text-white">{d.tag}</span>
                            ) : null}
                          </div>
                          <div className="flex flex-1 flex-col p-5">
                            <h4 className="text-xl font-extrabold">{d.name}</h4>
                            <p className="mt-1.5 flex-1 leading-relaxed text-[#6E625A]">{d.desc}</p>
                            <div className="mt-4 flex items-center justify-between">
                              <p className="text-xl font-extrabold tabular-nums">{egp(d.price)}</p>
                              <AddButton item={{ id: d.id, name: d.name, price: d.price }} className="bg-[#1C1714] text-white hover:bg-[#E2552B]" />
                            </div>
                          </div>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <ul className="mt-2 divide-y divide-[#E2D8CC]">
                      {section.dishes.map((d) => (
                        <li key={d.id} className="flex items-center justify-between gap-4 py-4">
                          <div>
                            <p className="text-lg font-bold">{d.name}</p>
                            <p className="text-sm text-[#6E625A]">{d.desc}</p>
                          </div>
                          <div className="flex items-center gap-4">
                            <p className="font-extrabold tabular-nums">{egp(d.price)}</p>
                            <AddButton item={{ id: d.id, name: d.name, price: d.price }} className="border border-[#1C1714] hover:bg-[#1C1714] hover:text-white" />
                          </div>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* Branches */}
          <section id="branches" className="scroll-mt-16">
            <div className="mx-auto max-w-6xl px-4 py-20">
              <h2 className="font-(family-name:--f-display) text-6xl leading-none">فروعنا</h2>
              <p className="mt-3 text-lg text-[#A89D94]">اختار الفرع وقت الطلب، والأوردر يوصله على واتساب على طول.</p>
              <ul className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
                {BRANCHES.map((b) => (
                  <li key={b.name} className="rounded-3xl border border-white/10 bg-[#1C1714] p-6">
                    <h3 className="text-2xl font-extrabold">{b.name}</h3>
                    <p className="mt-3 flex gap-2 text-[#D9CFC6]"><MapPin size={18} className="mt-1 shrink-0 text-[#E2552B]" aria-hidden />{b.address}</p>
                    <p className="mt-2 flex gap-2 text-[#D9CFC6]"><Clock size={18} className="mt-1 shrink-0 text-[#E2552B]" aria-hidden />{b.hours}</p>
                    <div className="mt-6 flex gap-2">
                      <a href={`tel:${b.phone}`} className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#E2552B] py-2.5 font-bold text-white">
                        <Phone size={16} aria-hidden /> اتصل
                      </a>
                      <a
                        href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(b.address + " القاهرة")}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-white/25 py-2.5 font-bold hover:bg-white/10"
                      >
                        <MapPin size={16} aria-hidden /> الخريطة
                      </a>
                    </div>
                    <p className="mt-3 text-xs text-[#7D726A]">أرقام تجريبية للديمو</p>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Booking */}
          <section id="booking" className="scroll-mt-16 border-t border-white/10">
            <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-20 md:grid-cols-2">
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl">
                <Image src="/demos/grill/hall.webp" alt="صالة المطعم" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
              </div>
              <div>
                <h2 className="font-(family-name:--f-display) text-5xl leading-none md:text-6xl">عزومة أو عيد ميلاد؟</h2>
                <p className="mt-4 text-lg leading-relaxed text-[#D9CFC6]">
                  عندنا صالات للعيلة لحد 40 فرد. ابعتلنا العدد والميعاد، ونجهزلك الترابيزة والمنيو.
                </p>
                <a
                  href={whatsappWith("أهلًا، عايز أحجز ترابيزة في مطعم جمر (ديمو).")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-flex rounded-full bg-[#E9B44C] px-7 py-3.5 text-lg font-bold text-[#15110E]"
                >
                  احجز على واتساب
                </a>
              </div>
            </div>
          </section>
        </main>

        <footer className="border-t border-white/10 pb-24 md:pb-0">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-8 text-sm text-[#A89D94]">
            <p className="font-(family-name:--f-display) text-3xl text-[#E2552B]">جمر</p>
            <p>جمر اسم تجريبي. الأسعار والفروع أمثلة.</p>
          </div>
        </footer>

        <CartDrawer brand="جمر" branches={BRANCHES.map((b) => b.name)} deliveryFee={DELIVERY_FEE} />
        <MobileCartBar />
      </div>
    </CartProvider>
  );
}
