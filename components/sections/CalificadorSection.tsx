import { Car, HandCoins, Wallet } from "@phosphor-icons/react/dist/ssr";
import { OpenQualifier } from "@/components/qualifier/OpenQualifier";
import { Reveal } from "@/components/motion/Reveal";

/* ============================================================= */
/*  S7-calificador — versión sección compacta (design.md §S7)     */
/*  Arquetipo D. La presentación primaria es el modal/drawer;     */
/*  esta band invita a abrirlo y teasea los 3 pasos. [NÚCLEO]     */
/* ============================================================= */

const PASOS = [
  { icon: <Car size={18} weight="fill" />, label: "Qué buscás" },
  { icon: <HandCoins size={18} weight="fill" />, label: "Si entregás usado" },
  { icon: <Wallet size={18} weight="fill" />, label: "Cómo pagás" },
];

export function CalificadorSection() {
  return (
    <section id="S7-calificador" className="section-pad">
      <div className="container-drk">
        <Reveal>
          <div className="bezel mx-auto max-w-4xl">
            <div className="bezel-core relative overflow-hidden px-6 py-12 text-center sm:px-12">
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "radial-gradient(60% 80% at 50% 0%, rgba(223,28,36,0.10), transparent 60%)",
                }}
              />
              <div className="relative">
                <h2 className="font-display text-display-md uppercase leading-none text-cloud">
                  Hablá con ventaja
                </h2>
                <p className="mx-auto mt-4 max-w-xl text-lead leading-relaxed text-muted">
                  Contanos 3 cosas y te abrimos el WhatsApp con todo cargado. El
                  vendedor ya sabe qué querés antes de que escribas.
                </p>

                <div className="mt-8 flex flex-wrap justify-center gap-3">
                  {PASOS.map((p, i) => (
                    <span
                      key={p.label}
                      className="inline-flex items-center gap-2 rounded-[--radius-pill] bg-elevated px-4 py-2 text-caption font-medium text-cloud ring-1 ring-border"
                    >
                      <span className="text-drako">{p.icon}</span>
                      <span className="text-muted-2">{i + 1}.</span> {p.label}
                    </span>
                  ))}
                </div>

                <div className="mt-9 flex flex-col items-center gap-3">
                  <OpenQualifier label="Encontrá tu auto" size="lg" />
                  <p className="text-caption text-muted-2">
                    Sin compromiso. Te respondemos al toque.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
