"use client";

import { useState } from "react";
import { CheckCircle } from "@phosphor-icons/react/dist/ssr";
import { motion, useReducedMotion } from "motion/react";
import { Isotipo } from "@/components/brand/Isotipo";
import { CtaWhatsApp } from "@/components/ui/CtaWhatsApp";
import { Label, FieldError, inputBase } from "@/components/ui/form";
import { analytics } from "@/lib/analytics";
import { cn } from "@/lib/cn";

/* ============================================================= */
/*  S13-cta-final — Cierre de página (design.md §S13)             */
/*  Heading cinético + T1 dominante + form fallback subordinado.  */
/* ============================================================= */

const INTERESES = [
  "Un modelo específico",
  "Elegir por presupuesto",
  "Entregar mi usado",
  "Ver financiación",
];

const EASE = [0.23, 1, 0.32, 1] as const;

export function CtaFinal() {
  const [nombre,   setNombre]   = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [interes,  setInteres]  = useState("");
  const [errors,   setErrors]   = useState<{ nombre?: string; whatsapp?: string }>({});
  const [sent,     setSent]     = useState(false);
  const reduce = useReducedMotion();

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: typeof errors = {};
    if (!nombre.trim()) next.nombre = "Poné tu nombre";
    if (whatsapp.replace(/\D/g, "").length < 6) next.whatsapp = "Poné tu número de WhatsApp";
    setErrors(next);
    if (Object.keys(next).length) return;
    analytics.leadFormSubmit(interes || undefined);
    setSent(true);
  };

  return (
    <section
      id="S13-cta-final"
      className="relative overflow-hidden py-32 text-center"
    >
      {/* Layered background */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(70% 60% at 50% 25%, rgba(223,28,36,0.18), transparent 60%)," +
            "radial-gradient(40% 45% at 20% 80%, rgba(2,56,162,0.12), transparent 60%)," +
            "linear-gradient(to bottom, #0f0d0e, #171213 50%, #0f0d0e)",
        }}
      />

      {/* Isotipo real de marca como remate — cierre de página (bookend con el footer). */}
      {/* Agrandado y corrido hacia arriba (cerca del heading/CTA, sin fondo sólido)   */}
      {/* para que asome alrededor del form fallback (max-w-md) en vez de quedar       */}
      {/* tapado exactamente detrás de él.                                             */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 flex items-start justify-center overflow-hidden pt-6 sm:pt-2"
      >
        <Isotipo className="w-[54rem] max-w-[92vw] opacity-[0.09]" />
      </div>

      {/* Flag rule top */}
      <div className="flag-rule absolute inset-x-0 top-0 z-10 opacity-50" aria-hidden />

      <div className="container-drk relative z-10">
        {/* Heading */}
        <motion.div
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -80px 0px" }}
          transition={{ duration: 0.8, ease: EASE }}
        >
          <h2 className="mx-auto max-w-3xl font-display text-display-lg font-extrabold uppercase leading-[0.92] text-cloud">
            ¿Todavía no{" "}
            <br className="hidden sm:block" />
            <span className="font-black text-drako">te decidís?</span>
          </h2>
          <p className="mx-auto mt-5 max-w-lg text-lead text-muted">
            El auto que buscás no va a esperar. Escribinos ahora y cerralo hoy.
          </p>
        </motion.div>

        {/* T1 CTA — dominant */}
        <motion.div
          className="mt-10 flex justify-center"
          initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.12, ease: EASE }}
        >
          <CtaWhatsApp
            origen="final"
            variant="block"
            label="Ir directo al WhatsApp"
            withArrow
            className="max-w-sm"
          />
        </motion.div>

        {/* Form fallback — subordinado */}
        <motion.div
          className="mx-auto mt-14 max-w-md"
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, delay: 0.22, ease: EASE }}
        >
          <div className="rounded-[--radius-lg] bg-surface/60 p-6 text-left ring-1 ring-border backdrop-blur-md">
            {sent ? (
              <div className="flex flex-col items-center gap-3 py-6 text-center">
                <CheckCircle size={44} weight="fill" className="text-wpp" />
                <p className="text-xl font-semibold text-cloud">
                  ¡Listo, {nombre.split(" ")[0]}! Te escribimos al toque.
                </p>
                <p className="text-caption text-muted">
                  Guardamos tu WhatsApp y te contactamos nosotros. Sin compromiso.
                </p>
              </div>
            ) : (
              <>
                <p className="text-[0.85rem] font-medium text-muted">
                  ¿Preferís que te escribamos nosotros? Dejanos tu WhatsApp.
                </p>
                <form onSubmit={submit} noValidate className="mt-5 flex flex-col gap-4">
                  <div>
                    <Label htmlFor="lead-nombre">Nombre</Label>
                    <input
                      id="lead-nombre"
                      className={cn(inputBase, errors.nombre && "ring-drako")}
                      placeholder="Cómo te llamás"
                      value={nombre}
                      onChange={(e) => setNombre(e.target.value)}
                    />
                    <FieldError>{errors.nombre}</FieldError>
                  </div>
                  <div>
                    <Label htmlFor="lead-wpp">WhatsApp</Label>
                    <input
                      id="lead-wpp"
                      inputMode="tel"
                      className={cn(inputBase, errors.whatsapp && "ring-drako")}
                      placeholder="09xx xxx xxx"
                      value={whatsapp}
                      onChange={(e) => setWhatsapp(e.target.value)}
                    />
                    <FieldError>{errors.whatsapp}</FieldError>
                  </div>
                  <div>
                    <Label htmlFor="lead-interes">¿Qué buscás?</Label>
                    <select
                      id="lead-interes"
                      className={cn(inputBase, "cursor-pointer")}
                      value={interes}
                      onChange={(e) => setInteres(e.target.value)}
                    >
                      <option value="">Elegí una opción (opcional)</option>
                      {INTERESES.map((i) => (
                        <option key={i}>{i}</option>
                      ))}
                    </select>
                  </div>
                  <button
                    type="submit"
                    className={cn(
                      "mt-1 w-full rounded-[--radius-pill] px-6 py-3.5",
                      "bg-elevated-2 font-semibold text-cloud",
                      "ring-1 ring-border-strong shadow-[var(--hi-top)]",
                      "transition hover:bg-[#463b3c] active:scale-[0.98]"
                    )}
                  >
                    Que me escriban
                  </button>
                </form>
              </>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
