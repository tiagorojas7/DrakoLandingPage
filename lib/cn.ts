import { twMerge } from "tailwind-merge";

/* Antes era un join() sin dedup: dos clases de la misma propiedad CSS
   (ej. "inline-flex" de un componente base + "hidden" de un className
   override) convivían en el string final, y el ganador quedaba librado
   al orden interno del stylesheet generado por Tailwind — no al orden en
   el JSX. Causó bugs reales dos veces (BrandImage position/background) y
   una tercera silenciosa (CtaWhatsApp "hidden" nunca ganaba contra el
   "inline-flex" de t1Base). twMerge resuelve el conflicto por propiedad
   CSS, dejando que la clase que aparece último en la llamada gane siempre. */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return twMerge(classes.filter(Boolean).join(" "));
}
