"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion, type Transition } from "motion/react";
import { cn } from "@/lib/cn";

/* ─── Types ─────────────────────────────────────────────────── */
type SplitBy = "chars" | "words" | "lines";

interface VerticalCutRevealProps {
  children: string;
  splitBy?: SplitBy;
  staggerDuration?: number;
  staggerFrom?: "first" | "last" | "center" | "random";
  transition?: Transition;
  autoStart?: boolean;
  className?: string;
  elementType?: "h1" | "h2" | "h3" | "h4" | "p" | "span" | "div";
}

/* ─── Segment clip animation ─────────────────────────────────── */
const defaultTransition: Transition = {
  type: "spring",
  stiffness: 280,
  damping: 28,
  mass: 0.8,
};

function getStagger(index: number, total: number, from: VerticalCutRevealProps["staggerFrom"]) {
  if (from === "last")   return total - 1 - index;
  if (from === "center") return Math.abs(index - Math.floor(total / 2));
  if (from === "random") return Math.random() * total;
  return index; // "first"
}

/* ─── Component ──────────────────────────────────────────────── */
export function VerticalCutReveal({
  children,
  splitBy = "words",
  staggerDuration = 0.06,
  staggerFrom = "first",
  transition = defaultTransition,
  autoStart = true,
  className,
  elementType: El = "span",
}: VerticalCutRevealProps) {
  const ref   = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -40px 0px" });
  const reduce = useReducedMotion();

  // Segment text
  const segments = splitBy === "chars"
    ? children.split("")
    : splitBy === "words"
    ? children.split(/(\s+)/)
    : [children]; // lines treated as one block (caller should pass one line)

  const total = segments.filter(s => s.trim().length > 0).length;
  let animIndex = 0;

  return (
    // @ts-expect-error — dynamic element
    <El ref={ref} className={cn("inline", className)} aria-label={children}>
      {segments.map((seg, i) => {
        if (seg.match(/^\s+$/)) {
          // whitespace — render as-is
          return <span key={i} aria-hidden>{seg}</span>;
        }

        const idx    = animIndex++;
        const delay  = getStagger(idx, total, staggerFrom) * staggerDuration;
        const shouldAnimate = autoStart ? inView : false;

        return (
          <span
            key={i}
            className="inline-block overflow-hidden"
            style={{ paddingBottom: "0.08em" }}
            aria-hidden
          >
            <motion.span
              className="inline-block will-change-transform"
              initial={reduce ? false : { clipPath: "inset(0 0 100% 0)", y: "100%" }}
              animate={
                reduce
                  ? { clipPath: "inset(0 0 0% 0)", y: "0%" }
                  : shouldAnimate
                  ? { clipPath: "inset(0 0 0% 0)", y: "0%" }
                  : { clipPath: "inset(0 0 100% 0)", y: "100%" }
              }
              transition={{ ...transition, delay: reduce ? 0 : delay }}
            >
              {seg}
            </motion.span>
          </span>
        );
      })}
    </El>
  );
}

/* ─── Multi-line variant ─────────────────────────────────────── */
interface VerticalCutRevealLinesProps {
  lines: string[];
  staggerDuration?: number;
  transition?: Transition;
  className?: string;
  lineClassName?: string | ((i: number) => string | undefined);
  elementType?: "h1" | "h2" | "h3" | "h4" | "p" | "div";
}

export function VerticalCutRevealLines({
  lines,
  staggerDuration = 0.12,
  transition = defaultTransition,
  className,
  lineClassName,
  elementType: El = "div",
}: VerticalCutRevealLinesProps) {
  const ref    = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -40px 0px" });
  const reduce = useReducedMotion();

  /* Red de seguridad: este componente solo se usa en el titular del hero,
     que siempre está sobre el fold (visible sin scroll). Si el
     IntersectionObserver no llega a disparar por cualquier motivo, no
     puede quedar el titular principal invisible para siempre — se fuerza
     la revelación a los 500ms si `inView` no llegó antes. */
  const [forceShow, setForceShow] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setForceShow(true), 500);
    return () => clearTimeout(t);
  }, []);
  const shouldShow = inView || forceShow;

  return (
    // @ts-expect-error — dynamic element
    <El ref={ref} className={cn("block", className)}>
      {lines.map((line, i) => {
        const lineCls =
          typeof lineClassName === "function" ? lineClassName(i) : lineClassName;
        return (
          <span
            key={i}
            className="block overflow-hidden"
            style={{ paddingBottom: "0.06em" }}
          >
            <motion.span
              className={cn("block will-change-transform", lineCls)}
              initial={reduce ? false : { y: "110%", opacity: 0 }}
              animate={
                reduce || shouldShow
                  ? { y: "0%", opacity: 1 }
                  : { y: "110%", opacity: 0 }
              }
              transition={{
                ...transition,
                delay: reduce ? 0 : i * staggerDuration,
              }}
            >
              {line}
            </motion.span>
          </span>
        );
      })}
    </El>
  );
}
