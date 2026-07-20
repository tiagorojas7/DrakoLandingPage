"use client";

import { useEffect, useRef } from "react";
import { motion, useReducedMotion, type Variants } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  MagnifyingGlass,
  ChatCircleText,
  Handshake,
} from "@phosphor-icons/react/dist/ssr";
import { CtaWhatsApp } from "@/components/ui/CtaWhatsApp";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { Isotipo } from "@/components/brand/Isotipo";
import { cn } from "@/lib/cn";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

/* ============================================================= */
/*  S9-como-comprar — Proceso (design.md §S9)                    */
/*  Timeline con línea de progreso GSAP scrub + nodos con pulso.  */
/*  Cada paso suma un dato breve y un CTA propio. Paso 3 = verde. */
/*  Técnica de nodo/reveal inspirada en timelines de 21st.dev     */
/*  (manuarora700/typewriter-effect para el cierre tipeado y el   */
/*  patrón de "nodos que pulsan al activarse" de timelines con    */
/*  scroll reveal) — paleta y tipografía 100% tokens Drako.       */
/* ============================================================= */

const STEPS = [
  {
    n: "01",
    title: "Elegí tu auto del stock",
    body: "Mirá el catálogo curado. Todo lo que ves es real, verificado y disponible.",
    benefit: "Filtrás por precio, marca o cuota en segundos.",
    icon: MagnifyingGlass,
    green: false,
  },
  {
    n: "02",
    title: "Escribinos por WhatsApp",
    body: "Ya sabés cuál querés y cómo pagás. Negociás directo con el dueño, sin bots ni vueltas.",
    benefit: "Hablás con una persona real, no con un operador.",
    icon: ChatCircleText,
    green: false,
  },
  {
    n: "03",
    title: "Coordinás y lo llevás hoy",
    body: "Pasás por el salón sobre Eusebio Ayala, cerrás el trato y te vas manejando el tuyo.",
    benefit: "Coordinás el horario que más te acomode.",
    icon: Handshake,
    green: true,
  },
];

const EASE = [0.23, 1, 0.32, 1] as const;

/* Typewriter corto — técnica adaptada de "Typewriter Effect"       */
/* (@manuarora700, 21st.dev): reveal letra a letra por stagger de   */
/* Framer Motion + cursor parpadeante. Solo para frases cortas.     */
function TypewriterText({
  text,
  className,
  cursorClassName,
}: {
  text: string;
  className?: string;
  cursorClassName?: string;
}) {
  const reduce = useReducedMotion();
  const letters = Array.from(text);

  if (reduce) {
    return <span className={className}>{text}</span>;
  }

  const container: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.045, delayChildren: 0.15 } },
  };
  const letter: Variants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { duration: 0.01 } },
  };

  return (
    <span className="relative inline-block">
      <span className="sr-only">{text}</span>
      <motion.span
        aria-hidden
        className={cn("inline-flex flex-wrap", className)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.8 }}
        variants={container}
      >
        {letters.map((ch, i) => (
          <motion.span key={i} variants={letter} className="inline-block">
            {ch === " " ? " " : ch}
          </motion.span>
        ))}
        <motion.span
          initial={{ opacity: 1 }}
          animate={{ opacity: [1, 1, 0, 0] }}
          transition={{ duration: 0.9, repeat: Infinity, ease: "linear" }}
          className={cn("ml-0.5 inline-block w-[2px] translate-y-[0.1em] bg-current", cursorClassName)}
        >
          &nbsp;
        </motion.span>
      </motion.span>
    </span>
  );
}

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

      {/* Watermark de marca — logo real grande y muy sutil de fondo */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
      >
        <Isotipo className="w-full max-w-[50rem] opacity-[0.06]" />
      </div>

      <div className="container-drk relative z-10">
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
            {STEPS.map((s, i) => {
              const Icon = s.icon;
              return (
                <motion.li
                  key={s.n}
                  className="relative flex gap-7"
                  initial={reduce ? { opacity: 0 } : { opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.55, delay: i * 0.12, ease: EASE }}
                >
                  {/* Step number bubble */}
                  <div className="relative z-10 shrink-0">
                    {!reduce && (
                      <motion.span
                        aria-hidden
                        className={cn(
                          "absolute inset-0 rounded-full",
                          s.green ? "bg-wpp/50" : "bg-drako/50"
                        )}
                        initial={{ opacity: 0.55, scale: 1 }}
                        whileInView={{ opacity: 0, scale: 1.7 }}
                        viewport={{ once: true, amount: 0.8 }}
                        transition={{ duration: 1.2, delay: i * 0.12 + 0.15, ease: EASE }}
                      />
                    )}
                    <div
                      className={cn(
                        "relative grid h-14 w-14 place-items-center rounded-full font-display text-xl font-black ring-2 transition-shadow",
                        s.green
                          ? "bg-wpp/10 text-wpp ring-wpp shadow-[0_0_24px_rgba(37,211,102,0.35)]"
                          : "bg-surface text-cloud ring-drako/70 shadow-[0_0_18px_rgba(223,28,36,0.22)]"
                      )}
                    >
                      {s.n}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="max-w-md pt-2">
                    <div className="flex items-center gap-2">
                      <Icon
                        size={18}
                        weight="bold"
                        aria-hidden
                        className={s.green ? "text-wpp" : "text-drako"}
                      />
                      <h3
                        className={cn(
                          "font-display text-[1.45rem] font-bold uppercase leading-tight",
                          s.green ? "text-wpp" : "text-cloud"
                        )}
                      >
                        {s.title}
                      </h3>
                    </div>
                    <p className="mt-2 leading-relaxed text-muted">{s.body}</p>
                    <p
                      className={cn(
                        "mt-2 text-sm font-semibold",
                        s.green ? "text-wpp/90" : "text-muted-2"
                      )}
                    >
                      {s.benefit}
                    </p>

                    {/* CTA por paso */}
                    {i === 0 && (
                      <Button
                        href="#S6-catalogo"
                        variant="t3"
                        size="sm"
                        withArrow
                        className="mt-4 !px-0"
                      >
                        Ver stock disponible
                      </Button>
                    )}
                    {i === 1 && (
                      <p className="mt-4 text-sm font-semibold uppercase tracking-wide text-drako">
                        Directo, sin vueltas.
                      </p>
                    )}
                    {i === 2 && (
                      <CtaWhatsApp
                        origen="directo"
                        label="Escribinos y coordinamos"
                        variant="compact"
                        tone="red"
                        withArrow
                        className="mt-5"
                      />
                    )}
                  </div>
                </motion.li>
              );
            })}
          </ol>
        </div>

        <Reveal className="mt-12" delay={0.1}>
          <TypewriterText
            text="Así de fácil."
            className="font-display text-2xl font-extrabold uppercase text-cloud"
            cursorClassName="bg-drako"
          />
        </Reveal>
      </div>
    </section>
  );
}
