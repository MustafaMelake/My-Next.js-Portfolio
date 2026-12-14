import React from "react";
import Link from "next/link";
import { Github, Linkedin, Mail, ArrowUpRight, Instagram, MessageCircle } from "lucide-react";
import { getDict, type Lang } from "@/lib/i18n";
import { WHATSAPP_URL } from "@/lib/site";

export default function Footer({ lang }: { lang: Lang }) {
  const t = getDict(lang);
  const year = new Date().getFullYear();

  return (
    <footer className="relative mt-20 w-full overflow-hidden">
      <div className="absolute inset-0 -z-10 border-t border-white/20 bg-white/30 backdrop-blur-2xl" />

      <div className="container mx-auto px-6 pb-10 pt-20">
        <div className="grid grid-cols-1 items-end gap-12 md:grid-cols-2">
          <div>
            <h2 className="mb-8 text-6xl font-black leading-none tracking-tighter md:text-8xl">
              {t.footer.title[0]}
              <span className="text-primary italic">{t.footer.title[1]}</span>
              {t.footer.title[2]}
            </h2>
            <Link
              href={WHATSAPP_URL || "mailto:mustafamelake@gmail.com"}
              {...(WHATSAPP_URL ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="group flex items-center gap-2 text-xl font-bold transition-colors hover:text-primary"
            >
              {t.footer.contact}
              <ArrowUpRight className="transition-transform group-hover:-translate-y-1 rtl:-scale-x-100" />
            </Link>
          </div>

          <div className="flex flex-col gap-8 md:items-end">
            <div className="flex gap-4">
              {WHATSAPP_URL ? (
                <SocialLink href={WHATSAPP_URL} label="WhatsApp" icon={<MessageCircle />} />
              ) : null}
              <SocialLink href="https://www.instagram.com/mustafamelake/" label="Instagram" icon={<Instagram />} />
              <SocialLink href="https://www.linkedin.com/in/mustafa-melake-002b37379/" label="LinkedIn" icon={<Linkedin />} />
              <SocialLink href="https://github.com/MustafaMelake" label="GitHub" icon={<Github />} />
              <SocialLink href="mailto:mustafamelake@gmail.com" label="Email" icon={<Mail />} />
            </div>

            <nav className="flex flex-wrap gap-6 text-sm font-bold text-slate-500">
              <Link href={`/${lang}#demos`} className="transition-colors hover:text-black">
                {t.nav.demos}
              </Link>
              <Link href={`/${lang}#work`} className="transition-colors hover:text-black">
                {t.nav.work}
              </Link>
              <Link href={`/${lang}#about`} className="transition-colors hover:text-black">
                {t.nav.about}
              </Link>
              <a href="/MUSTAFA_MELAKE_CV.pdf" download className="transition-colors hover:text-black">
                {t.footer.cv}
              </a>
            </nav>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-10 left-0 right-0 flex select-none justify-center overflow-hidden opacity-[0.03]"
        >
          <div className="whitespace-nowrap text-[20rem] font-black leading-none" dir="ltr">
            MUSTAFA
          </div>
        </div>

        <div className="mt-24 flex flex-col items-center justify-between gap-4 border-t border-black/5 pt-8 text-xs font-medium text-slate-500 md:flex-row">
          <p>
            © {year} Mustafa Melake. {t.footer.rights}
          </p>
        </div>
      </div>
    </footer>
  );
}

function SocialLink({ href, label, icon }: { href: string; label: string; icon: React.ReactNode }) {
  const external = href.startsWith("http");
  return (
    <Link
      href={href}
      aria-label={label}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="rounded-full bg-black p-3 text-white shadow-xl transition-all hover:scale-110 hover:shadow-primary/20 active:scale-95"
    >
      {React.cloneElement(icon as React.ReactElement<{ size?: number }>, { size: 20 })}
    </Link>
  );
}
