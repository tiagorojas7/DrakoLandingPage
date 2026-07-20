"use client";

import { GasPump, GearSix, Path as PathIcon, ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { motion, useReducedMotion } from "motion/react";
import { BrandImage } from "@/components/media/BrandImage";
import { useQualifier } from "@/components/qualifier/QualifierProvider";
import { cajaLabel, combustibleLabel, formatKm, precioCorto } from "@/lib/format";
import { cn } from "@/lib/cn";
import type { Vehiculo } from "@/lib/types";

/* ============================================================= */
/*  C-vehiculo-card — 2 variantes + hover magnético + precio glow*/
/*  destacada (S5, editorial) / compacta (S6, grilla densa).     */
/* ============================================================= */

function prefill(v: Vehiculo) {
  return {
    autoId: v.id,
    modelo: `${v.marca} ${v.modelo}`,
    anio: v.anio,
    ref: v.ref,
    precioDesde: v.precioDesde,
  };
}

function Spec({ icon, children }: { icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-caption text-muted">
      <span className="text-muted-2">{icon}</span>
      {children}
    </span>
  );
}

export function VehiculoCard({
  vehiculo: v,
  variant = "compacta",
  priority = false,
}: {
  vehiculo: Vehiculo;
  variant?: "destacada" | "compacta";
  priority?: boolean;
}) {
  const { open } = useQualifier();
  const reduce = useReducedMotion();
  const destacada = variant === "destacada";
  const badge = v.estado === "REC.IMPORT" ? "REC.IMPORT" : undefined;
  const tone = v.marca === "Subaru" ? "blue" : v.destacado ? "red" : "carbon";

  return (
    <motion.article
      whileHover={
        reduce
          ? undefined
          : destacada
            ? { y: -6, transition: { type: "spring", stiffness: 320, damping: 22 } }
            : { y: -3, transition: { type: "spring", stiffness: 360, damping: 26 } }
      }
      className={cn(
        "group relative flex flex-col overflow-hidden",
        destacada
          ? "rounded-[--radius-lg] bg-surface ring-1 ring-border shadow-[var(--shadow-amb)] transition-shadow hover:shadow-[0_32px_64px_-20px_rgba(0,0,0,0.75)] hover:ring-drako/25"
          : "rounded-[--radius-md] bg-surface ring-1 ring-border shadow-[var(--hi-top)] transition-shadow hover:ring-drako/20"
      )}
    >
      {/* Image */}
      <div className="overflow-hidden">
        <BrandImage
          src={v.fotos[0]}
          alt={`${v.marca} ${v.modelo} ${v.anio} — foto real de Drako`}
          sublabel={`${v.marca} ${v.modelo} ${v.anio}`}
          aspect={destacada ? "16 / 10" : "4 / 3"}
          badge={badge}
          tone={tone}
          priority={priority}
          rounded="rounded-none"
          sizes={destacada ? "(max-width: 768px) 100vw, 33vw" : "(max-width: 768px) 50vw, 25vw"}
          className="transition-transform duration-700 ease-[var(--ease-out)] group-hover:scale-[1.06] motion-reduce:transition-none"
        />
      </div>

      {/* Content — padding intencionalmente distinto por variante (design.md §9):
          destacada = arquetipo A inmersivo (S5, más aire, p-5); compacta =
          arquetipo E servicio/denso (S6, grilla apretada, p-4). No es un
          accidente de espaciado, es la diferenciación exigida por B02. */}
      <div className={cn("flex flex-1 flex-col", destacada ? "p-5" : "p-4")}>
        <div className="flex items-start justify-between gap-3">
          <h3
            className={cn(
              "font-display font-bold uppercase leading-tight text-cloud",
              destacada ? "text-[1.3rem]" : "text-[1.1rem]"
            )}
          >
            {v.marca} {v.modelo}
            <span className="ml-1.5 font-normal text-muted-2">{v.anio}</span>
          </h3>
          <span className="shrink-0 rounded-[--radius-xs] bg-white/[0.05] px-2 py-1 text-[0.67rem] font-medium tracking-wide text-muted">
            #{v.ref}
          </span>
        </div>

        {/* Specs */}
        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5">
          <Spec icon={<GearSix size={15} />}>{cajaLabel(v.caja)}</Spec>
          <Spec icon={<PathIcon size={15} />}>{v.motor}</Spec>
          <Spec icon={<GasPump size={15} />}>
            {destacada ? combustibleLabel(v.combustible) : formatKm(v.km)}
          </Spec>
        </div>

        {/* Precio + CTA */}
        {/* Contraste AA: precio y su label son la info de conversión más crítica
            de la card, por eso el label usa --color-muted (no muted-2) para no
            quedar en el borde del ratio 4.5:1 a este tamaño (10.9px). */}
        <div className="mt-auto border-t border-border pt-4">
          <div className="flex items-end justify-between gap-3">
            <div>
              <p className="text-[0.68rem] font-semibold uppercase tracking-wider text-muted">
                {v.precioDesde == null ? "Precio" : "Desde"}
              </p>
              <p className="tnum font-display text-[1.6rem] font-black leading-none text-drako">
                {precioCorto(v.precioDesde)}
              </p>
            </div>
            <button
              onClick={() => open({ prefill: prefill(v) })}
              aria-label={`Me interesa el ${v.marca} ${v.modelo} ${v.anio}`}
              className={cn(
                "group/btn flex items-center gap-2 rounded-[--radius-pill] px-4 py-2.5",
                "bg-elevated ring-1 ring-border-strong text-[0.82rem] font-semibold text-cloud",
                "transition-all hover:bg-elevated-2 hover:ring-drako/40 active:scale-95"
              )}
            >
              Me interesa este
              <ArrowRight
                size={15}
                weight="bold"
                className="transition-transform group-hover/btn:translate-x-0.5"
              />
            </button>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
