"use client";

import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  Bank,
  CaretDown,
  ChatCircleDots,
  SealCheck,
  ShieldCheck,
} from "@phosphor-icons/react/dist/ssr";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Isotipo } from "@/components/brand/Isotipo";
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
    panelIcon: <ShieldCheck size={92} weight="duotone" />,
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
    panelIcon: <SealCheck size={92} weight="duotone" />,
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
    panelIcon: <ChatCircleDots size={92} weight="duotone" />,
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
    panelIcon: <Bank size={92} weight="duotone" />,
    titulo: "Financiación propia",
    firma: "Recibimos tu vehículo como parte de pago",
    body: "Financiamos nosotros. Y tomamos tu usado como parte de pago. Llegás con tu auto viejo, te vas con el nuevo. Vos elegís cómo.",
    accent: "blue" as const,
    imageLabel: "Entrega de llaves",
    imageSublabel: "El cierre de cada operación",
  },
];

/* Auto-avance: tiempo suficiente para leer título + firma + primera
   línea del cuerpo antes de pasar a la siguiente fila. */
const AUTO_ADVANCE_MS = 4300;

type Accent = "red" | "blue" | "neutral";

const ACCENT: Record<Accent, { firma: string; icon: string; tone: "carbon" | "red" | "blue" }> = {
  red:     { firma: "text-drako",       icon: "text-drako-bright", tone: "red" },
  blue:    { firma: "text-[#6f9bff]",   icon: "text-[#6f9bff]",    tone: "blue" },
  neutral: { firma: "text-muted",       icon: "text-muted-2",      tone: "carbon" },
};

/* ============================================================= */
/*  Panel gráfico de MARCA por pilar (reemplaza los placeholders  */
/*  de BrandImage). No es una foto ni una ilustración dibujada:   */
/*  es un panel editorial compuesto = base carbón (neutral scale  */
/*  única, palette discipline) + wash radial del color de acento  */
/*  del pilar + logo real (Isotipo) como marca de agua grande y   */
/*  sutil + ícono duotone grande del concepto + la firma del      */
/*  pilar tratada tipográficamente + firma de marca al pie.       */
/*  Base neutra compartida entre acentos: solo cambia el wash y    */
/*  el halo, para no romper la disciplina de paleta.              */
/* ============================================================= */

const PANEL_BASE = "linear-gradient(150deg, #2b2526, #201b1c 60%, #191415)";

const PANEL: Record<
  Accent,
  { wash: string; halo: string; iconColor: string; firma: string; eyebrow: string }
> = {
  red: {
    wash: "radial-gradient(115% 100% at 68% 20%, rgba(223,28,36,0.22), transparent 55%)",
    halo: "radial-gradient(circle, rgba(255,48,56,0.30), transparent 68%)",
    iconColor: "text-drako-bright",
    firma: "text-drako-bright",
    eyebrow: "text-drako",
  },
  blue: {
    wash: "radial-gradient(115% 100% at 30% 80%, rgba(2,56,162,0.34), transparent 55%)",
    halo: "radial-gradient(circle, rgba(61,123,255,0.30), transparent 68%)",
    iconColor: "text-[#7ea2ff]",
    firma: "text-[#8fb0ff]",
    eyebrow: "text-[#7ea2ff]",
  },
  neutral: {
    wash: "radial-gradient(110% 95% at 50% 16%, rgba(244,242,242,0.08), transparent 62%)",
    halo: "radial-gradient(circle, rgba(244,242,242,0.14), transparent 68%)",
    iconColor: "text-cloud",
    firma: "text-muted",
    eyebrow: "text-muted-2",
  },
};

