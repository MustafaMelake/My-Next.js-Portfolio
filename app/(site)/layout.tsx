import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

/** Public pages share the site navigation and footer; /admin does not. */
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      {children}
      <Footer />
    </>
  );
}
