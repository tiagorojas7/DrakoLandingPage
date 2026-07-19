"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { cn } from "@/lib/cn";

const SilkAurora = dynamic(
  () => import("@/components/ui/silk-aurora").then(m => ({ default: m.SilkAurora })),
  { ssr: false, loading: () => null }
);

function webglSupported(): boolean {
  try {
    const c = document.createElement("canvas");
    return !!(
      window.WebGLRenderingContext &&
      (c.getContext("webgl") || c.getContext("experimental-webgl"))
    );
  } catch {
    return false;
  }
}

export function HeroBackdrop() {
  const reduce  = useReducedMotion();
  const [ready, setReady] = useState(false);
  const [vis,   setVis]   = useState(true);
  const ref = useRef<HTMLDivElement>(null);

  /* mount shader after idle, only if WebGL available */
  useEffect(() => {
    if (reduce || !webglSupported()) return;
    const w = window as Window & {
      requestIdleCallback?: (cb: () => void) => number;
      cancelIdleCallback?:  (id: number)    => void;
    };
    let idle = 0, to = 0;
    if (w.requestIdleCallback) idle = w.requestIdleCallback(() => setReady(true));
    else                        to   = window.setTimeout(() => setReady(true), 600);
    return () => {
      if (idle && w.cancelIdleCallback) w.cancelIdleCallback(idle);
      if (to) clearTimeout(to);
    };
  }, [reduce]);

  /* pause when off-screen */
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVis(e.isIntersecting), { threshold: 0 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">

      {/* Static fallback — always visible, serves as LCP background */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(58% 50% at 14% 8%,  rgba(223,28,36,0.28), transparent 60%)," +
            "radial-gradient(52% 46% at 90% 92%,  rgba(2,56,162,0.20), transparent 62%)," +
            "radial-gradient(100% 100% at 50% 20%, #171213 0%, #0f0d0e 55%, #080607 100%)",
        }}
      />

      {/* Silk Aurora — lazy, pauses off-screen */}
      {ready && (
        <div
          className={cn(
            "absolute inset-0 transition-opacity duration-[1400ms] ease-[var(--ease-out)]",
            vis ? "opacity-100" : "opacity-0"
          )}
        >
          <SilkAurora
            baseColor="#0f0d0e"
            midColor="#171213"
            sheenColor="#df1c24"
            accentColor="#0238a2"
            speed={0.85}
            intensity={1.1}
            grain={0.28}
            vignette={0.52}
            mouseInfluence={0.22}
            interactive={vis}
            className="absolute inset-0"
          />
        </div>
      )}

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
