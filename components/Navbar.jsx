"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Sparkles } from "lucide-react";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
  useScroll,
  useTransform,
  useSpring,
  useMotionTemplate,
} from "framer-motion";

const links = [
  { href: "/#about", label: "About" },
  { href: "/#experience", label: "Experience" },
  { href: "/#leadership", label: "Leadership" },
  { href: "/#projects", label: "Projects" },
  { href: "/#travel", label: "Travel" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll();
  const rawW = useTransform(scrollYProgress, [0, 0.15, 1], [1, 2.5, 4]);
  const rawA = useTransform(scrollYProgress, [0, 0.4, 1], [0.22, 0.45, 0.72]);
  const outlineW = useSpring(rawW, { stiffness: 120, damping: 28, mass: 0.4 });
  const outlineAlpha = useSpring(rawA, {
    stiffness: 100,
    damping: 28,
    mass: 0.35,
  });

  const logoOutline = useMotionTemplate`0 0 0 ${outlineW}px rgba(62, 52, 48, ${outlineAlpha})`;

  const handleLogoClick = (e) => {
    setOpen(false);
    if (pathname === "/") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    }
  };

  return (
    <header className="sticky top-0 z-50 border-b border-stone-200/80 bg-[color-mix(in_srgb,var(--section-about-from)_88%,transparent)] backdrop-blur-md backdrop-saturate-150">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-10 xl:px-12">
        <Link
          href="/"
          className="group inline-flex items-center gap-2 font-semibold tracking-tight text-stone-900"
          onClick={handleLogoClick}
        >
          <motion.span
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-white shadow-sm ring-1 ring-stone-200/90 transition group-hover:ring-accent/40"
            style={
              reduceMotion
                ? {
                    boxShadow: "0 0 0 2px rgba(62, 52, 48, 0.28)",
                  }
                : { boxShadow: logoOutline }
            }
            whileHover={reduceMotion ? undefined : { rotate: [0, -12, 12, 0] }}
            transition={{ duration: 0.55 }}
          >
            <Sparkles className="h-4 w-4 text-accent" aria-hidden />
          </motion.span>
          <span className="hidden sm:inline">Vaishnavi</span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-3 py-2 text-sm font-medium text-stone-600 transition hover:bg-white/80 hover:text-accent-2"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-stone-200 bg-white/90 text-stone-800 shadow-sm md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          <span className="sr-only">Toggle menu</span>
        </button>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.nav
            id="mobile-nav"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="border-t border-stone-200/90 bg-[color-mix(in_srgb,var(--section-about-from)_94%,transparent)] backdrop-blur-md md:hidden"
          >
            <div className="flex flex-col gap-1 px-4 py-3">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="rounded-xl px-3 py-3 text-sm font-medium text-stone-800 hover:bg-white/90 hover:text-accent-2"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
