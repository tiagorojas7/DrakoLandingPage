"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { InstagramLogo, FacebookLogo, TiktokLogo, ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { Isotipo } from "@/components/brand/Isotipo";
import { AnchorLink } from "@/components/ui/AnchorLink";
import { CtaWhatsApp } from "@/components/ui/CtaWhatsApp";
import { site } from "@/data/site";
import { cn } from "@/lib/cn";

/* ============================================================= */
/*  S0-nav — Full-width premium bar                               */
/*  Transparente sobre hero → oscura + hairline al scrollear.    */
/*  3-col grid: logo izq · links centrados · CTA der.            */
/* ============================================================= */

const LINKS = [
  { label: "Stock",        href: "#S6-catalogo"      },
  { label: "Cómo comprar", href: "#S9-como-comprar"  },
  { label: "Financiación", href: "#S11-financiacion" },
  { label: "FAQ",          href: "#S12-faq"           },
];

const SOCIALS = [
  { icon: <TiktokLogo    size={20} weight="fill" />, url: site.socials.tiktok.url,     name: "TikTok"    },
  { icon: <InstagramLogo size={20} weight="fill" />, url: site.socials.instagram.url,  name: "Instagram" },
  { icon: <FacebookLogo  size={20} weight="fill" />, url: site.socials.facebook.url,   name: "Facebook"  },
];

const EASE = [0.23, 1, 0.32, 1] as const;

function Wordmark() {
  return (
    <AnchorLink
      href="#top"
      aria-label="Drako Automotores — inicio"
      className="flex items-center gap-2.5 outline-none"
    >
      <Isotipo className="h-9 w-auto drop-shadow-[0_2px_6px_rgba(0,0,0,0.85)]" />
      <span className="flex flex-col leading-none">
        {/* Sombra propia (no solo font-black, que ya es el peso máximo): sin
            esto, el blanco puede perder definición sobre fondos claros de
            fotos reales (ej. la fachada del hero) cuando el nav está en su
            estado transparente, antes de scrollear. */}
        <span className="font-display text-[1.55rem] font-black uppercase leading-[0.88] tracking-wide text-cloud drop-shadow-[0_2px_5px_rgba(0,0,0,0.9)]">
          Drako
        </span>
        <span className="text-[0.56rem] font-bold uppercase tracking-[0.32em] text-drako drop-shadow-[0_1px_4px_rgba(0,0,0,0.9)]">
          Automotores
        </span>
      </span>
    </AnchorLink>
  );
}

