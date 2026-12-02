"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { BrandLogo } from "@/components/brand-logo";

const links = [
  { href: "#o-salonie", label: "Salon" },
  { href: "#uslugi", label: "Usługi" },
  { href: "#kontakt", label: "Kontakt" },
];

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-black backdrop-blur-md">
      <nav aria-label="Nawigacja główna" className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 sm:px-8">
        <Link href="/" className="rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary" aria-label="Lidia Salon Kosmetyczny — strona główna">
          <BrandLogo />
        </Link>

        <div className="hidden items-center gap-9 md:flex">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="text-xs uppercase tracking-[0.18em] text-white/70 transition-colors hover:text-primary">
              {link.label}
            </Link>
          ))}
          <Link href="#kontakt" className="border border-white/35 px-5 py-3 text-xs uppercase tracking-[0.16em] text-white transition-colors hover:bg-primary hover:text-primary-foreground">
            Umów wizytę
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setIsMenuOpen((open) => !open)}
          className="inline-flex size-11 items-center justify-center text-white md:hidden"
          aria-label={isMenuOpen ? "Zamknij menu" : "Otwórz menu"}
          aria-expanded={isMenuOpen}
        >
          {isMenuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </nav>

      {isMenuOpen && (
        <div className="border-t border-white/10 bg-black px-5 py-5 md:hidden">
          <nav aria-label="Nawigacja mobilna" className="flex flex-col gap-1">
            {links.map((link) => (
              <Link key={link.href} href={link.href} onClick={() => setIsMenuOpen(false)} className="py-3 text-sm uppercase tracking-[0.16em] text-white/70 transition-colors hover:text-primary">
                {link.label}
              </Link>
            ))}
            <Link href="#kontakt" onClick={() => setIsMenuOpen(false)} className="mt-2 border border-white/35 px-5 py-3 text-center text-xs uppercase tracking-[0.16em] text-white transition-colors hover:bg-primary hover:text-primary-foreground">
              Umów wizytę
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
