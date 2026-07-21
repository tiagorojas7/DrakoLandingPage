"use client";

import { useEffect, useState, type KeyboardEvent } from "react";
import { motion, useReducedMotion, type Variants } from "motion/react";
import { Bank, Check, Coins, HandCoins } from "@phosphor-icons/react/dist/ssr";
import { Reveal, Stagger } from "@/components/motion/Reveal";
import { CtaWhatsApp } from "@/components/ui/CtaWhatsApp";
import { cn } from "@/lib/cn";

/* ============================================================= */
/*  S11-financiacion — 3 cards planas de servicio                */
/*  Sin sticky, sin numeral fantasma, sin glow dramático.        */
/*  Cada modo cierra con un checklist real de requisitos.        */
/*                                                                 */
/*  Click en una card la "activa": en desktop se arma un efecto   */
/*  de abanico/stack (se solapan progresivamente, la activa crece */
/*  y gana z-index) para comparar los 3 modos sin perderlos de    */
/*  vista. En mobile y con prefers-reduced-motion queda un simple */
/*  highlight de borde, sin transform ni solapamiento.            */
/* ============================================================= */

const EASE = [0.23, 1, 0.32, 1] as const;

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
  surface: string; badge: string; iconTile: string; accent: string; chip: string; chipIcon: string; ringActive: string; bar: string;
}> = {
  blue: {
    surface: "bg-[#0c1018]",
    badge:   "bg-flag/[0.16] text-[#7fa4ff] ring-flag/30",
    iconTile:"bg-flag/[0.14] text-[#8fb0ff] ring-flag/25",
    accent:  "text-[#8fb0ff]",
    chip:    "border-flag/25 bg-flag/[0.08] text-[#b8ccff]",
    chipIcon:"text-[#8fb0ff]",
    ringActive: "ring-flag/60",
    bar: "linear-gradient(90deg, transparent, rgba(143,176,255,0.9) 50%, transparent)",
  },
  wpp: {
    surface: "bg-[#091210]",
    badge:   "bg-wpp/[0.16] text-wpp ring-wpp/30",
    iconTile:"bg-wpp/[0.14] text-wpp ring-wpp/25",
    accent:  "text-wpp",
    chip:    "border-wpp/25 bg-wpp/[0.08] text-[#5fe39a]",
    chipIcon:"text-wpp",
    ringActive: "ring-wpp/60",
    bar: "linear-gradient(90deg, transparent, rgba(37,211,102,0.9) 50%, transparent)",
  },
  neutral: {
    surface: "bg-surface",
    badge:   "bg-white/[0.08] text-cloud ring-border-strong",
    iconTile:"bg-white/[0.07] text-cloud ring-border-strong",
    accent:  "text-cloud",
    chip:    "border-border-strong bg-white/[0.05] text-cloud",
    chipIcon:"text-muted",
    ringActive: "ring-white/30",
    bar: "linear-gradient(90deg, transparent, rgba(244,242,242,0.7) 50%, transparent)",
  },
};

