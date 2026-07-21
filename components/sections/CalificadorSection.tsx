"use client";

import { Fragment } from "react";
import { Car, HandCoins, Wallet } from "@phosphor-icons/react/dist/ssr";
import { motion, useReducedMotion, type Variants } from "motion/react";
import { OpenQualifier } from "@/components/qualifier/OpenQualifier";
import { Isotipo } from "@/components/brand/Isotipo";

/* ============================================================= */
/*  S7-calificador — versión sección compacta (design.md §S7)     */
/*  Arquetipo D. La presentación primaria es el modal/drawer;     */
/*  esta band invita a abrirlo y teasea los 3 pasos. [NÚCLEO]     */
/*  Movimiento: entrada escalonada (título → texto → pasos → CTA) */
/*  con conectores animados entre los pasos que sugieren el flujo */
/*  de 3 pasos. Re-dispara al entrar en viewport (once:false).    */
/* ============================================================= */

const EASE = [0.23, 1, 0.32, 1] as const;

const PASOS = [
  { icon: <Car size={18} weight="fill" />, label: "Qué buscás" },
  { icon: <HandCoins size={18} weight="fill" />, label: "Si entregás usado" },
  { icon: <Wallet size={18} weight="fill" />, label: "Cómo pagás" },
];

export function CalificadorSection() {
  const reduce = useReducedMotion();

  /* Contenedor: orquesta el stagger de sus hijos al entrar en viewport. */
  const container: Variants = {
    hidden: {},
    show: {
      transition: { staggerChildren: reduce ? 0 : 0.09, delayChildren: 0.05 },
    },
  };

  /* Cada bloque (título, texto, paso, CTA) sube con blur-in. */
  const item: Variants = {
    hidden: reduce ? { opacity: 0 } : { opacity: 0, y: 20, filter: "blur(5px)" },
    show: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { duration: 0.6, ease: EASE },
    },
  };

  /* Conector entre pasos: se "dibuja" de izquierda a derecha para sugerir
     secuencia. En reduced-motion simplemente aparece. */
  const connector: Variants = {
    hidden: reduce ? { opacity: 0 } : { opacity: 0, scaleX: 0 },
    show: {
      opacity: 1,
      scaleX: 1,
      transition: { duration: 0.5, ease: EASE },
    },
  };

  return (
    <section id="S7-calificador" className="section-pad">
      <div className="container-drk">
        <motion.div
          className="bezel mx-auto max-w-4xl"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: false, amount: 0.35, margin: "0px 0px -80px 0px" }}
        >
          <div className="bezel-core relative overflow-hidden px-6 py-12 text-center sm:px-12">
            {/* Glow de marca (doble radial: remate superior + base tenue) */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "radial-gradient(60% 80% at 50% 0%, rgba(223,28,36,0.12), transparent 60%), radial-gradient(50% 60% at 50% 100%, rgba(223,28,36,0.06), transparent 70%)",
              }}
            />
            {/* Isotipo real como marca de agua — refuerza identidad sin competir */}
            <div
              aria-hidden
              className="pointer-events-none absolute -right-12 -top-12 hidden sm:block"
            >
              <Isotipo className="w-48 opacity-[0.06] lg:w-56" />
            </div>

            <div className="relative">
              <motion.h2
                variants={item}
                className="font-display text-display-md uppercase leading-none text-cloud"
              >
                Hablá con ventaja
              </motion.h2>
              <motion.p
                variants={item}
                className="mx-auto mt-4 max-w-xl text-lead leading-relaxed text-muted"
              >
                Contanos 3 cosas y te abrimos el WhatsApp con todo cargado. El
                vendedor ya sabe qué querés antes de que escribas.
              </motion.p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                {PASOS.map((p, i) => (
                  <Fragment key={p.label}>
                    {i > 0 && (
                      <motion.span
                        aria-hidden
                        variants={connector}
                        className="hidden h-px w-8 origin-left rounded-full bg-gradient-to-r from-drako/70 to-drako/10 sm:block"
                      />
                    )}
                    <motion.span
                      variants={item}
                      whileHover={reduce ? undefined : { y: -3 }}
                      transition={{ duration: 0.2, ease: EASE }}
                      className="inline-flex items-center gap-2 rounded-[--radius-pill] bg-elevated px-4 py-2 text-caption font-medium text-cloud ring-1 ring-border transition-colors hover:ring-drako/40"
                    >
                      <span
                        aria-hidden
                        className="grid h-5 w-5 place-items-center rounded-full bg-drako/15 text-[11px] font-bold tabular-nums text-drako"
                      >
                        {i + 1}
                      </span>
                      <span className="text-drako">{p.icon}</span>
                      {p.label}
                    </motion.span>
                  </Fragment>
                ))}
              </div>

              <motion.div
                variants={item}
                className="mt-9 flex flex-col items-center gap-3"
              >
                <OpenQualifier label="Encontrá tu auto" size="lg" />
                <p className="text-caption text-muted-2">
                  Sin compromiso. Te respondemos al toque.
                </p>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
