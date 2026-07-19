"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { SealCheck } from "@phosphor-icons/react/dist/ssr";
import { BrandImage } from "@/components/media/BrandImage";
import { site } from "@/data/site";

/* Foto outcome del hero — marco premium (double-bezel + esquineros)
   con parallax sutil al scroll y badge de prueba social flotante. */
export function HeroPhoto() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -55]);

  return (
    <div ref={ref} className="relative mx-auto w-full max-w-[360px] sm:max-w-[400px] lg:max-w-[440px]">
      {/* Esquineros rojos (detalle técnico/premium) */}
      <span className="pointer-events-none absolute -right-2 -top-2 z-20 h-8 w-8 border-r-2 border-t-2 border-drako" />
      <span className="pointer-events-none absolute -bottom-2 -left-2 z-20 h-8 w-8 border-b-2 border-l-2 border-drako" />

      <motion.div style={{ y }} className="bezel">
        <div className="bezel-core overflow-hidden !rounded-[calc(var(--radius-lg)-6px)]">
          <BrandImage
            priority
            alt="Cliente feliz recibiendo su auto frente al local de Drako Automotores"
            label="Foto de entrega"
            sublabel="Cliente + su nuevo auto frente al local"
            aspect="4 / 5"
            tone="red"
            rounded="rounded-[calc(var(--radius-lg)-6px)]"
            sizes="(max-width: 1024px) 90vw, 46vw"
          />
        </div>
      </motion.div>

      {/* Badge flotante de prueba social */}
      <div
        className="absolute -bottom-5 -left-3 z-20 flex items-center gap-3 rounded-[--radius-md] border border-border-strong bg-[rgba(23,19,20,0.92)] p-3.5 pr-5 shadow-[var(--shadow-amb)] backdrop-blur sm:-left-6"
        style={{ animation: reduce ? undefined : "float-soft 6s var(--ease-in-out) infinite" }}
      >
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
    </div>
  );
}