export function Financiacion() {
  const reduce = useReducedMotion();
  const [activeIndices, setActiveIndices] = useState<number[]>([]);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // Abanico/stack solo con espacio horizontal y sin reduced-motion.
  const fanEnabled = isDesktop && !reduce;
  const anyActive = activeIndices.length > 0;

  const toggleCard = (idx: number) => {
    setActiveIndices((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    );
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>, idx: number) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggleCard(idx);
    }
  };

  const cardVariants: Variants = reduce
    ? { hidden: { opacity: 0 }, show: { opacity: 1 } }
    : {
        hidden: { opacity: 0, y: 30, scale: 0.97, filter: "blur(6px)" },
        show: {
          opacity: 1,
          y: 0,
          scale: 1,
          filter: "blur(0px)",
          transition: { duration: 0.62, ease: EASE },
        },
      };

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

        {/* 3 cards: fila plana en mobile, abanico/stack progresivo en desktop al ir clickeando */}
        <Stagger gap={0.13} className="mt-16 flex flex-col gap-6 md:flex-row md:items-stretch md:gap-6">
          {MODOS.map((m, idx) => {
            const s = S[m.accent];
            const isActive = activeIndices.includes(idx);
            const rank = activeIndices.indexOf(idx);
            // El solapamiento crece "de a poco" a medida que se activan más cards.
            const overlap = 28 + Math.max(0, activeIndices.length - 1) * 10;

            const layoutStyle =
              fanEnabled && anyActive
                ? {
                    flexGrow: isActive ? 1.4 : 0.8,
                    marginLeft: idx === 0 ? 0 : -overlap,
                    zIndex: isActive ? 30 + rank : 10 + idx,
                  }
                : undefined;

            return (
              <motion.div
                key={m.num}
                variants={cardVariants}
                layout={fanEnabled}
                transition={fanEnabled ? { layout: { duration: 0.5, ease: EASE } } : undefined}
                className="md:min-w-0 md:flex-1 md:basis-0"
                style={layoutStyle}
              >
                <motion.div
                  role="button"
                  tabIndex={0}
                  aria-pressed={isActive}
                  aria-label={`${m.titulo}${isActive ? " (seleccionado)" : ""}`}
                  onClick={() => toggleCard(idx)}
                  onKeyDown={(e) => handleKeyDown(e, idx)}
                  animate={
                    fanEnabled
                      ? {
                          scale: isActive ? 1.04 : anyActive ? 0.96 : 1,
                          y: isActive ? -10 : 0,
                          opacity: !anyActive || isActive ? 1 : 0.82,
                        }
                      : { scale: 1, y: 0, opacity: 1 }
                  }
                  whileHover={
                    reduce
                      ? undefined
                      : {
                          y: isActive ? -10 : -6,
                          scale: isActive ? 1.04 : 1.015,
                          transition: { type: "spring", stiffness: 340, damping: 24 },
                        }
                  }
                  transition={{ duration: 0.45, ease: EASE }}
                  className={cn(
                    "relative flex h-full cursor-pointer flex-col gap-6 overflow-hidden rounded-[--radius-lg] p-8 transition-all duration-300",
                    s.surface,
                    isActive
                      ? cn("ring-2 shadow-2xl shadow-black/40", s.ringActive)
                      : "ring-1 ring-border"
                  )}
                >
                  {/* Hairline superior en el color de la opción — ancla la identidad
                      cromática para comparar las 3 formas de un vistazo. */}
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-x-0 top-0 h-px transition-opacity duration-300"
                    style={{ background: s.bar, opacity: isActive ? 1 : 0.55 }}
                  />

                  {/* Numeral badge + ícono en tile de color */}
                  <div className="flex items-center gap-3">
                    <span
                      className={cn(
                        "grid h-8 w-8 shrink-0 place-items-center rounded-[--radius-xs] font-display text-[0.7rem] font-bold ring-1",
                        s.badge
                      )}
                    >
                      {m.num}
                    </span>
                    <motion.span
                      className={cn(
                        "grid h-11 w-11 shrink-0 place-items-center rounded-[--radius-sm] ring-1",
                        s.iconTile
                      )}
                      aria-hidden
                      animate={
                        !anyActive && !reduce
                          ? { scale: [1, 1.06, 1], opacity: [0.85, 1, 0.85] }
                          : { scale: 1, opacity: 1 }
                      }
                      transition={
                        !anyActive && !reduce
                          ? {
                              duration: 2.8,
                              repeat: Infinity,
                              ease: "easeInOut",
                              delay: idx * 0.35,
                            }
                          : { duration: 0.3 }
                      }
                    >
                      {m.icon}
                    </motion.span>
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
                </motion.div>
              </motion.div>
            );
          })}
        </Stagger>

        {/* CTA */}
        <Reveal className="mt-16 flex justify-center" delay={0.1}>
          <CtaWhatsApp origen="directo" label="Escribinos sobre financiación" tone="red" withArrow />
        </Reveal>
      </div>
    </section>
  );
}
