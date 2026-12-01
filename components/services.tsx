import { ArrowUpRight, Flower2, Hand, ScanFace, Sparkles } from "lucide-react";
import Link from "next/link";

const services = [
  {
    number: "01",
    icon: ScanFace,
    title: "Pielęgnacja twarzy",
    description: "Zabiegi pielęgnacyjne dobrane do potrzeb i kondycji Twojej skóry.",
    detail: "Oczyszczanie · Nawilżanie · Odżywienie",
  },
  {
    number: "02",
    icon: Sparkles,
    title: "Kosmetologia",
    description: "Indywidualna pielęgnacja i chwila świadomego odpoczynku.",
    detail: "Konsultacja · Pielęgnacja · Regeneracja",
  },
  {
    number: "03",
    icon: Flower2,
    title: "Stylizacja brwi i rzęs",
    description: "Podkreślenie naturalnej oprawy oczu z dbałością o subtelny efekt.",
    detail: "Stylizacja · Pielęgnacja",
  },
  {
    number: "04",
    icon: Hand,
    title: "Manicure",
    description: "Zadbane dłonie i estetyczny manicure na co dzień i na wyjątkowe okazje.",
    detail: "Pielęgnacja dłoni · Manicure",
  },
];

export function Services() {
  return (
    <section id="uslugi" className="scroll-mt-24 bg-[#f4f1ec] px-6 py-24 sm:px-10 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 grid gap-6 md:grid-cols-[1fr_0.7fr] md:items-end">
          <div>
            <p className="mb-4 text-xs uppercase tracking-[0.28em] text-primary">Oferta salonu</p>
            <h2 className="font-serif text-4xl font-light leading-tight text-foreground sm:text-5xl lg:text-6xl">Pielęgnacja, która<br className="hidden sm:block" /> zaczyna się od Ciebie</h2>
          </div>
          <p className="max-w-md text-base leading-7 text-muted-foreground">
            Każda skóra i każda potrzeba są inne. Wspólnie wybierzemy pielęgnację, w której poczujesz się dobrze.
          </p>
        </div>

        <div className="grid border-l border-t border-[#d9d3ca] sm:grid-cols-2">
          {services.map(({ number, icon: Icon, title, description, detail }) => (
            <article key={number} className="group flex min-h-64 flex-col border-b border-r border-[#d9d3ca] bg-background/50 p-7 transition-colors hover:bg-background sm:p-9">
              <div className="flex items-center justify-between">
                <span className="font-serif text-sm text-primary">{number}</span>
                <Icon className="text-primary" size={22} strokeWidth={1.3} aria-hidden="true" />
              </div>
              <h3 className="mt-8 font-serif text-2xl font-normal text-foreground">{title}</h3>
              <p className="mt-3 max-w-md text-sm leading-6 text-muted-foreground">{description}</p>
              <p className="mt-auto pt-6 text-[10px] uppercase tracking-[0.16em] text-muted-foreground">{detail}</p>
            </article>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-5 border-t border-[#d9d3ca] pt-8 sm:flex-row sm:items-center">
          <p className="max-w-xl text-sm leading-6 text-muted-foreground">Zakres zabiegu i szczegóły ustalamy indywidualnie podczas konsultacji.</p>
          <Link href="#kontakt" className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-foreground transition-colors hover:text-primary">
            Zapytaj o usługę <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
