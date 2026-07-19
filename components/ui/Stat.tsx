"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";
import { compact } from "@/lib/format";
import { cn } from "@/lib/cn";

/* ============================================================= */
/*  C-stat — contador animado (design.md §C-stat). Cuenta al      */
/*  entrar en viewport, una sola vez, tabular-nums.               */
/* ============================================================= */

export function Stat({
  value,
  label,
  prefix = "",
  suffix,
  useCompact = true,
  className,
}: {
  value: number;
  label: string;
  prefix?: string;
  suffix?: string;
  useCompact?: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const reduce = useReducedMotion();

  const target = useCompact
    ? compact(value)
    : { value, suffix: "", decimals: 0 };
  const finalSuffix = suffix ?? target.suffix;

  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setDisplay(target.value);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const dur = 1500;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(target.value * eased);
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, reduce, target.value]);

  const shown =
    target.decimals > 0
      ? display.toFixed(target.decimals)
      : Math.round(display).toLocaleString("es-PY");

  return (
    <div ref={ref} className={cn("flex flex-col", className)}>
      <span className="tnum font-display text-4xl leading-none text-cloud sm:text-5xl">
        {prefix}
        {shown}
        {finalSuffix}
      </span>
      <span className="eyebrow mt-2 text-muted">{label}</span>
    </div>
  );
}
