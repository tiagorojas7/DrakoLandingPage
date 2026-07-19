"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/cn";

/* ============================================================= */
/*  C-pilar-card — diferenciador (design.md §S4).                */
/*  Gradient border glow + hover lift para romper la monotonía.  */
/* ============================================================= */

type Accent = "red" | "blue" | "neutral";

const ICON_CLS: Record<Accent, string> = {
  red:     "bg-drako/[0.14]   text-drako-bright ring-drako/30",
  blue:    "bg-flag/[0.14]    text-[#6f9bff]    ring-flag/40",
  neutral: "bg-white/[0.05]   text-cloud        ring-border-strong",
};

const GLOW_CLS: Record<Accent, string> = {
  red:     "from-drako/30 via-drako/5 to-transparent",
  blue:    "from-flag/25 via-flag/5 to-transparent",
  neutral: "from-white/8 via-white/2 to-transparent",
};

const BORDER_CLS: Record<Accent, string> = {
  red:     "ring-drako/30",
  blue:    "ring-flag/30",
  neutral: "ring-border",
};

export function PilarCard({
  icon,
  titulo,
  firma,
  children,
  accent = "neutral",
  className,
}: {
  icon: React.ReactNode;
  titulo: string;
  firma?: string;
  children: React.ReactNode;
  accent?: Accent;
  className?: string;
}) {
  return (
    <motion.article
      whileHover={{ y: -4, transition: { type: "spring", stiffness: 380, damping: 24 } }}
      className={cn(
        "group relative h-full overflow-hidden rounded-[--radius-lg] bg-surface",
        "ring-1 shadow-[var(--shadow-amb)] transition-shadow hover:shadow-[0_24px_64px_-24px_rgba(0,0,0,0.7)]",
        BORDER_CLS[accent],
        className
      )}
    >
      {/* Top-edge glow ribbon */}
      <div
        className={cn(
          "pointer-events-none absolute inset-x-0 top-0 h-[180px] bg-gradient-to-b opacity-0 transition-opacity duration-500 group-hover:opacity-100",
          GLOW_CLS[accent]
        )}
        aria-hidden
      />

      {/* Inner highlight top */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px"
        style={{ background: "linear-gradient(90deg,transparent,rgba(255,255,255,0.10) 50%,transparent)" }}
        aria-hidden
      />

      <div className="relative flex h-full flex-col p-6 sm:p-7">
        {/* Icon chip */}
        <span
          className={cn(
            "grid h-12 w-12 place-items-center rounded-[--radius-md] ring-1 transition-transform duration-300 group-hover:scale-105",
            ICON_CLS[accent]
          )}
        >
          {icon}
        </span>

        <h3 className="mt-5 font-display text-[1.55rem] font-bold uppercase leading-tight tracking-tight text-cloud sm:text-[1.75rem]">
          {titulo}
        </h3>

        {firma && (
          <p className="mt-2 text-[0.72rem] font-bold uppercase tracking-[0.18em] text-drako">
            «{firma}»
          </p>
        )}

        <p className="mt-3 leading-relaxed text-muted">{children}</p>
      </div>
    </motion.article>
  );
}
