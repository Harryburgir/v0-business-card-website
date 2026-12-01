import { notFound } from "next/navigation";
import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { About } from "@/components/about";
import { Services } from "@/components/services";
import { ContactForm } from "@/components/contact-form";
import { Footer } from "@/components/footer";

export const dynamic = "force-dynamic";

const locations: Record<string, { name: string; label: string }> = {
  fordon: { name: "Fordon", label: "Bydgoszcz · Fordon" },
  bydgoszcz: { name: "Bydgoszcz", label: "Bydgoszcz" },
  osielsko: { name: "Osielsko", label: "Osielsko" },
};

export function generateStaticParams() {
  return Object.keys(locations).map((location) => ({ location }));
}

export async function generateMetadata({ params }: { params: Promise<{ location: string }> }) {
  const { location } = await params;
  const selected = locations[location];
  if (!selected) return {};
  return {
    title: `Lidia Salon Kosmetyczny · ${selected.name}`,
    description: `Poznaj usługi salonu kosmetycznego Lidia w lokalizacji ${selected.label}. Pielęgnacja, stylizacja i chwila dla siebie.`,
  };
}

export default async function LocationPage({ params }: { params: Promise<{ location: string }> }) {
  const { location } = await params;
  const selected = locations[location];
  if (!selected) notFound();

  return (
    <>
      <Header />
      <main>
        <Hero location={selected.name} />
        <About />
        <Services location={selected.label} />
        <ContactForm />
      </main>
      <Footer />
    </>
  );
}
