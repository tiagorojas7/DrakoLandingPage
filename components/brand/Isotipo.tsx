import { useId } from "react";
import { cn } from "@/lib/cn";

/* ============================================================= */
/*  Isotipo Drako Automotores                                     */
/*  Cabeza de dragón en perfil formando una "D", sobre franjas    */
/*  tricolor (rojo-blanco-azul PY). Recreación vectorial cuidada  */
/*  a partir del isotipo real de marca (public/brand/isotipo-*).  */
/* ============================================================= */

const D_SHAPE =
  "M30,44 L146,44 C168,44 186,54 186,74 L186,112 C186,132 168,142 146,142 L30,142 Z";

const DRAGON_HEAD =
  "M62,36 C68,40 72,46 74,53 C84,50 94,52 103,57 C118,65 132,76 143,90 " +
  "C147,94 148,99 145,104 C140,110 132,112 125,109 C122,116 117,122 110,126 " +
  "C104,129 97,129 92,125 C89,128 85,130 81,129 C83,122 84,115 82,108 " +
  "C74,112 65,111 58,106 C49,111 39,112 30,108 C36,100 41,92 44,83 " +
  "C37,82 30,79 25,74 C33,68 43,65 53,66 C51,59 52,52 56,46 C58,42 60,39 62,36 Z";

const TAIL_HOOK =
  "M30,108 C24,116 19,124 18,134 C18,139 21,142 26,142 L46,142 " +
  "C40,138 36,131 35,123 C34,117 32,112 30,108 Z";

const MANE_STROKES = [
  "M46,90 C36,93 27,98 19,105",
  "M51,101 C40,104 30,110 21,118",
  "M56,112 C44,116 33,122 24,131",
];

export function Isotipo({
  className,
  withBadge = false,
  title = "Drako Automotores",
}: {
  className?: string;
  withBadge?: boolean;
  title?: string;
}) {
  const clipId = useId();

  return (
    <svg
      viewBox="0 0 200 200"
      className={cn(className)}
      role="img"
      aria-label={title}
    >
      <title>{title}</title>
      <defs>
        <clipPath id={clipId}>
          <path d={D_SHAPE} />
        </clipPath>
      </defs>

      {withBadge && <rect x="0" y="0" width="200" height="200" rx="38" fill="#1F1B1C" />}

      {/* Franjas bandera clipeadas a la silueta de la D */}
      <g clipPath={`url(#${clipId})`}>
        <rect x="20" y="44" width="172" height="33" fill="#DF1C24" />
        <rect x="20" y="77" width="172" height="32" fill="#EFEFEF" />
        <rect x="20" y="109" width="172" height="33" fill="#0238A2" />
      </g>

      {/* Cabeza de dragón en perfil */}
      <path fill="#1F1B1C" d={DRAGON_HEAD} />
      <path fill="#1F1B1C" d={TAIL_HOOK} />

      {/* Colmillo + ojo */}
      <path fill="#EFEFEF" d="M118,109 L128,106 L123,120 L114,116 Z" />
      <path fill="#EFEFEF" d="M96,80 L107,76 L104,89 L93,87 Z" />

      {/* Melena / capas de viento */}
      {MANE_STROKES.map((d) => (
        <path key={d} fill="none" stroke="#EFEFEF" strokeWidth={4.4} strokeLinecap="round" d={d} />
      ))}
    </svg>
  );
}
