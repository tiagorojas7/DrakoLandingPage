/* Clases compartidas del CTA T1 (verde WhatsApp) — reutilizadas por
   C-whatsapp-cta y por la entrada a tasación. Tratamiento premium:
   gradiente vertical + highlight interno + sombra ambiental verde.

   Glow: solo en :hover (halo difuminado vía box-shadow, sin pseudo-
   elementos ni JS) — inspirado en el "Glow Effect Button" de ibelick
   (21st.dev), pero implementado 100% en CSS/Tailwind porque este
   archivo es de clases puras (sin acceso a framer-motion). Deliberadamente
   NO pulsa en reposo: el cliente ya pidió bajar el "ruido" visual de los
   CTA verdes por su frecuencia de aparición, así que el brillo solo se
   activa al interactuar en vez de sumar otra animación permanente. */

export const t1Base =
  "group relative inline-flex select-none items-center justify-center rounded-[--radius-pill] " +
  "bg-gradient-to-b from-[#33e072] to-wpp font-semibold text-wpp-ink will-change-transform " +
  "shadow-[inset_0_1px_0_rgba(255,255,255,0.3),0_10px_26px_-12px_rgba(37,211,102,0.55)] " +
  "transition duration-200 ease-[var(--ease-out)] " +
  "hover:-translate-y-0.5 hover:brightness-[1.03] " +
  "hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_0_30px_6px_rgba(37,211,102,0.4),0_14px_34px_-10px_rgba(37,211,102,0.6)] " +
  "active:translate-y-0 active:scale-[0.97] motion-reduce:transition-none motion-reduce:hover:translate-y-0";

export const t1Size = {
  full: "pl-3 pr-6 py-2.5 text-[1.02rem] gap-2.5",
  compact: "pl-2 pr-4 py-2 text-[0.92rem] gap-2",
  block: "w-full pl-4 pr-6 py-3 text-lg gap-3",
} as const;

/* Tono rojo — mismo destino de WhatsApp (deep-link + analytics intactos en
   CtaWhatsApp.tsx), solo cambia la piel visual. Para CTAs de WhatsApp que
   no son el cierre dominante de toda la página — reduce cuánto verde se
   repite en el scroll sin tocar la lógica de conversión. */
export const t1BaseRed =
  "group relative inline-flex select-none items-center justify-center rounded-[--radius-pill] " +
  "bg-gradient-to-b from-drako-bright to-drako font-semibold text-white will-change-transform " +
  "shadow-[inset_0_1px_0_rgba(255,255,255,0.24),0_10px_26px_-12px_rgba(223,28,36,0.55)] " +
  "transition duration-200 ease-[var(--ease-out)] " +
  "hover:-translate-y-0.5 hover:brightness-[1.05] " +
  "hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.3),0_0_30px_6px_rgba(223,28,36,0.35),0_14px_34px_-10px_rgba(223,28,36,0.6)] " +
  "active:translate-y-0 active:scale-[0.97] motion-reduce:transition-none motion-reduce:hover:translate-y-0";
