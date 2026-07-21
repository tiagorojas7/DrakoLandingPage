"use client";

import { ArrowRight, HandCoins } from "@phosphor-icons/react/dist/ssr";
import { motion, useReducedMotion, type Variants } from "motion/react";
import { useQualifier } from "@/components/qualifier/QualifierProvider";
import { t1Base, t1Size } from "@/components/ui/ctaClasses";
import { AnimatedUnderlineText } from "@/components/ui/animated-underline-text";
import { cn } from "@/lib/cn";

/* ============================================================= */
/*  S8-tasacion — Tasá tu usado (design.md §S8)                  */
/*  Banner compacto — punto de entrada al calificador.           */
/*                                                                 */
/*  El contenido entra escalonado (ícono → título → cuerpo → CTA) */
/*  para que el ojo recorra el flujo "pasás los datos → te        */
/*  decimos cuánto" en orden. Ícono y glow respiran en reposo     */
/*  para darle vida sin ruido. Todo se apaga con reduced-motion.  */
/* ============================================================= */

const EASE = [0.23, 1, 0.32, 1] as const;

export function Tasacion() {
  const { open } = useQualifier();
  const reduce = useReducedMotion();

  // Escalonado en dos niveles: el bloque de texto entra primero (y adentro
  // escalona ícono → título → cuerpo), y el CTA cierra al final, dibujando el
  // flujo "pasás los datos → te decimos cuánto" en el orden de lectura.
  const containerOuter: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: reduce ? 0 : 0.32, delayChildren: 0.08 } },
  };
  const containerInner: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: reduce ? 0 : 0.09 } },
  };
  const item: Variants = reduce
    ? { hidden: { opacity: 0 }, show: { opacity: 1 } }
    : {
        hidden: { opacity: 0, y: 16, filter: "blur(4px)" },
        show: {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          transition: { duration: 0.55, ease: EASE },
        },
      };

  return (
    <section id="S8-tasacion" className="pb-[--section-y]">
      <div className="container-drk">
        <motion.div
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.4, margin: "0px 0px -80px 0px" }}
          transition={{ duration: 0.6, ease: EASE }}
          className="bezel"
        >
          <div className="bezel-core relative overflow-hidden ring-1 ring-drako/25">
            {/* Background glow — intensificado, azul dominante + rojo de marca.
                Respira suavemente en reposo para que el banner se sienta vivo. */}
            <motion.div
              aria-hidden
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "radial-gradient(80% 140% at 92% 10%, rgba(2,56,162,0.32), transparent 62%)," +
                  "radial-gradient(55% 90% at 2% 105%, rgba(223,28,36,0.24), transparent 60%)",
              }}
              animate={reduce ? undefined : { opacity: [0.82, 1, 0.82] }}
              transition={
                reduce
                  ? undefined
                  : { duration: 5, repeat: Infinity, ease: "easeInOut" }
              }
            />
            {/* Top highlight */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-x-0 top-0 h-px"
              style={{ background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.12) 50%, transparent)" }}
            />

            <motion.div
              variants={containerOuter}
              initial="hidden"
              whileInView="show"
              viewport={{ once: false, amount: 0.5 }}
              className="relative flex flex-col items-start justify-between gap-6 p-6 sm:flex-row sm:items-center sm:p-8"
            >
              <motion.div variants={containerInner} className="max-w-xl">
                <motion.div variants={item} className="flex items-center gap-2.5">
                  <motion.span
                    className="flex size-7 shrink-0 items-center justify-center rounded-full bg-drako/15 ring-1 ring-drako/40"
                    aria-hidden
                    animate={reduce ? undefined : { y: [0, -2, 0], rotate: [0, -6, 0] }}
                    transition={
                      reduce
                        ? undefined
                        : { duration: 3.2, repeat: Infinity, ease: "easeInOut" }
                    }
                  >
                    <HandCoins size={15} weight="fill" className="text-drako-bright" />
                  </motion.span>
                  <p className="eyebrow text-muted">Tasación express</p>
                </motion.div>
                <motion.h2
                  variants={item}
                  className="mt-3 font-display text-display-sm font-black uppercase leading-[0.95] tracking-[-0.02em] text-cloud"
                >
                  ¿Cuánto vale tu auto?
                </motion.h2>
                <motion.p variants={item} className="mt-2.5 leading-relaxed text-muted">
                  Entregalo como parte de pago. Pasanos los datos y te decimos cuánto te lo
                  tomamos.{" "}
                  <AnimatedUnderlineText className="font-semibold text-cloud">
                    Sin compromiso.
                  </AnimatedUnderlineText>
                </motion.p>
              </motion.div>
              <motion.button
                variants={item}
                onClick={() => open({ focus: "usado" })}
                whileHover={reduce ? undefined : { scale: 1.02 }}
                whileTap={reduce ? undefined : { scale: 0.97 }}
                className={cn(t1Base, t1Size.full, "group shrink-0")}
              >
                Quiero mi tasación
                <ArrowRight
                  size={18}
                  weight="bold"
                  aria-hidden
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </motion.button>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