function BrandPanel({
  accent,
  titulo,
  firma,
  icon,
  aspect,
  rounded,
  className,
  reduce,
}: {
  accent: Accent;
  titulo: string;
  firma: string;
  icon: React.ReactNode;
  aspect: string;
  rounded: string;
  className?: string;
  reduce?: boolean | null;
}) {
  const p = PANEL[accent];
  return (
    <div
      className={cn("relative isolate overflow-hidden bg-elevated", rounded, className)}
      style={{ aspectRatio: aspect }}
    >
      {/* Base carbón + wash de acento */}
      <div
        aria-hidden
        className="absolute inset-0"
        style={{ backgroundImage: `${p.wash}, ${PANEL_BASE}` }}
      />
      {/* Textura de micro-escamas (mismo lenguaje que BrandImage), muy tenue */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 50% 0, #EFEFEF 0.6px, transparent 0.7px), radial-gradient(circle at 0 50%, #EFEFEF 0.6px, transparent 0.7px)",
          backgroundSize: "22px 22px",
          backgroundPosition: "0 0, 11px 11px",
        }}
      />
      {/* Logo real como marca de agua grande y sutil */}
      <Isotipo
        aria-hidden
        className="pointer-events-none absolute -bottom-8 -right-8 w-[52%] max-w-[240px] opacity-[0.08]"
      />

      {/* Composición central */}
      <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-4 px-6 text-center md:gap-5">
        <motion.span
          className={cn("relative grid place-items-center", p.iconColor)}
          animate={reduce ? undefined : { y: [0, -6, 0] }}
          transition={
            reduce ? undefined : { duration: 6, ease: "easeInOut", repeat: Infinity }
          }
        >
          <span
            aria-hidden
            className="absolute -z-10 h-32 w-32 rounded-full blur-2xl md:h-40 md:w-40"
            style={{ background: p.halo }}
          />
          {icon}
        </motion.span>

        <div className="max-w-[18rem]">
          <p className={cn("eyebrow !tracking-[0.16em]", p.eyebrow)}>{titulo}</p>
          <p
            className={cn(
              "mt-2 font-display text-[0.85rem] font-bold uppercase leading-snug tracking-[0.14em] md:text-[1rem]",
              p.firma
            )}
          >
            «{firma}»
          </p>
        </div>

        {/* Firma de marca al pie */}
        <span className="mt-1 inline-flex items-center gap-2 opacity-80">
          <Isotipo aria-hidden className="w-5 shrink-0" />
          <span className="text-[0.58rem] font-bold uppercase tracking-[0.28em] text-muted-2">
            Drako Automotores
          </span>
        </span>
      </div>
    </div>
  );
}

export function Solucion() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [hovering, setHovering] = useState(false);
  const [focusWithin, setFocusWithin] = useState(false);
  const reduce = useReducedMotion();
  const active = CARDS[activeIndex];

  // Auto-avance: pausado si el usuario tiene el mouse encima o el foco de
  // teclado dentro de la lista/panel, y siempre desactivado con
  // prefers-reduced-motion. Al reiniciarse (por avance automático o por
  // interacción manual en `activate`) el timer arranca de nuevo desde 0,
  // por eso depende de `activeIndex`.
  const paused = hovering || focusWithin;
  useEffect(() => {
    if (reduce || paused) return;
    const id = setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % CARDS.length);
    }, AUTO_ADVANCE_MS);
    return () => clearTimeout(id);
  }, [activeIndex, paused, reduce]);

  return (
    <section id="S4-solucion" className="relative overflow-hidden py-20 md:py-24">

      {/* Keyframe del indicador de progreso del auto-avance (fila activa) */}
      <style>{`
        @keyframes solucion-row-progress {
          from { width: 0%; }
          to { width: 100%; }
        }
      `}</style>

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
          <div
            className="grid gap-2 md:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] md:items-start md:gap-14 lg:gap-20"
            onMouseEnter={() => setHovering(true)}
            onMouseLeave={() => setHovering(false)}
            onFocus={() => setFocusWithin(true)}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                setFocusWithin(false);
              }
            }}
          >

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
                      {/* Numeral real + indicador de progreso del auto-avance */}
                      <span className="relative shrink-0 pb-2">
                        <span
                          className={cn(
                            "font-display text-[2.1rem] font-bold leading-none tabular-nums transition-colors duration-300 md:text-[2.6rem]",
                            isActive ? "text-drako" : "text-muted-2"
                          )}
                        >
                          {card.num}
                        </span>
                        {isActive && !reduce && (
                          <span
                            aria-hidden
                            className="absolute inset-x-0 bottom-0 h-[2px] overflow-hidden rounded-full bg-border/60"
                          >
                            <span
                              key={activeIndex}
                              className="block h-full origin-left bg-drako"
                              style={{
                                animation: `solucion-row-progress ${AUTO_ADVANCE_MS}ms linear forwards`,
                                animationPlayState: paused ? "paused" : "running",
                              }}
                            />
                          </span>
                        )}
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
                          <BrandPanel
                            accent={card.accent}
                            titulo={card.titulo}
                            firma={card.firma}
                            icon={card.panelIcon}
                            aspect="16 / 10"
                            rounded="rounded-[--radius-md]"
                            reduce={reduce}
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
                style={{ aspectRatio: "5 / 6", maxHeight: "58vh" }}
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
                    <BrandPanel
                      accent={active.accent}
                      titulo={active.titulo}
                      firma={active.firma}
                      icon={active.panelIcon}
                      aspect="5 / 6"
                      rounded="rounded-none"
                      className="h-full"
                      reduce={reduce}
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
        <Reveal className="mt-10 md:mt-12 flex justify-center" delay={0.1}>
          <CtaWhatsApp origen="directo" tone="red" label="Escribinos por WhatsApp" withArrow />
        </Reveal>
      </div>
    </section>
  );
}
