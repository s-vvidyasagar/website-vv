import Link from "next/link";
import { ArrowLeft, Code2, ExternalLink } from "lucide-react";
import { projects } from "@/data/projects";
import ScrollToHash from "@/components/ScrollToHash";
import ProjectGimmick from "@/components/ProjectGimmick";

export const metadata = {
  title: "Projects — Vaishnavi",
  description: "Selected work in systems, product, and AI-adjacent tooling.",
};

export default function ProjectsPage() {
  return (
    <main className="flex-1 bg-gradient-to-b from-[var(--section-dark-projects)] to-[var(--section-dark-projects-to)] pb-16 pt-8">
      <ScrollToHash />
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-sm font-medium text-stone-600 transition hover:text-accent"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden />
          Back to home
        </Link>

        <header className="mt-10 border-b border-stone-200/90 pb-10">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
            All projects
          </p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight text-stone-900 sm:text-5xl">
            Work I am proud to talk through
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-stone-600">
            Each block is a self-contained story: context, what shipped, and
            what I would do next with more time.
          </p>
        </header>

        <div className="mt-14 space-y-16 sm:space-y-20">
          {projects.map((project) => {
            const gh = project.links?.github?.trim();
            const demo = project.links?.demo?.trim();
            const showSource = Boolean(gh);
            const showDemo = Boolean(demo);

            return (
              <article
                key={project.slug}
                id={project.slug}
                className="group scroll-mt-28 rounded-3xl border border-stone-200/90 bg-white/95 p-6 shadow-sm ring-1 ring-stone-100 sm:p-10"
              >
                <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:gap-6">
                  <ProjectGimmick visual={project.visual} />
                  <div className="min-w-0 flex-1">
                    <h2 className="text-2xl font-semibold tracking-tight text-accent-2 transition-colors duration-200 group-hover:text-accent sm:text-3xl">
                      {project.title}
                    </h2>
                    <p className="mt-2 text-base leading-relaxed text-stone-700">
                      {project.description}
                    </p>

                    {/*
                     * PROJECT LINK BUTTONS — tied to `data/projects.js` → `links.github` / `links.demo`.
                     * To hide Source: remove or comment out `github` on that project (or set "").
                     * To hide Live demo: remove or comment out `demo` (or set "").
                     * To hide both: use `links: {}` or omit `links` and adjust optional chaining below.
                     */}
                    {(showSource || showDemo) && (
                      <div className="mt-4 flex flex-wrap gap-3">
                        {showSource ? (
                          <a
                            href={gh}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-2 rounded-full border border-stone-300/90 bg-white px-4 py-2 text-sm font-medium text-stone-800 transition hover:border-accent/50 hover:text-accent"
                          >
                            <Code2 className="h-4 w-4" aria-hidden />
                            Source
                          </a>
                        ) : null}
                        {showDemo ? (
                          <a
                            href={demo}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-sm font-semibold text-white transition hover:brightness-105"
                          >
                            <ExternalLink className="h-4 w-4" aria-hidden />
                            Live demo
                          </a>
                        ) : null}
                      </div>
                    )}

                    <div className="mt-5 flex flex-wrap gap-2">
                      {(project.tags ?? []).map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-stone-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-stone-600 ring-1 ring-stone-200/90"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <ul className="mt-8 space-y-3 border-t border-stone-200/80 pt-8 text-sm leading-relaxed text-stone-600 sm:text-base">
                  {(project.highlights ?? []).map((h) => (
                    <li key={h} className="flex gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-2" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </main>
  );
}
