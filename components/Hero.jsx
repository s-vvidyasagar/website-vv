"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, HeartHandshake, Leaf } from "lucide-react";

const HERO_BG =
  "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=1920&q=85&auto=format&fit=crop";

export default function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="hero"
      className="relative isolate min-h-[70vh] overflow-hidden border-b border-stone-200/90 bg-gradient-to-br from-[var(--section-about-from)] via-orange-50/40 to-[color-mix(in_srgb,var(--accent-3)_18%,#fffdfb)]"
    >
      <div className="absolute inset-0" aria-hidden>
        <motion.div
          className={`absolute inset-0 ${reduceMotion ? "" : "animate-drift-slow"}`}
          initial={false}
        >
          <Image
            src={HERO_BG}
            alt=""
            fill
            priority
            className="object-cover opacity-[0.38]"
            sizes="100vw"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-br from-[#fdf8f4]/93 via-orange-50/88 to-rose-50/90" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_70%_20%,rgba(217,114,92,0.12),transparent_55%)]" />
      </div>

      <div
        className="pointer-events-none absolute inset-0 opacity-70"
        aria-hidden
      >
        <div className="absolute -left-24 top-0 h-72 w-72 rounded-full bg-accent/20 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-accent-3/25 blur-3xl" />
        <div className="absolute right-1/4 top-1/3 h-56 w-56 rounded-full bg-accent-2/15 blur-3xl" />
      </div>

      <div className="relative mx-auto flex max-w-7xl flex-col gap-10 px-4 py-20 sm:px-6 sm:py-28 lg:flex-row lg:items-end lg:justify-between lg:px-10 xl:px-12">
        <div className="max-w-2xl space-y-6">
          <motion.p
            className={`inline-flex w-fit items-center gap-2 rounded-full border border-stone-200/90 bg-white/75 px-3 py-1 text-xs font-medium uppercase tracking-[0.18em] text-accent-2 shadow-sm backdrop-blur-sm ${reduceMotion ? "" : "animate-float-soft"}`}
            initial={reduceMotion ? false : { opacity: 0, y: 8 }}
            animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
          >
            <motion.span
              animate={
                reduceMotion
                  ? undefined
                  : { rotate: [0, 8, -6, 0], transition: { duration: 5, repeat: Infinity } }
              }
            >
              <Leaf className="h-3.5 w-3.5" aria-hidden />
            </motion.span>
            Systems · Product · People
          </motion.p>

          <motion.h1
            className="text-4xl font-semibold tracking-tight text-stone-900 sm:text-5xl lg:text-6xl"
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.05 }}
          >
            Vaishnavi{" "}
            <span className="bg-gradient-to-r from-accent via-accent-3 to-accent-2 bg-clip-text text-transparent">
              Vidyasagar
            </span>
          </motion.h1>

          <motion.p
            className="text-lg leading-relaxed text-stone-600 sm:text-xl"
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12 }}
          >
            I am a product-focused software engineer and AI enthusiast passionate
            about creating products that make a positive impact on the world.
          </motion.p>

          <motion.div
            className="flex flex-wrap gap-3"
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <motion.a
              href="#projects"
              whileHover={reduceMotion ? undefined : { scale: 1.03 }}
              whileTap={reduceMotion ? undefined : { scale: 0.98 }}
              className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-white shadow-[0_10px_30px_-8px_var(--accent-glow)] transition hover:brightness-105"
            >
              View projects
              <ArrowDownRight className="h-4 w-4" aria-hidden />
            </motion.a>
            <motion.a
              href="#about"
              whileHover={reduceMotion ? undefined : { scale: 1.02 }}
              whileTap={reduceMotion ? undefined : { scale: 0.98 }}
              className="inline-flex items-center gap-2 rounded-full border border-stone-300/90 bg-white/70 px-5 py-2.5 text-sm font-medium text-stone-800 shadow-sm backdrop-blur-sm transition hover:border-accent-2/50 hover:text-accent-2"
            >
              <HeartHandshake className="h-4 w-4" aria-hidden />
              Meet me
            </motion.a>
          </motion.div>
        </div>

        <motion.div
          className="grid max-w-sm grid-cols-2 gap-3 lg:max-w-xs"
          initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
          animate={reduceMotion ? undefined : { opacity: 1, scale: 1 }}
          transition={{ duration: 0.55, delay: 0.15 }}
        >
          {[
            { label: "Reliability", value: "SLO-first" },
            { label: "Collaboration", value: "Cross-functional" },
            { label: "Learning", value: "Always curious" },
            { label: "Impact", value: "Human-centered" },
          ].map((item, idx) => (
            <motion.div
              key={item.label}
              initial={reduceMotion ? false : { opacity: 0, y: 10 }}
              animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + idx * 0.06 }}
              whileHover={reduceMotion ? undefined : { y: -3 }}
              className="rounded-2xl border border-stone-200/90 bg-white/75 p-4 shadow-sm backdrop-blur-sm"
            >
              <p className="text-xs font-medium uppercase tracking-wide text-stone-500">
                {item.label}
              </p>
              <p className="mt-1 text-sm font-semibold text-stone-800">
                {item.value}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
