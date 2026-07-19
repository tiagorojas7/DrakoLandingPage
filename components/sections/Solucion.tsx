"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  Bank,
  CaretDown,
  ChatCircleDots,
  SealCheck,
  ShieldCheck,
} from "@phosphor-icons/react/dist/ssr";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { BrandImage } from "@/components/media/BrandImage";
import { Reveal } from "@/components/motion/Reveal";
import { CtaWhatsApp } from "@/components/ui/CtaWhatsApp";
import { cn } from "@/lib/cn";

/* ============================================================= */
/*  S4-solucion — Lista numerada "quiet luxury"                   */
/*  Retokenización de la técnica de interacción de                */
/*  lumina-interactive-list (21st.dev #9952, hardikkashiyani...): */
/*  fila numerada → panel de foto grande revelado en hover/foco   */
/*  (desktop) o tap/foco (mobile, acordeón). Paleta y tipografía  */
/*  100% Drako — nada de la paleta/tipo original de la referencia.*/
/* ============================================================= */

const CARDS = [
  {
    num: "01",
    icon: <ShieldCheck size={19} weight="regular" />,
    titulo: "Dueños del stock",
    firma: "NO TRABAJAMOS CONSIGNACIÓN",
    body: "Cada auto que ves es nuestro. Negociás directo con el dueño y respondemos por cada unidad. Sin dueños fantasma, sin sorpresas de último momento.",
    accent: "red" as const,
    imageLabel: "Patio Drako",
    imageSublabel: "El stock que ves es el que tenemos",
  },
  {
    num: "02",
    icon: <SealCheck size={19} weight="regular" />,
    titulo: "Curaduría real",
    firma: "SOLO LO BUENO",
    body: "No entra cualquier auto al salón. Elegimos uno por uno los importados que valen la pena y te mostramos los datos reales, no los que convienen.",
    accent: "neutral" as const,
    imageLabel: "Revisión técnica",
    imageSublabel: "Cada unidad inspeccionada a mano",
  },
  {
    num: "03",
    icon: <ChatCircleDots size={19} weight="regular" />,
    titulo: "Negociás directo",
    firma: "CONVERSABLE",
    body: "Sin comisiones de por medio. Hablás con quien decide, sobre todo al contado. Más rápido, más limpio.",
    accent: "neutral" as const,
    imageLabel: "Conversación directa",
    imageSublabel: "Así se negocia en Drako",
  },
  {
    num: "04",
    icon: <Bank size={19} weight="regular" />,
    titulo: "Financiación propia",
    firma: "Recibimos tu vehículo como parte de pago",
    body: "Financiamos nosotros. Y tomamos tu usado como parte de pago. Llegás con tu auto viejo, te vas con el nuevo. Vos elegís cómo.",
    accent: "blue" as const,
    imageLabel: "Entrega de llaves",
    imageSublabel: "El cierre de cada operación",
  },
];

type Accent = "red" | "blue" | "neutral";

const ACCENT: Record<Accent, { firma: string; icon: string; tone: "carbon" | "red" | "blue" }> = {
  red:     { firma: "text-drako",       icon: "text-drako-bright", tone: "red" },
  blue:    { firma: "text-[#6f9bff]",   icon: "text-[#6f9bff]",    tone: "blue" },
  neutral: { firma: "text-muted",       icon: "text-muted-2",      tone: "carbon" },
};

