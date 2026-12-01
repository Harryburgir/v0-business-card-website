import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight } from "lucide-react";

export function Hero({ location = "" }: { location?: string }) {
  return (
    <section className="relative flex min-h-[min(850px,100svh)] items-center overflow-hidden bg-background pt-24">
      <Image
        src="/images/lidia-salon-hero-renewed.png"
        alt="Spokojny rytuał pielęgnacyjny w jasnym, eleganckim gabinecie kosmetycznym"
        fill
        priority
        sizes="100vw"
        className="object-cover object-[70%_center]"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#090806]/90 via-[#100e0a]/60 to-[#14110b]/20" />
      <div className="relative mx-auto w-full max-w-7xl px-6 py-28 sm:px-10 lg:px-12">
        <div className="max-w-2xl text-white">
          <p className="mb-6 text-xs uppercase tracking-[0.32em] text-white/80">Lidia · Salon Kosmetyczny{location ? ` · ${location}` : ""}</p>
          <h1 className="font-serif text-5xl font-light leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
            Chwila dla Ciebie.<br />
            <span className="italic text-primary">Piękno w Twoim rytmie.</span>
          </h1>
          <p className="mt-7 max-w-lg text-base leading-7 text-white/85 sm:text-lg">
            Zatrzymaj się na moment i zadbaj o siebie. Odkryj zabiegi pielęgnacyjne dopasowane do Twoich potrzeb.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Link href="#uslugi" className="inline-flex min-h-14 items-center justify-center gap-3 bg-primary px-7 text-xs uppercase tracking-[0.18em] text-primary-foreground transition-colors hover:bg-[#e5cb91]">
              Poznaj ofertę <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link href="#kontakt" className="inline-flex min-h-14 items-center justify-center border border-white/60 px-7 text-xs uppercase tracking-[0.18em] text-white transition-colors hover:bg-white/10">
              Zapytaj o wizytę
            </Link>
          </div>
        </div>
      </div>
      <a href="#o-salonie" aria-label="Przewiń do informacji o salonie" className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/80 transition-colors hover:text-white">
        <ArrowDown size={20} aria-hidden="true" />
      </a>
    </section>
  );
}
