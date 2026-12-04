import type { TermsSection } from "@/lib/terms-of-service";

type LegalDocumentProps = {
  title: string;
  effectiveDate: string;
  sections: TermsSection[];
};

export function LegalDocument({ title, effectiveDate, sections }: LegalDocumentProps) {
  return (
    <article className="mx-auto max-w-3xl">
      <header className="flex flex-col gap-4 border-b border-white/10 pb-10">
        <p className="text-xs uppercase tracking-[0.18em] text-primary">Dokumenty</p>
        <h1 className="font-serif text-4xl text-balance sm:text-5xl">{title}</h1>
        <p className="text-sm text-white/65">Obowiązuje od: {effectiveDate}</p>
      </header>

      {sections.map((section) => (
        <section key={section.id} id={section.id} aria-labelledby={`${section.id}-title`} className="flex flex-col gap-4 border-b border-white/10 py-10">
          <h2 id={`${section.id}-title`} className="font-serif text-2xl text-balance sm:text-3xl">
            {section.title}
          </h2>

          {section.paragraphs.map((paragraph, index) => (
            <p key={index} className="leading-relaxed text-white/75">
              {paragraph}
            </p>
          ))}

          {section.items && (
            <ul className="flex list-disc flex-col gap-2 pl-5 leading-relaxed text-white/75 marker:text-primary">
              {section.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          )}
        </section>
      ))}
    </article>
  );
}
