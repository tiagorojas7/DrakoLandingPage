"use client";

import { createContext, useCallback, useContext, useState } from "react";
import { AnimatePresence } from "motion/react";
import { Calificador } from "./Calificador";
import type { LeadCalificado } from "@/lib/types";

/* ============================================================= */
/*  QualifierProvider — abre el C-calificador desde cualquier     */
/*  lado (hero, cards, tasación). Monta el modal fresco cada vez  */
/*  (key) para estado limpio; AnimatePresence anima entrada/salida*/
/* ============================================================= */

type OpenOpts = {
  prefill?: Partial<LeadCalificado>;
  focus?: "auto" | "usado";
};

interface QualifierCtx {
  open: (opts?: OpenOpts) => void;
  close: () => void;
  isOpen: boolean;
}

const Ctx = createContext<QualifierCtx | null>(null);

export function useQualifier(): QualifierCtx {
  const c = useContext(Ctx);
  if (!c) throw new Error("useQualifier debe usarse dentro de <QualifierProvider>");
  return c;
}

export function QualifierProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<{
    open: boolean;
    prefill?: Partial<LeadCalificado>;
    focus: "auto" | "usado";
    key: number;
  }>({ open: false, focus: "auto", key: 0 });

  const open = useCallback((opts?: OpenOpts) => {
    setState((s) => ({
      open: true,
      prefill: opts?.prefill,
      focus: opts?.focus ?? "auto",
      key: s.key + 1,
    }));
  }, []);

  const close = useCallback(() => setState((s) => ({ ...s, open: false })), []);

  return (
    <Ctx.Provider value={{ open, close, isOpen: state.open }}>
      {children}
      <AnimatePresence>
        {state.open && (
          <Calificador
            key={state.key}
            onClose={close}
            prefill={state.prefill}
            focus={state.focus}
          />
        )}
      </AnimatePresence>
    </Ctx.Provider>
  );
}
