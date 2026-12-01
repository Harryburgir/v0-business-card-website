import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { BrandLogo } from "@/components/brand-logo";

const locations = [
  { slug: "fordon", name: "Fordon", note: "Bydgoszcz · Fordon" },
  { slug: "bydgoszcz", name: "Bydgoszcz", note: "Centrum miasta" },
  { slug: "osielsko", name: "Osielsko", note: "Osielsko i okolice" },
];

export default function Home() {
  return (
    <main className="relative flex min-h-screen items-center overflow-hidden bg-[#26251f] text-white">
      <Image
        src="/images/lidia-salon-hero-renewed.png"
        alt="Kosmetyczka przygotowuje rytuał pielęgnacyjny w jasnym gabinecie salonu Lidia"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center opacity-45"
      />
      <div className="absolute inset-0 bg-gradient-to-br from-[#211f1c]/90 via-[#292720]/75 to-[#4c453d]/60" />
      <div className="relative mx-auto w-full max-w-7xl px-6 py-16 sm:px-10 lg:px-12">
        <header className="mb-16 flex items-center">
          <Link href="/" className="rounded-sm bg-black p-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e7cfc4]" aria-label="Lidia Salon Kosmetyczny — strona główna">
            <BrandLogo />
          </Link>
        </header>

        <div className="max-w-3xl">
          <p className="mb-5 flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-[#e7cfc4]">
            <MapPin size={14} aria-hidden="true" /> Bydgoszcz i okolice
          </p>
          <h1 className="font-serif text-5xl font-light leading-[1.05] sm:text-6xl lg:text-7xl">
            Piękno zaczyna się<br className="hidden sm:block" /> od chwili dla siebie.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-white/75 sm:text-lg">
            Wybierz salon, który jest Ci najbliżej. Po wyborze przejdziesz do usług i informacji dla tej lokalizacji.
          </p>
        </div>

        <section aria-labelledby="location-heading" className="mt-12">
          <h2 id="location-heading" className="mb-5 text-xs uppercase tracking-[0.22em] text-white/65">Wybierz lokalizację</h2>
          <div className="grid gap-3 sm:grid-cols-3">
            {locations.map((location, index) => (
              <Link
                key={location.slug}
                href={`/${location.slug}`}
                className="group flex min-h-36 flex-col justify-between border border-white/25 bg-white/[0.07] p-5 backdrop-blur-sm transition-colors hover:border-[#e7cfc4] hover:bg-white/[0.13] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e7cfc4] sm:p-6"
              >
                <span className="text-[10px] tracking-[0.22em] text-white/45">0{index + 1}</span>
                <span className="flex items-end justify-between gap-3">
                  <span>
                    <span className="block font-serif text-3xl font-light">{location.name}</span>
                    <span className="mt-1 block text-xs text-white/60">{location.note}</span>
                  </span>
                  <ArrowUpRight size={19} className="mb-1 text-[#e7cfc4] transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </section>
        <p className="mt-12 text-[10px] uppercase tracking-[0.2em] text-white/45">Zadbaj o siebie · Lidia Salon Kosmetyczny</p>
      </div>
    </main>
  );
}
