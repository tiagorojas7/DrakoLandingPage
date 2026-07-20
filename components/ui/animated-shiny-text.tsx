"use client";

import type { ReactNode, CSSProperties } from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/cn";

/* ============================================================= */
/*  AnimatedShinyText — shimmer sutil de gradiente sobre texto.   */
/*  Técnica adaptada de 21st.dev "Animated Shiny Text"            */
/*  (@anurag-mishra22/components/animated-shiny-text): gradiente  */
/*  animado con background-clip:text. Paleta retokenizada — el    */
/*  original barre negro/blanco genérico; acá el brillo pasa por  */
/*  cloud (blanco cálido) con un guiño al rojo Drako, sobre base   */
/*  muted, para leerse como un realce discreto (no ruidoso).       */
/*  Con reduced motion: se muestra estático en color muted, sin    */
/*  animación.                                                     */
/* ============================================================= */

interface AnimatedShinyTextProps {
  children: ReactNode;
  className?: string;
  duration?: number;
}

const SHINY_GRADIENT =
  "linear-gradient(100deg, var(--color-muted, #b3aaab) 32%, var(--color-muted, #b3aaab) 42%, var(--color-cloud, #f4f2f2) 50%, var(--color-drako-bright, #ff3038) 54%, var(--color-muted, #b3aaab) 62%, var(--color-muted, #b3aaab) 100%)";

export function AnimatedShinyText({
  children,
  className,
  duration = 3.4,
}: AnimatedShinyTextProps) {
  const reduce = useReducedMotion();

  const baseStyle: CSSProperties = {
    backgroundImage: SHINY_GRADIENT,
    backgroundSize: "220% 100%",
    WebkitBackgroundClip: "text",
    backgroundClip: "text",
  };

  if (reduce) {
    // Sin animación: texto plano en el tono muted habitual del eyebrow.
    return <span className={className}>{children}</span>;
  }

  return (
    <motion.span
      className={cn("inline-block bg-clip-text text-transparent", className)}
      style={baseStyle}
      initial={{ backgroundPosition: "200% 0" }}
      animate={{ backgroundPosition: "-40% 0" }}
      transition={{
        duration,
        repeat: Infinity,
        repeatDelay: 1.6,
        ease: "linear",
      }}
    >
      {children}
    </motion.span>
  );
}
