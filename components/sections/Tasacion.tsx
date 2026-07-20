"use client";

import { HandCoins } from "@phosphor-icons/react/dist/ssr";
import { motion, useReducedMotion } from "motion/react";
import { useQualifier } from "@/components/qualifier/QualifierProvider";
import { t1Base, t1Size } from "@/components/ui/ctaClasses";
import { AnimatedUnderlineText } from "@/components/ui/animated-underline-text";
import { cn } from "@/lib/cn";

/* ============================================================= */
/*  S8-tasacion — Tasá tu usado (design.md §S8)                  */
/*  Banner compacto — punto de entrada al calificador.           */
/* ============================================================= */

export function Tasacion() {
  const { open } = useQualifier();
  const reduce = useReducedMotion();

  return (
    <section id="S8-tasacion" className="pb-[--section-y]">
      <div className="container-drk">
        <motion.div
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
          className="bezel"
        >
          <div className="bezel-core relative overflow-hidden ring-1 ring-drako/25">
            {/* Background glow — intensificado, azul dominante + rojo de marca */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "radial-gradient(80% 140% at 92% 10%, rgba(2,56,162,0.32), transparent 62%)," +
                  "radial-gradient(55% 90% at 2% 105%, rgba(223,28,36,0.24), transparent 60%)",
              }}
            />
            {/* Top highlight */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-x-0 top-0 h-px"
              style={{ background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.12) 50%, transparent)" }}
            />

            <div className="relative flex flex-col items-start justify-between gap-6 p-6 sm:flex-row sm:items-center sm:p-8">
              <div className="max-w-xl">
                <div className="flex items-center gap-2.5">
                  <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-drako/15 ring-1 ring-drako/40">
                    <HandCoins size={15} weight="fill" className="text-drako-bright" />
                  </span>
                  <p className="eyebrow text-muted">Tasación express</p>
                </div>
                <h2 className="mt-3 font-display text-display-sm font-black uppercase leading-tight text-cloud">
                  ¿Cuánto vale tu auto?
                </h2>
                <p className="mt-2.5 leading-relaxed text-muted">
                  Entregalo como parte de pago. Pasanos los datos y te decimos cuánto te lo
                  tomamos.{" "}
                  <AnimatedUnderlineText className="font-semibold text-cloud">
                    Sin compromiso.
                  </AnimatedUnderlineText>
                </p>
              </div>
              <button
                onClick={() => open({ focus: "usado" })}
                className={cn(t1Base, t1Size.full, "shrink-0")}
              >
                Quiero mi tasación
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
