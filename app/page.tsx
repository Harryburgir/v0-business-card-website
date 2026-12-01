import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin, Phone } from "lucide-react";
import { BrandLogo } from "@/components/brand-logo";
import { salonLocations, salonPhoneDisplay, salonPhoneHref } from "@/lib/salon-locations";

export default function Home() {
  return (
    <main className="relative flex min-h-screen items-center overflow-hidden bg-[#0b0b09] text-white">
      <Image
        src="/images/lidia-salon-hero-renewed.png"
        alt="Kosmetyczka przygotowuje rytuał pielęgnacyjny w jasnym gabinecie salonu Lidia"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center opacity-45"
      />
      <div className="absolute inset-0 bg-gradient-to-br from-[#090806]/95 via-[#100e0a]/80 to-[#1a160d]/65" />
      <div className="relative mx-auto w-full max-w-7xl px-6 py-16 sm:px-10 lg:px-12">
        <header className="mb-16 flex items-center">
          <Link href="/" className="rounded-sm bg-black p-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary" aria-label="Lidia Salon Kosmetyczny — strona główna">
            <BrandLogo />
          </Link>
        </header>

        <div className="max-w-3xl">
          <p className="mb-5 flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-primary">
            <MapPin size={14} aria-hidden="true" /> Bydgoszcz i okolice
          </p>
          <h1 className="font-serif text-5xl font-light leading-[1.05] sm:text-6xl lg:text-7xl">
            Piękno zaczyna się<br className="hidden sm:block" /> od chwili dla siebie.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-white/75 sm:text-lg">
            Wybierz salon, który jest Ci najbliżej. Po wyborze przejdziesz do usług i informacji dla tej lokalizacji.
          </p>
          <a href={salonPhoneHref} aria-label={`Zadzwoń pod numer +48 ${salonPhoneDisplay}`} className="mt-6 inline-flex min-h-12 items-center gap-3 border border-white/30 px-5 text-sm transition-colors hover:border-primary hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary">
            <Phone size={17} aria-hidden="true" /> {salonPhoneDisplay}
          </a>
        </div>

        <section aria-labelledby="location-heading" className="mt-12">
          <h2 id="location-heading" className="mb-5 text-xs uppercase tracking-[0.22em] text-white/65">Wybierz lokalizację</h2>
          <div className="grid gap-3 sm:grid-cols-3">
            {salonLocations.map((location, index) => (
              <Link
                key={location.slug}
                href={`/${location.slug}`}
                className="group flex min-h-36 flex-col justify-between border border-white/25 bg-white/[0.07] p-5 backdrop-blur-sm transition-colors hover:border-primary hover:bg-white/[0.13] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary sm:p-6"
              >
                <span className="text-[10px] tracking-[0.22em] text-white/45">0{index + 1}</span>
                <span className="flex items-end justify-between gap-3">
                  <span>
                    <span className="block font-serif text-3xl font-light">{location.name}</span>
                    <span className="mt-1 block text-xs text-white/60">{location.address}</span>
                  </span>
                  <ArrowUpRight size={19} className="mb-1 text-primary transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" aria-hidden="true" />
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
