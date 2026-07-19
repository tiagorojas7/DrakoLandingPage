"use client";

import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CtaWhatsApp } from "@/components/ui/CtaWhatsApp";
import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/cn";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

/* ============================================================= */
/*  S9-como-comprar — Proceso (design.md §S9)                    */
/*  Timeline con línea de progreso GSAP scrub. Paso 3 = verde.   */
/* ============================================================= */

const STEPS = [
  {
    n: "01",
    title: "Elegí tu auto del stock",
    body: "Mirá el catálogo curado. Todo lo que ves es real, verificado y disponible.",
    green: false,
  },
  {
    n: "02",
    title: "Escribinos por WhatsApp",
    body: "Ya sabés cuál querés y cómo pagás. Negociás directo con el dueño, sin bots ni vueltas.",
    green: false,
  },
  {
    n: "03",
    title: "Coordinás y lo llevás hoy",
    body: "Pasás por el salón sobre Eusebio Ayala, cerrás el trato y te vas manejando el tuyo.",
    green: true,
  },
];

const EASE = [0.23, 1, 0.32, 1] as const;

export function ComoComprar() {
  const fillRef = useRef<HTMLDivElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) {
      if (fillRef.current) fillRef.current.style.transform = "scaleY(1)";
      return;
    }
    const ctx = gsap.context(() => {
      gsap.fromTo(
        fillRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: wrapRef.current,
            start: "top 70%",
            end: "bottom 68%",
            scrub: true,
          },
        }
      );
    }, wrapRef);
    return () => ctx.revert();
  }, [reduce]);

  return (
    <section id="S9-como-comprar" className="section-pad relative overflow-hidden">
      {/* Subtle background */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(55% 50% at 15% 50%, rgba(223,28,36,0.07), transparent 60%)",
        }}
      />

      <div className="container-drk relative">
        <Reveal>
          <p className="eyebrow text-drako">Cómo comprar</p>
          <h2 className="mt-3 font-display text-display-md font-extrabold uppercase leading-none text-cloud">
            3 pasos y <span className="font-black">te lo llevás.</span>
          </h2>
        </Reveal>

        <div ref={wrapRef} className="relative mt-14 max-w-2xl">
          {/* Timeline track */}
          <div className="absolute bottom-4 left-[28px] top-4 w-[2px] rounded-full bg-white/[0.07]" />
          {/* Timeline fill — GSAP scrub */}
          <div
            ref={fillRef}
            className="absolute bottom-4 left-[28px] top-4 w-[2px] origin-top rounded-full bg-gradient-to-b from-drako via-drako-bright to-wpp"
            style={{ transform: "scaleY(0)" }}
          />

          <ol className="space-y-12">
            {STEPS.map((s, i) => (
              <motion.li
                key={s.n}
                className="relative flex gap-7"
                initial={reduce ? { opacity: 0 } : { opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: i * 0.12, ease: EASE }}
              >
                {/* Step number bubble */}
                <div
                  className={cn(
                    "relative z-10 grid h-14 w-14 shrink-0 place-items-center rounded-full font-display text-xl font-black ring-2 transition-shadow",
                    s.green
                      ? "bg-wpp/10 text-wpp ring-wpp shadow-[0_0_24px_rgba(37,211,102,0.35)]"
                      : "bg-surface text-cloud ring-drako/70 shadow-[0_0_18px_rgba(223,28,36,0.22)]"
                  )}
                >
                  {s.n}
                </div>

                {/* Content */}
                <div className="pt-2">
                  <h3
                    className={cn(
                      "font-display text-[1.45rem] font-bold uppercase leading-tight",
                      s.green ? "text-wpp" : "text-cloud"
                    )}
                  >
                    {s.title}
                  </h3>
                  <p className="mt-2 max-w-md leading-relaxed text-muted">{s.body}</p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>

        <Reveal className="mt-12" delay={0.1}>
          <CtaWhatsApp origen="directo" label="Escribinos ahora" withArrow />
        </Reveal>
      </div>
    </section>
  );
}
