"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import FadeIn from "@/components/FadeIn";
import { projects } from "@/data/projects";

export default function ProjectsGrid() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="projects"
      className="scroll-mt-20 border-b border-stone-200/90 bg-gradient-to-b from-[var(--section-dark-projects)] to-[var(--section-dark-projects-to)]"
    >
      <div className="mx-auto max-w-3xl px-4 py-20 sm:px-6 lg:px-8">
        <FadeIn>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
            Projects
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-stone-900 sm:text-4xl">
            Titles here:
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-stone-600 sm:text-base">
            Pick a project to jump straight to that section, or open the full
            gallery
          </p>
        </FadeIn>

        <ul className="mt-10 space-y-2">
          {projects.map((project, i) => (
            <FadeIn key={project.slug} delay={0.04 * i}>
              <li>
                <Link
                  href={`/projects#${project.slug}`}
                  className="group flex items-center justify-between gap-4 rounded-2xl border border-stone-200/90 bg-[#fffefb] px-4 py-4 shadow-sm ring-1 ring-stone-100 transition hover:border-accent/35 hover:bg-white hover:shadow-md sm:px-5"
                >
                  <span className="text-base font-semibold text-accent-2 transition-colors duration-200 group-hover:text-accent sm:text-lg">
                    {project.title}
                  </span>
                  <motion.span
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-stone-100 text-accent-2 ring-1 ring-stone-200/90 transition group-hover:bg-accent group-hover:text-white group-hover:ring-accent/40"
                    whileHover={
                      reduceMotion ? undefined : { x: 2, scale: 1.05 }
                    }
                  >
                    <ArrowRight className="h-4 w-4" aria-hidden />
                  </motion.span>
                </Link>
              </li>
            </FadeIn>
          ))}
        </ul>

        <FadeIn delay={0.15} className="mt-8">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-white shadow-[0_10px_28px_-8px_var(--accent-glow)] transition hover:brightness-105"
          >
            View all projects
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </FadeIn>
      </div>
    </section>
  );
}
