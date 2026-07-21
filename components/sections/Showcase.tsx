"use client";

import { useRef, useEffect, useState, useCallback } from "react";
import { ArrowLeft, ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { VehiculoCard } from "@/components/ui/VehiculoCard";
import { AnchorLink } from "@/components/ui/AnchorLink";
import { Reveal } from "@/components/motion/Reveal";
import { destacados } from "@/data/vehiculos";
import { cn } from "@/lib/cn";

/* ============================================================= */
/*  S5-showcase — Cinematic horizontal scroll                     */
/*  Grises → color al entrar al viewport del slider.              */
/*  Drag-to-scroll en desktop. IntersectionObserver por card.     */
/* ============================================================= */

/* — Card con efecto grises→color — */
function CinemaCard({
  vehiculo,
  index,
  priority,
}: {
  vehiculo: (typeof destacados)[0];
  index: number;
  priority: boolean;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    /* Root = viewport (null): funciona igual para el scroll horizontal
       en mobile/tablet y para la grilla contenida en desktop — la card
       se revela cuando entra al viewport real. */
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealed(true);
          io.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    io.observe(card);
    return () => io.disconnect();
  }, []);

  const delay = index * 0.08;

  return (
    <div
      ref={cardRef}
      className="w-[300px] shrink-0 md:w-[360px] lg:w-full lg:shrink"
      style={{
        filter: revealed
          ? "grayscale(0) brightness(1)"
          : "grayscale(1) brightness(0.6)",
        opacity: revealed ? 1 : 0.72,
        transform: revealed ? "scale(1)" : "scale(0.96)",
        transition: `opacity 0.9s cubic-bezier(0.23,1,0.32,1) ${delay}s,
                     filter 0.9s cubic-bezier(0.23,1,0.32,1) ${delay}s,
                     transform 0.9s cubic-bezier(0.23,1,0.32,1) ${delay}s`,
      }}
    >
      <VehiculoCard vehiculo={vehiculo} variant="destacada" priority={priority} />
    </div>
  );
}

/* — Botón de navegación — */
function NavBtn({
  dir,
  disabled,
  onClick,
}: {
  dir: "left" | "right";
  disabled: boolean;
  onClick: () => void;
}) {
  const Icon = dir === "left" ? ArrowLeft : ArrowRight;
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      aria-label={dir === "left" ? "Anterior" : "Siguiente"}
      className={cn(
        "grid h-12 w-12 place-items-center rounded-full ring-1 transition-all duration-200",
        disabled
          ? "cursor-not-allowed opacity-25 ring-border"
          : "ring-border-strong text-cloud hover:bg-white/8 hover:ring-drako/50 active:scale-95"
      )}
    >
      <Icon size={18} weight="bold" />
    </button>
  );
}

