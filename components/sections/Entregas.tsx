"use client";

import { Quotes, SealCheck } from "@phosphor-icons/react/dist/ssr";
import { motion, useReducedMotion } from "motion/react";
import { BrandImage } from "@/components/media/BrandImage";
import { testimonios } from "@/data/testimonios";
import { site } from "@/data/site";

/* ============================================================= */
/*  S10-entregas — Prueba social visual (design.md §S10)          */
/*  Marquee de entregas + testimonios glass + contador.           */
/* ============================================================= */

const ENTREGAS = Array.from({ length: 6 }, (_, i) => i);
const EASE = [0.23, 1, 0.32, 1] as const;

/* Rotación de 3 tonos (no 2) + leve variación de encuadre por tile —          */
/* para que el marquee de placeholders no lea como "12 copias idénticas".      */
const TILE_TONES = ["carbon", "red", "blue"] as const;
const TILE_FRAMING = [
  "scale-100",
  "scale-[1.04] -translate-y-0.5",
  "scale-[0.97] translate-y-0.5",
];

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
          {[...ENTREGAS, ...ENTREGAS].map((n, i) => (
            <div key={i} className="w-[240px] shrink-0 sm:w-[280px]">
              <BrandImage
                alt={`Entrega ${(n % ENTREGAS.length) + 1}: cliente + vendedor de chomba roja frente al local de Drako`}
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

      {/* Testimonios */}
      <div className="container-drk mt-14">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {testimonios.slice(0, 6).map((t, i) => (
            <motion.figure
              key={t.id}
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: i * 0.07, ease: EASE }}
              className="flex h-full flex-col rounded-[--radius-md] bg-surface/80 p-6 ring-1 ring-border backdrop-blur-sm transition-shadow hover:ring-border-strong"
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
            </motion.figure>
          ))}
        </div>

        {/* Contador de entregas */}
        <motion.div
          className="mt-12 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <p className="text-muted">
            <span className="display-number text-[3rem] text-cloud">
              +{site.stats.entregas}
            </span>
            <span className="ml-2 text-lead">autos entregados y contando.</span>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
