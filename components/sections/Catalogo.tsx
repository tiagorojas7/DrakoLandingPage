"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { FunnelSimple } from "@phosphor-icons/react/dist/ssr";
import { VehiculoCard } from "@/components/ui/VehiculoCard";
import { CtaWhatsApp } from "@/components/ui/CtaWhatsApp";
import { Pill, PillGroup, inputBase } from "@/components/ui/form";
import { AnimatedShinyText } from "@/components/ui/animated-shiny-text";
import { Isotipo } from "@/components/brand/Isotipo";
import {
  aniosDisponibles,
  marcasDisponibles,
  precioMax,
  vehiculos,
} from "@/data/vehiculos";
import { formatGs } from "@/lib/format";
import { cn } from "@/lib/cn";
import type { Caja } from "@/lib/types";

/* ============================================================= */
/*  S6-catalogo — Catálogo filtrable (design.md §S6)             */
/*  Arquetipo E · denso. Filtros (aside sticky desktop / panel    */
/*  colapsable mobile) + grilla compacta con layout-animation.    */
/*  Distinto de S5 (B02). Estado vacío con CTA a WhatsApp.        */
/* ============================================================= */

type Orden = "relevancia" | "precio-asc" | "precio-desc";

/* Sólo mostramos autos con foto real cargada — el resto son placeholders
   sin imágenes todavía (`fotos: []`) y no se listan en el catálogo (ni en
   el preview rotante ni en la grilla filtrada). Es un filtro de PRESENTACIÓN:
   no toca la lógica de filtrado por marca/caja/año/precio, que sigue
   operando sobre este subconjunto como si fuera el stock completo. */
const vehiculosConFoto = vehiculos.filter((v) => v.fotos.length > 0);

/* Preview auto-rotante (2 filas ≈ 6 autos a xl:grid-cols-3) antes de que el
   usuario interactúe con la sección — ver bloque `hasInteracted` abajo. */
const PREVIEW_SIZE = 6;
const PREVIEW_STEP = 3;
const PREVIEW_INTERVAL = 3800;

