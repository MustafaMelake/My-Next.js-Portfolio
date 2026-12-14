import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { SITE_URL, SITE_NAME, ANALYTICS_ENABLED, ogImageUrl } from "@/lib/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const HOME_TITLE = "Mustafa Melake — Websites, Online Ordering & Online Stores";
const HOME_DESCRIPTION =
  "I build online menus, ordering systems and online stores for restaurants, shops and service businesses, with a dashboard you control. Arabic and English.";
const HOME_OG_IMAGE = ogImageUrl({
  title: "Websites that sell, with a dashboard you control.",
  category: "Web Developer for Businesses",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: HOME_TITLE,
    template: `%s | ${SITE_NAME}`,
  },
  description: HOME_DESCRIPTION,
  keywords: [
    "Mustafa Melake",
    "Next.js developer",
    "Next.js e-commerce",
    "e-commerce developer",
    "React",
    "TypeScript",
    "Prisma",
    "PostgreSQL",
    "MENA",
    "Arabic",
    "RTL",
    "Egypt",
    "Gulf",
  ],
  authors: [{ name: SITE_NAME }],
  creator: SITE_NAME,
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    url: SITE_URL,
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    images: [{ url: HOME_OG_IMAGE, width: 1200, height: 630, alt: HOME_TITLE }],
  },
  twitter: {
    card: "summary_large_image",
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    images: [HOME_OG_IMAGE],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
        {ANALYTICS_ENABLED ? <Analytics /> : null}
      </body>
    </html>
  );
}
