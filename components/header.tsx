"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

const links = [
  { href: "#o-salonie", label: "Salon" },
  { href: "#uslugi", label: "Usługi" },
  { href: "#kontakt", label: "Kontakt" },
];

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-foreground/5 bg-background/90 backdrop-blur-md">
      <nav aria-label="Nawigacja główna" className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
        <Link href="/" className="flex flex-col leading-none" aria-label="Lidia Salon Kosmetyczny — strona główna">
          <span className="font-serif text-2xl tracking-wide text-foreground">Lidia</span>
          <span className="mt-1 text-[9px] uppercase tracking-[0.28em] text-muted-foreground">Salon Kosmetyczny</span>
        </Link>

        <div className="hidden items-center gap-9 md:flex">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="text-xs uppercase tracking-[0.18em] text-muted-foreground transition-colors hover:text-primary">
              {link.label}
            </Link>
          ))}
          <Link href="#kontakt" className="border border-primary/50 px-5 py-3 text-xs uppercase tracking-[0.16em] text-foreground transition-colors hover:bg-primary hover:text-primary-foreground">
            Umów wizytę
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setIsMenuOpen((open) => !open)}
          className="inline-flex size-11 items-center justify-center text-foreground md:hidden"
          aria-label={isMenuOpen ? "Zamknij menu" : "Otwórz menu"}
          aria-expanded={isMenuOpen}
        >
          {isMenuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </nav>

      {isMenuOpen && (
        <div className="border-t border-border bg-background px-5 py-5 md:hidden">
          <nav aria-label="Nawigacja mobilna" className="flex flex-col gap-1">
            {links.map((link) => (
              <Link key={link.href} href={link.href} onClick={() => setIsMenuOpen(false)} className="py-3 text-sm uppercase tracking-[0.16em] text-muted-foreground">
                {link.label}
              </Link>
            ))}
            <Link href="#kontakt" onClick={() => setIsMenuOpen(false)} className="mt-2 border border-primary/50 px-5 py-3 text-center text-xs uppercase tracking-[0.16em]">
              Umów wizytę
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
