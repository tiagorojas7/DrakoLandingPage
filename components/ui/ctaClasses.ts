/* Clases compartidas del CTA T1 (verde WhatsApp) — reutilizadas por
   C-whatsapp-cta y por la entrada a tasación. Tratamiento premium:
   gradiente vertical + highlight interno + sombra ambiental verde. */

export const t1Base =
  "group relative inline-flex select-none items-center justify-center rounded-[--radius-pill] " +
  "bg-gradient-to-b from-[#33e072] to-wpp font-semibold text-wpp-ink will-change-transform " +
  "shadow-[inset_0_1px_0_rgba(255,255,255,0.3),0_10px_26px_-12px_rgba(37,211,102,0.55)] " +
  "transition duration-200 ease-[var(--ease-out)] " +
  "hover:-translate-y-0.5 hover:brightness-[1.03] hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_14px_34px_-10px_rgba(37,211,102,0.6)] " +
  "active:translate-y-0 active:scale-[0.97] motion-reduce:transition-none motion-reduce:hover:translate-y-0";

export const t1Size = {
  full: "pl-3 pr-6 py-2.5 text-[1.02rem] gap-2.5",
  compact: "pl-2 pr-4 py-2 text-[0.92rem] gap-2",
  block: "w-full pl-4 pr-6 py-3 text-lg gap-3",
} as const;
