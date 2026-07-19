"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { cn } from "@/lib/cn";

/**
 * Fondo del hero: piso técnico de grilla + spotlight de marca, no un aurora
 * decorativo. Un showroom de autos se ilumina con luz cenital sobre una
 * superficie precisa, no con un lavado de color difuso — el motivo de
 * "grilla + viñeta" lee como taller/precisión en vez de SaaS genérico.
 * 100% CSS: sin WebGL, sin shader propio, cero riesgo de contexto GL
 * perdido y menor costo de LCP que el shader anterior.
 */
export function HeroBackdrop() {
  const reduce = useReducedMotion();
  const [vis, setVis] = useState(true);
  const ref = useRef<HTMLDivElement>(null);

  /* pausa la respiración del glow cuando el hero sale de viewport */
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVis(e.isIntersecting), { threshold: 0 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">

      {/* Base — carbón con spotlight rojo (arriba-izq) y acento azul (abajo-der) */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(58% 50% at 14% 8%,  rgba(223,28,36,0.30), transparent 60%)," +
            "radial-gradient(52% 46% at 90% 92%,  rgba(2,56,162,0.22), transparent 62%)," +
            "radial-gradient(100% 100% at 50% 20%, #171213 0%, #0f0d0e 55%, #080607 100%)",
        }}
      />

      {/* Grilla técnica, con viñeta radial centrada en el foco del titular */}
      <div
        className={cn(
          "absolute inset-0 opacity-[0.09]",
          !reduce && "animate-[hero-grid-breathe_9s_ease-in-out_infinite]",
          !vis && "opacity-0"
        )}
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(239,239,239,0.7) 1px, transparent 1px)," +
            "linear-gradient(to bottom, rgba(239,239,239,0.7) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
          maskImage: "radial-gradient(ellipse 75% 65% at 22% 30%, black 30%, transparent 78%)",
          WebkitMaskImage: "radial-gradient(ellipse 75% 65% at 22% 30%, black 30%, transparent 78%)",
        }}
      />

      {/* Dot texture overlay */}
      <div
        className="absolute inset-0 opacity-[0.038]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 50% 0%, #fff 0.5px, transparent 0.6px)," +
            "radial-gradient(circle at 0% 50%, #fff 0.5px, transparent 0.6px)",
          backgroundSize: "28px 28px",
          backgroundPosition: "0 0, 14px 14px",
        }}
      />

      {/* Scrims for text legibility */}
      <div className="absolute inset-0 bg-gradient-to-b from-carbon/50 via-transparent to-carbon" />
      <div className="absolute inset-0 bg-gradient-to-r from-carbon/65 via-carbon/20 to-transparent" />
    </div>
  );
}
