import Link from "next/link";
import { Code2, UsersRound } from "lucide-react";
import { LINKEDIN_URL } from "@/data/social";

const social = [
  { href: "https://github.com", label: "GitHub", icon: Code2 },
  { href: LINKEDIN_URL, label: "LinkedIn", icon: UsersRound },
];

export default function Footer() {
  return (
    <footer className="border-t border-stone-600/50 bg-[var(--footer-surface)]">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-5 lg:px-10 xl:px-12">
        <div>
          <p className="text-sm font-semibold text-stone-50">Vaishnavi</p>
          <p className="mt-1 text-sm text-stone-300">
            Built with Next.js, Tailwind, and a lot of playlists.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {social.map(({ href, label, icon: Icon }) => (
            <Link
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-stone-500/90 bg-stone-800/90 px-4 py-2 text-sm font-medium text-stone-100 shadow-sm transition hover:border-accent-2/70 hover:bg-stone-700/95 hover:text-white"
            >
              <Icon className="h-4 w-4" aria-hidden />
              {label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
