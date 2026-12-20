import { getDict, type Lang } from "@/lib/i18n";

/**
 * Central site configuration. Values come from environment variables so they
 * can be changed per-deployment without touching code; each has a safe default
 * so local development and previews work with zero env setup.
 *
 * Env vars (all optional, all client-safe — hence NEXT_PUBLIC_):
 *   NEXT_PUBLIC_SITE_URL     Canonical production origin, no trailing slash.
 *                            Used for canonical tags, sitemap, and absolute OG
 *                            image URLs (P5).
 *   NEXT_PUBLIC_BOOKING_URL  Cal.com (or similar) booking link. When unset, the
 *                            booking CTAs gracefully fall back to the contact
 *                            section instead of pointing nowhere.
 */

/** Canonical production origin (no trailing slash). */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://mustafamelake.com"
).replace(/\/$/, "");

/** Booking link; empty string means "not configured — fall back to contact". */
export const BOOKING_URL = process.env.NEXT_PUBLIC_BOOKING_URL ?? "";

/**
 * Where a "book a call" action should point. Prefers the real booking link,
 * otherwise the on-page/home contact section so the button is never a dead end.
 */
export function bookingHref(fallback = "/#contact"): string {
  return BOOKING_URL || fallback;
}

/** Whether a real booking link is configured (controls CTA copy). */
export const HAS_BOOKING = BOOKING_URL.length > 0;

/**
 * Warm gold accent used across the site's "trust" motifs (see AboutSection).
 * Kept here so new components can reuse the exact brand value.
 */
export const GOLD = "#c9a96a";

/** Display name used in metadata, JSON-LD, and OG images. */
export const SITE_NAME = "Mustafa Melake";

/**
 * Analytics is opt-in and off by default, so local/dev and preview builds are a
 * no-op. Set NEXT_PUBLIC_ANALYTICS=true (e.g. on the Vercel production env).
 */
export const ANALYTICS_ENABLED = process.env.NEXT_PUBLIC_ANALYTICS === "true";

/**
 * URL for the dynamic OG image route (app/og). Returns a root-relative URL;
 * Next resolves it to an absolute URL via `metadataBase`.
 */
export function ogImageUrl(params: {
  title: string;
  category: string;
  demo?: boolean;
}): string {
  const q = new URLSearchParams({
    title: params.title,
    category: params.category,
  });
  if (params.demo) q.set("demo", "1");
  return `/og?${q.toString()}`;
}

/**
 * WhatsApp number for work enquiries, international format without "+".
 * Override with NEXT_PUBLIC_WHATSAPP_NUMBER; set it to "" to hide the buttons.
 */
const WHATSAPP_NUMBER = (
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "201067745012"
).replace(/\D/g, "");

/** Message pre-filled when a visitor opens the chat, in the language of the page they were on. */
const WHATSAPP_GREETING: Record<Lang, string> = {
  en: "Hi Mustafa, I saw your website and I'd like a website for my business.",
  ar: "أهلاً مصطفى، شفت موقعك وعايز أعمل موقع لشغلي.",
};

/** wa.me link with the greeting in the page's language, or "" when no number is configured. */
export function whatsappUrl(lang: Lang): string {
  return WHATSAPP_NUMBER
    ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_GREETING[lang])}`
    : "";
}

/**
 * The main "talk to me" action: WhatsApp when configured (how local business
 * owners prefer to talk), otherwise the booking link, otherwise #contact.
 */
export function primaryContact(lang: Lang = "en"): {
  href: string;
  label: string;
  external: boolean;
  whatsapp: boolean;
} {
  const t = getDict(lang).contactAction;
  const wa = whatsappUrl(lang);
  if (wa) return { href: wa, label: t.whatsapp, external: true, whatsapp: true };
  if (HAS_BOOKING) return { href: BOOKING_URL, label: t.booking, external: true, whatsapp: false };
  return { href: `/${lang}#contact`, label: t.message, external: false, whatsapp: false };
}

/** wa.me link with a custom message, or "" when no number is configured. */
export function whatsappWith(message: string): string {
  return WHATSAPP_NUMBER ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}` : "";
}
