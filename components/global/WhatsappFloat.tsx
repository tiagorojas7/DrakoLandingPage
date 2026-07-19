"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useScrollPast } from "@/lib/useScrollPast";
import { CtaWhatsApp } from "@/components/ui/CtaWhatsApp";

/* G-whatsapp-float — botón flotante WhatsApp directo (para el ya-decidido).
   Aparece tras pasar el hero; en mobile sube sobre G-sticky-cta. */
export function WhatsappFloat() {
  const show = useScrollPast(0.7);
  const reduce = useReducedMotion();

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.6 }}
          transition={{ duration: reduce ? 0.15 : 0.25, ease: [0.23, 1, 0.32, 1] }}
          className="fixed bottom-[5.5rem] right-4 z-40 sm:bottom-6 sm:right-6"
        >
          <CtaWhatsApp origen="float" variant="float" label="Escribinos por WhatsApp" />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
