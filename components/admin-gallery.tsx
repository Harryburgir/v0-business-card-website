"use client";

import { useMemo, useState, type FormEvent } from "react";
import { ArrowLeft, Check, ImagePlus, LogOut, Pencil, Plus, Search, ShieldCheck, Trash2, Upload, X } from "lucide-react";
import Link from "next/link";
import { salonLocations } from "@/lib/salon-locations";
import type { ServiceCatalog, SalonLocationSlug } from "@/lib/service-catalog";
import type { ServiceGallery } from "@/lib/service-gallery";
import { getServiceKey, isServiceInCatalog } from "@/lib/service-key";

type AdminGalleryProps = {
  initialCatalog: ServiceCatalog;
  initialGallery: ServiceGallery;
  isAuthenticated: boolean;
  isPasswordConfigured: boolean;
};

const fieldClassName = "h-11 w-full border border-[#39352a] bg-[#0b0b09] px-3 text-sm text-[#f4efe3] outline-none transition focus:border-[#d3b16c] focus:ring-2 focus:ring-[#d3b16c]/20";
const labelClassName = "text-[10px] uppercase tracking-[0.12em] text-[#b2aa99]";

export function AdminGallery({ initialCatalog, initialGallery, isAuthenticated: initialAuthenticated, isPasswordConfigured }: AdminGalleryProps) {
  const [authenticated, setAuthenticated] = useState(initialAuthenticated);
  const [catalog, setCatalog] = useState(initialCatalog);
  const [selectedLocation, setSelectedLocation] = useState<SalonLocationSlug>(salonLocations[0].slug);
  const [gallery, setGallery] = useState(initialGallery);
  const [password, setPassword] = useState("");
  const [search, setSearch] = useState("");
  const [serviceForm, setServiceForm] = useState({
    categoryId: initialCatalog[salonLocations[0].slug][0]?.id ?? "",
    name: "",
    price: "",
    duration: "",
  });
  const [busyKey, setBusyKey] = useState<string | null>(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [editingPriceKey, setEditingPriceKey] = useState<string | null>(null);
  const [priceDraft, setPriceDraft] = useState("");

  const categories = catalog[selectedLocation];
  const selectedSalonName = salonLocations.find((location) => location.slug === selectedLocation)?.name ?? "";

  function updateLocationCategories(location: SalonLocationSlug, update: (current: ServiceCatalog[SalonLocationSlug]) => ServiceCatalog[SalonLocationSlug]) {
    setCatalog((current) => ({ ...current, [location]: update(current[location]) }));
  }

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

  async function addService(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusyKey("new-service");
    setError("");
    setMessage("");
    try {
      const response = await fetch("/api/admin/services", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...serviceForm, location: selectedLocation }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error ?? "Nie udało się dodać usługi.");
      updateLocationCategories(result.location, (current) => current.map((category) => category.id === result.categoryId
        ? { ...category, services: [...category.services, result.service] }
        : category));
      setServiceForm((current) => ({ ...current, name: "", price: "", duration: "" }));
      setMessage(`Dodano usługę: ${result.service.name}.`);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Nie udało się dodać usługi.");
    } finally {
      setBusyKey(null);
    }
  }

  async function deleteService(serviceKey: string, serviceName: string) {
    if (!window.confirm(`Usunąć usługę „${serviceName}”? Zdjęcia realizacji tej usługi również zostaną usunięte.`)) return;
    setBusyKey(serviceKey);
    setError("");
    setMessage("");
    try {
      const response = await fetch("/api/admin/services", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ location: selectedLocation, serviceKey }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error ?? "Nie udało się usunąć usługi.");
      const nextCatalog: ServiceCatalog = {
        ...catalog,
        [selectedLocation]: catalog[selectedLocation].map((category) => ({
          ...category,
          services: category.services.filter((service) => getServiceKey(category.id, service.name) !== serviceKey),
        })),
      };
      setCatalog(nextCatalog);
      if (!isServiceInCatalog(nextCatalog, serviceKey)) {
        setGallery((current) => {
          const next = { ...current };
          delete next[serviceKey];
          return next;
        });
      }
      setMessage(`Usunięto usługę: ${serviceName}.`);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Nie udało się usunąć usługi.");
    } finally {
      setBusyKey(null);
    }
  }

  function selectLocation(location: SalonLocationSlug) {
    setSelectedLocation(location);
    setServiceForm((current) => ({ ...current, categoryId: catalog[location][0]?.id ?? "" }));
    setSearch("");
    cancelPriceEdit();
    setMessage("");
    setError("");
  }

  function startPriceEdit(serviceKey: string, currentPrice: string) {
    setEditingPriceKey(serviceKey);
    setPriceDraft(currentPrice);
    setError("");
    setMessage("");
  }

  function cancelPriceEdit() {
    setEditingPriceKey(null);
    setPriceDraft("");
  }

  async function updateServicePrice(serviceKey: string, serviceName: string) {
    setBusyKey(serviceKey);
    setError("");
    setMessage("");
    try {
      const response = await fetch("/api/admin/services", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ location: selectedLocation, serviceKey, price: priceDraft }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error ?? "Nie udało się zapisać ceny.");
      updateLocationCategories(selectedLocation, (current) => current.map((category) => ({
        ...category,
        services: category.services.map((service) => getServiceKey(category.id, service.name) === serviceKey
          ? { ...service, price: result.price }
          : service),
      })));
      cancelPriceEdit();
      setMessage(`Zmieniono cenę usługi: ${serviceName}.`);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Nie udało się zapisać ceny.");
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
          <p className="mt-3 text-sm leading-6 text-[#b2aa99]">Zaloguj się, aby zarządzać usługami i zdjęciami realizacji.</p>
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

  const isAddingService = busyKey === "new-service";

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
        <div role="group" aria-label="Wybór salonu" className="mb-8 flex flex-wrap gap-2">
          {salonLocations.map((location) => {
            const isSelected = location.slug === selectedLocation;
            return (
              <button
                key={location.slug}
                type="button"
                aria-pressed={isSelected}
                onClick={() => selectLocation(location.slug)}
                className={`h-11 border px-5 text-xs uppercase tracking-[0.12em] transition ${isSelected ? "border-[#d3b16c] bg-[#d3b16c] text-[#11100d]" : "border-[#39352a] bg-[#171612] text-[#b2aa99] hover:border-[#d3b16c] hover:text-[#d3b16c]"}`}
              >
                {location.name}
              </button>
            );
          })}
        </div>
        <div className="mb-8 grid gap-4 sm:grid-cols-3">
          <div className="border border-[#39352a] bg-[#171612] p-5"><p className="text-[10px] uppercase tracking-[0.17em] text-[#b2aa99]">Kategorie usług</p><p className="mt-2 font-serif text-3xl">{categories.length}</p></div>
          <div className="border border-[#39352a] bg-[#171612] p-5"><p className="text-[10px] uppercase tracking-[0.17em] text-[#b2aa99]">Usługi w ofercie</p><p className="mt-2 font-serif text-3xl">{allServices.length}</p></div>
          <div className="border border-[#39352a] bg-[#171612] p-5"><p className="text-[10px] uppercase tracking-[0.17em] text-[#b2aa99]">Zdjęcia realizacji</p><p className="mt-2 font-serif text-3xl">{imageCount}</p></div>
        </div>

        <form onSubmit={addService} aria-labelledby="new-service-title" className="mb-10 border border-[#39352a] bg-[#171612] p-5 sm:p-6">
          <h2 id="new-service-title" className="font-serif text-2xl font-light">Dodaj nową usługę</h2>
          <p className="mt-1 text-sm text-[#b2aa99]">Nowa usługa pojawi się w wybranej kategorii tylko w salonie {selectedSalonName}. Cena jest wyświetlana dokładnie tak, jak ją wpiszesz.</p>
          <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-[1.1fr_1.6fr_0.7fr_0.8fr_auto] xl:items-end">
            <div className="flex flex-col gap-2">
              <label htmlFor="new-service-category" className={labelClassName}>Kategoria</label>
              <select id="new-service-category" required value={serviceForm.categoryId} onChange={(event) => setServiceForm((current) => ({ ...current, categoryId: event.target.value }))} className={fieldClassName}>
                {categories.map((category) => <option key={category.id} value={category.id}>{category.title}</option>)}
              </select>
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="new-service-name" className={labelClassName}>Nazwa usługi</label>
              <input id="new-service-name" type="text" required maxLength={120} value={serviceForm.name} onChange={(event) => setServiceForm((current) => ({ ...current, name: event.target.value }))} placeholder="np. Manicure hybrydowy" className={fieldClassName} />
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="new-service-price" className={labelClassName}>Cena</label>
              <input id="new-service-price" type="text" required maxLength={30} value={serviceForm.price} onChange={(event) => setServiceForm((current) => ({ ...current, price: event.target.value }))} placeholder="np. 150 zł" className={fieldClassName} />
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="new-service-duration" className={labelClassName}>Czas (opcjonalnie)</label>
              <input id="new-service-duration" type="text" maxLength={60} value={serviceForm.duration} onChange={(event) => setServiceForm((current) => ({ ...current, duration: event.target.value }))} placeholder="np. 1 godz. 30 min" className={fieldClassName} />
            </div>
            <button type="submit" disabled={isAddingService || categories.length === 0} className="inline-flex h-11 items-center justify-center gap-2 bg-[#d3b16c] px-5 text-xs uppercase tracking-[0.15em] text-[#11100d] transition hover:bg-[#e5cb91] disabled:cursor-wait disabled:opacity-60">
              <Plus size={15} aria-hidden="true" />
              {isAddingService ? "Dodawanie…" : "Dodaj usługę"}
            </button>
          </div>
        </form>

        <div className="mb-6 flex flex-col justify-between gap-4 border-b border-[#39352a] pb-6 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-serif text-2xl font-light">Usługi salonu {selectedSalonName}</h2>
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
                        <div>
                          <h4 className="text-sm font-medium leading-6">{service.name}</h4>
                          {editingPriceKey === serviceKey ? (
                            <form
                              onSubmit={(event) => {
                                event.preventDefault();
                                void updateServicePrice(serviceKey, service.name);
                              }}
                              className="mt-2 flex items-center gap-2"
                            >
                              <label htmlFor={`price-${encodeURIComponent(serviceKey)}`} className="sr-only">{`Nowa cena usługi: ${service.name}`}</label>
                              <input id={`price-${encodeURIComponent(serviceKey)}`} type="text" required maxLength={30} value={priceDraft} onChange={(event) => setPriceDraft(event.target.value)} disabled={busy} autoFocus placeholder="np. 150 zł" className="h-9 w-36 border border-[#39352a] bg-[#0b0b09] px-2 text-xs text-[#f4efe3] outline-none focus:border-[#d3b16c] focus:ring-2 focus:ring-[#d3b16c]/20" />
                              <button type="submit" disabled={busy} aria-label="Zapisz cenę" className="flex size-9 items-center justify-center bg-[#d3b16c] text-[#11100d] transition hover:bg-[#e5cb91] disabled:opacity-50"><Check size={15} aria-hidden="true" /></button>
                              <button type="button" onClick={cancelPriceEdit} disabled={busy} aria-label="Anuluj zmianę ceny" className="flex size-9 items-center justify-center border border-[#39352a] text-[#b2aa99] transition hover:border-[#d3b16c] hover:text-[#d3b16c] disabled:opacity-50"><X size={15} aria-hidden="true" /></button>
                            </form>
                          ) : (
                            <div className="mt-1 flex items-center gap-2">
                              <p className="text-xs text-[#b2aa99]">{service.price}{service.duration ? ` · ${service.duration}` : ""}</p>
                              <button type="button" onClick={() => startPriceEdit(serviceKey, service.price)} disabled={busy} aria-label={`Edytuj cenę usługi: ${service.name}`} className="flex size-6 items-center justify-center text-[#b2aa99] transition hover:text-[#d3b16c] disabled:opacity-50"><Pencil size={13} aria-hidden="true" /></button>
                            </div>
                          )}
                        </div>
                        <div className="flex shrink-0 items-center gap-2">
                          <span className="rounded-full bg-[#201d16] px-2.5 py-1 text-[10px] text-[#b2aa99]">{images.length} {images.length === 1 ? "zdjęcie" : "zdjęć"}</span>
                          <button type="button" onClick={() => deleteService(serviceKey, service.name)} disabled={busy} aria-label={`Usuń usługę: ${service.name}`} className="flex size-8 items-center justify-center border border-[#39352a] text-[#b2aa99] transition hover:border-destructive hover:text-destructive disabled:opacity-50"><Trash2 size={15} aria-hidden="true" /></button>
                        </div>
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
                          {busy ? <Upload size={15} aria-hidden="true" /> : <ImagePlus size={15} aria-hidden="true" />}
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
          <p className="text-xs text-[#b2aa99]">Zmiany w usługach i galerii są widoczne na stronie salonu.</p>
          <Link href="/" className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.15em] text-[#b2aa99] transition-colors hover:text-[#d3b16c]"><ArrowLeft size={15} aria-hidden="true" /> Zobacz stronę</Link>
        </footer>
      </div>
    </main>
  );
}
