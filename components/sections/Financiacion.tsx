"use client";

import { Bank, Coins, HandCoins } from "@phosphor-icons/react/dist/ssr";
import { Reveal } from "@/components/motion/Reveal";
import { CtaWhatsApp } from "@/components/ui/CtaWhatsApp";
import { cn } from "@/lib/cn";

/* ============================================================= */
/*  S11-financiacion — Sticky scroll cards (igual que S4)        */
/*  3 modos de pago que se apilan cinematográficamente.           */
/* ============================================================= */

const MODOS = [
  {
    num: "01",
    icon: <Bank size={28} weight="fill" />,
    titulo: "Financiación propia",
    firma: "SIN BANCOS DE POR MEDIO",
    body: "Sin trámites eternos ni requisitos imposibles. Arman el plan juntos y te ayudamos a llevártelo con cuotas accesibles.",
    nota: "Cédula · comprobante de ingresos · entrega inicial.",
    accent: "blue" as const,
    stat: { big: "Cuotas", label: "a tu medida" },
  },
  {
    num: "02",
    icon: <Coins size={28} weight="fill" />,
    titulo: "Al contado, mejor precio",
    firma: "BILLETERA EN MANO",
    body: "Si venís al contado, el precio baja. Negociamos el número más bajo directamente con vos. Sin intermediarios, sin comisiones.",
    accent: "wpp" as const,
    stat: { big: "Precio", label: "más bajo" },
  },
  {
    num: "03",
    icon: <HandCoins size={28} weight="fill" />,
    titulo: "Parte de pago",
    firma: "RECIBIMOS TU VEHÍCULO COMO PARTE DE PAGO",
    body: "Entregás tu auto viejo y lo descontamos del nuevo. Te lo tasamos al toque, sin que tengas que venderlo por tu cuenta.",
    accent: "neutral" as const,
    stat: { big: "Auto", label: "como parte de pago" },
  },
];

type Accent = "blue" | "wpp" | "neutral";

const S: Record<Accent, {
  bg: string; ring: string; iconCls: string;
  firma: string; num: string; glow: string; stat: string;
}> = {
  blue: {
    bg:      "bg-[#0c1018]",
    ring:    "ring-flag/30",
    iconCls: "bg-flag/[0.14] text-[#6f9bff] ring-flag/40",
    firma:   "text-[#6f9bff]",
    num:     "text-flag/[0.12]",
    glow:    "from-flag/[0.18] via-flag/[0.04] to-transparent",
    stat:    "text-[#6f9bff]",
  },
  wpp: {
    bg:      "bg-[#091210]",
    ring:    "ring-wpp/30",
    iconCls: "bg-wpp/[0.14] text-wpp ring-wpp/30",
    firma:   "text-wpp",
    num:     "text-wpp/[0.12]",
    glow:    "from-wpp/[0.15] via-wpp/[0.03] to-transparent",
    stat:    "text-wpp",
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

export function Financiacion() {
  return (
    <section
      id="S11-financiacion"
      className="relative border-t border-border py-24 md:py-32"
    >
      {/* Fondo */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(50% 50% at 50% -10%, rgba(2,56,162,0.08), transparent 65%)",
        }}
      />

      <div className="container-drk relative">
        {/* Header */}
        <Reveal>
          <div className="max-w-2xl">
            <p className="eyebrow text-drako">Cómo pagar</p>
            <h2 className="mt-3 font-display text-display-md font-black uppercase leading-none text-cloud">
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

        {/* Stack sticky */}
        <div className="mt-16">
          {MODOS.map((m, i) => {
            const s = S[m.accent];
            return (
              <div
                key={m.num}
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
                {/* Glow superior */}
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

                {/* Número decorativo */}
                <span
                  aria-hidden
                  className={cn(
                    "pointer-events-none absolute right-6 top-4 select-none font-display",
                    "text-[9rem] font-black leading-none md:text-[11rem]",
                    s.num
                  )}
                >
                  {m.num}
                </span>

                {/* Contenido izquierdo */}
                <div className="relative flex flex-col gap-6 p-8 sm:p-10 md:p-12">
                  <span
                    className={cn(
                      "grid h-14 w-14 place-items-center rounded-[--radius-md] ring-1",
                      s.iconCls
                    )}
                  >
                    {m.icon}
                  </span>

                  <div>
                    <h3 className="font-display text-[1.9rem] font-bold uppercase leading-tight tracking-tight text-cloud sm:text-[2.2rem]">
                      {m.titulo}
                    </h3>
                    <p
                      className={cn(
                        "mt-2 text-[0.7rem] font-bold uppercase tracking-[0.2em]",
                        s.firma
                      )}
                    >
                      «{m.firma}»
                    </p>
                    <p className="mt-4 max-w-md text-lead leading-relaxed text-muted">
                      {m.body}
                    </p>
                    {m.nota && (
                      <p className="mt-3 text-caption text-muted-2">{m.nota}</p>
                    )}
                  </div>
                </div>

                {/* Panel stat derecho */}
                <div className="relative hidden flex-col items-center justify-center gap-2 border-l border-border/40 bg-black/20 p-10 md:flex">
                  <span
                    className={cn(
                      "font-display font-black leading-none",
                      m.stat.big.length > 5
                        ? "text-[3rem]"
                        : "text-[4.5rem]",
                      s.stat
                    )}
                  >
                    {m.stat.big}
                  </span>
                  <span className="text-center text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-muted">
                    {m.stat.label}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <Reveal className="mt-16 flex justify-center" delay={0.1}>
          <CtaWhatsApp origen="directo" label="Escribinos sobre financiación" withArrow />
        </Reveal>
      </div>
    </section>
  );
}
