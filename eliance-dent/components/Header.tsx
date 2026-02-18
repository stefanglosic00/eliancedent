"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";

const nav = [
  { label: "Servicii", href: "#servicii" },
  { label: "Prețuri", href: "#preturi" },
  { label: "Clinica", href: "#clinica" },
  { label: "Echipa", href: "#echipa" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b border-line backdrop-blur",
        scrolled ? "bg-white/85" : "bg-white/70"
      )}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 md:px-8">
        <a href="#top" className="group inline-flex items-baseline gap-2">
          <span className="font-display text-xl tracking-tighter2">Eliance</span>
          <span className="text-xs tracking-wide2 text-black/55">DENT</span>
        </a>

        <nav className="hidden items-center gap-6 md:flex">
          {nav.map((i) => (
            <a
              key={i.href}
              href={i.href}
              className="text-[11px] uppercase tracking-wide2 text-black/60 hover:text-black transition"
            >
              {i.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#programare"
            className="inline-flex items-center justify-center rounded-full border border-black/15 bg-white px-4 py-2 text-[11px] uppercase tracking-wide2 text-black hover:border-black/30 transition"
          >
            Programare
          </a>
        </div>
      </div>
    </header>
  );
}
