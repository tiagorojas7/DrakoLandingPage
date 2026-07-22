import { extendTailwindMerge } from "tailwind-merge";

/* Antes era un join() sin dedup: dos clases de la misma propiedad CSS
   (ej. "inline-flex" de un componente base + "hidden" de un className
   override) convivían en el string final, y el ganador quedaba librado
   al orden interno del stylesheet generado por Tailwind — no al orden en
   el JSX. Causó bugs reales dos veces (BrandImage position/background) y
   una tercera silenciosa (CtaWhatsApp "hidden" nunca ganaba contra el
   "inline-flex" de t1Base). twMerge resuelve el conflicto por propiedad
   CSS, dejando que la clase que aparece último en la llamada gane siempre.

   Los tamaños de fuente custom del tema (@theme --text-* en globals.css:
   eyebrow/caption/lead/display-sm/md/lg/xl) no están en la lista default
   de twMerge, así que sin este extend "text-display-xl" y "text-cloud"
   se confundían como si compitieran por lo mismo (el prefijo "text-" es
   ambiguo: puede ser tamaño o color) y twMerge se quedaba con el último,
   descartando el tamaño silenciosamente (título del hero encogido). */
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: ["eyebrow", "caption", "lead", "display-sm", "display-md", "display-lg", "display-xl"],
    },
  },
});

export function cn(...classes: Array<string | false | null | undefined>): string {
  return twMerge(classes.filter(Boolean).join(" "));
}
