import type { LeadCalificado, WhatsAppOrigen } from "@/lib/types";

/* ============================================================= */
/*  Capa de analítica de calificación (PRD §8.4 · G-analytics)   */
/*  Empuja a dataLayer/gtag si existen; en dev loguea a consola.  */
/*  Swappable por GA4 / Meta Pixel / Segment sin tocar llamadas.  */
/* ============================================================= */

export type EventoAnalitica =
  | "EV-whatsapp-open"
  | "EV-calificador-submit"
  | "EV-tasacion-submit"
  | "EV-lead-form-submit"
  | "EV-faq-open"
  | "EV-scroll-depth";

type Payload = Record<string, unknown>;

export function track(evento: EventoAnalitica, payload: Payload = {}): void {
  if (typeof window === "undefined") return;
  const w = window as unknown as {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  };
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({ event: evento, ...payload });
  if (typeof w.gtag === "function") w.gtag("event", evento, payload);
  if (process.env.NODE_ENV !== "production") {
    // eslint-disable-next-line no-console
    console.debug("[analytics]", evento, payload);
  }
}

/** Señales presentes en un perfil (para calidad de lead, sin datos personales). */
function señales(perfil?: Partial<LeadCalificado>): string[] {
  if (!perfil) return [];
  const s: string[] = [];
  if (perfil.modelo || perfil.autoId) s.push("sig-auto");
  if (perfil.tieneUsado) s.push("sig-usado");
  if (perfil.formaPago) s.push("sig-pago");
  return s;
}

export const analytics = {
  whatsappOpen(origen: WhatsAppOrigen, perfil?: Partial<LeadCalificado>) {
    track("EV-whatsapp-open", { origen, señales: señales(perfil) });
  },
  calificadorSubmit(perfil: Partial<LeadCalificado>) {
    track("EV-calificador-submit", { señales: señales(perfil), formaPago: perfil.formaPago });
  },
  tasacionSubmit(perfil: Partial<LeadCalificado>) {
    track("EV-tasacion-submit", { tieneUsado: perfil.tieneUsado });
  },
  leadFormSubmit(interes?: string) {
    track("EV-lead-form-submit", { interes });
  },
  faqOpen(id: string) {
    track("EV-faq-open", { id });
  },
  scrollDepth(hito: 25 | 50 | 75 | 100) {
    track("EV-scroll-depth", { hito });
  },
};
