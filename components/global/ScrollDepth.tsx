"use client";

import { useEffect, useRef } from "react";
import { analytics } from "@/lib/analytics";

/* G-analytics — hitos de scroll depth (PRD §8.4 · EV-scroll-depth). */
export function ScrollDepth() {
  const fired = useRef<Set<number>>(new Set());

  useEffect(() => {
    const onScroll = () => {
      const el = document.documentElement;
      const max = el.scrollHeight - window.innerHeight;
      if (max <= 0) return;
      const pct = ((window.scrollY / max) * 100) | 0;
      ([25, 50, 75, 100] as const).forEach((hito) => {
        if (pct >= hito && !fired.current.has(hito)) {
          fired.current.add(hito);
          analytics.scrollDepth(hito);
        }
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return null;
}
