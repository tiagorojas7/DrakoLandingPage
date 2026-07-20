"use client";

import { ArrowDown, CheckCircle, SealCheck } from "@phosphor-icons/react/dist/ssr";
import { BrandImage } from "@/components/media/BrandImage";
import { HeroCtas } from "./hero/HeroCtas";
import { VerticalCutRevealLines } from "@/components/ui/vertical-cut-reveal";
import { AnimatedUnderlineText } from "@/components/ui/animated-underline-text";
import { AnimatedShinyText } from "@/components/ui/animated-shiny-text";
import { site } from "@/data/site";

/* ============================================================= */
/*  S1-hero — Retrato editorial full-bleed (propuesta de rediseño */
/*  §1, Dirección 1). La foto ES el fondo, no una card enmarcada. */
/*  Título anclado abajo-izquierda sobre un solo scrim vertical — */
/*  la técnica de portada de revista, no un panel técnico.        */
/*  Funciona igual con el placeholder de marca que con foto real. */
/* ============================================================= */

export function Hero() {
  return (
    <section
      id="S1-hero"
      className="relative flex min-h-[100dvh] items-end overflow-hidden"
    >
      {/* Foto outcome a pantalla completa */}
      <BrandImage
        src="/hero.jpeg"
        priority
        alt="Auto entregado por Drako Automotores frente al local sobre Av. Eusebio Ayala"
        label="Foto de entrega"
        sublabel="Cliente + su nuevo auto frente al local"
        aspect="auto"
        tone="red"
        className="absolute inset-0 h-full w-full"
        rounded="rounded-none"
        sizes="100vw"
      />

      {/* Scrim único — sólido en la base, transparente arriba. Portada
          editorial, no la instrumentación técnica del intento anterior.
          Reforzado (más opaco cerca del texto + degradado más largo) para
          garantizar contraste AA con el placeholder de marca Y con una
          foto real futura de luz/detalle variable. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(to top, rgba(20,17,18,0.99) 0%, rgba(20,17,18,0.94) 20%, rgba(20,17,18,0.7) 40%, rgba(20,17,18,0.34) 62%, transparent 88%)," +
            "linear-gradient(to right, rgba(20,17,18,0.62) 0%, rgba(20,17,18,0.22) 40%, transparent 60%)",
        }}
      />

      {/* Badge flotante de prueba social — arriba a la derecha, lejos del título */}
      <div className="absolute right-5 top-24 z-20 hidden items-center gap-3 rounded-[--radius-md] border border-border-strong bg-[rgba(23,19,20,0.85)] p-3.5 pr-5 shadow-[var(--shadow-amb)] backdrop-blur sm:flex lg:top-28">
        <span className="grid h-11 w-11 place-items-center rounded-full bg-wpp/15 text-wpp">
          <SealCheck size={24} weight="fill" />
        </span>
        <div>
          <p className="tnum font-display text-2xl font-bold leading-none text-cloud">
            +{site.stats.entregas}
          </p>
          <p className="text-[0.8rem] text-muted">autos entregados</p>
        </div>
      </div>

      <div className="container-drk relative z-10 w-full pb-16 pt-32 lg:pb-20">
        <div className="max-w-2xl">
          {/* Eyebrow */}
          <div className="rise flex items-center gap-3" style={{ animationDelay: "0.05s" }}>
            <span className="h-[18px] w-0.5 bg-drako" aria-hidden />
            <span className="eyebrow">
              <AnimatedShinyText>Usados importados · Asunción</AnimatedShinyText>
            </span>
          </div>

          {/* Headline — VerticalCutReveal (hydrates client-side; CSS fallback below) */}
          <div className="mt-5 hidden lg:block" aria-hidden>
            <VerticalCutRevealLines
              lines={["El auto que buscás,", "de dueño directo."]}
              elementType="h1"
              staggerDuration={0.13}
              className="font-display text-display-xl font-black uppercase text-cloud"
              lineClassName={(i) =>
                i === 1 ? "text-drako" : undefined
              }
            />
          </div>

          {/* Fallback for SSR / mobile */}
          <h1 className="mt-5 font-display text-display-xl font-black uppercase text-cloud lg:hidden">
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
            className="rise mt-7 max-w-md font-body text-lead font-light leading-relaxed tracking-wide text-muted"
            style={{ animationDelay: "0.55s" }}
          >
            Somos dueños de todo lo que ves acá. Elegí, negociá directo
            y llevátelo hoy.{" "}
            <AnimatedUnderlineText className="font-semibold text-cloud">
              «SOLO LO BUENO».
            </AnimatedUnderlineText>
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