export function Catalogo() {
  const reduce = useReducedMotion();
  const [marca, setMarca] = useState("Todas");
  const [caja, setCaja] = useState<"todas" | Caja>("todas");
  const [anioMin, setAnioMin] = useState(0);
  const [precioTope, setPrecioTope] = useState(precioMax);
  const [orden, setOrden] = useState<Orden>("relevancia");
  const [showFilters, setShowFilters] = useState(false);

  /* Preview auto-rotante: mientras el usuario no interactúa con la sección,
     mostramos sólo ~2 filas (6 autos) del stock que van rotando solas, para
     no forzar scroll. Cualquier interacción real (filtro, card, panel
     mobile) apaga la rotación y pasa a la grilla filtrada completa de una. */
  const [hasInteracted, setHasInteracted] = useState(false);
  const [previewStart, setPreviewStart] = useState(0);
  const [previewHover, setPreviewHover] = useState(false);
  const markInteracted = () => setHasInteracted(true);

  useEffect(() => {
    if (hasInteracted || reduce || previewHover) return;
    if (vehiculosConFoto.length <= PREVIEW_SIZE) return;
    const id = setInterval(() => {
      setPreviewStart((i) => (i + PREVIEW_STEP) % vehiculosConFoto.length);
    }, PREVIEW_INTERVAL);
    return () => clearInterval(id);
  }, [hasInteracted, reduce, previewHover]);

  const preview = useMemo(() => {
    if (vehiculosConFoto.length <= PREVIEW_SIZE) return vehiculosConFoto;
    return Array.from(
      { length: PREVIEW_SIZE },
      (_, i) => vehiculosConFoto[(previewStart + i) % vehiculosConFoto.length]
    );
  }, [previewStart]);

  const filtered = useMemo(() => {
    const list = vehiculosConFoto.filter((v) => {
      if (marca !== "Todas" && v.marca !== marca) return false;
      if (caja !== "todas" && v.caja !== caja) return false;
      if (anioMin && v.anio < anioMin) return false;
      if (v.precioDesde != null && v.precioDesde > precioTope) return false;
      return true;
    });
    if (orden === "precio-asc")
      return [...list].sort((a, b) => (a.precioDesde ?? Infinity) - (b.precioDesde ?? Infinity));
    if (orden === "precio-desc")
      return [...list].sort((a, b) => (b.precioDesde ?? -Infinity) - (a.precioDesde ?? -Infinity));
    return list;
  }, [marca, caja, anioMin, precioTope, orden]);

  /* Sólo antes de interactuar mostramos el subconjunto rotante; el contador
     de arriba siempre usa `filtered` (el total real), nunca `preview`. */
  const showPreview = !hasInteracted && !reduce && vehiculosConFoto.length > PREVIEW_SIZE;
  const gridItems = showPreview ? preview : filtered;

  const reset = () => {
    markInteracted();
    setMarca("Todas");
    setCaja("todas");
    setAnioMin(0);
    setPrecioTope(precioMax);
    setOrden("relevancia");
  };

  const selectClass = cn(inputBase, "cursor-pointer py-2.5");

  const filtros = (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-2 border-b border-border pb-3">
        <FunnelSimple size={16} weight="bold" className="text-drako" />
        <span className="eyebrow text-cloud">Filtrar por</span>
      </div>

      <div>
        <label className="eyebrow mb-2 block text-muted" htmlFor="f-marca">
          Marca
        </label>
        <select
          id="f-marca"
          className={selectClass}
          value={marca}
          onChange={(e) => {
            markInteracted();
            setMarca(e.target.value);
          }}
        >
          <option>Todas</option>
          {marcasDisponibles.map((m) => (
            <option key={m}>{m}</option>
          ))}
        </select>
      </div>

      <div>
        <span className="eyebrow mb-2 block text-muted">Caja</span>
        <PillGroup className="flex-wrap">
          <Pill
            active={caja === "todas"}
            onClick={() => {
              markInteracted();
              setCaja("todas");
            }}
          >
            Todas
          </Pill>
          <Pill
            active={caja === "automatica"}
            onClick={() => {
              markInteracted();
              setCaja("automatica");
            }}
          >
            Automática
          </Pill>
          <Pill
            active={caja === "manual"}
            onClick={() => {
              markInteracted();
              setCaja("manual");
            }}
          >
            Manual
          </Pill>
        </PillGroup>
      </div>

      <div>
        <label className="eyebrow mb-2 block text-muted" htmlFor="f-anio">
          Año desde
        </label>
        <select
          id="f-anio"
          className={selectClass}
          value={anioMin}
          onChange={(e) => {
            markInteracted();
            setAnioMin(Number(e.target.value));
          }}
        >
          <option value={0}>Cualquiera</option>
          {aniosDisponibles.map((a) => (
            <option key={a} value={a}>
              {a}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="eyebrow mb-2 flex items-center justify-between text-muted" htmlFor="f-precio">
          <span>Precio hasta</span>
          <span className="tnum font-semibold text-cloud">{formatGs(precioTope)}</span>
        </label>
        <input
          id="f-precio"
          type="range"
          min={40_000_000}
          max={precioMax}
          step={1_000_000}
          value={precioTope}
          onChange={(e) => {
            markInteracted();
            setPrecioTope(Number(e.target.value));
          }}
          className="w-full accent-drako"
        />
      </div>

      <div>
        <label className="eyebrow mb-2 block text-muted" htmlFor="f-orden">
          Ordenar
        </label>
        <select
          id="f-orden"
          className={selectClass}
          value={orden}
          onChange={(e) => {
            markInteracted();
            setOrden(e.target.value as Orden);
          }}
        >
          <option value="relevancia">Relevancia</option>
          <option value="precio-asc">Menor precio</option>
          <option value="precio-desc">Mayor precio</option>
        </select>
      </div>

      <button
        onClick={reset}
        className="mt-1 self-start text-caption text-muted underline-offset-4 transition hover:text-cloud hover:underline"
      >
        Limpiar filtros
      </button>
    </div>
  );

  return (
    <section
      id="S6-catalogo"
      className="relative pt-[calc(var(--section-y)/2)] pb-[var(--section-y)] bg-carbon"
    >
      {/* Capa decorativa de marca — hermana del contenido (no ancestro del
          aside sticky, así no rompe el `position: sticky`). Glow detrás de la
          grilla + isotipo como marca de agua grande y muy sutil. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div
          className="absolute left-1/2 top-40 h-[38rem] w-[38rem] -translate-x-1/2 rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(223,28,36,0.10), transparent 70%)",
          }}
        />
        <Isotipo className="absolute -bottom-20 -left-16 w-[34rem] max-w-[70vw] opacity-[0.04]" />
      </div>

      <div className="container-drk relative">
        {/* Header: eyebrow + isotipo firma + título con shimmer */}
        <motion.div
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 20, filter: "blur(6px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: false, amount: 0.4, margin: "0px 0px -80px 0px" }}
          transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
        >
          <p className="eyebrow text-drako">Catálogo completo</p>
          <div className="mt-3 flex items-center gap-3">
            <Isotipo className="h-9 w-auto shrink-0 sm:h-11" />
            <h2 className="font-display text-display-md uppercase leading-none text-cloud">
              <AnimatedShinyText>Todo el stock</AnimatedShinyText>
            </h2>
          </div>
        </motion.div>

        {/* Toolbar: contador + toggle de filtros mobile */}
        <motion.div
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 16, filter: "blur(6px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: false, amount: 0.6, margin: "0px 0px -80px 0px" }}
          transition={{ duration: 0.6, delay: 0.08, ease: [0.23, 1, 0.32, 1] }}
          className="mt-6 flex flex-wrap items-center justify-between gap-4 border-b border-border pb-4"
        >
          <p className="text-muted">
            <span className="tnum font-semibold text-cloud">{filtered.length}</span>{" "}
            {filtered.length === 1 ? "auto disponible" : "autos disponibles"}
          </p>
          <button
            onClick={() => {
              markInteracted();
              setShowFilters((v) => !v);
            }}
            aria-expanded={showFilters}
            className={cn(
              "inline-flex items-center gap-2 rounded-[--radius-pill] bg-elevated px-4 py-2.5 font-semibold text-cloud ring-1 transition hover:bg-white/[0.04] lg:hidden",
              showFilters ? "ring-drako/50" : "ring-border"
            )}
          >
            <FunnelSimple size={18} weight="bold" className={showFilters ? "text-drako" : undefined} />
            Filtros
          </button>
        </motion.div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[260px_1fr]">
          {/* Aside desktop */}
          <aside className="hidden lg:block">
            <motion.div
              initial={reduce ? { opacity: 0 } : { opacity: 0, x: -18, filter: "blur(6px)" }}
              whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
              viewport={{ once: false, amount: 0.2, margin: "0px 0px -80px 0px" }}
              transition={{ duration: 0.6, delay: 0.12, ease: [0.23, 1, 0.32, 1] }}
              className="sticky top-24 rounded-[--radius-md] bg-gradient-to-b from-elevated to-surface p-5 shadow-[var(--shadow-amb)] ring-1 ring-border-strong"
            >
              {filtros}
            </motion.div>
          </aside>

          {/* Panel mobile */}
          <AnimatePresence initial={false}>
            {showFilters && (
              <motion.div
                initial={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
                className="overflow-hidden lg:hidden"
              >
                <div className="rounded-[--radius-md] bg-gradient-to-b from-elevated to-surface p-5 shadow-[var(--shadow-amb)] ring-1 ring-border-strong">
                  {filtros}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Grilla */}
          <div
            onMouseEnter={() => setPreviewHover(true)}
            onMouseLeave={() => setPreviewHover(false)}
          >
            {filtered.length > 0 ? (
              <motion.div
                layout
                className="grid grid-cols-1 gap-4 xs:grid-cols-2 xl:grid-cols-3"
              >
                <AnimatePresence mode="popLayout">
                  {gridItems.map((v, i) => (
                    <motion.div
                      layout={!reduce}
                      key={v.id}
                      onClick={markInteracted}
                      initial={reduce ? { opacity: 0 } : { opacity: 0, y: 18, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
                      transition={{
                        duration: 0.3,
                        ease: [0.23, 1, 0.32, 1],
                        // Cascada sutil de entrada (cap a 8 para no acumular
                        // demasiado retraso en grillas grandes). El reflow de
                        // `layout` va sin delay para que filtrar no se sienta lento.
                        delay: reduce ? 0 : Math.min(i, 8) * 0.035,
                        layout: { duration: 0.3, ease: [0.23, 1, 0.32, 1] },
                      }}
                    >
                      <VehiculoCard vehiculo={v} variant="compacta" />
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>
            ) : (
              <div className="flex flex-col items-center gap-5 rounded-[--radius-lg] bg-surface px-6 py-16 text-center ring-1 ring-border">
                <p className="max-w-sm text-lead text-muted">
                  No encontramos un auto con esos filtros. Escribinos y lo buscamos para
                  vos.
                </p>
                <CtaWhatsApp origen="directo" label="Escribinos y lo buscamos" />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
