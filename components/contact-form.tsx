"use client";

import { useState } from "react";
import { Spinner } from "@/components/ui/spinner";
import { Mail, MapPin, Phone, Sparkles } from "lucide-react";
import { salonPhoneDisplay, salonPhoneHref } from "@/lib/salon-locations";

export function ContactForm({ address }: { address: string }) {
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("loading");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (!response.ok) throw new Error("Wysyłka nie powiodła się");
      setStatus("success");
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="kontakt" className="scroll-mt-24 bg-secondary px-6 py-24 sm:px-10 lg:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
        <div className="pt-2">
          <p className="mb-4 text-xs uppercase tracking-[0.28em] text-primary">Kontakt i rezerwacje</p>
          <h2 className="font-serif text-4xl font-light leading-tight text-foreground sm:text-5xl">Zarezerwuj<br /><span className="italic">chwilę dla siebie</span></h2>
          <p className="mt-6 max-w-md text-base leading-7 text-muted-foreground">
            Napisz, jakiej usługi szukasz lub o co chcesz zapytać. Skontaktujemy się z Tobą, aby ustalić szczegóły.
          </p>
          <div className="mt-9 flex flex-col gap-5 text-sm text-foreground">
            <p className="flex items-center gap-3"><Mail className="text-primary" size={18} aria-hidden="true" /> Formularz kontaktowy</p>
            <p className="flex items-center gap-3"><MapPin className="shrink-0 text-primary" size={18} aria-hidden="true" /> {address}</p>
            <a href={salonPhoneHref} aria-label={`Zadzwoń pod numer +48 ${salonPhoneDisplay}`} className="flex items-center gap-3 transition-colors hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"><Phone className="text-primary" size={18} aria-hidden="true" /> {salonPhoneDisplay}</a>
            <p className="flex items-center gap-3"><Sparkles className="text-primary" size={18} aria-hidden="true" /> Indywidualne podejście</p>
          </div>
        </div>

        <div className="bg-background p-6 sm:p-10">
          {status === "success" ? (
            <div role="status" className="flex min-h-80 flex-col items-center justify-center text-center">
              <Sparkles className="mb-5 text-primary" size={30} aria-hidden="true" />
              <h3 className="font-serif text-3xl font-light">Dziękujemy za wiadomość</h3>
              <p className="mt-3 max-w-sm text-sm leading-6 text-muted-foreground">Otrzymaliśmy Twoje zapytanie. Odeślemy odpowiedź na podany adres e-mail.</p>
              <button type="button" onClick={() => setStatus("idle")} className="mt-7 text-xs uppercase tracking-[0.16em] text-primary underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring">Wyślij kolejną wiadomość</button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-2 block text-xs uppercase tracking-[0.14em] text-muted-foreground">Imię i nazwisko</label>
                  <input id="name" name="name" autoComplete="name" required value={formData.name} onChange={(event) => setFormData({ ...formData, name: event.target.value })} className="w-full border-b border-border bg-transparent py-3 text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring focus:border-primary" />
                </div>
                <div>
                  <label htmlFor="email" className="mb-2 block text-xs uppercase tracking-[0.14em] text-muted-foreground">Adres e-mail</label>
                  <input id="email" name="email" type="email" autoComplete="email" required value={formData.email} onChange={(event) => setFormData({ ...formData, email: event.target.value })} className="w-full border-b border-border bg-transparent py-3 text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring focus:border-primary" />
                </div>
              </div>
              <div>
                <label htmlFor="subject" className="mb-2 block text-xs uppercase tracking-[0.14em] text-muted-foreground">Usługa lub temat</label>
                <input id="subject" name="subject" required value={formData.subject} onChange={(event) => setFormData({ ...formData, subject: event.target.value })} placeholder="Np. pielęgnacja twarzy" className="w-full border-b border-border bg-transparent py-3 text-foreground outline-none placeholder:text-muted-foreground/60 focus-visible:ring-2 focus-visible:ring-ring focus:border-primary" />
              </div>
              <div>
                <label htmlFor="message" className="mb-2 block text-xs uppercase tracking-[0.14em] text-muted-foreground">Wiadomość</label>
                <textarea id="message" name="message" required rows={4} value={formData.message} onChange={(event) => setFormData({ ...formData, message: event.target.value })} placeholder="Napisz, w czym możemy pomóc" className="w-full resize-y border-b border-border bg-transparent py-3 text-foreground outline-none placeholder:text-muted-foreground/60 focus:border-primary" />
              </div>
              {status === "error" && <p role="alert" className="text-sm text-destructive">Nie udało się wysłać wiadomości. Spróbuj ponownie.</p>}
              <button type="submit" disabled={status === "loading"} className="inline-flex min-h-14 items-center justify-center gap-2 bg-primary px-6 text-xs uppercase tracking-[0.18em] text-primary-foreground transition-colors hover:bg-[#e5cb91] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-70">
                {status === "loading" ? <><Spinner /> Wysyłanie…</> : "Wyślij zapytanie"}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
