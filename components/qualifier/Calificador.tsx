"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle,
  X,
} from "@phosphor-icons/react/dist/ssr";
import { Button } from "@/components/ui/Button";
import { CtaWhatsApp } from "@/components/ui/CtaWhatsApp";
import { Label, Pill, PillGroup, inputBase } from "@/components/ui/form";
import { analytics } from "@/lib/analytics";
import { buildMensaje } from "@/lib/whatsapp";
import { cn } from "@/lib/cn";
import type { FormaPago, LeadCalificado } from "@/lib/types";

/* ============================================================= */
/*  C-calificador — wizard de calificación (design.md §S7)        */
/*  Modal/drawer, 1 columna, progreso, divulgación progresiva     */
/*  del usado. Modo "tasacion" arranca enfocado en el usado.      */
/*  Máx 3 preguntas; ningún dato personal obligatorio; salida     */
/*  directa a WhatsApp en cualquier paso.                         */
/* ============================================================= */

const BUDGETS: { label: string; range: [number, number] }[] = [
  { label: "Hasta Gs 55 M", range: [0, 55_000_000] },
  { label: "Gs 55 – 70 M", range: [55_000_000, 70_000_000] },
  { label: "Gs 70 – 85 M", range: [70_000_000, 85_000_000] },
  { label: "Más de Gs 85 M", range: [85_000_000, 250_000_000] },
];

