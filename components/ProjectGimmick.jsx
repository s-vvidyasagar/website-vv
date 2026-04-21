"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  Sprout,
  Network,
  BarChart3,
  Cpu,
  Leaf,
} from "lucide-react";

const VARIANTS = {
  /** e.g. Food / growth / sustainability */
  plant: { Icon: Sprout, label: "Plant motif", accent: "text-accent-2" },
  /** e.g. distributed systems / consensus */
  consensus: { Icon: Network, label: "Network motif", accent: "text-accent" },
  /** e.g. data visualization */
  chart: { Icon: BarChart3, label: "Chart motif", accent: "text-accent-2" },
  /** default */
  systems: { Icon: Cpu, label: "Systems motif", accent: "text-accent" },
};

export default function ProjectGimmick({ visual = "systems" }) {
  const reduceMotion = useReducedMotion();
  const config = VARIANTS[visual] ?? VARIANTS.systems;
  const { Icon, label, accent } = config;

  return (
    <div
      className="relative flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-stone-200/90 bg-gradient-to-br from-white to-orange-50/50 shadow-sm ring-1 ring-stone-100/80"
      aria-hidden
    >
      {visual === "plant" ? (
        <motion.div
          className="relative flex items-center justify-center"
          initial={false}
          animate={
            reduceMotion
              ? undefined
              : { scale: [1, 1.08, 1], rotate: [0, -4, 4, 0] }
          }
          transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
        >
          <Sprout className={`h-8 w-8 ${accent}`} strokeWidth={1.75} />
          <motion.span
            className="absolute -right-0.5 -top-0.5"
            animate={reduceMotion ? undefined : { opacity: [0.5, 1, 0.5], y: [0, -2, 0] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
          >
            <Leaf className="h-3.5 w-3.5 text-accent-2" strokeWidth={2} />
          </motion.span>
        </motion.div>
      ) : (
        <motion.div
          animate={
            reduceMotion ? undefined : { y: [0, -3, 0], scale: [1, 1.05, 1] }
          }
          transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
        >
          <Icon className={`h-7 w-7 ${accent}`} strokeWidth={1.75} aria-label={label} />
        </motion.div>
      )}
    </div>
  );
}
