import { notFound } from "next/navigation";
import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { About } from "@/components/about";
import { Services } from "@/components/services";
import { ContactForm } from "@/components/contact-form";
import { Footer } from "@/components/footer";
import { salonLocations } from "@/lib/salon-locations";

export const dynamic = "force-dynamic";

export function generateStaticParams() {
  return salonLocations.map(({ slug }) => ({ location: slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ location: string }> }) {
  const { location } = await params;
  const selected = salonLocations.find((item) => item.slug === location);
  if (!selected) return {};
  return {
    title: `Lidia Salon Kosmetyczny · ${selected.name}`,
    description: `Poznaj usługi salonu kosmetycznego Lidia w lokalizacji ${selected.label}. Pielęgnacja, stylizacja i chwila dla siebie.`,
  };
}

export default async function LocationPage({ params }: { params: Promise<{ location: string }> }) {
  const { location } = await params;
  const selected = salonLocations.find((item) => item.slug === location);
  if (!selected) notFound();

  return (
    <>
      <Header />
      <main>
        <Hero location={selected.name} />
        <About />
        <Services locationSlug={selected.slug} location={selected.label} />
        <ContactForm address={selected.address} />
      </main>
      <Footer />
    </>
  );
}
