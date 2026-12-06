"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAV } from "@/lib/site";
import { Logo } from "./logo";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const path = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || open ? "bg-navy shadow-[0_1px_0_rgba(255,255,255,0.06)]" : "bg-navy"
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-[1240px] items-center justify-between px-5 md:px-10">
        <Link href="/" aria-label="Amirak Trading home" className="text-white">
          <Logo />
        </Link>

        <nav className="hidden items-center gap-9 lg:flex" aria-label="Main">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className={`text-[15px] tracking-[0.01em] text-white/85 transition hover:text-white ${
                path === n.href ? "text-white underline decoration-gold decoration-2 underline-offset-[10px]" : ""
              }`}
            >
              {n.label}
            </Link>
          ))}
          <Link
            href="/contact/"
            className="bg-gold px-5 py-[11px] text-[14px] font-semibold tracking-[0.02em] text-navy transition hover:bg-gold-light"
          >
            Request a Quote
          </Link>
        </nav>

        <button
          type="button"
          className="flex h-10 w-10 flex-col items-center justify-center gap-[6px] lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span className={`h-[2px] w-6 bg-white transition ${open ? "translate-y-[8px] rotate-45" : ""}`} />
          <span className={`h-[2px] w-6 bg-white transition ${open ? "opacity-0" : ""}`} />
          <span className={`h-[2px] w-6 bg-white transition ${open ? "-translate-y-[8px] -rotate-45" : ""}`} />
        </button>
      </div>

      {open && (
        <nav className="border-t border-white/10 bg-navy px-5 pb-8 pt-4 lg:hidden" aria-label="Mobile">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} onClick={() => setOpen(false)} className="block border-b border-white/10 py-4 font-serif text-[22px] text-white">
              {n.label}
            </Link>
          ))}
          <Link href="/contact/" onClick={() => setOpen(false)} className="mt-6 inline-block bg-gold px-6 py-3 font-semibold text-navy">
            Request a Quote
          </Link>
        </nav>
      )}
    </header>
  );
}
