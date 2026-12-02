"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import { salonLocations } from "@/lib/salon-locations";

type LocationSlug = (typeof salonLocations)[number]["slug"];

export function LocationTabs() {
  const [activeSlug, setActiveSlug] = useState<LocationSlug>(salonLocations[0].slug);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const prefersReducedMotion = useReducedMotion();
  const activeLocation = salonLocations.find(({ slug }) => slug === activeSlug) ?? salonLocations[0];
  const activeIndex = salonLocations.findIndex(({ slug }) => slug === activeLocation.slug);
  const pillTransition = prefersReducedMotion
    ? { duration: 0 }
    : { type: "spring" as const, stiffness: 400, damping: 30 };
  const contentTransition = prefersReducedMotion
    ? { duration: 0 }
    : { duration: 0.6, ease: [0.83, 0, 0.17, 1] as const };

  function handleTabKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let nextIndex: number | null = null;

    if (event.key === "ArrowRight") nextIndex = (index + 1) % salonLocations.length;
    if (event.key === "ArrowLeft") nextIndex = (index - 1 + salonLocations.length) % salonLocations.length;
    if (event.key === "Home") nextIndex = 0;
    if (event.key === "End") nextIndex = salonLocations.length - 1;

    if (nextIndex === null) return;

    event.preventDefault();
    setActiveSlug(salonLocations[nextIndex].slug);
    tabRefs.current[nextIndex]?.focus();
  }

  return (
    <div className="flex flex-col gap-4">
      <div
        role="tablist"
        aria-label="Wybierz lokalizację salonu"
        className="grid w-full max-w-xl grid-cols-3 rounded-full border border-white/15 bg-white/[0.06] p-1 backdrop-blur-sm"
      >
        {salonLocations.map((location, index) => {
          const isActive = location.slug === activeLocation.slug;

          return (
            <button
              key={location.slug}
              ref={(element) => {
                tabRefs.current[index] = element;
              }}
              id={`location-tab-${location.slug}`}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls="location-tabpanel"
              tabIndex={isActive ? 0 : -1}
              onClick={() => setActiveSlug(location.slug)}
              onKeyDown={(event) => handleTabKeyDown(event, index)}
              className={cn(
                "relative isolate flex min-h-11 min-w-0 items-center justify-center rounded-full px-2 text-[10px] uppercase tracking-[0.1em] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:px-5 sm:text-xs",
                isActive ? "text-primary-foreground" : "text-white/60 hover:text-white",
              )}
            >
              {isActive && (
                <motion.span
                  layoutId="active-location-pill"
                  aria-hidden="true"
                  className="absolute inset-0 rounded-full bg-primary"
                  transition={pillTransition}
                />
              )}
              <span className="relative z-10">{location.name}</span>
            </button>
          );
        })}
      </div>

      <div
        id="location-tabpanel"
        role="tabpanel"
        aria-labelledby={`location-tab-${activeLocation.slug}`}
        tabIndex={0}
        className="overflow-hidden border border-white/15 bg-white/[0.06] backdrop-blur-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activeLocation.slug}
            initial={
              prefersReducedMotion
                ? false
                : { opacity: 0, y: 40, scale: 0.95, borderRadius: "24px" }
            }
            animate={{ opacity: 1, y: 0, scale: 1, borderRadius: "0px" }}
            exit={
              prefersReducedMotion
                ? undefined
                : { opacity: 0, y: -24, scale: 0.98, borderRadius: "24px" }
            }
            transition={contentTransition}
            className="flex min-h-36 w-full flex-col justify-between gap-6 overflow-hidden p-5 sm:flex-row sm:items-end sm:p-7"
          >
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-primary">
                0{activeIndex + 1} / 03 · Salon
              </p>
              <h3
                aria-label={activeLocation.name}
                className="mt-3 font-serif text-3xl font-light sm:text-4xl"
              >
                <span aria-hidden="true" className="inline-flex">
                  {Array.from(activeLocation.name).map((character, index) => (
                    <span key={`${character}-${index}`} className="inline-block overflow-hidden align-bottom">
                      <motion.span
                        initial={prefersReducedMotion ? false : { y: "110%" }}
                        animate={{ y: "0%" }}
                        transition={{
                          ...contentTransition,
                          delay: prefersReducedMotion ? 0 : index * 0.025,
                        }}
                        className="inline-block"
                      >
                        {character === " " ? "\u00a0" : character}
                      </motion.span>
                    </span>
                  ))}
                </span>
              </h3>
              <p className="mt-2 flex items-start gap-2 text-sm text-white/70">
                <MapPin size={16} className="mt-0.5 shrink-0 text-primary" aria-hidden="true" />
                {activeLocation.address}
              </p>
            </div>
            <Link
              href={`/${activeLocation.slug}`}
              className="inline-flex min-h-12 items-center justify-center gap-3 border border-white/30 px-5 text-xs uppercase tracking-[0.16em] transition-colors hover:border-primary hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
            >
              Poznaj salon <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
