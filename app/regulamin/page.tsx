import type { Metadata } from "next";
import Link from "next/link";
import { BrandLogo } from "@/components/brand-logo";
import { Footer } from "@/components/footer";
import { TermsOfService } from "@/components/terms-of-service";

export const metadata: Metadata = {
  title: "Regulamin | Lidia Salon Kosmetyczny",
  description: "Regulamin korzystania ze strony Lidia Salon Kosmetyczny oraz zasady umawiania i odwoływania wizyt.",
};

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-black text-white">
      <header className="border-b border-white/10 px-5 py-4 sm:px-8">
        <nav aria-label="Nawigacja podstrony" className="mx-auto flex max-w-7xl items-center justify-between">
          <Link href="/" className="rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary" aria-label="Lidia Salon Kosmetyczny — strona główna">
            <BrandLogo />
          </Link>
          <Link href="/" className="text-xs uppercase tracking-[0.18em] text-white/70 transition-colors hover:text-primary">
            Wróć na stronę
          </Link>
        </nav>
      </header>

      <main className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24">
        <TermsOfService />
      </main>

      <Footer />
    </div>
  );
}
