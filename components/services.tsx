import { ArrowDown, ArrowUpRight, Clock3, Sparkles } from "lucide-react";
import Link from "next/link";
import { booksyUrl } from "@/lib/salon-services";
import { readServiceCatalog, type SalonLocationSlug } from "@/lib/service-catalog";
import { readServiceGallery } from "@/lib/service-gallery";
import { getServiceKey } from "@/lib/service-key";

export async function Services({
  locationSlug = "bydgoszcz",
  location = "Bydgoszcz",
}: {
  locationSlug?: SalonLocationSlug;
  location?: string;
}) {
  const categories = (await readServiceCatalog())[locationSlug];
  const gallery = await readServiceGallery();
  const serviceCount = categories.reduce(
    (total, category) => total + category.services.length,
    0,
  );

  return (
    <section id="uslugi" className="scroll-mt-24 bg-secondary px-6 py-24 sm:px-10 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 grid gap-8 md:grid-cols-[1fr_0.65fr] md:items-end">
          <div>
            <p className="mb-4 flex items-center gap-2 text-xs uppercase tracking-[0.28em] text-primary">
              <Sparkles size={14} aria-hidden="true" />
              Oferta salonu · {location}
            </p>
            <h2 className="font-serif text-4xl font-light leading-tight text-foreground sm:text-5xl lg:text-6xl">
              Znajdź chwilę<br className="hidden sm:block" /> dla siebie
            </h2>
          </div>
          <div>
            <p className="max-w-md text-base leading-7 text-muted-foreground">
              Od stylizacji paznokci i rzęs po masaże oraz pielęgnację twarzy. Przejrzyj ofertę i wybierz usługę dla siebie.
            </p>
            <Link
              href={booksyUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-foreground transition-colors hover:text-primary"
            >
              Rezerwuj wizytę na Booksy <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="mb-8 flex flex-wrap gap-2" aria-label="Kategorie usług">
          {categories.map((category) => (
            <a
              key={category.id}
              href={`#${category.id}`}
              className="rounded-full border border-border px-4 py-2 text-xs text-foreground transition-colors hover:border-primary hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              {category.title}
            </a>
          ))}
        </div>

        <div className="border-t border-border">
          {categories.map((category, index) => (
            <details
              key={category.id}
              id={category.id}
              open={index === 0 || index === 1}
              className="group scroll-mt-24 border-b border-border"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-5 py-6 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary [&::-webkit-details-marker]:hidden">
                <div>
                  <span className="mb-2 block text-[10px] uppercase tracking-[0.2em] text-primary">
                    {String(index + 1).padStart(2, "0")} · {category.services.length} usług
                  </span>
                  <h3 className="font-serif text-2xl font-normal text-foreground sm:text-3xl">{category.title}</h3>
                  <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">{category.intro}</p>
                </div>
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-border text-primary transition-transform group-open:rotate-180" aria-hidden="true">
                  <ArrowDown size={17} strokeWidth={1.4} />
                </span>
              </summary>

              <ul className="grid gap-px border-t border-border bg-border sm:grid-cols-2">
                {category.services.map((service) => {
                  const images = gallery[getServiceKey(category.id, service.name)] ?? [];
                  return (
                    <li key={service.name} className="flex min-h-28 flex-col justify-between bg-card p-5 sm:p-6">
                      <div className="flex items-start justify-between gap-4">
                        <h4 className="max-w-md text-sm font-medium leading-6 text-foreground">{service.name}</h4>
                        <span className="shrink-0 font-serif text-lg text-primary">{service.price}</span>
                      </div>
                      {(service.duration || service.note) && (
                        <div className="mt-3">
                          {service.duration && (
                            <p className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                              <Clock3 size={12} aria-hidden="true" /> {service.duration}
                            </p>
                          )}
                          {service.note && <p className="mt-2 text-xs leading-5 text-muted-foreground">{service.note}</p>}
                        </div>
                      )}
                      {images.length > 0 && (
                        <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
                          {images.map((image) => (
                            <img key={image.pathname} src={image.url} alt={`Realizacja: ${service.name}`} loading="lazy" className="aspect-square w-full object-cover" />
                          ))}
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </details>
          ))}
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-5 border-t border-border pt-7 sm:flex-row sm:items-center">
          <p className="max-w-2xl text-xs leading-6 text-muted-foreground">
            Zestawienie obejmuje {serviceCount} pozycji widocznych w ofercie Booksy. Cennik i dostępność mogą się zmieniać; przy pakietach endermologii Booksy pokazuje różne kwoty — aktualne warunki potwierdź przed rezerwacją.
          </p>
          <Link
            href={booksyUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex shrink-0 items-center gap-2 text-xs uppercase tracking-[0.16em] text-foreground transition-colors hover:text-primary"
          >
            Sprawdź dostępne terminy <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
