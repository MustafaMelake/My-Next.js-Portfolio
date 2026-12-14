import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Geist, Geist_Mono, IBM_Plex_Sans_Arabic } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "../globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { SITE_URL, SITE_NAME, ANALYTICS_ENABLED, ogImageUrl } from "@/lib/site";
import { LANGS, dir, getDict, isLang, type Lang } from "@/lib/i18n";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
// Same CSS variable as Geist: the Arabic site swaps the whole sans stack.
const plexArabic = IBM_Plex_Sans_Arabic({
  variable: "--font-geist-sans",
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700"],
});

// Unknown languages reach notFound() in the layout. (dynamicParams = false would
// make every page 404 after the dashboard revalidates them: Next NoFallbackError.)
export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }));
}

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  const t = getDict(lang).meta;
  const og = ogImageUrl({ title: t.ogTitle, category: t.ogCategory });
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: t.title, template: `%s | ${SITE_NAME}` },
    description: t.description,
    authors: [{ name: SITE_NAME }],
    creator: SITE_NAME,
    alternates: {
      canonical: `/${lang}`,
      languages: { en: "/en", ar: "/ar", "x-default": "/en" },
    },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      url: `/${lang}`,
      locale: lang === "ar" ? "ar_EG" : "en_US",
      title: t.title,
      description: t.description,
      images: [{ url: og, width: 1200, height: 630, alt: t.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: t.title,
      description: t.description,
      images: [og],
    },
  };
}

export default async function SiteLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const l: Lang = lang;

  return (
    <html lang={l} dir={dir(l)}>
      <body
        className={`${l === "ar" ? plexArabic.variable : geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Navbar lang={l} />
        {children}
        <Footer lang={l} />
        {ANALYTICS_ENABLED ? <Analytics /> : null}
      </body>
    </html>
  );
}
