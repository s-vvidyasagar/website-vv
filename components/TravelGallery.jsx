"use client";

import { useCallback, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { motion, useReducedMotion, AnimatePresence } from "framer-motion";
import FadeIn from "@/components/FadeIn";
import { ChevronLeft, ChevronRight, Plane } from "lucide-react";

const TRAVEL_FILENAMES = [
  "Abu Dhabi.jpeg",
  "Balboa Park San Diego.jpeg",
  "Bellevue.jpeg",
  "Burj Khalifa Dubai.jpeg",
  "Cancun.jpeg",
  "Chichen Itza.jpeg",
  "Cirque Du Soleil ECHO.jpeg",
  "Cirque Du Soleil ECHO 2.jpeg",
  "Isla Cozumel.jpeg",
  "Konark Temple.jpeg",
  "La Jolla Cove San Diego.jpeg",
  "Mayapur.jpeg",
  "Microsoft HQ.jpeg",
  "Mount Vernon Tulip Field.jpeg",
  "Museum of Future Dubai.jpeg",
  "Palm Jumeirah Dubai.jpeg",
  "San Francisco.jpeg",
  "Snoqualmie.jpeg",
];

const shots = TRAVEL_FILENAMES.map((filename) => ({
  src: `/images/travel%20grid/${encodeURIComponent(filename)}`,
  label: filename.replace(/\.jpe?g$/i, ""),
}));

function readPerView() {
  if (typeof window === "undefined") return 3;
  const w = window.innerWidth;
  if (w < 640) return 1;
  if (w < 1024) return 2;
  return 3;
}

function subscribePerView(onChange) {
  window.addEventListener("resize", onChange);
  return () => window.removeEventListener("resize", onChange);
}

function usePerView() {
  return useSyncExternalStore(subscribePerView, readPerView, () => 3);
}

export default function TravelGallery() {
  const reduceMotion = useReducedMotion();
  const perView = usePerView();
  const [start, setStart] = useState(0);

  const maxStart = Math.max(0, shots.length - perView);
  const from = Math.min(start, maxStart);

  const visible = shots.slice(from, from + perView);

  const prev = useCallback(() => {
    setStart((s) => {
      const cur = Math.min(s, maxStart);
      if (cur <= 0) return maxStart;
      return cur - perView;
    });
  }, [maxStart, perView]);

  const next = useCallback(() => {
    setStart((s) => {
      const cur = Math.min(s, maxStart);
      if (cur >= maxStart) return 0;
      return Math.min(maxStart, cur + perView);
    });
  }, [maxStart, perView]);

  return (
    <section
      id="travel"
      className="scroll-mt-20 border-b border-stone-200/90 bg-gradient-to-b from-[var(--section-travel-from)] to-[var(--section-travel-to)] pb-20 pt-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 xl:px-12">
        <FadeIn className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-accent-2">
              <Plane className="h-4 w-4" aria-hidden />
              Travel
            </p>
            <h2 className="mt-3 max-w-xl text-3xl font-semibold tracking-tight text-stone-900 sm:text-4xl">
              Off-screen adventures
            </h2>
          </div>
          {/* <p className="max-w-sm text-sm text-stone-600">
            Use the arrows to jump by a full row — three photos on a wide
            screen, two on medium, one on small. Rows loop from end to start.
          </p> */}
        </FadeIn>

        <div className="relative mt-12">
          <div className="flex items-center gap-3 sm:gap-4">
            <button
              type="button"
              onClick={prev}
              disabled={maxStart === 0}
              className="z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-stone-200/90 bg-white text-stone-800 shadow-sm transition hover:border-accent/40 hover:text-accent disabled:pointer-events-none disabled:opacity-35"
              aria-label="Previous row of photos (loops to the end)"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <div className="relative min-h-[280px] flex-1 overflow-hidden sm:min-h-[320px]">
              <AnimatePresence initial={false} mode="wait">
                <motion.div
                  key={from}
                  initial={reduceMotion ? false : { opacity: 0, x: 24 }}
                  animate={reduceMotion ? undefined : { opacity: 1, x: 0 }}
                  exit={reduceMotion ? undefined : { opacity: 0, x: -24 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className={`grid h-full gap-4 sm:gap-5 ${
                    perView === 1
                      ? "grid-cols-1"
                      : perView === 2
                        ? "grid-cols-2"
                        : "grid-cols-3"
                  }`}
                >
                  {visible.map((shot) => (
                    <figure
                      key={`${from}-${shot.label}`}
                      className="flex h-full flex-col overflow-hidden rounded-2xl border border-stone-200/90 bg-white/90 shadow-sm"
                    >
                      <div className="relative aspect-[4/5] w-full min-h-[200px] bg-stone-200/60">
                        <Image
                          src={shot.src}
                          alt={shot.label}
                          fill
                          className="object-cover object-center"
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        />
                      </div>
                      <figcaption className="px-3 py-3 text-sm font-medium text-stone-800 sm:px-4">
                        {shot.label}
                      </figcaption>
                    </figure>
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>

            <button
              type="button"
              onClick={next}
              disabled={maxStart === 0}
              className="z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-stone-200/90 bg-white text-stone-800 shadow-sm transition hover:border-accent/40 hover:text-accent disabled:pointer-events-none disabled:opacity-35"
              aria-label="Next row of photos (loops to the start)"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          <p className="mt-4 text-center text-xs text-stone-500">
            {from + 1}–{Math.min(from + perView, shots.length)} of {shots.length}{" "}
            photos
          </p>
        </div>
      </div>
    </section>
  );
}
