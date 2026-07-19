"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Plus } from "@phosphor-icons/react/dist/ssr";
import { analytics } from "@/lib/analytics";
import { cn } from "@/lib/cn";
import type { FaqItem } from "@/lib/types";

/* ============================================================= */
/*  C-faq — Acordeón spring (design.md §C-faq).                  */
/*  Spring physics + glow en ítem activo + EV-faq-open.          */
/* ============================================================= */

export function Faq({ items }: { items: FaqItem[] }) {
  const [openId, setOpenId] = useState<string | null>(null);
  const reduce = useReducedMotion();

  const toggle = (id: string) => {
    setOpenId((prev) => {
      const next = prev === id ? null : id;
      if (next) analytics.faqOpen(id);
      return next;
    });
  };

  return (
    <div className="space-y-2">
      {items.map((it) => {
        const isOpen = openId === it.id;
        return (
          <div
            key={it.id}
            className={cn(
              "overflow-hidden rounded-[--radius-md] ring-1 transition-all duration-300",
              isOpen
                ? "bg-surface ring-drako/30 shadow-[0_0_24px_-8px_rgba(223,28,36,0.2)]"
                : "bg-surface/60 ring-border hover:ring-border-strong"
            )}
          >
            <h3>
              <button
                onClick={() => toggle(it.id)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left sm:px-6"
              >
                <span
                  className={cn(
                    "text-[1.05rem] font-semibold leading-snug transition-colors duration-200",
                    isOpen ? "text-cloud" : "text-cloud/85"
                  )}
                >
                  {it.pregunta}
                </span>
                <motion.span
                  animate={{ rotate: isOpen ? 45 : 0 }}
                  transition={
                    reduce
                      ? { duration: 0 }
                      : { type: "spring", stiffness: 360, damping: 24 }
                  }
                  className={cn(
                    "grid h-8 w-8 shrink-0 place-items-center rounded-full ring-1 transition-colors duration-200",
                    isOpen
                      ? "bg-drako text-white ring-drako"
                      : "text-drako ring-drako/40 hover:bg-drako/10"
                  )}
                >
                  <Plus size={18} weight="bold" aria-hidden />
                </motion.span>
              </button>
            </h3>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                  transition={
                    reduce
                      ? { duration: 0.15 }
                      : { type: "spring", stiffness: 300, damping: 30 }
                  }
                  className="overflow-hidden"
                >
                  <p className="max-w-2xl px-5 pb-6 leading-relaxed text-muted sm:px-6">
                    {it.respuesta}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
