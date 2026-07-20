import { MapPin } from "@phosphor-icons/react/dist/ssr";
import { BrandImage } from "@/components/media/BrandImage";
import { AnchorLink } from "@/components/ui/AnchorLink";
import { Reveal } from "@/components/motion/Reveal";
import { Isotipo } from "@/components/brand/Isotipo";
import { site } from "@/data/site";

/* ============================================================= */
/*  S4b-quienes-somos — Quiénes somos (design.md §S4b)           */
/*  Arquetipo B humano/cálido. Split foto real + texto ≤80 pal.   */
/*  NO re-lista los pilares de S4. 1 sola CTA ligera (T3).        */
/* ============================================================= */

export function QuienesSomos() {
  return (
    <section
      id="S4b-quienes-somos"
      className="section-pad relative overflow-hidden border-y border-border bg-surface"
    >
      {/* Watermark de marca — logo real grande y muy sutil de fondo */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
      >
        <Isotipo className="w-full max-w-[50rem] opacity-[0.06]" />
      </div>

      <div className="container-drk relative z-10 grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        {/* Foto real del equipo/local */}
        <Reveal>
          <BrandImage
            src="/quienes-somos.jpeg"
            alt="Equipo de Drako Automotores de chomba roja frente a la fachada del local"
            label="Foto del equipo + local"
            sublabel="El equipo de chomba roja frente al salón sobre Av. Eusebio Ayala"
            aspect="4 / 5"
            tone="red"
            rounded="rounded-[--radius-lg]"
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="ring-1 ring-border shadow-[var(--shadow-amb)]"
          />
        </Reveal>

        {/* Texto */}
        <Reveal delay={0.1}>
          <div className="max-w-xl">
            <h2 className="font-display text-display-md uppercase leading-none text-cloud">
              Somos Drako.
              <br />
              <span className="text-drako">Y sí, somos de verdad.</span>
            </h2>
            <p className="mt-5 text-lead leading-relaxed text-muted">
              Compramos y vendemos usados importados en Asunción. Los autos que ves son
              nuestros — no intermediamos ni trabajamos con consignación. Elegimos{" "}
              <span className="font-semibold text-cloud">«SOLO LO BUENO»</span>, te
              atendemos nosotros mismos y respondemos por cada auto. Estamos en Av.
              Eusebio Ayala: pasá a vernos cuando quieras.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <AnchorLink
                href="#S6-catalogo"
                className="inline-flex items-center gap-2 rounded-[--radius-pill] px-5 py-3 font-semibold text-cloud ring-1 ring-border-strong transition hover:bg-white/[0.04]"
              >
                Ver stock
              </AnchorLink>
              <span className="inline-flex items-center gap-1.5 text-caption text-muted">
                <MapPin size={18} weight="fill" className="text-drako" />
                Av. Eusebio Ayala, Asunción
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
