import { site } from "@/data/site";
import { formatGs } from "@/lib/format";
import type { LeadCalificado } from "@/lib/types";

/* ============================================================= */
/*  WhatsApp deep-link calificado (PRD §5)                        */
/*  https://wa.me/595985861006?text=<url-encoded>                 */
/*  - Plantilla parametrizada por perfil (voseo).                 */
/*  - Campos ausentes se omiten con degradación limpia            */
/*    (nunca "undefined" en el texto).                            */
/*  - El `origen` NO va en el texto: es sólo para analítica.      */
/* ============================================================= */

const BASE = `https://wa.me/${site.whatsapp.intl}`;

export function buildMensaje(perfil?: Partial<LeadCalificado>): string {
  const lineas: string[] = [];

  // 1) Auto de interés (sig-auto) o rango de presupuesto o genérico.
  if (perfil?.modelo) {
    let auto = `Me interesa el ${perfil.modelo}`;
    if (perfil.anio) auto += ` ${perfil.anio}`;
    const paren: string[] = [];
    if (perfil.ref) paren.push(`Ref. ${perfil.ref}`);
    if (perfil.precioDesde != null) paren.push(`desde ${formatGs(perfil.precioDesde)}`);
    if (paren.length) auto += ` (${paren.join(", ")})`;
    lineas.push(`${auto}.`);
  } else if (perfil?.rangoPresupuesto) {
    const [min, max] = perfil.rangoPresupuesto;
    lineas.push(`Busco un auto en el rango ${formatGs(min)} a ${formatGs(max)}.`);
  } else {
    lineas.push("Quiero info del stock.");
  }

  // 2) Pago (sig-pago) + usado (sig-usado) — degradación limpia.
  const señales: string[] = [];
  if (perfil?.formaPago) {
    señales.push(`Pago: ${perfil.formaPago}.`);
  }
  if (perfil?.tieneUsado === true) {
    const u = perfil.usado ?? {};
    const desc = [u.marca, u.modelo, u.anio].filter(Boolean).join(" ").trim();
    señales.push(
      desc
        ? `Entrego mi ${desc} como parte de pago.`
        : "Tengo un usado para entregar como parte de pago."
    );
  } else if (perfil?.tieneUsado === false) {
    señales.push("Sin usado para entregar.");
  }
  if (señales.length) lineas.push(señales.join(" "));

  // 3) Cierre.
  lineas.push("Vengo de la web 🚗");

  return lineas.join("\n");
}

export function buildWhatsappUrl(perfil?: Partial<LeadCalificado>): string {
  return `${BASE}?text=${encodeURIComponent(buildMensaje(perfil))}`;
}

/** URL directa genérica (nav / float / atajo del decidido). */
export function whatsappDirecto(): string {
  return buildWhatsappUrl({ origen: "directo" });
}
