import { QualifierProvider } from "@/components/qualifier/QualifierProvider";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { JsonLd } from "@/components/seo/JsonLd";

import { Nav } from "@/components/sections/Nav";
import { Hero } from "@/components/sections/Hero";
import { Confianza } from "@/components/sections/Confianza";
import { Problema } from "@/components/sections/Problema";
import { Solucion } from "@/components/sections/Solucion";
import { QuienesSomos } from "@/components/sections/QuienesSomos";
import { ComoComprar } from "@/components/sections/ComoComprar";
import { Showcase } from "@/components/sections/Showcase";
import { Catalogo } from "@/components/sections/Catalogo";
import { CalificadorSection } from "@/components/sections/CalificadorSection";
import { Entregas } from "@/components/sections/Entregas";
import { Financiacion } from "@/components/sections/Financiacion";
import { Tasacion } from "@/components/sections/Tasacion";
import { FaqSection } from "@/components/sections/FaqSection";
import { CtaFinal } from "@/components/sections/CtaFinal";
import { Footer } from "@/components/sections/Footer";

import { WhatsappFloat } from "@/components/global/WhatsappFloat";
import { StickyCta } from "@/components/global/StickyCta";
import { ScrollDepth } from "@/components/global/ScrollDepth";

/* ============================================================= */
/*  Página única, long-scroll, mobile-first.                     */
/*  Orden de RENDER (design.md §9 / PRD §15.6):                   */
/*  S0 → S1 → S2 → S3 → S4 → S4b → S9 → S5 → S6 → S7 → S10 →      */
/*  S11 → S8 → S12 → S13 → S14                                    */
/* ============================================================= */

export default function Home() {
  return (
    <QualifierProvider>
      <SmoothScroll>
        <span id="top" aria-hidden />
        <Nav />
        <main className="relative overflow-x-hidden">
          <Hero />
          <Confianza />
          <Problema />
          <Solucion />
          <QuienesSomos />
          <ComoComprar />
          <Showcase />
          <Catalogo />
          <CalificadorSection />
          <Entregas />
          <Financiacion />
          <Tasacion />
          <FaqSection />
          <CtaFinal />
        </main>
        <Footer />

        <WhatsappFloat />
        <StickyCta />
        <ScrollDepth />
      </SmoothScroll>
      <JsonLd />
    </QualifierProvider>
  );
}
