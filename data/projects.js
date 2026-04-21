/**
 * Projects: home list + /projects page read from this file.
 *
 * Optional fields per project:
 * - `visual` — small motif on /projects: "plant" | "consensus" | "chart" | "systems" (default).
 * - `links.github` / `links.demo` — omit a key (or set to "") to hide that button.
 *   See `app/projects/page.js` — block comment "PROJECT LINK BUTTONS" when editing.
 * - `longDescription` — not shown on the site right now; keep for your notes or future use.
 * - `image` — not shown on /projects anymore; keep if you reuse elsewhere, or delete.
 * - `highlights` — bullet list on /projects; use `[]` if you want none.
 */

export const projects = [
  {
    slug: "paxos",
    title: "Distributed Consensus Lab",
    description:
      "Fault-tolerant coordination layer for critical services with formal safety arguments.",
    longDescription:
      "Explored how real systems trade latency for safety under partial synchrony.",
    tags: ["Distributed Systems", "Rust", "Formal Methods"],
    visual: "consensus",
    links: {
      // Omit `github` to hide the Source button — example below only has demo.
      demo: "https://vercel.com",
    },
    highlights: [
      "Modeled failure modes and recovery paths under partial synchrony.",
      "Documented safety invariants next to the implementation for review.",
    ],
  },
  {
    slug: "data-viz",
    title: "Food From Soil 2 Soil",
    description:
      "Interactive story of food systems — from soil health to the plate and back.",
    longDescription: "D3 + Observable-style narrative; optional longer notes here.",
    tags: ["D3", "JavaScript", "Observable"],
    visual: "plant",
    links: {
      github: "https://github.com",
      demo: "https://vercel.com",
    },
    highlights: [
      "Scrollytelling that ties farm inputs, logistics, and soil outcomes in one view.",
      "D3-driven charts with readable defaults for non-technical stakeholders.",
    ],
  },
];

export function getProjectBySlug(slug) {
  return projects.find((p) => p.slug === slug) ?? null;
}

export function getAllProjectSlugs() {
  return projects.map((p) => p.slug);
}
