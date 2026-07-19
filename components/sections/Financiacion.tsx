"use client";

import { Bank, Check, Coins, HandCoins } from "@phosphor-icons/react/dist/ssr";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { CtaWhatsApp } from "@/components/ui/CtaWhatsApp";
import { cn } from "@/lib/cn";

/* ============================================================= */
/*  S11-financiacion — 3 cards planas de servicio                */
/*  Sin sticky, sin numeral fantasma, sin glow dramático.        */
/*  Cada modo cierra con un checklist real de requisitos.        */
/* ============================================================= */

const MODOS = [
  {
    num: "01",
    icon: <Bank size={22} weight="regular" />,
    titulo: "Financiación propia",
    firma: "SIN BANCOS DE POR MEDIO",
    body: "Sin trámites eternos ni requisitos imposibles. Arman el plan juntos y te ayudamos a llevártelo con cuotas accesibles.",
    requisitos: ["Cédula", "Comprobante de ingresos", "Entrega inicial"],
    accent: "blue" as const,
  },
  {
    num: "02",
    icon: <Coins size={22} weight="regular" />,
    titulo: "Al contado, mejor precio",
    firma: "BILLETERA EN MANO",
    body: "Si venís al contado, el precio baja. Negociamos el número más bajo directamente con vos. Sin intermediarios, sin comisiones.",
    requisitos: ["Cédula", "Efectivo o transferencia", "Sin comisiones"],
    accent: "wpp" as const,
  },
  {
    num: "03",
    icon: <HandCoins size={22} weight="regular" />,
    titulo: "Parte de pago",
    firma: "RECIBIMOS TU VEHÍCULO COMO PARTE DE PAGO",
    body: "Entregás tu auto viejo y lo descontamos del nuevo. Te lo tasamos al toque, sin que tengas que venderlo por tu cuenta.",
    requisitos: ["Cédula", "Papeles del auto al día", "Tasación al toque"],
    accent: "neutral" as const,
  },
];

type Accent = "blue" | "wpp" | "neutral";

const S: Record<Accent, {
  surface: string; badge: string; accent: string; chip: string; chipIcon: string;
}> = {
  blue: {
    surface: "bg-[#0c1018]",
    badge:   "bg-flag/[0.16] text-[#7fa4ff] ring-flag/30",
    accent:  "text-[#7fa4ff]",
    chip:    "border-flag/20 bg-flag/[0.06] text-[#a8c2ff]",
    chipIcon:"text-[#7fa4ff]",
  },
  wpp: {
    surface: "bg-[#091210]",
    badge:   "bg-wpp/[0.16] text-wpp ring-wpp/30",
    accent:  "text-wpp",
    chip:    "border-wpp/20 bg-wpp/[0.06] text-wpp",
    chipIcon:"text-wpp",
  },
  neutral: {
    surface: "bg-surface",
    badge:   "bg-white/[0.08] text-cloud ring-border-strong",
    accent:  "text-muted",
    chip:    "border-border-strong bg-white/[0.04] text-cloud",
    chipIcon:"text-muted-2",
  },
};

export function Financiacion() {
  return (
    <section
      id="S11-financiacion"
      className="relative border-t border-border py-24 md:py-32"
    >
      {/* Fondo ambiente, sutil (mismo criterio que S9) */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(50% 45% at 50% -10%, rgba(2,56,162,0.07), transparent 65%)",
        }}
      />

      <div className="container-drk relative">
        {/* Header */}
        <Reveal>
          <div className="max-w-2xl">
            <p className="eyebrow text-drako">Cómo pagar</p>
            <h2 className="mt-3 font-display text-display-md font-bold uppercase leading-none text-cloud">
              Elegí cómo{" "}
              <span className="text-drako">comprás</span>
            </h2>
            <p className="mt-4 text-lead leading-relaxed text-muted">
              Financiamos nosotros, sin bancos de por medio. Al contado, mejor precio.
              Y recibimos tu usado.{" "}
              <span className="font-semibold text-cloud">Vos elegís cómo.</span>
            </p>
          </div>
        </Reveal>

        {/* 3 cards planas en fila, apiladas en mobile */}
        <Stagger className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3">
          {MODOS.map((m) => {
            const s = S[m.accent];
            return (
              <StaggerItem key={m.num} className="h-full">
                <div
                  className={cn(
                    "flex h-full flex-col gap-6 rounded-[--radius-lg] p-8 ring-1 ring-border",
                    s.surface
                  )}
                >
                  {/* Numeral badge + ícono monolínea */}
                  <div className="flex items-center gap-3">
                    <span
                      className={cn(
                        "grid h-8 w-8 shrink-0 place-items-center rounded-[--radius-xs] font-display text-[0.7rem] font-bold ring-1",
                        s.badge
                      )}
                    >
                      {m.num}
                    </span>
                    <span className={s.accent} aria-hidden>
                      {m.icon}
                    </span>
                  </div>

                  {/* Título + firma + cuerpo */}
                  <div>
                    <h3 className="font-display text-[1.4rem] font-bold uppercase leading-tight text-cloud">
                      {m.titulo}
                    </h3>
                    <p
                      className={cn(
                        "mt-2 text-[0.68rem] font-bold uppercase tracking-[0.18em]",
                        s.accent
                      )}
                    >
                      {m.firma}
                    </p>
                    <p className="mt-4 text-[0.95rem] leading-relaxed text-muted">
                      {m.body}
                    </p>
                  </div>

                  {/* Checklist de requisitos — diferenciador real vs. S4 */}
                  <ul className="mt-auto flex flex-wrap gap-2 border-t border-border/60 pt-5">
                    {m.requisitos.map((r) => (
                      <li
                        key={r}
                        className={cn(
                          "flex items-center gap-1.5 rounded-[--radius-pill] border px-3 py-1.5 text-[0.72rem] font-medium",
                          s.chip
                        )}
                      >
                        <Check size={12} weight="bold" className={cn("shrink-0", s.chipIcon)} />
                        {r}
                      </li>
                    ))}
                  </ul>
                </div>
              </StaggerItem>
            );
          })}
        </Stagger>

        {/* CTA */}
        <Reveal className="mt-16 flex justify-center" delay={0.1}>
          <CtaWhatsApp origen="directo" label="Escribinos sobre financiación" withArrow />
        </Reveal>
      </div>
    </section>
  );
}
