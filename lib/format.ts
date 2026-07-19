import type { Caja, Combustible } from "@/lib/types";

/* ============================================================= */
/*  Formateo — guaraníes con separador es-PY (punto de miles).    */
/* ============================================================= */

const gs = new Intl.NumberFormat("es-PY", { maximumFractionDigits: 0 });

/** 62900000 → "Gs 62.900.000" */
export function formatGs(n: number): string {
  return `Gs ${gs.format(n)}`;
}

/** precioDesde null → "Consultar"; si no → "Desde Gs X" (PRD §11). */
export function precioLabel(precioDesde: number | null): string {
  return precioDesde == null ? "Consultar" : `Desde ${formatGs(precioDesde)}`;
}

/** Versión corta para cards densas: "Gs X" o "Consultar". */
export function precioCorto(precioDesde: number | null): string {
  return precioDesde == null ? "Consultar" : formatGs(precioDesde);
}

/** 96000 → "96.000 km"; null → "s/d" */
export function formatKm(km: number | null): string {
  return km == null ? "s/d" : `${gs.format(km)} km`;
}

const CAJA_LABEL: Record<Caja, string> = {
  automatica: "Automática",
  manual: "Manual",
};
export const cajaLabel = (c: Caja) => CAJA_LABEL[c];

const COMBUSTIBLE_LABEL: Record<Combustible, string> = {
  nafta: "Nafta",
  diesel: "Diésel",
  hibrido: "Híbrido",
};
export const combustibleLabel = (c: Combustible) => COMBUSTIBLE_LABEL[c];
