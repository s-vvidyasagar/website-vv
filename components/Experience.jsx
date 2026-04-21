"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import FadeIn from "@/components/FadeIn";
import { Briefcase } from "lucide-react";

const roles = [
  {
    title: "Lead Teaching Assistant",
    org: "Allen School of Computer Science | Present",
    //period: "2",
    points: [
      "Guide class for 100+ Computer Science students in learning about research by sharing insights, organizing panels, and mentoring 10+ guided research projects.",
    ],
  },
  {
    title: "SWE Intern",
    org: "Microsoft | 2025",
    //period: "2025",
    points: [
      "I engineered high-availability features using C#, .NET, and React to enable zero-downtime configuration updates for over 200 stores. I also led the technical design process with 14 stakeholders to ensure seamless distributed workflows across the Azure Portal."
    ],
  },
  {
    title: "Research Assistant",
    org: "Human Centered Robotics Lab | 2024 - 2025",
    //period: "2020 — 2023",
    points: [
      "I developed ML pipelines using Python and PRAW to transform over 10,000 social data points into structured datasets for ethical robotics research. These findings on data governance and AI ethics were submitted for publication at CHI 2026."
    ],
  },
];

export default function Experience() {
  const reduceMotion = useReducedMotion();
  const [highlighted, setHighlighted] = useState(null);

  const cardShell =
    "ml-12 w-full max-w-md cursor-pointer rounded-3xl border border-stone-200/90 bg-white/90 p-6 shadow-sm backdrop-blur-sm outline-none transition hover:shadow-md md:ml-0";

  const cardHighlight = (i) =>
    highlighted === i
      ? " ring-2 ring-accent/45 ring-offset-2 ring-offset-[var(--section-dark-exp)] border-accent/35"
      : "";

  const toggleHighlight = (i) => {
    setHighlighted((prev) => (prev === i ? null : i));
  };

  return (
    <section
      id="experience"
      className="scroll-mt-20 border-b border-stone-200/90 bg-gradient-to-b from-[var(--section-dark-exp)] to-[var(--section-dark-exp-to)]"
    >
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <FadeIn className="flex items-start gap-3">
          <motion.span
            className="mt-1 flex h-10 w-10 items-center justify-center rounded-2xl bg-white shadow-sm ring-1 ring-stone-200/90"
            whileHover={reduceMotion ? undefined : { rotate: [0, -6, 6, 0] }}
            transition={{ duration: 0.5 }}
          >
            <Briefcase className="h-5 w-5 text-accent" aria-hidden />
          </motion.span>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent-3">
              Experience
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-stone-900 sm:text-4xl">
              A few chapters so far
            </h2>
            <p className="mt-3 max-w-xl text-stone-600">
              Happy to share more over coffee!
            </p>
          </div>
        </FadeIn>

        <div className="relative mt-16 md:mt-20">
          <div
            className="pointer-events-none absolute left-[15px] top-3 bottom-8 w-1 rounded-full bg-gradient-to-b from-accent via-accent-3 to-accent-2 md:left-1/2 md:-translate-x-1/2"
            aria-hidden
          />

          <ol className="relative space-y-0">
            {roles.map((role, i) => {
              const isLeft = i % 2 === 0;
              return (
                <li
                  key={role.title + role.org}
                  className="relative pb-14 last:pb-4 md:grid md:grid-cols-2 md:gap-10 md:pb-16"
                >
                  <div className="absolute left-0 top-2 z-10 md:left-1/2 md:-translate-x-1/2">
                    <motion.div
                      initial={
                        reduceMotion ? false : { scale: 0, opacity: 0 }
                      }
                      whileInView={
                        reduceMotion ? undefined : { scale: 1, opacity: 1 }
                      }
                      viewport={{ once: true, margin: "-40px" }}
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 22,
                        delay: reduceMotion ? 0 : i * 0.06,
                      }}
                      className="flex h-8 w-8 items-center justify-center rounded-full border-[3px] border-[var(--section-dark-exp)] bg-white shadow-md ring-2 ring-accent/35"
                    >
                      <span className="h-2.5 w-2.5 rounded-full bg-accent" />
                    </motion.div>
                  </div>

                  {isLeft ? (
                    <>
                      <div className="md:flex md:justify-end md:pr-4">
                        <motion.article
                          role="button"
                          tabIndex={0}
                          aria-pressed={highlighted === i}
                          initial={
                            reduceMotion ? false : { opacity: 0, x: -18 }
                          }
                          whileInView={
                            reduceMotion ? undefined : { opacity: 1, x: 0 }
                          }
                          viewport={{ once: true, margin: "-60px" }}
                          transition={{
                            duration: reduceMotion ? 0 : 0.45,
                            delay: reduceMotion ? 0 : 0.06 + i * 0.04,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className={`${cardShell}${cardHighlight(i)}`}
                          onClick={() => toggleHighlight(i)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                              e.preventDefault();
                              toggleHighlight(i);
                            }
                          }}
                        >
                          <div className="flex flex-col gap-2 md:items-end md:text-right">
                            <h3 className="text-lg font-semibold text-stone-900">
                              {role.title}
                            </h3>
                            <p className="text-sm font-medium text-accent-2">
                              {role.org}
                            </p>
                            <p className="text-xs font-semibold uppercase tracking-wide text-stone-500">
                              {role.period}
                            </p>
                          </div>
                          <ul className="mt-4 space-y-2 text-sm leading-relaxed text-stone-600">
                            {role.points.map((pt) => (
                              <li key={pt} className="flex gap-2">
                                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent/90" />
                                <span>{pt}</span>
                              </li>
                            ))}
                          </ul>
                        </motion.article>
                      </div>
                      <div className="hidden md:block" aria-hidden />
                    </>
                  ) : (
                    <>
                      <div className="hidden md:block" aria-hidden />
                      <div className="md:pl-4">
                        <motion.article
                          role="button"
                          tabIndex={0}
                          aria-pressed={highlighted === i}
                          initial={
                            reduceMotion ? false : { opacity: 0, x: 18 }
                          }
                          whileInView={
                            reduceMotion ? undefined : { opacity: 1, x: 0 }
                          }
                          viewport={{ once: true, margin: "-60px" }}
                          transition={{
                            duration: reduceMotion ? 0 : 0.45,
                            delay: reduceMotion ? 0 : 0.06 + i * 0.04,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className={`${cardShell}${cardHighlight(i)}`}
                          onClick={() => toggleHighlight(i)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                              e.preventDefault();
                              toggleHighlight(i);
                            }
                          }}
                        >
                          <div className="flex flex-col gap-2">
                            <h3 className="text-lg font-semibold text-stone-900">
                              {role.title}
                            </h3>
                            <p className="text-sm font-medium text-accent-2">
                              {role.org}
                            </p>
                            <p className="text-xs font-semibold uppercase tracking-wide text-stone-500">
                              {role.period}
                            </p>
                          </div>
                          <ul className="mt-4 space-y-2 text-sm leading-relaxed text-stone-600">
                            {role.points.map((pt) => (
                              <li key={pt} className="flex gap-2">
                                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent/90" />
                                <span>{pt}</span>
                              </li>
                            ))}
                          </ul>
                        </motion.article>
                      </div>
                    </>
                  )}
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
