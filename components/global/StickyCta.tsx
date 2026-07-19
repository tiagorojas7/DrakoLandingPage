"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useScrollPast } from "@/lib/useScrollPast";
import { CtaWhatsApp } from "@/components/ui/CtaWhatsApp";

/* G-sticky-cta — barra CTA fija inferior, SÓLO mobile (B11). */
export function StickyCta() {
  const show = useScrollPast(0.8);
  const reduce = useReducedMotion();

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={reduce ? { opacity: 0 } : { y: 90 }}
          animate={reduce ? { opacity: 1 } : { y: 0 }}
          exit={reduce ? { opacity: 0 } : { y: 90 }}
          transition={{ duration: reduce ? 0.15 : 0.3, ease: [0.32, 0.72, 0, 1] }}
          className="glass fixed inset-x-0 bottom-0 z-[45] border-t border-border px-4 py-3 lg:hidden"
          style={{ paddingBottom: "calc(0.75rem + env(safe-area-inset-bottom))" }}
        >
          <CtaWhatsApp origen="directo" variant="block" label="Escribinos por WhatsApp" />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
