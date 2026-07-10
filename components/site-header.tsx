"use client";

import { useEffect, useState } from "react";
import { Phone } from "lucide-react";
import { InstagramGlyph } from "@/components/icons/instagram-glyph";

const LINKS = [
  { href: "#manifesto", label: "Manifesto" },
  { href: "#cucina", label: "La Cucina" },
  { href: "#portone", label: "Il Portone" },
  { href: "#numeri", label: "I Numeri" },
  { href: "#dove", label: "Dove" },
];

const PHONE = "+385 95 826 8194";
const PHONE_HREF = "tel:+385958268194";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className="fixed inset-x-0 top-0 z-50 transition-[background,box-shadow,padding] duration-300"
        style={{
          background: scrolled ? "var(--paper)" : "transparent",
          boxShadow: scrolled ? "0 1px 0 var(--rule)" : "none",
          padding: scrolled ? "0.7rem 0" : "1.35rem 0",
        }}
      >
        <div className="mx-auto flex max-w-[1400px] items-center justify-between px-5 sm:px-8">
          <a href="#top" className="flex items-baseline gap-2 group">
            <span
              className="font-display italic text-3xl sm:text-4xl leading-none"
              style={{ color: "var(--accent)" }}
            >
              12
            </span>
            <span className="font-display text-lg sm:text-xl tracking-tight leading-none">
              L&rsquo;Osteria
            </span>
          </a>

          <nav className="hidden lg:flex items-center gap-8">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-[0.72rem] font-mono-label uppercase tracking-[0.18em] transition-colors hover:text-[var(--accent)]"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={PHONE_HREF}
              className="hidden sm:inline-flex items-center gap-2 rounded-[var(--radius)] border px-4 py-2 text-[0.72rem] font-mono-label uppercase tracking-[0.14em] transition-colors hover:bg-[var(--accent)] hover:text-[var(--accent-foreground)] hover:border-[var(--accent)]"
              style={{ borderColor: "var(--button-ghost-border)" }}
            >
              <Phone size={13} strokeWidth={2} />
              {PHONE}
            </a>

            <button
              aria-label="Izbornik"
              aria-expanded={open}
              className="lg:hidden z-[60] flex h-10 w-10 flex-col items-center justify-center gap-[5px]"
              onClick={() => setOpen((v) => !v)}
            >
              <span
                className="block h-[2px] w-6 bg-current transition-transform duration-300"
                style={{ transform: open ? "translateY(7px) rotate(45deg)" : "none" }}
              />
              <span
                className="block h-[2px] w-6 bg-current transition-opacity duration-300"
                style={{ opacity: open ? 0 : 1 }}
              />
              <span
                className="block h-[2px] w-6 bg-current transition-transform duration-300"
                style={{ transform: open ? "translateY(-7px) rotate(-45deg)" : "none" }}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile nav lives as a SIBLING of <header>, not a child — a fixed,
          backdrop-blurred header creates a containing block that clips a
          child's fixed-position full-screen overlay on iOS Safari. */}
      <nav
        className={`lg:hidden fixed inset-0 z-40 flex flex-col items-center justify-center gap-7 transition-transform duration-500 ease-[var(--ease-in)] ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
        style={{ background: "var(--invert-background)", color: "var(--invert-foreground)" }}
      >
        {LINKS.map((l, i) => (
          <a
            key={l.href}
            href={l.href}
            onClick={() => setOpen(false)}
            className="font-display italic text-4xl"
          >
            <span className="font-mono-label not-italic text-sm align-top mr-2 opacity-50">
              0{i + 1}
            </span>
            {l.label}
          </a>
        ))}
        <a
          href={PHONE_HREF}
          onClick={() => setOpen(false)}
          className="mt-4 inline-flex items-center gap-2 rounded-[var(--radius)] px-6 py-3 text-sm font-mono-label uppercase tracking-[0.14em]"
          style={{ background: "var(--accent)", color: "var(--accent-foreground)" }}
        >
          <Phone size={14} /> {PHONE}
        </a>
        <a
          href="https://www.instagram.com/losteria12restaurant/"
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => setOpen(false)}
          className="inline-flex items-center gap-2 text-sm font-mono-label uppercase tracking-[0.14em] opacity-70"
        >
          <InstagramGlyph size={14} /> @losteria12restaurant
        </a>
      </nav>
    </>
  );
}
