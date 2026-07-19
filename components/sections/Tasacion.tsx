"use client";

import { motion, useReducedMotion } from "motion/react";
import { useQualifier } from "@/components/qualifier/QualifierProvider";
import { t1Base, t1Size } from "@/components/ui/ctaClasses";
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
          className="relative overflow-hidden rounded-[--radius-lg] bg-elevated ring-1 ring-border"
        >
          {/* Background glow */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(75% 120% at 90% 50%, rgba(2,56,162,0.15), transparent 60%)," +
                "radial-gradient(40% 60% at 5% 50%,  rgba(223,28,36,0.07), transparent 60%)",
            }}
          />
          {/* Top highlight */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-0 h-px"
            style={{ background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.08) 50%, transparent)" }}
          />

          <div className="relative flex flex-col items-start justify-between gap-6 p-6 sm:flex-row sm:items-center sm:p-8">
            <div className="max-w-xl">
              <p className="eyebrow text-muted">Tasación express</p>
              <h2 className="mt-2 font-display text-[1.6rem] font-black uppercase leading-tight text-cloud sm:text-[2rem]">
                ¿Cuánto vale tu auto?
              </h2>
              <p className="mt-2.5 leading-relaxed text-muted">
                Entregalo como parte de pago. Pasanos los datos y te decimos cuánto te lo
                tomamos. Sin compromiso.
              </p>
            </div>
            <button
              onClick={() => open({ focus: "usado" })}
              className={cn(t1Base, t1Size.full, "shrink-0")}
            >
              Quiero mi tasación
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
