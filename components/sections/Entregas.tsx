"use client";

import { Quotes, SealCheck } from "@phosphor-icons/react/dist/ssr";
import { motion, useReducedMotion } from "motion/react";
import { BrandImage } from "@/components/media/BrandImage";
import { testimonios } from "@/data/testimonios";
import type { Testimonio } from "@/lib/types";

/* ============================================================= */
/*  S10-entregas — Prueba social visual (design.md §S10)          */
/*  Marquee de entregas + testimonios glass + contador.           */
/* ============================================================= */

const ENTREGAS = Array.from({ length: 11 }, (_, i) => `/cliente${i + 1}.jpg`);
const EASE = [0.23, 1, 0.32, 1] as const;

/* Rotación de 3 tonos (no 2) + leve variación de encuadre por tile —          */
/* para que el marquee de placeholders no lea como "12 copias idénticas".      */
const TILE_TONES = ["carbon", "red", "blue"] as const;
const TILE_FRAMING = [
  "scale-100",
  "scale-[1.04] -translate-y-0.5",
  "scale-[0.97] translate-y-0.5",
];

/* Muro vivo de testimonios en columnas —                                      */
/* técnica adaptada de "Testimonials Columns" (sshahaider, 21st.dev): en vez   */
/* de una grilla estática, el pool de testimonios se reparte en columnas       */
/* verticales que loopean infinito (duplicando el contenido y desplazando      */
/* -50%, mismo truco que .marquee-track en globals.css pero en vertical).      */
/* Cada columna alterna sentido (arriba/abajo) y velocidad para que el muro    */
/* no lea como una sola animación sincronizada.                                */
const TESTIMONIAL_COLUMNS = 3;
const COLUMN_DURATION_S = [34, 44, 38];

function splitIntoColumns<T>(items: T[], columns: number): T[][] {
  const result: T[][] = Array.from({ length: columns }, () => []);
  items.forEach((item, i) => result[i % columns].push(item));
  return result;
}

const testimonioColumns = splitIntoColumns(testimonios, TESTIMONIAL_COLUMNS);

function TestimonioCard({
  t,
  tone,
}: {
  t: Testimonio;
  tone: "surface" | "elevated";
}) {
  return (
    <figure
      className={`flex h-full flex-col rounded-[--radius-md] p-6 ring-1 ring-border backdrop-blur-sm transition-shadow hover:ring-border-strong ${
        tone === "surface" ? "bg-surface/80" : "bg-elevated/70"
      }`}
    >
      <Quotes size={26} weight="fill" className="text-drako/60" aria-hidden />
      <blockquote className="mt-3 flex-1 leading-relaxed text-cloud/90">
        {t.texto}
      </blockquote>
      <figcaption className="mt-5 border-t border-border pt-4">
        <p className="font-semibold text-cloud">{t.nombre}</p>
        <p className="mt-0.5 inline-flex items-center gap-1.5 text-caption text-muted">
          <SealCheck size={14} weight="fill" className="text-wpp" />
          {t.detalle}
        </p>
      </figcaption>
    </figure>
  );
}

export function Entregas() {
  const reduce = useReducedMotion();
  return (
    <section id="S10-entregas" className="section-pad overflow-hidden">
      <div className="container-drk">
        <motion.div
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, ease: EASE }}
          className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
        >
          <h2 className="font-display text-display-md font-black uppercase leading-none text-cloud">
            Entregas reales.
            <br />
            <span className="text-drako">Gente real.</span>
          </h2>
          <p className="max-w-sm text-lead text-muted">
            Acá no hay promesas: hay llaves entregadas y autos en la calle. Cada venta,
            una foto frente al local.
          </p>
        </motion.div>
      </div>

      {/* Marquee único de la página */}
      <div
        className="marquee-viewport relative mt-12 flex w-full overflow-hidden"
        style={{
          maskImage:
            "linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent)",
          WebkitMaskImage:
            "linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent)",
        }}
      >
        <div className="marquee-track gap-4 pr-4">
          {[...ENTREGAS, ...ENTREGAS].map((src, i) => (
            <div key={i} className="w-[240px] shrink-0 sm:w-[280px]">
              <BrandImage
                src={src}
                alt={`Entrega ${(i % ENTREGAS.length) + 1}: cliente + vendedor de chomba roja frente al local de Drako`}
                label="Foto de entrega"
                sublabel="Cliente + vendedor frente al local"
                aspect="4 / 5"
                tone={TILE_TONES[i % TILE_TONES.length]}
                rounded="rounded-[--radius-md]"
                sizes="280px"
                className={TILE_FRAMING[i % TILE_FRAMING.length]}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Testimonios — muro vivo en columnas (ver nota de técnica arriba) */}
      <div className="container-drk mt-14">
        {!reduce && (
          <style>{`
            @keyframes s10TcolScroll {
              from { transform: translateY(0); }
              to { transform: translateY(-50%); }
            }
            .s10-tcol-viewport:hover .s10-tcol-track {
              animation-play-state: paused;
            }
          `}</style>
        )}

        <motion.div
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, ease: EASE }}
        >
          {reduce ? (
            /* Reduced motion: grilla estática, sin scroll infinito */
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {testimonios.slice(0, 6).map((t, i) => (
                <TestimonioCard
                  key={t.id}
                  t={t}
                  tone={i % 2 === 0 ? "surface" : "elevated"}
                />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {testimonioColumns.map((col, ci) => (
                <div
                  key={ci}
                  className={`s10-tcol-viewport relative h-[560px] overflow-hidden rounded-[--radius-md] ${
                    ci === 1 ? "hidden sm:block" : ci === 2 ? "hidden lg:block" : ""
                  }`}
                  style={{
                    maskImage:
                      "linear-gradient(180deg, transparent, #000 10%, #000 90%, transparent)",
                    WebkitMaskImage:
                      "linear-gradient(180deg, transparent, #000 10%, #000 90%, transparent)",
                  }}
                >
                  <div
                    className="s10-tcol-track flex flex-col gap-4"
                    style={{
                      animation: `s10TcolScroll ${
                        COLUMN_DURATION_S[ci % COLUMN_DURATION_S.length]
                      }s linear infinite`,
                      animationDirection: ci % 2 === 1 ? "reverse" : "normal",
                    }}
                  >
                    {[...col, ...col].map((t, i) => (
                      <TestimonioCard
                        key={`${t.id}-${i}`}
                        t={t}
                        tone={i % 2 === 0 ? "surface" : "elevated"}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </motion.div>

        {/* Frase de cierre — evita repetir el contador numérico que ya         */}
        {/* muestra Confianza.tsx (S2); acá el remate es de tono/marca,          */}
        {/* no otra cifra. */}
        <motion.div
          className="mt-12 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <p className="mx-auto max-w-2xl font-display text-display-sm font-black uppercase leading-tight text-cloud">
            Líderes en el sector automotriz <span className="text-drako">de Asunción.</span>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