export function Solucion() {
  const [activeIndex, setActiveIndex] = useState(0);
  const reduce = useReducedMotion();
  const active = CARDS[activeIndex];

  return (
    <section id="S4-solucion" className="relative overflow-hidden py-24 md:py-32">

      {/* Fondo con acentos sutiles */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(55% 40% at 90% 5%,  rgba(2,56,162,0.07), transparent 60%)," +
            "radial-gradient(50% 35% at 10% 95%, rgba(223,28,36,0.05), transparent 65%)",
        }}
      />

      <div className="container-drk relative">

        {/* Header */}
        <Reveal>
          <div className="max-w-2xl">
            <p className="eyebrow text-drako">Por qué Drako</p>
            <h2 className="mt-3 font-display text-display-md font-semibold uppercase leading-[0.96] text-cloud">
              Compramos de dueño,{" "}
              <span className="text-drako">te vendemos directo.</span>
            </h2>
            <p className="mt-4 max-w-lg text-lead leading-relaxed text-muted">
              Sin intermediarios que inflen el precio ni consignaciones que nadie
              responde. Así de simple.
            </p>
          </div>
        </Reveal>

        {/* Lista numerada + panel de foto */}
        <Reveal delay={0.05} className="mt-14 md:mt-16">
          <div className="grid gap-2 md:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] md:items-start md:gap-14 lg:gap-20">

            {/* Lista */}
            <ul className="border-t border-border/70">
              {CARDS.map((card, i) => {
                const a = ACCENT[card.accent];
                const isActive = i === activeIndex;
                const activate = () => setActiveIndex(i);

                return (
                  <li key={card.num} className="border-b border-border/70">
                    <button
                      type="button"
                      onMouseEnter={activate}
                      onFocus={activate}
                      onClick={activate}
                      aria-expanded={isActive}
                      className="group/row flex w-full items-start gap-5 py-6 text-left md:items-center md:gap-7 md:py-7"
                    >
                      {/* Numeral real */}
                      <span
                        className={cn(
                          "shrink-0 font-display text-[2.1rem] font-bold leading-none tabular-nums transition-colors duration-300 md:text-[2.6rem]",
                          isActive ? "text-drako" : "text-muted-2"
                        )}
                      >
                        {card.num}
                      </span>

                      {/* Título + firma */}
                      <span className="min-w-0 flex-1">
                        <span className="flex items-center gap-3">
                          <span
                            className={cn(
                              "hidden shrink-0 transition-opacity duration-300 sm:inline-flex",
                              a.icon,
                              isActive ? "opacity-100" : "opacity-40"
                            )}
                          >
                            {card.icon}
                          </span>
                          <h3
                            className={cn(
                              "font-display uppercase leading-[1.05] tracking-tight text-cloud transition-[font-weight] duration-300",
                              "text-[1.4rem] sm:text-[1.65rem] md:text-[1.9rem]",
                              isActive ? "font-bold" : "font-medium"
                            )}
                          >
                            {card.titulo}
                          </h3>
                        </span>
                        <p
                          className={cn(
                            "mt-2 text-[0.7rem] font-bold uppercase tracking-[0.2em]",
                            a.firma
                          )}
                        >
                          «{card.firma}»
                        </p>
                      </span>

                      {/* Affordance desktop: flecha */}
                      <span
                        aria-hidden
                        className={cn(
                          "hidden shrink-0 text-muted-2 transition-all duration-300 md:inline-flex",
                          isActive ? "translate-x-0 opacity-100 text-drako" : "-translate-x-1 opacity-0 group-hover/row:translate-x-0 group-hover/row:opacity-60"
                        )}
                      >
                        <ArrowUpRight size={20} weight="bold" />
                      </span>

                      {/* Affordance mobile: caret */}
                      <span
                        aria-hidden
                        className={cn(
                          "mt-1 shrink-0 text-muted-2 transition-transform duration-300 md:hidden",
                          isActive && "rotate-180 text-drako"
                        )}
                      >
                        <CaretDown size={16} weight="bold" />
                      </span>
                    </button>

                    {/* Panel revelado — mobile (acordeón) */}
                    <div
                      className={cn(
                        "grid overflow-hidden md:hidden",
                        reduce
                          ? "transition-none"
                          : "transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.23,1,0.32,1)]"
                      )}
                      style={{ gridTemplateRows: isActive ? "1fr" : "0fr" }}
                    >
                      <div className="min-h-0" aria-hidden={!isActive}>
                        <div className="pb-7">
                          <BrandImage
                            alt={`${card.titulo} — Drako Automotores`}
                            aspect="16 / 10"
                            tone={a.tone}
                            label={card.imageLabel}
                            sublabel={card.imageSublabel}
                            rounded="rounded-[--radius-md]"
                            overlay
                          />
                          <p className="mt-4 text-lead leading-relaxed text-muted">
                            {card.body}
                          </p>
                        </div>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>

            {/* Panel revelado — desktop */}
            <div className="relative hidden md:block">
              <div
                className="relative overflow-hidden rounded-[--radius-lg]"
                style={{ aspectRatio: "4 / 5" }}
              >
                <AnimatePresence initial={false}>
                  <motion.div
                    key={active.num}
                    className="absolute inset-0"
                    initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 1.035 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.985 }}
                    transition={{ duration: reduce ? 0.15 : 0.6, ease: [0.23, 1, 0.32, 1] }}
                  >
                    <BrandImage
                      alt={`${active.titulo} — Drako Automotores`}
                      aspect="4 / 5"
                      tone={ACCENT[active.accent].tone}
                      label={active.imageLabel}
                      sublabel={active.imageSublabel}
                      rounded="rounded-none"
                      overlay
                      className="h-full"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>
              <motion.p
                key={`${active.num}-caption`}
                initial={reduce ? { opacity: 1 } : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: reduce ? 0 : 0.12, ease: [0.23, 1, 0.32, 1] }}
                className="mt-5 max-w-md text-lead leading-relaxed text-muted"
              >
                {active.body}
              </motion.p>
            </div>
          </div>
        </Reveal>

        {/* CTA de cierre */}
        <Reveal className="mt-16 flex justify-center" delay={0.1}>
          <CtaWhatsApp origen="directo" label="Escribinos por WhatsApp" withArrow />
        </Reveal>
      </div>
    </section>
  );
}