export function Showcase() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canLeft,  setCanLeft]  = useState(false);
  const [canRight, setCanRight] = useState(true);

  /* Solo mostramos autos con fotos reales: nada de cuadrantes vacíos
     en la vidriera cinemática. */
  const destacadosConFoto = destacados.filter((v) => v.fotos.length > 0);

  /* Drag-to-scroll */
  const dragState = useRef({ active: false, startX: 0, scrollLeft: 0, moved: 0 });

  const onPointerDown = useCallback((e: React.PointerEvent) => {
    const el = trackRef.current;
    if (!el) return;
    dragState.current = { active: true, startX: e.clientX, scrollLeft: el.scrollLeft, moved: 0 };
    el.setPointerCapture(e.pointerId);
    el.style.cursor = "grabbing";
  }, []);

  const onPointerMove = useCallback((e: React.PointerEvent) => {
    const d = dragState.current;
    if (!d.active || !trackRef.current) return;
    const delta = d.startX - e.clientX;
    d.moved = Math.abs(delta);
    trackRef.current.scrollLeft = d.scrollLeft + delta;
  }, []);

  const onPointerUp = useCallback((e: React.PointerEvent) => {
    const el = trackRef.current;
    if (!el) return;
    dragState.current.active = false;
    el.releasePointerCapture(e.pointerId);
    el.style.cursor = "grab";
  }, []);

  /* Prevenir click si fue un drag real */
  const onClickCapture = useCallback((e: React.MouseEvent) => {
    if (dragState.current.moved > 5) e.stopPropagation();
    dragState.current.moved = 0;
  }, []);

  /* Estado de flechas */
  const updateArrows = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setCanLeft(el.scrollLeft > 20);
    setCanRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 20);
  }, []);

  const scrollBy = useCallback((dir: 1 | -1) => {
    trackRef.current?.scrollBy({ left: dir * 380, behavior: "smooth" });
  }, []);

  return (
    // section-pad (--section-y, tope del clamp): S5 es ancla (design.md §6,
    // "las anclas S1/S5/S10 usan el tope"); antes tenía py-20/28 fijo, por
    // debajo del token y sin respirar tanto como S1/S10.
    <section id="S5-showcase" className="section-pad relative overflow-hidden">
      {/* Fondo rojo-arriba / azul-abajo */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(55% 50% at 50% -8%, rgba(223,28,36,0.10), transparent 58%)," +
            "radial-gradient(40% 35% at 0% 80%,  rgba(2,56,162,0.07), transparent 60%)",
        }}
      />

      {/* "SOLO LO BUENO" decorativo de fondo */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-6 select-none overflow-hidden"
      >
        <p className="whitespace-nowrap text-center font-display text-[12vw] font-black uppercase leading-none tracking-tight text-white/[0.025]">
          SOLO LO BUENO
        </p>
      </div>

      {/* Header — título e intro a la izquierda; CTA a la derecha, alineado a
          la base del título (título-izq / acción-der: patrón organizado que
          llena el lado derecho que antes quedaba con texto suelto). */}
      <div className="container-drk relative">
        <Reveal>
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div className="max-w-xl">
              <p className="eyebrow text-drako">Destacados de la semana</p>
              <h2 className="mt-3 font-display text-display-md font-black uppercase leading-none text-cloud">
                Las joyas <span className="text-drako">del salón</span>
              </h2>
              <p className="mt-4 max-w-md text-lead text-muted">
                Seleccionados uno por uno. Recién importados, listos para entregar.
              </p>
            </div>

            <AnchorLink
              href="#S6-catalogo"
              className="group inline-flex shrink-0 items-center gap-2 self-start rounded-[--radius-pill] px-5 py-3 text-[0.9rem] font-semibold text-cloud ring-1 ring-border-strong transition-all hover:bg-white/[0.04] hover:ring-drako/50 md:self-auto"
            >
              Ver todo el stock
              <ArrowRight
                size={16}
                weight="bold"
                className="text-drako transition-transform group-hover:translate-x-0.5"
              />
            </AnchorLink>
          </div>
        </Reveal>
      </div>

      {/* Autos — desktop: triptico de 3 columnas que llena el ancho (sin
          espacio muerto a la derecha, sin scroll). Mobile/tablet: scroll
          horizontal con drag + flechas. Mismo componente, layout responsive. */}
      <div className="container-drk relative mt-10">
        {/* Fades laterales — solo mientras hay scroll (mobile/tablet) */}
        <div
          aria-hidden
          className={cn(
            "pointer-events-none absolute left-0 top-0 z-10 h-full w-10 bg-gradient-to-r from-carbon to-transparent transition-opacity lg:hidden",
            canLeft ? "opacity-100" : "opacity-0"
          )}
        />
        <div
          aria-hidden
          className={cn(
            "pointer-events-none absolute right-0 top-0 z-10 h-full w-10 bg-gradient-to-l from-carbon to-transparent transition-opacity lg:hidden",
            canRight ? "opacity-100" : "opacity-0"
          )}
        />

        <div
          ref={trackRef}
          onScroll={updateArrows}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onClickCapture={onClickCapture}
          className="flex cursor-grab gap-4 overflow-x-auto pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:grid lg:cursor-default lg:grid-cols-3 lg:gap-6 lg:overflow-visible lg:pb-0"
        >
          {destacadosConFoto.map((v, i) => (
            <CinemaCard key={v.id} vehiculo={v} index={i} priority={i === 0} />
          ))}
        </div>
      </div>

      {/* Controles de scroll — solo mobile/tablet (en desktop el triptico no
          scrollea, mostrar flechas deshabilitadas seria ruido). */}
      <div className="container-drk relative mt-6 flex gap-2.5 lg:hidden">
        <NavBtn dir="left"  disabled={!canLeft}  onClick={() => scrollBy(-1)} />
        <NavBtn dir="right" disabled={!canRight} onClick={() => scrollBy(1)}  />
      </div>
    </section>
  );
}
