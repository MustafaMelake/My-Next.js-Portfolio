import Link from "next/link";
import { CalendarDays, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { primaryContact } from "@/lib/site";
import { getDict, type Lang } from "@/lib/i18n";

/**
 * Project-page CTA. Uses the site's main contact action (WhatsApp, booking
 * link, or the contact section), so the button is never a dead end.
 */
export function BookingCta({ lang }: { lang: Lang }) {
  const contact = primaryContact(lang);
  const t = getDict(lang).work;

  return (
    <section aria-labelledby="project-cta-heading" className="mx-auto mt-20 max-w-6xl">
      <div className="flex flex-col items-start justify-between gap-6 rounded-[2rem] border border-slate-200 bg-white/60 p-8 shadow-sm backdrop-blur-sm md:flex-row md:items-center md:p-12">
        <div>
          <h2
            id="project-cta-heading"
            className="text-2xl font-bold tracking-tight md:text-3xl"
          >
            {t.ctaTitle}
          </h2>
          <p className="mt-2 max-w-md text-slate-600">{t.ctaBody}</p>
        </div>
        <Button
          asChild
          size="lg"
          className="shrink-0 gap-2 rounded-full px-8 text-base"
        >
          <Link
            href={contact.href}
            {...(contact.external
              ? { target: "_blank", rel: "noopener noreferrer" }
              : {})}
          >
            {contact.whatsapp ? <MessageCircle size={18} /> : <CalendarDays size={18} />}
            {contact.label}
          </Link>
        </Button>
      </div>
    </section>
  );
}
