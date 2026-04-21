"use client";

import Image from "next/image";
import FadeIn from "@/components/FadeIn";
import { UsersRound } from "lucide-react";
import { LINKEDIN_URL } from "@/data/social";

export default function AboutMe() {
  return (
    <section
      id="about"
      className="scroll-mt-20 border-b border-stone-200/90 bg-gradient-to-b from-[var(--section-about-from)] to-[var(--section-about-to)]"
    >
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-10 xl:px-12">
        <FadeIn>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent-2">
            About me
          </p>
        </FadeIn>

        <div className="mt-6 flex flex-col gap-8 lg:mt-8 lg:grid lg:grid-cols-[minmax(0,1fr)_min(20rem,34vw)] xl:grid-cols-[minmax(0,1fr)_22rem] lg:items-start lg:gap-x-8 xl:gap-x-14">
          <FadeIn className="lg:col-start-1 lg:row-start-1">
            <h2 className="max-w-2xl text-3xl font-semibold tracking-tight text-stone-900 sm:text-4xl">
              TL;DR: Always looking for the human story behind the technical
              problem.
            </h2>
          </FadeIn>

          <FadeIn
            delay={0.08}
            className="w-full shrink-0 lg:col-start-2 lg:row-start-1 lg:row-span-2 lg:justify-self-end lg:self-start"
          >
            <div className="relative mx-auto aspect-square w-full max-w-[18.5rem] overflow-hidden rounded-3xl border border-stone-200/90 shadow-md ring-1 ring-stone-200/80 sm:max-w-[19.5rem] lg:mx-0 lg:max-w-none lg:w-[min(22rem,32vw)]">
              <Image
                src="/images/profile1.jpeg"
                alt="Portrait of Vaishnavi"
                fill
                className="object-cover object-[center_22%]"
                sizes="(max-width: 1024px) 100vw, 352px"
                quality={95}
                priority
              />
            </div>
          </FadeIn>

          <FadeIn
            delay={0.06}
            className="space-y-5 text-stone-600 lg:col-start-1 lg:row-start-2 lg:max-w-xl lg:pr-4 xl:pr-8"
          >
            <p className="text-base leading-relaxed sm:text-lg">
              I’m a senior in Computer Science and minor in Business Administration
              at the University of Washington graduating this June. My background
              is primarily in middle stack and AI. From building a high-availability
              feature at Microsoft to creating interactive data visulizations, I
              enjoy problem solving and building scalable products that solve real
              problems.
            </p>
            <p className="text-base leading-relaxed sm:text-lg">
              Outside of code, you can find me dancing (Bharatanatyam), planning the
              next trip, and finding a new hidden gem (cafe).
            </p>
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-accent transition hover:underline"
            >
              <UsersRound className="h-4 w-4" aria-hidden />
              Connect on LinkedIn
            </a>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
