"use client";

import { motion, useReducedMotion } from "framer-motion";
import FadeIn from "@/components/FadeIn";
import { Users } from "lucide-react";

const items = [
  {
    title: "President",
    context: "Computing Community COM^2 · 2025 — Present",
    // summary:
    //   "Facilitated weekly architecture reviews and a blameless postmortem ritual that stuck.",
    bullets: [
      "I lead a team of 22 officers to drive industry outreach, mentorship, and social programming for over 2,000 undergraduates at the Allen School. My role focuses on improving the overall student experience."
    ],
  },
  {
    title: "Co-Systems Administrator",
    context: "VCC · 2018 — Present",
    // summary:
    //   "Co-owned the intern pipeline from interviews to meaningful ship-ready projects.",
    bullets: [
      "I helped co-led a 60-member team to modernize community festival operations, scaling revenue to $100K through data-driven strategies and streamlined volunteer management."
    ],
  },
  {
    title: "Resident Advisor",
    context: "UW HFS · 2024 - Present",
    // summary:
    //   "Led student groups focused on inclusive events and peer tutoring in core CS courses.",
    bullets: [
      "Oversee safety and community for 900+ residents, directly managing 65 individuals and responding to facility, mental health, and emergency support calls, while fulfilling on-call duties."
    ],
  },
];

export default function Leadership() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="leadership"
      className="scroll-mt-20 border-b border-stone-200/90 bg-gradient-to-b from-[var(--section-lead-from)] to-[var(--section-lead-to)]"
    >
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-10 xl:px-12">
        <FadeIn className="flex items-start gap-3">
          <motion.span
            className="mt-1 flex h-10 w-10 items-center justify-center rounded-2xl bg-white/80 shadow-sm ring-1 ring-stone-200/90"
            whileHover={reduceMotion ? undefined : { scale: 1.05 }}
          >
            <Users className="h-5 w-5 text-accent" aria-hidden />
          </motion.span>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent-2">
              Leadership
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-stone-900 sm:text-4xl">
              Leading with servant leadership
            </h2>
            {/* <p className="mt-3 max-w-2xl text-stone-600">
              A few places where I have leaned on facilitation, mentorship, and
              steady communication — not just tickets shipped.
            </p> */}
          </div>
        </FadeIn>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {items.map((item, i) => (
            <FadeIn key={item.title} delay={0.06 * i}>
              <motion.article
                whileHover={reduceMotion ? undefined : { y: -4 }}
                transition={{ type: "spring", stiffness: 320, damping: 22 }}
                className="group flex h-full flex-col rounded-3xl border border-stone-200/90 bg-[#fffefb] p-6 shadow-sm ring-1 ring-stone-100 transition-colors duration-200 hover:border-accent-2/40 hover:shadow-md sm:p-7"
              >
                <h3 className="text-lg font-semibold text-accent-2 transition-colors duration-200 group-hover:text-accent">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-stone-500">
                  {item.context}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-stone-600">
                  {item.summary}
                </p>
                <ul className="mt-4 flex-1 space-y-2 text-sm leading-relaxed text-stone-600">
                  {item.bullets.map((b) => (
                    <li key={b} className="flex gap-2">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent-3" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
