"use client";

import {
  FacebookLogo,
  Heart,
  InstagramLogo,
  SealCheck,
  TiktokLogo,
} from "@phosphor-icons/react/dist/ssr";
import { motion, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Isotipo } from "@/components/brand/Isotipo";
import { site } from "@/data/site";
import { cn } from "@/lib/cn";

/* ============================================================= */
/*  S2-confianza — Prueba social (design.md §S2)                  */
/*  Números grandes animados + slogan Drako. Arquetipo C.         */
/* ============================================================= */

const s = site.stats;

const METRICS = [
  { icon: <TiktokLogo size={22} weight="fill" />, value: s.tiktokFollowers,   label: "seguidores TikTok",  color: "text-cloud",  ring: "ring-border/60",  bg: "bg-white/[0.02]" },
  { icon: <Heart       size={22} weight="fill" />, value: s.tiktokLikes,       label: "me gusta",           color: "text-drako-bright", ring: "ring-drako/20",   bg: "bg-drako/[0.05]" },
  { icon: <FacebookLogo size={22} weight="fill" />, value: s.facebookFollowers, label: "en Facebook",        color: "text-cloud",  ring: "ring-border/60",  bg: "bg-white/[0.02]" },
  { icon: <InstagramLogo size={22} weight="fill" />, value: s.instagramFollowers, label: "en Instagram",    color: "text-cloud",  ring: "ring-border/60",  bg: "bg-white/[0.02]" },
];

/* Animated count-up */
function Counter({ target, prefix = "" }: { target: number; prefix?: string }) {
  const ref   = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -50px 0px" });
  const reduce = useReducedMotion();
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView || reduce) { setVal(target); return; }
    let start = performance.now();
    const dur = 1600;
    const raf = (now: number) => {
      const t = Math.min((now - start) / dur, 1);
      const ease = 1 - Math.pow(1 - t, 4);
      setVal(Math.round(ease * target));
      if (t < 1) requestAnimationFrame(raf);
      else setVal(target);
    };
    requestAnimationFrame(raf);
  }, [inView, target, reduce]);

  const display = val >= 1000 ? `${(val / 1000).toFixed(val % 1000 === 0 ? 0 : 1)}K` : val.toString();

  return (
    <span ref={ref} className="tnum tabular-nums">
      {prefix}{display}
    </span>
  );
}

export function Confianza() {
  const reduce = useReducedMotion();
  return (
    <section
      id="S2-confianza"
      aria-label="Prueba social"
      className="relative overflow-hidden border-y border-border bg-surface"
    >
      {/* Background glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(55% 80% at 50% 110%, rgba(223,28,36,0.10), transparent 65%)," +
            "radial-gradient(40% 50% at 0% 50%, rgba(2,56,162,0.06), transparent 60%)",
        }}
      />

      {/* Isotipo tenue como marca de agua — refuerza identidad sin competir con las cifras */}
      <div aria-hidden className="pointer-events-none absolute -right-10 top-1/2 hidden -translate-y-1/2 md:block">
        <Isotipo className="w-64 opacity-[0.05] lg:w-80" />
      </div>

      <div className="container-drk relative py-14 md:py-16 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,20rem)_1fr] lg:items-center lg:gap-16">

          {/* Slogan */}
          <motion.div
            initial={reduce ? { opacity: 0 } : { opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
          >
            <p className="eyebrow text-muted">La comunidad Drako</p>
            <p className="mt-3 font-display text-[2.8rem] leading-[0.92] font-black uppercase">
              <span className="bg-gradient-to-br from-drako via-drako-bright to-[#ff7a80] bg-clip-text text-transparent">
                «SOLO<br />LO BUENO»
              </span>
            </p>
            <p className="mt-4 max-w-[16rem] text-caption leading-relaxed text-muted">
              Miles ya nos siguen y compraron con nosotros.
            </p>
          </motion.div>

          {/* Metrics grid */}
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {METRICS.map((m, i) => (
              <motion.div
                key={m.label}
                initial={reduce ? { opacity: 0 } : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: i * 0.08, ease: [0.23, 1, 0.32, 1] }}
                whileHover={reduce ? undefined : { y: -4, transition: { type: "spring", stiffness: 340, damping: 24 } }}
                className={cn(
                  "flex flex-col gap-2 rounded-[--radius-md] p-4 ring-1 transition-colors duration-300",
                  "hover:bg-white/[0.04] hover:ring-border-strong",
                  m.ring, m.bg
                )}
              >
                <span className={cn(m.color, "opacity-80")}>{m.icon}</span>
                <p className={cn("font-display text-[2rem] font-black leading-none", m.color)}>
                  <Counter target={m.value} prefix="+" />
                </p>
                <p className="text-[0.78rem] font-medium leading-snug text-muted">{m.label}</p>
              </motion.div>
            ))}

            {/* Highlighted — autos entregados */}
            <motion.div
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0.34, ease: [0.23, 1, 0.32, 1] }}
              whileHover={reduce ? undefined : { y: -4, transition: { type: "spring", stiffness: 340, damping: 24 } }}
              className={cn(
                "col-span-2 flex flex-col gap-2 rounded-[--radius-md] sm:col-span-1",
                "bg-wpp/[0.07] p-4 ring-1 ring-wpp/25 transition-colors duration-300 hover:bg-wpp/[0.11] hover:ring-wpp/40"
              )}
            >
              <span className="text-wpp">
                <SealCheck size={22} weight="fill" />
              </span>
              <p className="font-display text-[2rem] font-black leading-none text-wpp">
                <Counter target={s.entregas} prefix="+" />
              </p>
              <p className="text-[0.78rem] font-medium leading-snug text-wpp/80">
                autos entregados
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