export function Nav() {
  const reduce = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        setScrolled(window.scrollY > 24);
        ticking = false;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0",
        /* z-40 en reposo (token nav sticky, design.md §3.8). Al abrir el
           menú mobile subimos a z-60 (tier overlay/scrim) para que el
           overlay full-screen quede SIEMPRE por encima de G-whatsapp-float
           (z-40) y G-sticky-cta (z-45) — ambos son stacking contexts
           hermanos más abajo en el DOM y ganarían el empate en z-40. */
        menuOpen ? "z-[60]" : "z-40"
      )}
    >
      <div
        className={cn(
          /* z-10: la barra (logo + hamburguesa) es hermana del overlay
             mobile de abajo, ambos dentro del mismo <header>. Sin z-index
             explícito acá, "relative" con z-index:auto queda en el mismo
             nivel de stacking que el overlay ("fixed z-0") y el orden del
             DOM decide — el overlay, al venir después, pintaba ENCIMA de
             la barra y tapaba visualmente el botón de cerrar (X). */
          "relative z-10 w-full px-5 md:px-8 transition-all duration-500 ease-[var(--ease-out)]",
          scrolled
            ? "bg-[rgba(13,11,12,0.88)] backdrop-blur-xl border-b border-border/50 shadow-[0_8px_32px_-8px_rgba(0,0,0,0.5)]"
            : "bg-transparent border-b border-transparent"
        )}
      >
        {/* Hairline rojo inferior — solo al scroll */}
        <span
          aria-hidden
          className={cn(
            "pointer-events-none absolute inset-x-0 bottom-0 h-px",
            "bg-gradient-to-r from-transparent via-drako/50 to-transparent",
            "transition-opacity duration-500",
            scrolled ? "opacity-100" : "opacity-0"
          )}
        />

        {/* 3-col grid: logo · links · cta */}
        <nav
          className="grid h-[64px] grid-cols-[1fr_auto_1fr] items-center gap-4"
          aria-label="Navegación principal"
        >
          {/* Col 1 — logo. col-start explícito (no auto-placement): la col 2
              (links desktop) es display:none en mobile, y un item con
              display:none se saca ENTERO del auto-placement de grid — sin
              esto, los 2 items visibles (logo + cta/hamburguesa) caían en
              las columnas 1 y 2, dejando la 3ra (la de la derecha) vacía y
              la hamburguesa a mitad de camino en vez de pegada al borde. */}
          <div className="col-start-1">
            <Wordmark />
          </div>

          {/* Col 2 — desktop links (centrados) */}
          <ul className="col-start-2 hidden items-center gap-7 lg:flex" role="list">
            {LINKS.map((l) => (
              <li key={l.href}>
                <AnchorLink
                  href={l.href}
                  className="group relative text-[0.8rem] font-bold uppercase tracking-[0.12em] text-cloud/85 drop-shadow-[0_2px_5px_rgba(0,0,0,0.9)] transition-colors duration-200 hover:text-cloud"
                >
                  {l.label}
                  <span
                    className="absolute -bottom-1.5 left-0 h-[2px] w-full origin-left scale-x-0 rounded-full bg-drako transition-transform duration-300 ease-[var(--ease-out)] group-hover:scale-x-100"
                    aria-hidden
                  />
                </AnchorLink>
              </li>
            ))}
          </ul>

          {/* Col 3 — CTA + hamburger (derecha) */}
          <div className="col-start-3 flex items-center justify-end gap-2.5">
            <CtaWhatsApp
              origen="directo"
              variant="compact"
              label="Escribinos"
              className="hidden lg:inline-flex"
            />

            <button
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              className="grid h-11 w-11 place-items-center rounded-full text-cloud ring-1 ring-border transition hover:bg-white/5 lg:hidden"
            >
              <span className="relative block h-[18px] w-5">
                <span
                  className={cn(
                    "absolute left-0 block h-0.5 w-5 rounded-full bg-current transition-all duration-300",
                    menuOpen ? "top-2 rotate-45" : "top-0.5"
                  )}
                />
                <span
                  className={cn(
                    "absolute left-0 block h-0.5 w-5 rounded-full bg-current transition-all duration-300",
                    menuOpen ? "top-2 -rotate-45" : "top-[0.65rem]"
                  )}
                />
              </span>
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menú de navegación"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-0 flex flex-col justify-between overflow-y-auto bg-[rgba(8,6,7,0.97)] px-6 pb-10 pt-24 backdrop-blur-2xl lg:hidden"
          >
            <div className="flag-rule absolute inset-x-0 top-0" aria-hidden />

            <nav className="flex flex-col" aria-label="Menú móvil">
              {LINKS.map((l, i) => (
                <motion.div
                  key={l.href}
                  initial={reduce ? { opacity: 0 } : { opacity: 0, x: -28 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    delay: reduce ? 0 : 0.05 + i * 0.07,
                    ease: EASE,
                    duration: reduce ? 0.2 : 0.5,
                  }}
                >
                  <AnchorLink
                    href={l.href}
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center justify-between border-b border-border py-5 font-display text-[2.2rem] font-bold uppercase text-cloud transition-colors hover:text-drako"
                  >
                    {l.label}
                    <ArrowRight size={26} weight="bold" className="text-drako/60" aria-hidden />
                  </AnchorLink>
                </motion.div>
              ))}
            </nav>

            <div className="flex flex-col gap-6 pt-8">
              <div className="flex gap-3">
                {SOCIALS.map((s) => (
                  <a
                    key={s.name}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.name}
                    className="grid h-12 w-12 place-items-center rounded-full text-muted ring-1 ring-border transition hover:text-cloud"
                  >
                    {s.icon}
                  </a>
                ))}
              </div>
              <CtaWhatsApp
                origen="directo"
                variant="block"
                label="Escribinos por WhatsApp"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
