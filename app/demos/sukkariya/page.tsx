import type { Metadata } from "next";
import Image from "next/image";
import { Almarai, Aref_Ruqaa } from "next/font/google";
import { Clock, MapPin } from "lucide-react";
import { DemoBar } from "@/components/demos/DemoBar";
import { CartProvider } from "@/components/demos/cart";
import { CartButton, CartDrawer, MobileCartBar } from "@/components/demos/CartDrawer";
import { BRANCHES, CATEGORIES, DELIVERY_FEE } from "./data";
import { ProductCard } from "./ProductCard";
import { CakeOrder } from "./CakeOrder";

const display = Aref_Ruqaa({ weight: ["400", "700"], subsets: ["arabic", "latin"], variable: "--f-display" });
const body = Almarai({ weight: ["300", "400", "700", "800"], subsets: ["arabic"] });

export const metadata: Metadata = {
  title: "سُكّرية للحلويات — ديمو موقع حلواني",
  description: "ديمو موقع محل حلويات: منتجات بالكيلو والعلبة، طلب تورتة مخصوصة، وفروع.",
};

const theme = {
  "--panel": "#FBF5EA",
  "--ink": "#23392B",
  "--muted": "#857A6B",
  "--line": "#E4D8C4",
  "--soft": "#F3EADB",
  "--accent": "#23392B",
  "--accent-ink": "#FBF5EA",
} as React.CSSProperties;

