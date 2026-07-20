"use client";

import { motion, useReducedMotion } from "motion/react";
import { Faq } from "@/components/ui/Faq";
import { CtaWhatsApp } from "@/components/ui/CtaWhatsApp";
import { faq } from "@/data/faq";

/* ============================================================= */
/*  S12-faq — Motor de deflección (design.md §S12)               */
/*  Acordeón spring + sticky heading + CTA de soporte.           */
/* ============================================================= */

const EASE = [0.23, 1, 0.32, 1] as const;

export function FaqSection() {
  const reduce = useReducedMotion();
  return (
    <section id="S12-faq" className="section-pad relative overflow-hidden">
      {/* Subtle background */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(50% 50% at 80% 20%, rgba(2,56,162,0.07), transparent 60%)",
        }}
      />

      <div className="container-drk relative grid gap-10 lg:grid-cols-[minmax(0,22rem)_1fr] lg:gap-16">
        {/* Sticky heading */}
        <motion.div
          className="lg:sticky lg:top-24 lg:self-start"
          initial={reduce ? { opacity: 0 } : { opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, ease: EASE }}
        >
          <p className="eyebrow text-drako">FAQ</p>
          <h2 className="mt-3 font-display text-display-md font-black uppercase leading-none text-cloud">
            Preguntas
            <br />
            <span className="text-drako">rápidas</span>
          </h2>
          <p className="mt-4 max-w-xs leading-relaxed text-muted">
            Las dudas de siempre, respondidas. Si te queda algo, escribinos y lo
            resolvemos al toque.
          </p>
          <div className="mt-6">
            <CtaWhatsApp origen="directo" tone="red" label="Escribinos" withArrow />
          </div>
        </motion.div>

        {/* Accordion */}
        <motion.div
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, delay: 0.1, ease: EASE }}
        >
          <Faq items={faq} />
        </motion.div>
      </div>
    </section>
  );
}
