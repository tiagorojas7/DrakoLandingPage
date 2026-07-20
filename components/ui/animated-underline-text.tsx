"use client";

import { useRef, type ReactNode } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { cn } from "@/lib/cn";

/* ============================================================= */
/*  AnimatedUnderlineText — subrayado SVG que se dibuja una vez   */
/*  al entrar en viewport (pathLength 0→1).                       */
/*  Técnica adaptada de 21st.dev "Animated Underline Text"        */
/*  (@anurag-mishra22/components/animated-underline-text-one).    */
/*  Paleta retokenizada: el original usa currentColor (negro/     */
/*  blanco genérico) — acá el trazo es rojo Drako por defecto,    */
/*  no la paleta del componente original.                         */
/*  Uso: envolver una frase inline dentro de un <p>/<span>, no     */
/*  reemplaza el elemento h1/h2 (mantenerlo liviano e inline).     */
/* ============================================================= */

interface AnimatedUnderlineTextProps {
  children: ReactNode;
  className?: string;
  underlineClassName?: string;
  /** Color del trazo — rojo Drako por defecto (design tokens §identidad). */
  color?: string;
  duration?: number;
  delay?: number;
}

export function AnimatedUnderlineText({
  children,
  className,
  underlineClassName,
  color = "var(--color-drako, #df1c24)",
  duration = 0.9,
  delay = 0.85,
}: AnimatedUnderlineTextProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const reduce = useReducedMotion();
  const shouldShow = reduce || inView;

  return (
    <span ref={ref} className={cn("relative inline-block", className)}>
      {children}
      <svg
        aria-hidden
        width="100%"
        height="0.45em"
        viewBox="0 0 300 20"
        preserveAspectRatio="none"
        className={cn(
          "pointer-events-none absolute left-0 top-full w-full",
          underlineClassName
        )}
      >
        <motion.path
          d="M 0,10 Q 75,2 150,10 Q 225,18 300,10"
          stroke={color}
          strokeWidth="3"
          strokeLinecap="round"
          fill="none"
          initial={reduce ? false : { pathLength: 0, opacity: 0 }}
          animate={
            shouldShow
              ? { pathLength: 1, opacity: 1 }
              : { pathLength: 0, opacity: 0 }
          }
          transition={{ duration, delay: reduce ? 0 : delay, ease: "easeInOut" }}
        />
      </svg>
    </span>
  );
}
