import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-[#262923] px-6 py-10 text-white sm:px-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Link href="/" className="font-serif text-2xl tracking-wide">Lidia</Link>
          <p className="mt-2 text-[10px] uppercase tracking-[0.24em] text-white/65">Salon Kosmetyczny</p>
        </div>
        <nav aria-label="Nawigacja w stopce" className="flex flex-wrap gap-x-6 gap-y-3 text-xs text-white/75">
          <Link href="#o-salonie" className="transition-colors hover:text-white">O salonie</Link>
          <Link href="#uslugi" className="transition-colors hover:text-white">Usługi</Link>
          <Link href="#kontakt" className="transition-colors hover:text-white">Kontakt</Link>
        </nav>
        <p className="text-xs text-white/55">© {new Date().getFullYear()} Lidia Salon Kosmetyczny</p>
      </div>
    </footer>
  );
}
