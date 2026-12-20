import type { Metadata } from "next";
import "./demos.css";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  // Fictional brands built as showcases: keep them out of search results.
  robots: { index: false, follow: true },
};

/** Root layout for the demos that live on this site (Madar, in English). */
export default function DemosRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr">
      <body className="antialiased">{children}</body>
    </html>
  );
}
