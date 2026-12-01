"use client";

import { useMemo, useState, type FormEvent } from "react";
import { ArrowLeft, Check, ImagePlus, LogOut, Search, ShieldCheck, Upload, X } from "lucide-react";
import Link from "next/link";
import type { SalonServiceCategory } from "@/lib/salon-services";
import type { ServiceGallery } from "@/lib/service-gallery";
import { getServiceKey } from "@/lib/service-key";

type AdminGalleryProps = {
  categories: SalonServiceCategory[];
  initialGallery: ServiceGallery;
  isAuthenticated: boolean;
  isPasswordConfigured: boolean;
};

export function AdminGallery({ categories, initialGallery, isAuthenticated: initialAuthenticated, isPasswordConfigured }: AdminGalleryProps) {
  const [authenticated, setAuthenticated] = useState(initialAuthenticated);
  const [gallery, setGallery] = useState(initialGallery);
  const [password, setPassword] = useState("");
  const [search, setSearch] = useState("");
  const [busyKey, setBusyKey] = useState<string | null>(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const allServices = useMemo(() => categories.flatMap((category) => category.services.map((service) => ({
    category,
    service,
    key: getServiceKey(category.id, service.name),
  }))), [categories]);
  const imageCount = Object.values(gallery).reduce((total, images) => total + images.length, 0);
  const normalizedSearch = search.trim().toLocaleLowerCase("pl");
  const filteredCategories = categories.map((category) => ({
    ...category,
    services: category.services.filter((service) => !normalizedSearch ||
      service.name.toLocaleLowerCase("pl").includes(normalizedSearch) ||
      category.title.toLocaleLowerCase("pl").includes(normalizedSearch)),
  })).filter((category) => category.services.length > 0);

  async function signIn(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setBusyKey("login");
    try {
      const response = await fetch("/api/admin/session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error ?? "Nie udało się zalogować.");
      setAuthenticated(true);
      setPassword("");
      setMessage("Zalogowano do panelu.");
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Nie udało się zalogować.");
    } finally {
      setBusyKey(null);
    }
  }

  async function uploadImages(serviceKey: string, files: FileList | null) {
    if (!files?.length) return;
    setBusyKey(serviceKey);
    setError("");
    setMessage("");
    try {
      for (const file of Array.from(files)) {
        const formData = new FormData();
        formData.set("serviceKey", serviceKey);
        formData.set("file", file);
        const response = await fetch("/api/admin/gallery", { method: "POST", body: formData });
        const result = await response.json();
        if (!response.ok) throw new Error(result.error ?? "Nie udało się dodać zdjęcia.");
        setGallery((current) => ({
          ...current,
          [serviceKey]: [...(current[serviceKey] ?? []), result.image],
        }));
      }
      setMessage("Zdjęcia zostały dodane do galerii usługi.");
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Nie udało się dodać zdjęcia.");
    } finally {
      setBusyKey(null);
    }
  }

  async function deleteImage(serviceKey: string, pathname: string) {
    setBusyKey(serviceKey);
    setError("");
    setMessage("");
    try {
      const response = await fetch("/api/admin/gallery", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ serviceKey, pathname }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error ?? "Nie udało się usunąć zdjęcia.");
      setGallery((current) => ({ ...current, [serviceKey]: (current[serviceKey] ?? []).filter((image) => image.pathname !== pathname) }));
      setMessage("Zdjęcie zostało usunięte.");
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Nie udało się usunąć zdjęcia.");
    } finally {
      setBusyKey(null);
    }
  }

  async function signOut() {
    await fetch("/api/admin/session", { method: "DELETE" });
    setAuthenticated(false);
    setMessage("");
    setError("");
  }

  if (!isPasswordConfigured) {
    return (
      <main className="min-h-screen bg-[#0b0b09] px-5 py-12 text-[#f4efe3] sm:px-8 sm:py-20">
        <section className="mx-auto max-w-xl border border-[#39352a] bg-[#171612] p-7 sm:p-10" aria-labelledby="setup-title">
          <div className="mb-8 flex size-12 items-center justify-center rounded-full bg-[#201d16] text-[#d3b16c]"><ShieldCheck aria-hidden="true" /></div>
          <p className="mb-3 text-[10px] uppercase tracking-[0.24em] text-[#d3b16c]">Lidia · panel administratora</p>
          <h1 id="setup-title" className="font-serif text-3xl font-light sm:text-4xl">Wymagana konfiguracja dostępu</h1>
          <p className="mt-4 text-sm leading-7 text-[#b2aa99]">Panel jest zabezpieczony hasłem i nie przyjmuje niezalogowanych zmian. Aby go włączyć, dodaj zmienną <code className="rounded bg-[#201d16] px-1.5 py-0.5 text-xs text-[#f4efe3]">ADMIN_PASSWORD</code> w ustawieniach projektu Vercel w sekcji Vars, a następnie odśwież tę stronę.</p>
          <Link href="/" className="mt-8 inline-flex items-center gap-2 text-xs uppercase tracking-[0.15em] text-[#b2aa99] transition-colors hover:text-[#d3b16c]"><ArrowLeft size={15} aria-hidden="true" /> Wróć na stronę salonu</Link>
        </section>
      </main>
    );
  }

  if (!authenticated) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#0b0b09] px-5 py-12 text-[#f4efe3]">
        <section className="w-full max-w-md border border-[#39352a] bg-[#171612] p-7 sm:p-10" aria-labelledby="login-title">
          <div className="mb-8 flex size-12 items-center justify-center rounded-full bg-[#201d16] text-[#d3b16c]"><ShieldCheck aria-hidden="true" /></div>
          <p className="mb-3 text-[10px] uppercase tracking-[0.24em] text-[#d3b16c]">Lidia · strefa prywatna</p>
          <h1 id="login-title" className="font-serif text-3xl font-light sm:text-4xl">Panel administratora</h1>
          <p className="mt-3 text-sm leading-6 text-[#b2aa99]">Zaloguj się, aby zarządzać zdjęciami realizacji usług.</p>
          <form className="mt-8 flex flex-col gap-4" onSubmit={signIn}>
            <label htmlFor="admin-password" className="text-xs font-medium uppercase tracking-[0.12em]">Hasło administratora</label>
            <input id="admin-password" type="password" autoComplete="current-password" required value={password} onChange={(event) => setPassword(event.target.value)} className="h-12 border border-[#39352a] bg-[#171612] px-4 text-sm outline-none transition focus:border-[#d3b16c] focus:ring-2 focus:ring-[#d3b16c]/20" />
            {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
            <button type="submit" disabled={busyKey === "login"} className="mt-2 inline-flex h-12 items-center justify-center gap-2 bg-[#d3b16c] px-5 text-xs uppercase tracking-[0.15em] text-[#11100d] transition hover:bg-[#e5cb91] disabled:cursor-wait disabled:opacity-60">
              {busyKey === "login" ? "Logowanie…" : "Zaloguj się"}
            </button>
          </form>
          <Link href="/" className="mt-7 inline-flex items-center gap-2 text-xs uppercase tracking-[0.15em] text-[#b2aa99] transition-colors hover:text-[#d3b16c]"><ArrowLeft size={15} aria-hidden="true" /> Wróć na stronę salonu</Link>
        </section>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#0b0b09] text-[#f4efe3]">
      <header className="border-b border-[#39352a] bg-[#171612] px-5 py-5 sm:px-8">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
          <div>
            <p className="text-[10px] uppercase tracking-[0.24em] text-[#d3b16c]">Lidia · strefa prywatna</p>
            <h1 className="mt-1 font-serif text-2xl font-light sm:text-3xl">Portfolio usług</h1>
          </div>
          <button type="button" onClick={signOut} className="inline-flex items-center gap-2 border border-[#39352a] px-3 py-2 text-[10px] uppercase tracking-[0.12em] transition hover:border-[#d3b16c] hover:text-[#d3b16c] sm:px-4 sm:text-xs"><LogOut size={15} aria-hidden="true" /><span className="hidden sm:inline">Wyloguj</span></button>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8 sm:py-12">
        <div className="mb-8 grid gap-4 sm:grid-cols-3">
          <div className="border border-[#39352a] bg-[#171612] p-5"><p className="text-[10px] uppercase tracking-[0.17em] text-[#b2aa99]">Kategorie usług</p><p className="mt-2 font-serif text-3xl">{categories.length}</p></div>
          <div className="border border-[#39352a] bg-[#171612] p-5"><p className="text-[10px] uppercase tracking-[0.17em] text-[#b2aa99]">Usługi w ofercie</p><p className="mt-2 font-serif text-3xl">{allServices.length}</p></div>
          <div className="border border-[#39352a] bg-[#171612] p-5"><p className="text-[10px] uppercase tracking-[0.17em] text-[#b2aa99]">Zdjęcia realizacji</p><p className="mt-2 font-serif text-3xl">{imageCount}</p></div>
        </div>

        <div className="mb-6 flex flex-col justify-between gap-4 border-b border-[#39352a] pb-6 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-serif text-2xl font-light">Usługi salonu</h2>
            <p className="mt-1 text-sm text-[#b2aa99]">Dodaj zdjęcia realizacji przy konkretnej usłudze. Obsługiwane formaty: JPG, PNG, WebP, AVIF do 10 MB.</p>
          </div>
          <label className="relative block w-full sm:max-w-xs">
            <span className="sr-only">Szukaj usługi</span>
            <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#b2aa99]" size={16} aria-hidden="true" />
            <input type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Szukaj usługi…" className="h-11 w-full border border-[#39352a] bg-[#171612] pl-10 pr-4 text-sm outline-none focus:border-[#d3b16c] focus:ring-2 focus:ring-[#d3b16c]/20" />
          </label>
        </div>

        <div aria-live="polite" className="mb-4 space-y-2">
          {message && <p className="flex items-center gap-2 text-sm text-[#52674e]"><Check size={16} aria-hidden="true" />{message}</p>}
          {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
        </div>

        <div className="flex flex-col gap-10">
          {filteredCategories.map((category) => (
            <section key={category.id} aria-labelledby={`category-${category.id}`}>
              <div className="mb-4 flex items-end justify-between gap-4 border-b border-[#39352a] pb-3">
                <div><p className="mb-1 text-[10px] uppercase tracking-[0.18em] text-[#d3b16c]">{category.services.length} {category.services.length === 1 ? "usługa" : "usługi"}</p><h3 id={`category-${category.id}`} className="font-serif text-2xl font-light">{category.title}</h3></div>
              </div>
              <div className="grid gap-3 lg:grid-cols-2">
                {category.services.map((service) => {
                  const serviceKey = getServiceKey(category.id, service.name);
                  const images = gallery[serviceKey] ?? [];
                  const busy = busyKey === serviceKey;
                  return (
                    <article key={serviceKey} className="border border-[#39352a] bg-[#171612] p-4 sm:p-5">
                      <div className="flex items-start justify-between gap-3">
                        <div><h4 className="text-sm font-medium leading-6">{service.name}</h4><p className="mt-1 text-xs text-[#b2aa99]">{service.price}{service.duration ? ` · ${service.duration}` : ""}</p></div>
                        <span className="shrink-0 rounded-full bg-[#201d16] px-2.5 py-1 text-[10px] text-[#b2aa99]">{images.length} {images.length === 1 ? "zdjęcie" : "zdjęć"}</span>
                      </div>
                      {images.length > 0 && <div className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-4">
                        {images.map((image) => <div key={image.pathname} className="group relative aspect-square overflow-hidden bg-[#201d16]">
                          <img src={image.url} alt={`Realizacja usługi: ${service.name}`} loading="lazy" className="size-full object-cover" />
                          <button type="button" onClick={() => deleteImage(serviceKey, image.pathname)} disabled={busy} aria-label={`Usuń zdjęcie: ${service.name}`} className="absolute right-1 top-1 flex size-8 items-center justify-center bg-[#0b0b09]/85 text-white opacity-100 transition hover:bg-destructive sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100"><X size={15} aria-hidden="true" /></button>
                        </div>)}
                      </div>}
                      <div className="mt-4">
                        <input id={`upload-${encodeURIComponent(serviceKey)}`} type="file" accept="image/jpeg,image/png,image/webp,image/avif" multiple className="sr-only" disabled={busy} onChange={(event) => { void uploadImages(serviceKey, event.currentTarget.files); event.currentTarget.value = ""; }} />
                        <label htmlFor={`upload-${encodeURIComponent(serviceKey)}`} className={`inline-flex min-h-10 cursor-pointer items-center gap-2 border border-[#39352a] px-3 py-2 text-[10px] uppercase tracking-[0.12em] transition hover:border-[#d3b16c] hover:text-[#d3b16c] ${busy ? "pointer-events-none opacity-50" : ""}`}>
                          {busy ? <Upload size={15} aria-hidden="true" /> : images.length ? <ImagePlus size={15} aria-hidden="true" /> : <ImagePlus size={15} aria-hidden="true" />}
                          {busy ? "Zapisywanie…" : images.length ? "Dodaj kolejne" : "Dodaj zdjęcia realizacji"}
                        </label>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          ))}
          {filteredCategories.length === 0 && <p className="border border-dashed border-[#39352a] p-8 text-center text-sm text-[#b2aa99]">Nie znaleziono usług pasujących do wyszukiwania.</p>}
        </div>

        <footer className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[#39352a] pt-5">
          <p className="text-xs text-[#b2aa99]">Zdjęcia z galerii są widoczne przy usługach na stronie salonu.</p>
          <Link href="/" className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.15em] text-[#b2aa99] transition-colors hover:text-[#d3b16c]"><ArrowLeft size={15} aria-hidden="true" /> Zobacz stronę</Link>
        </footer>
      </div>
    </main>
  );
}
