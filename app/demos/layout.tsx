import type { Metadata } from "next";
import "./demos.css";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  // Fictional brands built as showcases: keep them out of search results.
  robots: { index: false, follow: true },
};

/** Root layout for the ready-made website demos: Arabic, right to left. */
export default function DemosRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body className="antialiased">{children}</body>
    </html>
  );
}
