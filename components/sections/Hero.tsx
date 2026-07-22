"use client";

import { CheckCircle } from "@phosphor-icons/react/dist/ssr";
import { BrandImage } from "@/components/media/BrandImage";
import { HeroCtas } from "./hero/HeroCtas";
import { VerticalCutRevealLines } from "@/components/ui/vertical-cut-reveal";
import { AnimatedUnderlineText } from "@/components/ui/animated-underline-text";
import { AnimatedShinyText } from "@/components/ui/animated-shiny-text";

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
      className="relative flex min-h-[100dvh] items-end overflow-hidden lg:min-h-[88vh]"
    >
      {/* Foto outcome a pantalla completa — la foto ES el fondo, 100% del
          hero, sin barras ni recortes de contenedor. La foto es casi
          cuadrada (1290×1280).
          Mobile: el hero (100dvh) es mucho más angosto que alto, así que
          object-cover ya muestra el alto completo (cartel + auto enteros)
          y solo recorta a los costados — centramos ese recorte un poco
          hacia la derecha (58% x) para priorizar el frente del auto sobre
          el espejo/alerón trasero.
          Desktop: el hero es mucho más ancho que alto (88vh), ahí el
          recorte es vertical — se prioriza que el AUTO ENTERO (techo a
          ruedas) quede dentro del encuadre por sobre el cartel de la
          fachada, así que bajamos el foco (72% y). */}
      <BrandImage
        src="/hero.jpeg"
        priority
        alt="Auto entregado por Drako Automotores frente al local sobre Av. Eusebio Ayala"
        label="Foto de entrega"
        sublabel="Cliente + su nuevo auto frente al local"
        aspect="auto"
        tone="red"
        className="absolute inset-0 h-full w-full [&_img]:object-cover [&_img]:object-[58%_center] lg:[&_img]:object-[center_72%]"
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

      {/* Bottom separator — franja bandera */}
      <div className="flag-rule absolute inset-x-0 bottom-0 z-20 opacity-60" aria-hidden />
    </section>
  );
}
