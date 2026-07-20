import Image from "next/image";
import { cn } from "@/lib/cn";

/* ============================================================= */
/*  Isotipo Drako Automotores — logo real de marca (public/logo.jpg,  */
/*  provisto por el cliente). El isotipo ya trae su propio fondo      */
/*  negro redondeado "badge" horneado en la imagen — no hace falta    */
/*  agregar uno por CSS. Reemplaza el placeholder "D + franjas"       */
/*  hecho a mano que se usó mientras no había fuente de buena         */
/*  resolución (ver historial: public/brand/isotipo-source.jpg).      */
/* ============================================================= */

export function Isotipo({
  className,
  title = "Drako Automotores",
}: {
  className?: string;
  title?: string;
  /** @deprecated el logo real ya incluye su propio fondo — no-op, se mantiene por compatibilidad. */
  withBadge?: boolean;
}) {
  return (
    <span className={cn("relative inline-block aspect-square", className)}>
      <Image src="/logo.jpg" alt={title} fill sizes="200px" className="object-contain" />
    </span>
  );
}
