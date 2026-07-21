"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";
import { cn } from "@/lib/cn";

/* ============================================================= */
/*  Reveal — fade-up + blur al entrar en viewport (design.md §5). */
/*  Se RE-DISPARA cada vez que la sección entra al viewport (al   */
/*  scrollear arriba y abajo), no una sola vez — pedido explícito */
/*  del cliente. Respeta prefers-reduced-motion.                  */
/* ============================================================= */

const EASE = [0.23, 1, 0.32, 1] as const;

export function Reveal({
  children,
  delay = 0,
  y = 24,
  className,
  amount = 0.3,
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  amount?: number;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: false, amount, margin: "0px 0px -80px 0px" }}
      transition={{ duration: 0.7, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/* Contenedor con stagger de hijos (cards, listas). */
export function Stagger({
  children,
  className,
  gap = 0.07,
  amount = 0.2,
}: {
  children: React.ReactNode;
  className?: string;
  gap?: number;
  amount?: number;
}) {
  const container: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: gap } },
  };
  return (
    <motion.div
      className={className}
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: false, amount, margin: "0px 0px -80px 0px" }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className,
  y = 22,
}: {
  children: React.ReactNode;
  className?: string;
  y?: number;
}) {
  const reduce = useReducedMotion();
  const item: Variants = {
    hidden: reduce ? { opacity: 0 } : { opacity: 0, y, filter: "blur(5px)" },
    show: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { duration: 0.6, ease: EASE },
    },
  };
  return (
    <motion.div variants={item} className={cn(className)}>
      {children}
    </motion.div>
  );
}
