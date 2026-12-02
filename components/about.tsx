import Image from "next/image";
import { Heart, Leaf, Sparkles } from "lucide-react";

const values = [
  { icon: Heart, title: "Uważność", text: "Zaczynam od rozmowy o Twoich potrzebach." },
  { icon: Leaf, title: "Dopasowanie", text: "Pielęgnacja dobierana do Ciebie i Twojej skóry." },
  { icon: Sparkles, title: "Czas dla siebie", text: "Spokojna przestrzeń, w której możesz zwolnić." },
];

export function About() {
  return (
    <section id="o-salonie" className="scroll-mt-24 px-6 py-24 sm:px-10 lg:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-20">
        <div className="relative min-h-[380px] overflow-hidden sm:min-h-[520px]">
          <Image src="/images/salon-collage-v2.png" alt="Kolaż zdjęć salonu Lidia: zbliżenia rzęs, logo salonu oraz zdobienie paznokci w czarno-złotej stylistyce" fill sizes="(max-width: 1024px) 100vw, 45vw" className="object-cover object-center" />
          <div className="absolute inset-0 border-[12px] border-background/20" />
        </div>
        <div>
          <p className="mb-4 text-xs uppercase tracking-[0.28em] text-primary">Poznaj Lidia Salon</p>
          <h2 className="font-serif text-4xl font-light leading-tight text-foreground sm:text-5xl">Twoje miejsce na<br /><span className="italic">mały reset</span></h2>
          <div className="mt-7 space-y-4 text-base leading-7 text-muted-foreground">
            <p>Kosmetyka to dla mnie coś więcej niż pielęgnacja – to pasja, troska o piękno i chwila wytchnienia dla siebie.</p>
            <p>Wierzę, że każda kobieta jest wyjątkowa, a moim zadaniem jest podkreślać jej naturalne piękno, dbać o potrzeby skóry i pomagać jej zachować zdrowy, promienny wygląd.</p>
            <p>Nieustannie rozwijam swoje umiejętności, poszerzam wiedzę i dobieram zabiegi indywidualnie, aby każda wizyta była połączeniem profesjonalnej pielęgnacji, relaksu i dobrego samopoczucia.</p>
            <p>Chcę, aby mój gabinet był miejscem, w którym poczujesz się wyjątkowo, znajdziesz chwilę dla siebie i wyjdziesz z uśmiechem.</p>
            <p>Bo każda kobieta jest wyjątkowa. Piękno nie zna wieku.</p>
          </div>
          <div className="mt-10 grid gap-6 border-t border-border pt-7 sm:grid-cols-3">
            {values.map(({ icon: Icon, title, text }) => (
              <div key={title}>
                <Icon className="mb-4 text-primary" size={20} strokeWidth={1.4} aria-hidden="true" />
                <h3 className="font-serif text-lg text-foreground">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
