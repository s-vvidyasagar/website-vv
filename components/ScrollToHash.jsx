"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * After navigation, scroll to #id if present (client transitions skip native jump).
 */
export default function ScrollToHash() {
  const pathname = usePathname();

  useEffect(() => {
    let timeoutId;

    const scrollToId = () => {
      const raw = window.location.hash.replace(/^#/, "");
      if (!raw) return;
      const el = document.getElementById(raw);
      if (!el) return;
      window.clearTimeout(timeoutId);
      timeoutId = window.setTimeout(() => {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 80);
    };

    scrollToId();
    window.addEventListener("hashchange", scrollToId);
    return () => {
      window.removeEventListener("hashchange", scrollToId);
      window.clearTimeout(timeoutId);
    };
  }, [pathname]);

  return null;
}