export default function SukkariyaPage() {
  return (
    <CartProvider storageKey="demo-sukkariya-cart">
      <div style={theme} className={`${body.className} ${display.variable} min-h-dvh bg-[#FBF5EA] text-[#23392B]`}>
        <DemoBar name="حلواني سُكّرية" />

        <header className="sticky top-0 z-40 border-b border-[#E4D8C4] bg-[#FBF5EA]/90 backdrop-blur">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-2">
            <a href="#top" className="font-(family-name:--f-display) text-4xl font-bold leading-[1.6] text-[#23392B]">
              سُكّرية
            </a>
            <nav className="hidden gap-7 text-[15px] font-bold text-[#4C4337] md:flex">
              {CATEGORIES.map((c) => (
                <a key={c.id} href={`#${c.id}`} className="hover:text-[#C98A2B]">{c.title}</a>
              ))}
              <a href="#cake" className="hover:text-[#C98A2B]">تورتة مخصوصة</a>
              <a href="#branches" className="hover:text-[#C98A2B]">الفروع</a>
            </nav>
            <CartButton />
          </div>
        </header>

        <main id="top">
          {/* Hero */}
          <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 pb-16 pt-10 md:grid-cols-[1.1fr_1fr] md:pb-24 md:pt-16">
            <div>
              <p className="font-bold text-[#C98A2B]">حلويات شرقي · تورت · مخبوزات</p>
              <h1 className="mt-3 font-(family-name:--f-display) text-6xl font-bold leading-[1.5] md:text-8xl md:leading-[1.45]">
                حلاوة كل مناسبة
              </h1>
              <p className="mt-4 max-w-md text-xl leading-relaxed text-[#4C4337]">
                كنافة وبقلاوة بالسمنة البلدي، وتورت بالكلام اللي تحبه. اطلب بالكيلو أو بالعلبة، واستلم من أقرب فرع أو يوصلك البيت.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#oriental" className="rounded-full bg-[#23392B] px-7 py-3.5 text-lg font-bold text-[#FBF5EA] hover:bg-[#C98A2B]">
                  اطلب دلوقتي
                </a>
                <a href="#cake" className="rounded-full border-2 border-[#23392B] px-7 py-3 text-lg font-bold hover:bg-[#23392B] hover:text-[#FBF5EA]">
                  صمّم تورتتك
                </a>
              </div>
            </div>
            <div className="relative mx-auto w-full max-w-md">
              <div className="relative aspect-[4/5] overflow-hidden rounded-t-full border-[10px] border-[#F3EADB] shadow-[0_30px_60px_-30px_rgba(35,57,43,0.5)]">
                <Image src="/demos/sweets/hero.webp" alt="علبة حلويات شرقي مشكلة" fill priority sizes="(max-width: 768px) 90vw, 450px" className="object-cover" />
              </div>
              <div className="absolute -bottom-5 start-0 flex h-28 w-28 rotate-[-8deg] flex-col items-center justify-center rounded-full bg-[#C98A2B] text-center text-white shadow-xl md:-start-8">
                <span className="font-(family-name:--f-display) text-2xl font-bold leading-[1.4]">طازة</span>
                <span className="text-xs font-bold">كل يوم الصبح</span>
              </div>
            </div>
          </section>

          {/* Weekly offer */}
          <section className="bg-[#23392B] text-[#FBF5EA]">
            <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-6">
              <p className="font-(family-name:--f-display) text-3xl font-bold leading-[1.5]">عرض الأسبوع</p>
              <p className="text-lg">
                كيلو بقلاوة + نص كيلو بسبوسة بـ <strong className="text-[#E9C27A]">820 ج.م</strong> بدل 850
              </p>
              <a href="#oriental" className="rounded-full bg-[#C98A2B] px-5 py-2 font-bold text-white">اطلبه</a>
            </div>
          </section>

          {/* Products */}
          {CATEGORIES.map((c, ci) => (
            <section key={c.id} id={c.id} className={`scroll-mt-16 ${ci % 2 ? "bg-[#F3EADB]" : ""}`}>
              <div className="mx-auto max-w-6xl px-4 py-20">
                <div className="flex flex-wrap items-end justify-between gap-3">
                  <h2 className="font-(family-name:--f-display) text-5xl font-bold leading-[1.5] md:text-6xl">{c.title}</h2>
                  <p className="max-w-sm text-lg text-[#6B6255]">{c.blurb}</p>
                </div>
                <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
                  {c.products.map((p) => (
                    <ProductCard key={p.id} product={p} />
                  ))}
                </div>
              </div>
            </section>
          ))}

          {/* Custom cake */}
          <section id="cake" className="scroll-mt-16 bg-[#23392B] text-[#FBF5EA]">
            <div className="mx-auto grid max-w-6xl gap-12 px-4 py-20 lg:grid-cols-[1fr_1.2fr]">
              <div>
                <h2 className="font-(family-name:--f-display) text-5xl font-bold leading-[1.5] md:text-6xl">تورتة على مزاجك</h2>
                <p className="mt-4 max-w-md text-lg leading-relaxed text-[#D7DDD3]">
                  قولّنا المناسبة والميعاد والطعم والكلام اللي يتكتب، ونكلّمك نأكد التفاصيل والسعر. اطلب قبلها بيومين على الأقل.
                </p>
                <div className="relative mt-8 hidden aspect-[4/3] overflow-hidden rounded-3xl lg:block">
                  <Image src="/demos/sweets/display.webp" alt="فاترينة تورت" fill sizes="40vw" className="object-cover" />
                </div>
              </div>
              <div className="rounded-[2rem] bg-[#FBF5EA] p-6 md:p-8">
                <CakeOrder />
              </div>
            </div>
          </section>

          {/* Branches */}
          <section id="branches" className="scroll-mt-16">
            <div className="mx-auto max-w-6xl px-4 py-20">
              <h2 className="font-(family-name:--f-display) text-5xl font-bold leading-[1.5] md:text-6xl">فروعنا</h2>
              <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-[1.2fr_1fr]">
                <div className="relative aspect-[16/11] overflow-hidden rounded-3xl">
                  <Image src="/demos/sweets/store.webp" alt="فرع سُكّرية من جوه" fill sizes="(max-width: 1024px) 100vw, 55vw" className="object-cover" />
                </div>
                <ul className="divide-y divide-[#E4D8C4] border-y border-[#E4D8C4]">
                  {BRANCHES.map((b) => (
                    <li key={b.name} className="py-5">
                      <h3 className="text-2xl font-extrabold">{b.name}</h3>
                      <p className="mt-2 flex gap-2 text-[#4C4337]"><MapPin size={18} className="mt-0.5 shrink-0 text-[#C98A2B]" aria-hidden />{b.address}</p>
                      <p className="mt-1 flex gap-2 text-[#4C4337]"><Clock size={18} className="mt-0.5 shrink-0 text-[#C98A2B]" aria-hidden />{b.hours}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        </main>

        <footer className="border-t border-[#E4D8C4] pb-24 md:pb-0">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-6 text-sm text-[#857A6B]">
            <p className="font-(family-name:--f-display) text-3xl font-bold leading-[1.6] text-[#23392B]">سُكّرية</p>
            <p>سُكّرية اسم تجريبي. الأسعار والفروع أمثلة.</p>
          </div>
        </footer>

        <CartDrawer brand="سُكّرية" branches={BRANCHES.map((b) => b.name)} deliveryFee={DELIVERY_FEE} />
        <MobileCartBar />
      </div>
    </CartProvider>
  );
}
