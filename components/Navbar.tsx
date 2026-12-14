"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { getDict, type Lang } from "@/lib/i18n";

export default function Navbar({ lang }: { lang: Lang }) {
  const t = getDict(lang).nav;
  const pathname = usePathname() ?? `/${lang}`;
  const other = lang === "ar" ? "en" : "ar";
  // Same page, other language: /ar/projects/x <-> /en/projects/x
  const switchHref = pathname.replace(/^\/(en|ar)(?=\/|$)/, `/${other}`);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = [
    { href: `/${lang}#demos`, label: t.demos },
    { href: `/${lang}#work`, label: t.work },
    { href: `/${lang}#process`, label: t.process },
    { href: `/${lang}#about`, label: t.about },
  ];

  return (
    <nav
      className={`fixed top-0 z-50 w-full transition-all duration-300 ${
        isScrolled
          ? "border-b border-white/20 bg-navbar-glass py-3 shadow-sm backdrop-blur-md"
          : "bg-transparent py-5"
      }`}
    >
      <div className="container mx-auto flex items-center justify-between gap-4 px-6">
        <Link href={`/${lang}`} aria-label={t.home}>
          <div className="text-xl font-bold tracking-tighter" dir="ltr">
            MUSTAFA<span className="text-primary">.dev</span>
          </div>
        </Link>

        <div className="hidden gap-8 text-sm font-medium md:flex">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="transition-colors hover:text-muted-foreground">
              {l.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <Link
            href={switchHref}
            hrefLang={other}
            lang={other}
            aria-label={t.switchAria}
            className="rounded-full px-3 py-2 text-sm font-semibold text-slate-700 underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            {t.switchLabel}
          </Link>
          <Link
            href={`/${lang}#contact`}
            className="rounded-full bg-primary px-5 py-2 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            {t.cta}
          </Link>
        </div>
      </div>
    </nav>
  );
}
