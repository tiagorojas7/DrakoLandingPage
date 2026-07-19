"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

/* ============================================================= */
/*  S3-problema — El problema (design.md §S3)                     */
/*  Arquetipo B editorial. Texto protagonista revelado por        */
/*  palabras al scrollear (opacity scrub). Gran contraste.        */
/* ============================================================= */

const WORDS: { w: string; em?: boolean }[] = [
  { w: "Comprar" }, { w: "usado" }, { w: "da" }, { w: "miedo:", em: true },
  { w: "no" }, { w: "sabés" }, { w: "si" }, { w: "el" }, { w: "que" }, { w: "te" },
  { w: "vende" }, { w: "es" }, { w: "el" }, { w: "dueño", em: true }, { w: "o" },
  { w: "solo" }, { w: "intermedia.", em: true }, { w: "Con" },
  { w: "consignación,", em: true }, { w: "cuando" }, { w: "algo" }, { w: "falla," },
  { w: "nadie" }, { w: "te" }, { w: "responde" }, { w: "por" }, { w: "el" }, { w: "auto." },
];

export function Problema() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) return;
    const el = ref.current;
    if (!el) return;
    const words = el.querySelectorAll<HTMLElement>("[data-w]");
    const ctx = gsap.context(() => {
      gsap.fromTo(
        words,
        { opacity: 0.12 },
        {
          opacity: 1,
          stagger: 0.5,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top 80%",
            end: "bottom 60%",
            scrub: true,
          },
        }
      );
    }, el);
    return () => ctx.revert();
  }, [reduce]);

  return (
    <section id="S3-problema" className="section-pad relative overflow-hidden">
      {/* Subtle background accent */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(55% 55% at 75% 30%, rgba(2,56,162,0.09), transparent 60%)," +
            "radial-gradient(40% 35% at 20% 80%, rgba(223,28,36,0.06), transparent 60%)",
        }}
      />

      {/* Large decorative quote mark */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-4 right-[5%] select-none font-display font-black leading-none text-white/[0.022]"
        style={{ fontSize: "clamp(12rem, 30vw, 22rem)" }}
      >
        "
      </div>

      <div className="container-drk relative">
        <p className="mb-6 text-[0.78rem] font-bold uppercase tracking-[0.2em] text-drako">
          Seamos honestos
        </p>

        <div ref={ref}>
          <p className="max-w-4xl font-display text-display-md font-black leading-[1.05] text-cloud [text-wrap:balance]">
            {WORDS.map((word, i) => (
              <span
                key={i}
                data-w
                className={word.em ? "text-drako" : undefined}
                style={reduce ? undefined : { opacity: 0.12 }}
              >
                {word.w}
                {i < WORDS.length - 1 ? " " : ""}
              </span>
            ))}
          </p>
        </div>

        <p className="mt-8 max-w-md text-lead text-muted">
          Por eso hacemos las cosas al revés.
        </p>
      </div>
    </section>
  );
}
