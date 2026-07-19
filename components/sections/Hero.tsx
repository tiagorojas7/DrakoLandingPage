"use client";

import { ArrowDown, CheckCircle } from "@phosphor-icons/react/dist/ssr";
import { HeroBackdrop } from "./hero/HeroBackdrop";
import { HeroCtas } from "./hero/HeroCtas";
import { HeroPhoto } from "./hero/HeroPhoto";
import { VerticalCutRevealLines } from "@/components/ui/vertical-cut-reveal";

/* ============================================================= */
/*  S1-hero — Hero editorial split (Silk Aurora backdrop)        */
/*  Titular kinético con VerticalCutReveal + foto + shader Drako  */
/* ============================================================= */

export function Hero() {
  return (
    <section
      id="S1-hero"
      className="relative flex min-h-[100dvh] items-center overflow-hidden pt-28 lg:pt-24"
    >
      <HeroBackdrop />

      <div className="container-drk relative z-10 grid items-center gap-12 py-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
        {/* Left — texto */}
        <div className="max-w-2xl">

          {/* Eyebrow */}
          <div className="rise flex items-center gap-3" style={{ animationDelay: "0.05s" }}>
            <span className="h-[18px] w-0.5 bg-drako" aria-hidden />
            <span className="eyebrow text-muted">Usados importados · Asunción</span>
          </div>

          {/* Headline — VerticalCutReveal (hydrates client-side; CSS fallback below) */}
          <div className="mt-5 hidden lg:block" aria-hidden>
            <VerticalCutRevealLines
              lines={["El auto que buscás,", "de dueño directo."]}
              elementType="h1"
              staggerDuration={0.13}
              className="font-display text-display-xl font-black text-cloud"
              lineClassName={(i) =>
                i === 1 ? "text-drako" : undefined
              }
            />
          </div>

          {/* Fallback for SSR / mobile */}
          <h1 className="mt-5 font-display text-display-xl font-black text-cloud lg:hidden">
            <span className="mask-line">
              <span style={{ animationDelay: "0.15s" }}>El auto que buscás,</span>
            </span>
            <span className="mask-line">
              <span className="text-drako" style={{ animationDelay: "0.3s" }}>
                de dueño directo.
              </span>
            </span>
          </h1>

          <p
            className="rise mt-7 max-w-md text-lead leading-relaxed text-muted"
            style={{ animationDelay: "0.55s" }}
          >
            Somos dueños de todo lo que ves acá. Elegí, negociá directo
            y llevátelo hoy.{" "}
            <span className="font-semibold text-cloud">«SOLO LO BUENO».</span>
          </p>

          <div className="rise mt-10" style={{ animationDelay: "0.65s" }}>
            <HeroCtas />
          </div>

          <p
            className="rise mt-8 inline-flex items-center gap-2 text-caption"
            style={{ animationDelay: "0.78s" }}
          >
            <CheckCircle size={20} weight="fill" className="text-wpp" aria-hidden />
            <span className="font-semibold uppercase tracking-wide text-cloud">
              NO TRABAJAMOS CONSIGNACIÓN
            </span>
          </p>
        </div>

        {/* Right — foto outcome */}
        <div className="rise" style={{ animationDelay: "0.38s" }}>
          <HeroPhoto />
        </div>
      </div>

      {/* Scroll cue */}
      <div className="pointer-events-none absolute inset-x-0 bottom-6 z-10 hidden justify-center lg:flex">
        <span
          className="flex flex-col items-center gap-1.5 text-muted-2"
          style={{ animation: "float-soft 2.4s var(--ease-in-out) infinite" }}
        >
          <span className="text-[0.65rem] font-semibold uppercase tracking-[0.25em]">Scrolleá</span>
          <ArrowDown size={16} weight="bold" />
        </span>
      </div>

      {/* Bottom separator — franja bandera */}
      <div className="flag-rule absolute inset-x-0 bottom-0 z-20 opacity-60" aria-hidden />
    </section>
  );
}
