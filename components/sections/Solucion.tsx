"use client";

import {
  Bank,
  ChatCircleDots,
  SealCheck,
  ShieldCheck,
} from "@phosphor-icons/react/dist/ssr";
import { Reveal } from "@/components/motion/Reveal";
import { CtaWhatsApp } from "@/components/ui/CtaWhatsApp";
import { cn } from "@/lib/cn";

/* ============================================================= */
/*  S4-solucion — Sticky scroll cards (patrón 21st.dev)          */
/*  Cada diferenciador se pega al viewport mientras scrolleás.   */
/*  Siguiente card lo cubre creando efecto de apilamiento.        */
/* ============================================================= */

const CARDS = [
  {
    num: "01",
    icon: <ShieldCheck size={28} weight="fill" />,
    titulo: "Dueños del stock",
    firma: "NO TRABAJAMOS CONSIGNACIÓN",
    body: "Cada auto que ves es nuestro. Negociás directo con el dueño y respondemos por cada unidad. Sin dueños fantasma, sin sorpresas de último momento.",
    accent: "red" as const,
    stat: { big: "0", label: "consignaciones" },
  },
  {
    num: "02",
    icon: <SealCheck size={28} weight="fill" />,
    titulo: "Curaduría real",
    firma: "SOLO LO BUENO",
    body: "No entra cualquier auto al salón. Elegimos uno por uno los importados que valen la pena y te mostramos los datos reales, no los que convienen.",
    accent: "neutral" as const,
    stat: { big: "100%", label: "datos reales" },
  },
  {
    num: "03",
    icon: <ChatCircleDots size={28} weight="fill" />,
    titulo: "Negociás directo",
    firma: "CONVERSABLE",
    body: "Sin comisiones de por medio. Hablás con quien decide, sobre todo al contado. Más rápido, más limpio.",
    accent: "neutral" as const,
    stat: { big: "Directo", label: "sin comisiones" },
  },
  {
    num: "04",
    icon: <Bank size={28} weight="fill" />,
    titulo: "Financiación propia",
    firma: "Recibimos tu vehículo como parte de pago",
    body: "Financiamos nosotros. Y tomamos tu usado como parte de pago. Llegás con tu auto viejo, te vas con el nuevo. Vos elegís cómo.",
    accent: "blue" as const,
    stat: { big: "Parte", label: "de pago" },
  },
];

type Accent = "red" | "blue" | "neutral";

const S: Record<Accent, {
  bg: string; ring: string; iconCls: string;
  firma: string; num: string; glow: string; stat: string;
}> = {
  red: {
    bg:      "bg-[#130e0f]",
    ring:    "ring-drako/30",
    iconCls: "bg-drako/[0.14] text-drako-bright ring-drako/30",
    firma:   "text-drako",
    num:     "text-drako/[0.12]",
    glow:    "from-drako/[0.18] via-drako/[0.04] to-transparent",
    stat:    "text-drako",
  },
  blue: {
    bg:      "bg-[#0c1018]",
    ring:    "ring-flag/30",
    iconCls: "bg-flag/[0.14] text-[#6f9bff] ring-flag/40",
    firma:   "text-[#6f9bff]",
    num:     "text-flag/[0.12]",
    glow:    "from-flag/[0.18] via-flag/[0.04] to-transparent",
    stat:    "text-[#6f9bff]",
  },
  neutral: {
    bg:      "bg-surface",
    ring:    "ring-border",
    iconCls: "bg-white/[0.05] text-cloud ring-border-strong",
    firma:   "text-muted",
    num:     "text-white/[0.07]",
    glow:    "from-white/[0.06] via-white/[0.02] to-transparent",
    stat:    "text-cloud",
  },
};

export function Solucion() {
  return (
    /* Sin overflow-hidden para que sticky funcione correctamente */
    <section id="S4-solucion" className="relative py-24 md:py-32">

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
            <h2 className="mt-3 font-display text-display-md font-black uppercase leading-[0.94] text-cloud">
              Compramos de dueño,{" "}
              <span className="text-drako">te vendemos directo.</span>
            </h2>
            <p className="mt-4 max-w-lg text-lead leading-relaxed text-muted">
              Sin intermediarios que inflen el precio ni consignaciones que nadie
              responde. Así de simple.
            </p>
          </div>
        </Reveal>

        {/* Stack de cards sticky */}
        <div className="mt-16">
          {CARDS.map((card, i) => {
            const s = S[card.accent];
            return (
              <div
                key={card.num}
                className={cn(
                  "sticky mb-8 overflow-hidden rounded-[--radius-lg] ring-1",
                  "grid grid-cols-1 md:grid-cols-[1fr_280px]",
                  s.bg, s.ring
                )}
                style={{
                  top: `calc(76px + ${i * 10}px)`,
                  zIndex: i + 1,
                  boxShadow: "0 32px 80px -16px rgba(0,0,0,0.7)",
                }}
              >
                {/* Top hairline glow */}
                <div
                  aria-hidden
                  className={cn(
                    "pointer-events-none absolute inset-x-0 top-0 h-[220px] bg-gradient-to-b",
                    s.glow
                  )}
                />
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-x-0 top-0 h-px"
                  style={{
                    background:
                      "linear-gradient(90deg,transparent,rgba(255,255,255,0.09) 50%,transparent)",
                  }}
                />

                {/* Número de fondo decorativo */}
                <span
                  aria-hidden
                  className={cn(
                    "pointer-events-none absolute right-6 top-4 select-none font-display",
                    "text-[9rem] font-black leading-none md:text-[11rem]",
                    s.num
                  )}
                >
                  {card.num}
                </span>

                {/* Contenido izquierdo */}
                <div className="relative flex flex-col gap-6 p-8 sm:p-10 md:p-12">
                  {/* Icono */}
                  <span
                    className={cn(
                      "grid h-14 w-14 place-items-center rounded-[--radius-md] ring-1",
                      s.iconCls
                    )}
                  >
                    {card.icon}
                  </span>

                  <div>
                    <h3 className="font-display text-[1.9rem] font-bold uppercase leading-tight tracking-tight text-cloud sm:text-[2.2rem]">
                      {card.titulo}
                    </h3>
                    <p
                      className={cn(
                        "mt-2 text-[0.7rem] font-bold uppercase tracking-[0.2em]",
                        s.firma
                      )}
                    >
                      «{card.firma}»
                    </p>
                    <p className="mt-4 max-w-md text-lead leading-relaxed text-muted">
                      {card.body}
                    </p>
                  </div>
                </div>

                {/* Panel derecho — stat visual */}
                <div className="relative hidden flex-col items-center justify-center gap-2 border-l border-border/40 bg-black/20 p-10 md:flex">
                  <span
                    className={cn(
                      "font-display font-black leading-none",
                      card.stat.big.length > 4
                        ? "text-[3rem]"
                        : "text-[4.5rem]",
                      s.stat
                    )}
                  >
                    {card.stat.big}
                  </span>
                  <span className="text-center text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-muted">
                    {card.stat.label}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA de cierre */}
        <Reveal className="mt-16 flex justify-center" delay={0.1}>
          <CtaWhatsApp origen="directo" label="Escribinos por WhatsApp" withArrow />
        </Reveal>
      </div>
    </section>
  );
}
