import Link from "next/link";
import { BrandLogo } from "@/components/brand-logo";

export function Footer() {
  return (
    <footer className="bg-black px-6 py-10 text-white sm:px-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
        <Link href="/" className="rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary" aria-label="Lidia Salon Kosmetyczny — strona główna">
          <BrandLogo />
        </Link>
        <nav aria-label="Nawigacja w stopce" className="flex flex-wrap gap-x-6 gap-y-3 text-xs text-white/75">
          <Link href="#o-salonie" className="transition-colors hover:text-white">O salonie</Link>
          <Link href="#uslugi" className="transition-colors hover:text-white">Usługi</Link>
          <Link href="#kontakt" className="transition-colors hover:text-white">Kontakt</Link>
          <Link href="/regulamin" className="transition-colors hover:text-white">Regulamin</Link>
          <Link href="/polityka-prywatnosci" className="transition-colors hover:text-white">Polityka prywatności</Link>
        </nav>
        <p className="text-xs text-white/55">© {new Date().getFullYear()} Lidia Salon Kosmetyczny</p>
      </div>
    </footer>
  );
}