export function Calificador({
  onClose,
  prefill,
  focus = "auto",
}: {
  onClose: () => void;
  prefill?: Partial<LeadCalificado>;
  focus?: "auto" | "usado";
}) {
  const reduce = useReducedMotion();
  const modo = focus === "usado" ? "tasacion" : "calificador";
  const steps = modo === "tasacion" ? (["usado"] as const) : (["auto", "usado", "pago"] as const);

  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [useBudget, setUseBudget] = useState(!prefill?.modelo);
  const [budgetIdx, setBudgetIdx] = useState<number | null>(null);
  const [tieneUsado, setTieneUsado] = useState<boolean | undefined>(
    modo === "tasacion" ? true : undefined
  );
  const [uMarca, setUMarca] = useState("");
  const [uModelo, setUModelo] = useState("");
  const [uAnio, setUAnio] = useState("");
  const [uKm, setUKm] = useState("");
  const [formaPago, setFormaPago] = useState<FormaPago | undefined>();

  // Esc cierra + bloquea scroll de fondo.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  const perfil: Partial<LeadCalificado> = useMemo(() => {
    const usadoObj =
      tieneUsado && (uMarca || uModelo || uAnio || uKm)
        ? {
          marca: uMarca || undefined,
          modelo: uModelo || undefined,
          anio: uAnio ? Number(uAnio) : undefined,
          km: uKm ? Number(uKm) : undefined,
        }
        : undefined;
    return {
      origen: modo === "tasacion" ? "tasacion" : "calificador",
      autoId: !useBudget ? prefill?.autoId : undefined,
      modelo: !useBudget ? prefill?.modelo : undefined,
      anio: !useBudget ? prefill?.anio : undefined,
      ref: !useBudget ? prefill?.ref : undefined,
      precioDesde: !useBudget ? prefill?.precioDesde : undefined,
      rangoPresupuesto:
        useBudget && budgetIdx != null ? BUDGETS[budgetIdx].range : undefined,
      tieneUsado,
      usado: usadoObj,
      formaPago,
    };
  }, [modo, useBudget, budgetIdx, tieneUsado, uMarca, uModelo, uAnio, uKm, formaPago, prefill]);

  const isLast = step === steps.length - 1;
  const current = steps[step];

  const back = () => {
    setDirection(-1);
    setStep((s) => Math.max(0, s - 1));
  };
  const next = () => {
    setDirection(1);
    setStep((s) => Math.min(steps.length - 1, s + 1));
  };

  const submit = () => {
    if (modo === "tasacion") analytics.tasacionSubmit(perfil);
    else analytics.calificadorSubmit(perfil);
    onClose();
  };

  const titulo =
    modo === "tasacion"
      ? "¿Cuánto vale tu usado?"
      : "Encontrá tu auto";
  const subtitulo =
    modo === "tasacion"
      ? "Pasanos los datos y te decimos cuánto te lo tomamos como parte de pago."
      : "3 datos rápidos y te llevamos directo al WhatsApp con todo cargado.";

  // Dirección-consciente (apple-design §7 Spatial consistency): avanzar entra
  // desde la derecha y sale por la izquierda; retroceder es el camino inverso,
  // así el paso siempre "vuelve por donde vino".
  const stepVariants = reduce
    ? { enter: { opacity: 0 }, center: { opacity: 1 }, exit: { opacity: 0 } }
    : {
      enter: (dir: 1 | -1) => ({ opacity: 0, x: dir * 24 }),
      center: { opacity: 1, x: 0 },
      exit: (dir: 1 | -1) => ({ opacity: 0, x: dir * -24 }),
    };

  return (
    <div className="fixed inset-0 z-[70] flex items-end justify-center sm:items-center">
      {/* Scrim */}
      <motion.button
        aria-label="Cerrar"
        onClick={onClose}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
        className="absolute inset-0 cursor-default bg-[var(--scrim)] backdrop-blur-sm"
      />

      {/* Panel */}
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label={titulo}
        initial={reduce ? { opacity: 0 } : { opacity: 0, y: 40, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={reduce ? { opacity: 0 } : { opacity: 0, y: 30, scale: 0.98 }}
        transition={{ duration: 0.42, ease: [0.32, 0.72, 0, 1] }}
        className="bezel relative z-10 w-full max-w-lg max-h-[92dvh] overflow-hidden sm:mb-0 rounded-b-none sm:rounded-[--radius-lg]"
      >
        <div className="bezel-core flex max-h-[92dvh] flex-col overflow-hidden !rounded-b-none sm:!rounded-[calc(var(--radius-lg)-6px)]">
          {/* Header */}
          <div className="flex items-start justify-between gap-4 px-6 pt-6">
            <div>
              <p className="eyebrow text-drako">
                {modo === "tasacion" ? "Tasá tu usado" : "Calificador"}
              </p>
              <h3 className="mt-1 font-display text-3xl text-cloud">{titulo}</h3>
              <p className="mt-1.5 max-w-sm text-caption text-muted">{subtitulo}</p>
            </div>
            <button
              onClick={onClose}
              aria-label="Cerrar"
              className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-muted ring-1 ring-border transition hover:bg-white/5 hover:text-cloud"
            >
              <X size={18} weight="bold" />
            </button>
          </div>

          {/* Progreso */}
          {steps.length > 1 && (
            <div className="mt-5 flex gap-1.5 px-6">
              {steps.map((s, i) => (
                <span
                  key={s}
                  className={cn(
                    "h-1 flex-1 rounded-full transition-colors duration-300",
                    i <= step ? "bg-drako" : "bg-white/10"
                  )}
                />
              ))}
            </div>
          )}

          {/* Body */}
          <div className="min-h-[210px] flex-1 overflow-y-auto px-6 py-6">
            <AnimatePresence mode="wait" initial={false} custom={direction}>
              <motion.div
                key={current}
                custom={direction}
                variants={stepVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.32, ease: [0.23, 1, 0.32, 1] }}
              >
                {current === "auto" && (
                  <div>
                    {!useBudget && prefill?.modelo ? (
                      <div>
                        <Label>Tu auto de interés</Label>
                        <div className="flex items-center gap-3 rounded-[--radius-sm] bg-elevated p-4 ring-1 ring-border shadow-[var(--hi-top)]">
                          <CheckCircle size={26} weight="fill" className="text-wpp" />
                          <div>
                            <p className="font-semibold text-cloud">
                              {prefill.modelo} {prefill.anio}
                            </p>
                            <p className="text-caption text-muted">
                              {prefill.ref ? `Ref. ${prefill.ref}` : "Del stock Drako"}
                            </p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => setUseBudget(true)}
                          className="mt-3 inline-flex items-center gap-1 text-caption text-muted underline-offset-4 hover:text-cloud hover:underline"
                        >
                          ¿Buscás otra cosa? Elegí por presupuesto
                          <ArrowRight size={14} weight="bold" aria-hidden />
                        </button>
                      </div>
                    ) : (
                      <div>
                        <Label>¿Cuál es tu presupuesto?</Label>
                        <div className="grid grid-cols-2 gap-3">
                          {BUDGETS.map((b, i) => (
                            <Pill
                              key={b.label}
                              active={budgetIdx === i}
                              onClick={() => setBudgetIdx(i)}
                            >
                              {b.label}
                            </Pill>
                          ))}
                        </div>
                        {prefill?.modelo && (
                          <button
                            type="button"
                            onClick={() => setUseBudget(false)}
                            className="mt-3 inline-flex items-center gap-1 text-caption text-muted underline-offset-4 hover:text-cloud hover:underline"
                          >
                            <ArrowLeft size={14} weight="bold" aria-hidden />
                            Volver al {prefill.modelo}
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                )}

                {current === "usado" && (
                  <div>
                    {modo !== "tasacion" && (
                      <>
                        <Label>¿Tenés un usado para entregar como parte de pago?</Label>
                        <PillGroup className="mb-2">
                          <Pill active={tieneUsado === true} onClick={() => setTieneUsado(true)}>
                            Sí, tengo
                          </Pill>
                          <Pill
                            active={tieneUsado === false}
                            onClick={() => setTieneUsado(false)}
                          >
                            No
                          </Pill>
                        </PillGroup>
                      </>
                    )}

                    {/* Divulgación progresiva */}
                    <AnimatePresence initial={false}>
                      {tieneUsado && (
                        <motion.div
                          initial={reduce ? { opacity: 0 } : { opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={reduce ? { opacity: 0 } : { opacity: 0, height: 0 }}
                          transition={{ duration: 0.35, ease: [0.32, 0.72, 0, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="grid grid-cols-2 gap-3 pt-2">
                            <div className="col-span-1">
                              <Label htmlFor="u-marca">Marca</Label>
                              <input
                                id="u-marca"
                                className={inputBase}
                                placeholder="Ej. Toyota"
                                value={uMarca}
                                onChange={(e) => setUMarca(e.target.value)}
                              />
                            </div>
                            <div className="col-span-1">
                              <Label htmlFor="u-modelo">Modelo</Label>
                              <input
                                id="u-modelo"
                                className={inputBase}
                                placeholder="Ej. Vitz"
                                value={uModelo}
                                onChange={(e) => setUModelo(e.target.value)}
                              />
                            </div>
                            <div className="col-span-1">
                              <Label htmlFor="u-anio">Año</Label>
                              <input
                                id="u-anio"
                                inputMode="numeric"
                                className={inputBase}
                                placeholder="Ej. 2012"
                                value={uAnio}
                                onChange={(e) => setUAnio(e.target.value.replace(/\D/g, ""))}
                              />
                            </div>
                            <div className="col-span-1">
                              <Label htmlFor="u-km">Kilómetros (aprox.)</Label>
                              <input
                                id="u-km"
                                inputMode="numeric"
                                className={inputBase}
                                placeholder="Ej. 90000"
                                value={uKm}
                                onChange={(e) => setUKm(e.target.value.replace(/\D/g, ""))}
                              />
                            </div>
                          </div>
                          <p className="mt-2 text-[0.82rem] text-muted-2">
                            Ningún dato es obligatorio — con lo que tengas alcanza.
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                )}

                {current === "pago" && (
                  <div>
                    <Label>¿Cómo pensás pagar?</Label>
                    <PillGroup>
                      <Pill
                        active={formaPago === "contado"}
                        onClick={() => setFormaPago("contado")}
                      >
                        Contado
                      </Pill>
                      <Pill
                        active={formaPago === "financiado"}
                        onClick={() => setFormaPago("financiado")}
                      >
                        Financiado
                      </Pill>
                    </PillGroup>
                    {formaPago === "contado" && (
                      <p className="mt-3 text-caption text-wpp">
                        Al contado te hacemos el mejor precio.
                      </p>
                    )}

                    {/* Preview del mensaje que le llega a Drako */}
                    <div className="mt-5 rounded-[--radius-sm] bg-carbon/60 p-4 ring-1 ring-border">
                      <p className="eyebrow mb-2 text-muted-2">Esto le llega a Drako</p>
                      <p className="whitespace-pre-line text-caption text-muted">
                        {buildMensaje(perfil)}
                      </p>
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Footer */}
          <div className="border-t border-border px-6 py-4">
            <div className="flex items-center gap-3">
              {step > 0 && (
                <Button variant="t3" onClick={back} className="!px-2">
                  <ArrowLeft size={18} weight="bold" aria-hidden />
                  <span className="ml-1">Atrás</span>
                </Button>
              )}
              <div className="ml-auto flex items-center gap-3">
                {!isLast ? (
                  <Button variant="t2-red" onClick={next} withArrow>
                    Siguiente
                  </Button>
                ) : (
                  <CtaWhatsApp
                    origen={modo === "tasacion" ? "tasacion" : "calificador"}
                    perfil={perfil}
                    label={
                      modo === "tasacion" ? "Quiero mi tasación" : "Hablar con mis datos"
                    }
                    onActivate={submit}
                    withArrow
                  />
                )}
              </div>
            </div>
            <div className="mt-3 flex items-center justify-between gap-3">
              <p className="text-[0.82rem] text-muted-2">
                Sin compromiso. Te respondemos al toque.
              </p>
              {!isLast && (
                <CtaWhatsApp
                  origen={modo === "tasacion" ? "tasacion" : "calificador"}
                  perfil={perfil}
                  variant="compact"
                  label="Escribir directo"
                  withArrow
                  onActivate={onClose}
                  className="!bg-transparent !text-muted !shadow-none hover:!text-cloud hover:!shadow-none !px-0 hover:!translate-y-0"
                />
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
