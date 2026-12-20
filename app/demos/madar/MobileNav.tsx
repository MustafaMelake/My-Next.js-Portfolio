"use client";

import { useEffect, useState } from "react";

/**
 * The section menu on phones and tablets: a button under the header that
 * opens the same links as the desktop bar. Closes on a link, on Escape, and
 * when the window grows to desktop width.
 */
export function MobileNav({ links }: { links: readonly (readonly [string, string])[] }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const wide = window.matchMedia("(min-width: 1024px)");
    const onWide = () => wide.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      window.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="madar-mobile-nav"
        aria-label={open ? "Close the menu" : "Open the menu"}
        onClick={() => setOpen((o) => !o)}
        className="grid size-11 place-items-center rounded-sm border border-[var(--ink)]/25 text-[var(--ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ink)]"
      >
        <svg viewBox="0 0 24 24" className="size-5" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
          {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
        </svg>
      </button>
      <nav
        id="madar-mobile-nav"
        aria-label="Sections"
        hidden={!open}
        className="absolute inset-x-0 top-full border-b-[3px] border-double border-[var(--gold-deep)]/60 bg-[var(--paper)] shadow-[0_18px_30px_-18px_rgba(43,33,24,0.5)]"
      >
        <ul className="mx-auto max-w-6xl px-5 py-2">
          {links.map(([href, label]) => (
            <li key={href} className="border-b border-[var(--rule)] last:border-0">
              <a href={href} onClick={() => setOpen(false)} className="block py-3.5 text-lg text-[var(--ink)] hover:text-[var(--accent)]">
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
