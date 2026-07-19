---
title: "Design System — Landing Page Drako Automotores"
cliente: "Drako Automotores"
tipo: "Design System Specification (para agente de implementación)"
version: "1.0"
fecha: "2026-07-17"
idioma_producto: "es-PY (voseo)"
consume:
  - "dmr-drako-automotores.md"     # marca, paleta, voz, FODA
  - "prd-drako-automotores.md"     # arquitectura, IDs, datos/eventos, auditoría §15
  - ".agents/skills/**"            # reglas de diseño/motion/imagen
direccion_visual: "Showroom premium — oscuro carbón cálido + display condensada pesada"
hero: "Híbrido — foto outcome (LCP) + shader WebGL ambiental (lazy)"
motivo_marca: "Firma controlada — dragón + bandera PY sutil, recurrente"
imagenes: "Fotos reales de Drako (el doc define slots + arte-dirección)"
stack: "Next.js App Router + TS · Tailwind · Motion (motion/react) · GSAP+ScrollTrigger · R3F+drei · Lenis"
---

# Design System — Drako Automotores

> **Qué es este documento.** La traducción visual/motion/componentes del PRD. El PRD define el *qué/por
> qué* (arquitectura, copy, datos, eventos); este doc define el *cómo se ve y cómo se mueve*. El agente
> de implementación construye leyendo **este doc + el PRD** en paralelo.
>
> **Regla de precedencia.** Marca (DMR) + conversión (PRD) mandan sobre la estética por defecto de las
> skills. Donde una skill choca con la marca (emojis, verde WhatsApp, voseo), se aplica la cláusula
> *override* de esa misma skill y se documenta acá.

---

## 0. Cómo leer este documento

### 0.1 Convenciones (heredadas del PRD, no re-litigar)
| Marcador | Significado |
|---|---|
| `> DISEÑO:` | Decisión visual resuelta en este doc (era delegada por el PRD). |
| `«...»` | **Firma literal del DMR.** Se usa textual, jamás se parafrasea. |
| `S#-slug` / `C-slug` / `EV-slug` | IDs estables de sección / componente / evento. **Contrato entre agentes.** |
| `T1 / T2 / T3` | Tier de CTA (ver §4). |
| `[completar: cliente]` | Dato que debe proveer Drako (horarios, requisitos). No es placeholder de diseño. |

### 0.2 Qué NO puede cambiar el implementador (boundary PRD §9)
- El **orden de render** de secciones (§9 de este doc), la **lógica de calificación**, el **contrato de
  datos/eventos** y las **firmas literales**.
- La **jerarquía de CTAs** (§4): verde WhatsApp = conversión; rojo = identidad. No inventar un tercer
  color de acción.

### 0.3 Cómo trabajamos este doc
Está dividido por secciones numeradas. Para cambiar algo, se comenta la sección puntual (ej. "§3.1 color"
o "§9 · S1-hero") y se ajusta ahí, sin tocar el resto.

---

## 1. Design Read + Dials

> **Reading this as:** landing de conversión (compra-venta de usados importados) para *comprador práctico
> paraguayo* que llega mayormente de TikTok — mobile-first, voseo, desconfía de intermediarios. Lenguaje
> **showroom-premium oscuro** con personalidad social-native (humor de la marca en piezas, nunca en el
> copy de venta). Foundation: **Tailwind + Anton/Geist + Motion/GSAP/R3F**, motion medio-alto.

Dials (de `design-taste-frontend` §1), fijados para todo el proyecto:

| Dial | Valor | Razón |
|---|---|---|
| `DESIGN_VARIANCE` | **7** | Landing premium consumer/agency: asimetría controlada, sin caer en caos. |
| `MOTION_INTENSITY` | **6** | Cinemático pero al servicio de conversión y LCP; nunca movimiento gratis. |
| `VISUAL_DENSITY` | **4** | Aire generoso; sólo el catálogo (`S6`) sube densidad localmente. |

Regla derivada: como `VARIANCE > 4`, **prohibido el hero centrado por defecto** y prohibido repetir la
misma familia de layout en dos secciones (ver §6).

---

## 2. Fundamentos de marca

**Personalidad:** dueño directo, frontal, sin vueltas + humor nativo de TikTok. En la web esto se traduce
en **confianza potente y cálida**, no corporativa fría. La marca *actúa* la cercanía (foto de entrega),
no la declara.

**Temperatura:** **carbón cálido**, no negro puro. El DMR es explícito: `#1F1B1C` es una decisión de
diseño hacia un carbón cálido "que da solidez sin la frialdad de un negro absoluto". → **Se corrige el
`#050505` frío del boceto v0.** Todo el sistema oscuro vive en la familia cálida.

**Jerarquía de mensajes (PRD §3.2) → jerarquía visual.** El diseño debe convencer en este orden, y el
peso visual lo respeta:

`Confianza` (dueños, «NO TRABAJAMOS CONSIGNACIÓN») → `Deseo` (autos «SOLO LO BUENO») → `Facilidad`
(WhatsApp directo, financiación, parte de pago) → `Urgencia` («llevátelo hoy»).

**Principios rectores (de las skills, aplicados):**
1. **Una acción, un color.** El camino a WhatsApp tiene UNA identidad (verde). El rojo es marca, no botón.
2. **Ritmo, no uniformidad.** Consistencia de tokens SÍ; monotonía de "caja oscura" NO (§6).
3. **Motivación del movimiento.** Cada animación comunica jerarquía, feedback o narrativa. Si no, se corta.
4. **Imagen real primero.** Fotos propias de Drako como material central; nada de "stock" ni divs falsos.
5. **Craft.** Doble-bezel, curvas de easing propias, tap targets, contraste AA — el detalle construye confianza.

---

## 3. Design Tokens

> Fuente de verdad de estilos. El implementador los expone como CSS variables + tema de Tailwind. Nada de
> valores mágicos sueltos en el JSX.

### 3.1 Color

Paleta de marca del DMR §3.1 (HEX medidos sobre el isotipo), extendida con superficies y estados.

```css
:root {
  /* — Base oscura (carbón cálido, familia DMR) — */
  --drk-carbon:        #1F1B1C;  /* fondo base de página */
  --drk-surface:       #262122;  /* superficie (cards de servicio, nav sólido) */
  --drk-elevated:      #2E2829;  /* superficie elevada (cards destacadas, inputs) */
  --drk-elevated-2:    #3A3233;  /* elevación 2 / hover de superficie */

  /* — Identidad (NO son colores de acción/CTA) — */
  --drk-red:           #DF1C24;  /* rojo Drako: acento, headings de énfasis, badges, diagonal, hovers */
  --drk-red-bright:    #FF3B43;  /* rojo hover/realce sobre oscuro */
  --drk-blue:          #0238A2;  /* azul bandera: acento menor */
  --drk-blue-focus:    #3D7BFF;  /* azul legible para focus ring sobre carbón */

  /* — Texto — */
  --drk-white:         #EFEFEF;  /* texto principal (DMR) */
  --drk-muted:         #ADA5A6;  /* texto secundario (gris cálido) — pasa AA sobre carbón */
  --drk-muted-2:       #837B7C;  /* texto terciario / captions (uso ≥ large) */

  /* — Conversión (destino WhatsApp) = ÚNICA identidad de acción — */
  --wpp-green:         #25D366;  /* fill del CTA T1 */
  --wpp-green-700:     #1EA855;  /* hover/pressed */
  --wpp-ink:           #08130B;  /* texto sobre verde — casi negro, AA ~9:1 */

  /* — Líneas / superficies translúcidas — */
  --border:            rgba(239,239,239,0.10);
  --border-strong:     rgba(239,239,239,0.16);
  --scrim:             rgba(10,8,9,0.72);       /* overlay de modales/drawers */
  --glass:             rgba(38,33,34,0.72);     /* nav/sheet translúcido (+ backdrop-blur) */
}
```

**Reglas de contraste (WCAG AA — obligatorias, auditar antes de shippear):**

| Combinación | Ratio aprox. | Veredicto | Regla |
|---|---|---|---|
| `--drk-white` sobre `--drk-carbon` | ~13:1 | ✅ AA/AAA | Texto principal. |
| `--drk-muted` sobre `--drk-carbon` | ~6:1 | ✅ AA body | Texto secundario. |
| `--drk-muted-2` sobre `--drk-carbon` | ~3.4:1 | ⚠️ sólo ≥18px | Captions grandes; nunca body chico. |
| `--drk-red` como **texto** sobre carbón | ~3.6:1 | ⚠️ sólo display | Titulares/acento grande; **nunca** body. |
| `--wpp-green` + texto **blanco** | ~1.9:1 | ❌ | **Prohibido.** El verde no lleva texto blanco. |
| `--wpp-green` + `--wpp-ink` | ~9:1 | ✅ | **CTA T1 = verde + tinta casi-negra** (look distintivo y accesible). |
| Badge `--drk-red` + texto blanco | ~4.5:1 | ⚠️ borde | Texto blanco **bold**; verificar; si falla, oscurecer rojo del badge. |

> `> DISEÑO:` el botón de conversión (T1) es **pill verde WhatsApp con label tinta casi-negra**, no verde
> con texto blanco. Es más accesible y además más memorable. Si el cliente prefiere texto blanco, se usa
> `--wpp-green-700` como fill (verificar que llegue a 3:1 para texto grande).

**Lock de acento (mandatorio):** el rojo se usa en TODA la página como identidad y el verde SÓLO como
conversión. No aparece un CTA azul, ni un badge teal, ni un botón rojo que compita con el verde.

### 3.2 Tipografía

Dos familias (el DMR: la identidad tipográfica vive en el wordmark condensado tipo Anton/Bebas).

| Rol | Familia | Uso | Carga |
|---|---|---|---|
| **Display** | **Anton** (condensada pesada) | H1/H2, hero, títulos de sección, precios/stats grandes | `next/font/google` |
| **Body/UI** | **Geist** (grotesca variable) | párrafos, labels, botones, inputs, specs | `next/font/google` o pkg `geist` |
| Mono (opc.) | **Geist Mono** | specs técnicas / Ref. si se quiere acento "ficha" | opcional |

- **Prohibido Inter** como body (regla de las skills; el boceto lo usaba). Geist lo reemplaza.
- **Precios/números:** family display (Anton) con `font-variant-numeric: tabular-nums`. Alternativa
  permitida si Anton pesa demasiado en números: **Bebas Neue** exclusivamente para precios/stats (única
  excepción; no se usa en otro lado).
- **Tracking (por tamaño, apple-design §15):** display `letter-spacing: -0.01em`; eyebrow
  `+0.18em uppercase`; body `0`. Nunca un solo `letter-spacing` global.
- **Leading:** titulares `line-height: 0.95–1.05`; body `1.5–1.6`.
- **Énfasis dentro de un titular:** mismo family en color rojo o mayor peso — **nunca** meter una serif
  suelta.

```css
:root {
  /* familias vía next/font (variables inyectadas en <html>) */
  --font-display: var(--font-anton), "Arial Narrow", sans-serif;
  --font-body:    var(--font-geist), system-ui, sans-serif;

  /* escala fluida (min ≥ 16px para no zoomear en iOS) */
  --text-xs:   0.8125rem;                          /* 13px — sólo labels/caption */
  --text-sm:   0.9375rem;                          /* 15px */
  --text-base: 1rem;                               /* 16px — body base */
  --text-lg:   1.125rem;                           /* 18px — subhead */
  --text-xl:   clamp(1.375rem, 1.1rem + 1.2vw, 1.75rem);
  --display-sm: clamp(1.9rem, 1.3rem + 2.6vw, 2.75rem);   /* títulos de servicio */
  --display-md: clamp(2.5rem, 1.6rem + 4vw, 4rem);        /* títulos de sección */
  --display-lg: clamp(3rem, 1.8rem + 6vw, 5.5rem);        /* hero / anclas */
}
```

### 3.3 Espaciado y ritmo
Grid base **4px**. Escala: `4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 · 128`.

```css
:root {
  --section-y: clamp(5rem, 4rem + 6vw, 10rem);  /* padding vertical de sección (≈ py-20 → py-40) */
  --gap-card:  clamp(1rem, 0.5rem + 1.5vw, 2rem);
}
```
Secciones "respiran fuerte" (skills: `py-24`+). Las anclas (`S1`,`S5`,`S10`) usan el tope; las de servicio
(`S12`,`S11`) el piso.

### 3.4 Formas / radios (shape lock)
```css
:root {
  --r-xs: 6px;    /* chips, badges pequeños */
  --r-sm: 10px;   /* inputs, selects */
  --r-md: 16px;   /* cards */
  --r-lg: 24px;   /* contenedores grandes, wizard */
  --r-pill: 9999px; /* botones, pills, radios */
}
```
**Regla:** todo lo interactivo (botones, pills, radios de form) es `--r-pill`; cards `--r-md`; inputs
`--r-sm`. No se mezcla botón cuadrado con card pill ni al revés.

### 3.5 Elevación y sombras
En oscuro, la elevación se comunica con **superficie + hairline + highlight interno**, no con sombra negra
dura (skills: prohibido `shadow-md`/`rgba(0,0,0,.3)` genérico).

```css
:root {
  --hi-top:      inset 0 1px 0 rgba(255,255,255,0.06);        /* borde superior "luz" */
  --shadow-amb:  0 24px 48px -24px rgba(0,0,0,0.55);          /* ambiente tintado, difuso */
  --glow-wpp:    0 10px 30px -8px rgba(37,211,102,0.30);      /* SÓLO hover del T1 */
}
```
El `--glow-wpp` es el único "glow" del sistema y sólo en hover/focus del CTA de conversión. El rojo no
brilla como glow permanente (el boceto abusaba de `--glow-red`).

### 3.6 Hairlines + Double-Bezel
Ningún card premium se apoya "plano" sobre el fondo. Cards ancla y el wizard usan **doble-bezel**
(high-end-visual-design §4.A):

```
Outer shell:  bg-white/[0.03]  ring-1 ring-[--border]  p-1.5  rounded-[--r-lg]
  └ Inner core: rounded-[calc(var(--r-lg)-6px)]  bg-[--drk-elevated]  shadow-[--hi-top]
```
Cards de servicio (densas, `S6`) pueden ir de un solo nivel con `--border` para no recargar.

### 3.7 Grid, breakpoints, contenedor
- Breakpoints: `sm 640 · md 768 · lg 1024 · xl 1280 · 2xl 1536`.
- Contenedor: `max-w-[1400px] mx-auto px-5 md:px-8`.
- Layouts con **CSS Grid**, nunca math de flex (`w-[calc(33%-1rem)]`).
- Alturas full: **`min-h-[100dvh]`**, nunca `h-screen` (salto de barra iOS).
- **Colapso mobile explícito por sección** (declarado en §9): toda grilla multi-columna define su fallback
  `< 768px` a 1 columna, `w-full`, `px-5`.

### 3.8 Z-index (capas sistémicas, sin `z-[9999]` arbitrarios)
```
nav sticky ........ 40
whatsapp float .... 40
sticky-cta mobile . 45
dropdown/select ... 50
overlay/scrim ..... 60
modal/drawer ...... 70
toast ............. 80
```

### 3.9 Iconografía + política de emojis
- **Íconos:** `@phosphor-icons/react`, peso `regular`/`light`, tamaño 20–24, `strokeWidth` uniforme. Una
  sola familia. Nunca dibujar paths SVG a mano.
- **Logos sociales** (IG/FB/TikTok/WhatsApp): vía `logo_search` de 21st (SVGL) — ver §10b. No emojis, no
  hand-roll.
- **Emojis — override social-native (justificado).** Las skills los desaconsejan; el DMR/PRD los exigen
  como *marcadores funcionales* y son firma de la voz. Se permiten con **función de marcador de bloque**,
  no decoración:
  - `💬` **exclusivo del CTA T1** (WhatsApp).
  - `📞` contacto · `🏦` financiación · `✅` specs/confirmación · `🚙`/`🚗` auto · `📍` ubicación · `🕒` horario · `🔥` sólo en piezas de humor/entretenimiento, nunca en copy de venta.
  - Prohibido: emojis sueltos decorativos, ristras de emojis, emoji distinto para el mismo significado.
- **Override del cliente (2026-07-18, vigente sobre lo anterior).** El cliente decidió que la landing
  no lleva emojis en ningún punto de la UI (botones, CTAs, headings, microcopy, FAQ). La función de
  "marcador de bloque" que cumplían los emojis pasa a la jerarquía tipográfica (eyebrow, peso, color
  `--drk-red`) y a los íconos Phosphor ya definidos arriba — nunca a un emoji nuevo. Fase 1 (auditoría
  UX/UI) barrió `components/`, `app/` y `data/` para dejarlos fuera del código de UI.

---

## 4. Sistema de CTAs (T1 / T2 / T3)

Resuelve **B01/B06/B07**. Regla de oro: **una sola identidad visual para "actuar hacia la conversión"**,
y ese elemento es el más visible de su viewport. Nunca dos colores para el mismo significado de acción.

| Tier | Rol | Tratamiento visual | Aplica a |
|---|---|---|---|
| **T1 — Conversión** | el clic abre WhatsApp de inmediato | **pill verde `--wpp-green` + label `--wpp-ink`**, peso máximo, `--glow-wpp` en hover, ícono `💬`. El elemento más fuerte del viewport. | `C-whatsapp-cta` (nav compacto, `S4`, `S9`, `S11`, `S13`, footer, `G-whatsapp-float`, `G-sticky-cta`); submit de `S7` y de la tasación |
| **T2 — Avance** | lleva a un paso intermedio en la página | pill sólido **oscuro `--drk-elevated-2` + borde `--border-strong` + texto blanco**, o rojo `--drk-red` reservado para el CTA de avance ancla; subordinado a T1, sin `💬` | "Encontrá tu auto" (`S1`), "Me interesa este" (`C-vehiculo-card`) |
| **T3 — Navegación** | anclas, filtros, links | **ghost / texto** con subrayado en hover, bajo peso, sin fill | nav anchors, "Ver stock", filtros de `S6` |

**Regla de viewport:** máximo **1 CTA dominante visible a la vez**. Above-the-fold domina el **T2**
"Encontrá tu auto"; el WhatsApp del nav va **compacto** (T1 pequeño) y no compite. En secciones de servicio,
el T1 de cierre es el dominante.

> `> DISEÑO:` el **rojo puede vestir el T2 ancla** (ej. "Encontrá tu auto") como color de marca/energía,
> PERO nunca un T1: el destino WhatsApp es siempre verde. Así rojo = deseo/marca, verde = conversión, y no
> compiten (era el problema del boceto: rojo y verde como sinónimos de "hacé clic").

**Estados (todos los tiers):**
- **Hover** (sólo `@media (hover:hover)`): `translateY(-1px)` + realce; T1 suma `--glow-wpp`.
- **`:active`:** `scale(0.97)` (feedback físico, apple-design §1).
- **Focus visible:** ring `--drk-blue-focus` 2px + offset (AA teclado).
- **Loading (submits):** spinner inline + label "Abriendo WhatsApp…"; el botón no cambia de tamaño.
- **Ícono trailing** (opcional en T1/T2): dentro de su propio círculo (`button-in-button`,
  high-end-visual-design §4.B), que se desplaza en diagonal en hover.

**Léxico estandarizado (§15.7 del PRD — verbo + valor, voseo; `💬` sólo en T1):**

| Contexto | Label | Tier |
|---|---|---|
| Nav | `💬 Escribinos` | T1 (compacto) |
| Hero primario | Encontrá tu auto | T2 |
| Hero secundario | Ver stock | T3 |
| Solución (`S4`) | `💬 Escribinos por WhatsApp` (1 sola, de sección) | T1 |
| Card auto | Me interesa este | T2 |
| Submit calificador (`S7`) | `💬 Hablar con mis datos` | T1 |
| Submit tasación | `💬 Quiero mi tasación` | T1 |
| `S9` / `S11` | `💬 Escribinos ahora` | T1 |
| Lead form (`S13`) | Que me escriban | — (form) |

Prohibido: "Consultar", "Enviar", "Submit" a secas. Nunca 4 CTAs idénticos en una sección (era `S4`).

---

## 5. Sistema de movimiento

`MOTION_INTENSITY 6`. Regla madre (skills): **cada animación comunica** (jerarquía, feedback, narrativa o
cambio de estado). Si no se puede explicar en una frase, se corta. Todo respeta `prefers-reduced-motion`.

### 5.1 Stack y rol de cada librería
| Capa | Librería | Rol | Dónde |
|---|---|---|---|
| Scroll suave | **Lenis** | scroll global suave, sincronizado con ScrollTrigger | root de la app |
| Micro/entradas | **Motion** (`motion/react`) | reveals, stagger, layout animation del catálogo, hover, wizard | componentes cliente |
| Timelines de scroll | **GSAP + ScrollTrigger** | pin/scrub ligados al scroll | `S3` (texto por líneas), `S9` (timeline), `S10` (marquee/parallax) |
| Shader 3D | **R3F + drei** | fondo shader ambiental del hero | `S1` (lazy, ver §11) |

**Integración Lenis ↔ GSAP ScrollTrigger** (verificada con context7 — patrón vigente):

```tsx
"use client";
import { ReactLenis } from "lenis/react";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<any>(null);

  useEffect(() => {
    function update(time: number) {
      lenisRef.current?.lenis?.raf(time * 1000);   // Lenis en el ticker de GSAP
    }
    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);
    const lenis = lenisRef.current?.lenis;
    lenis?.on("scroll", ScrollTrigger.update);      // ScrollTrigger sigue a Lenis
    return () => { gsap.ticker.remove(update); lenis?.off("scroll", ScrollTrigger.update); };
  }, []);

  return <ReactLenis root options={{ autoRaf: false }} ref={lenisRef}>{children}</ReactLenis>;
}
```

**Reveal en scroll con Motion** (verificado — `motion/react`, `whileInView`, `useReducedMotion`):

```tsx
"use client";
import { motion, useReducedMotion } from "motion/react";

export function RevealUp({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 24, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7, delay, ease: [0.23, 1, 0.32, 1] }}
    >
      {children}
    </motion.div>
  );
}
```

> Para pin/scrub (`S3`,`S9`,`S10`) usar los skeletons canónicos de las skills (sticky-stack /
> horizontal-pan) con `start: "top top"`, `pin: true`, cleanup con `ctx.revert()`.

### 5.2 Tokens de easing y duración (de `review-animations/STANDARDS`)
```css
:root {
  --ease-out:    cubic-bezier(0.23, 1, 0.32, 1);     /* entradas/salidas UI */
  --ease-in-out: cubic-bezier(0.77, 0, 0.175, 1);    /* movimiento en pantalla */
  --ease-drawer: cubic-bezier(0.32, 0.72, 0, 1);     /* drawer/sheet iOS-like */
}
```
| Elemento | Duración |
|---|---|
| Press feedback (`:active`) | 100–160 ms |
| Dropdown / select | 150–250 ms |
| Modal / drawer (wizard, `S7`) | 300–500 ms (`--ease-drawer`) |
| Reveal de sección (marketing) | 600–800 ms (`--ease-out`) |
| Stagger entre items | 30–80 ms |

Springs (apple-design): default `damping 1.0 / response 0.3–0.4` (sin overshoot); `bounce 0.2` **sólo**
cuando hubo momentum (flick/drag). Nunca `ease-in` en UI. Nunca `scale(0)` (arrancar en `0.95–0.97`).

### 5.3 Arquetipos de animación por rol
- **Reveal fade-up + blur** (`RevealUp`): titulares y bloques al entrar. Una vez (`once:true`).
- **Stagger** de cards (pilares `S4`, grilla `S6`, entregas `S10`): 30–80 ms, decorativo, no bloquea.
- **Number ticker** (`C-stat`, `S2`/`S10`): cuenta al entrar en viewport, una vez, `tabular-nums`.
- **Hover magnético** en CTAs T1/T2 (`MOTION>5`): `useMotionValue`/`useSpring`, **nunca** `useState`.
- **Parallax** de fotos (`S5`/`S10`): capas a distinta velocidad, sutil.
- **Text-reveal por líneas** (`S3`): scrub con ScrollTrigger, opacidad 0.15→1 secuencial.

### 5.4 Reduced motion / transparency / contrast (obligatorio)
- `prefers-reduced-motion`: reemplazar slides/springs/parallax por **cross-fade** corto; **shader hero →
  fallback estático**; se conservan cambios de opacidad/color que ayudan a comprender. Motion: `useReducedMotion`.
- `prefers-reduced-transparency`: `glass`/`backdrop-blur` → superficie sólida (`--drk-surface`).
- `prefers-contrast: more`: subir bordes a `--border-strong`, fondos casi sólidos.

### 5.5 Performance guardrails
- Animar **sólo `transform` y `opacity`** (nunca `width/height/top/left`). En Motion, usar string de
  transform combinado para asegurar hardware-accel.
- `backdrop-blur` **sólo** en elementos fixed/sticky (nav, sheets), nunca en contenedores que scrollean.
- Ruido/textura de escamas (§7): pseudo-elemento `position:fixed; inset:0; pointer-events:none`.
- Shader R3F: **lazy, fuera del path de LCP** (§11). `will-change` sólo en lo que anima ahora.
- Presupuesto: hero image `< 200KB` · página `< 2MB` · **LCP mobile `< 2.5s`** · JS crítico contenido.

---

## 6. Sistema de ritmo visual (arquetipos de sección)

Resuelve **B04** (monotonía de "caja oscura"). Se definen 5 arquetipos y se **alternan**: dos secciones
contiguas nunca comparten arquetipo ni tratamiento de fondo.

| Arquetipo | Fondo / tratamiento | Escala | Motion dominante | Secciones |
|---|---|---|---|---|
| **A · Inmersivo** | full-bleed (imagen/shader), profundidad 3D/parallax | grande | parallax + reveal | `S1` hero, `S5` showcase, `S10` entregas |
| **B · Contenido claro** | carbón base, mucho aire, foto de apoyo lateral | media-grande | text-reveal / stagger | `S3` problema, `S4` solución, `S4b` quiénes-somos, `S9` cómo-comprar |
| **C · Prueba social** | franja `--drk-surface` con hairlines, contadores | media (compacta) | number ticker + marquee | `S2` confianza |
| **D · Formulario/wizard** | double-bezel sobre carbón, foco al centro | media | drawer/step transitions | `S7` calificador, `S8` entrada, `S13` captación |
| **E · Servicio/denso** | superficie plana, más densa, funcional | media-baja | reveal simple | `S6` catálogo, `S11` financiación, `S12` FAQ, `S14` footer |

**Reglas de ritmo:**
- **Variación de fondo** dentro de la familia oscura: alternar `--drk-carbon` ↔ `--drk-surface` ↔ imagen
  full-bleed ↔ tintado sutil rojo/azul. Nunca dos fondos idénticos seguidos.
- **Anclas destacan sobre servicio:** `S1`/`S5`/`S10` pesan visualmente más que `S11`/`S12`.
- **Restricción de eyebrow (skills, la regla más violada):** máximo **1 eyebrow (label uppercase) cada 3
  secciones**. No poner un `h3` rojo-uppercase idéntico arriba de cada sección (era el defecto del boceto).
- **Variación tipográfica de headings:** no todos los títulos son iguales; alternar tamaño/tratamiento
  (algunos con palabra en rojo, otros limpios, alguno con número/dato grande).
- **Ban de repetición de layout:** una familia de layout (grilla-3-cards, split-texto-imagen, timeline)
  aparece **una vez**. Máximo 2 "split imagen+texto" seguidos; el 3º rompe con otra familia.

---

## 7. Motivo de marca — "firma controlada"

El isotipo de Drako es una cabeza de dragón con las franjas de la bandera paraguaya (rojo-blanco-azul).
Decisión del cliente: **firma controlada** — identidad recurrente pero sutil, nunca saturación. Es el
**"second-read moment"** del sistema (un motivo legible que aparece de forma deliberada y aporta a la
lectura, no un gimmick).

**Dispositivos (usar con moderación, no todos juntos en una sección):**
1. **Diagonal roja divisora.** Un corte diagonal fino (`--drk-red`, o hairline rojo) que separa arquetipos
   contiguos — evoca la franja diagonal del isotipo. Reemplaza el `border-top` plano genérico entre
   algunas secciones (no todas).
2. **Textura de escamas.** Patrón de escamas de dragón a **~3% de opacidad**, como pseudo-elemento
   `position:fixed; inset:0; pointer-events:none; z-index: -1` (o local en una sección ancla). Da
   materialidad sin ruido. Nunca sobre contenedores que scrollean (perf).
3. **Franja bandera (rojo-blanco-azul).** Detalle fino de 3 líneas como acento en el nav, el footer, o
   bajo un titular ancla — ancla la identidad nacional sin competir con el rojo.
4. **Isotipo.** En nav (`S0`), footer (`S14`) y como marca de agua tenue en el hero. Formato SVG.

**Reglas:**
- El motivo vive fuerte en el **hero** (shader, §11) y de forma **tenue** en el resto (divisor/escamas).
- No convertir cada sección en "bandera paraguaya". La diagonal roja y la franja aparecen **contadas veces**.
- El azul bandera (`--drk-blue`) es acento menor: franja, focus, algún dato — nunca protagonista.

---

## 8. Dirección de imágenes

**Las fotos las provee Drako** (DMR §3.3: fotografía 100% propia — autos en el patio adoquinado frente al
local, entregas con cliente + vendedor de chomba roja, video informal del equipo). Este doc define los
**slots**, el recorte y el tratamiento; donde falte material se marca `[completar: cliente foto]`.

| Slot | Sección | Aspect / recorte | Prioridad | Tratamiento |
|---|---|---|---|---|
| Hero outcome | `S1` | 4:5 (mobile) / 3:2 (desktop), cliente feliz + auto/llaves | **LCP — priority** | grado cálido, contraste +, sin filtro "stock" |
| Equipo + local | `S4b` | 3:2 horizontal, equipo de chomba roja frente a la fachada | lazy | cálido, humano, natural |
| Auto héroe 3/4 | `S5` (×3) | 4:3, 3/4 frontal sobre el patio | lazy | consistente entre autos, luz diurna |
| Grilla catálogo | `S6` (×N) | 4:3 uniforme | lazy | mismo grado; badge `REC.IMPORT` overlay |
| Entregas | `S10` (≥6) | 4:5 vertical (marquee) | lazy | auténticas, sin retoque agresivo |
| OG image | `G-seo` | 1200×630 | build | wordmark + auto + tagline sobre carbón |

**Tratamiento común (continuidad de marca):**
- Un solo grado de color en toda la página (cálido, negros que no se van a azul). Nada de blanco-y-negro
  en una foto y saturado en otra.
- **Prohibido:** stock genérico, divs "fake screenshot", ilustraciones SVG hechas a mano como relleno.
- Overlays: para texto sobre foto (hero, `S10`), scrim `--scrim` o gradiente para garantizar AA del texto.
- Encima de cada foto de auto, badge `REC.IMPORT` (rojo, esquina) — dato real del DMR.

**Performance (skills + PRD §8.2):**
- `next/image`, formatos `avif`/`webp`, `sizes` correcto por breakpoint.
- Hero: `priority` + tamaño acotado (`< 200KB`); resto **lazy** below-the-fold.
- Nunca imagen sin `alt` (SEO + a11y); `alt` describe el auto/escena real.

---

## 9. Diseño por sección

**Orden de RENDER (PRD §15.6 — el ID no cambia, cambia el orden):**

`S0 → S1 → S2 → S3 → S4 → S4b → S9 → S5 → S6 → S7(+usado) → S10 → S11(+entrada S8) → S12 → S13 → S14`

Cada bloque abajo lista: **Arquetipo · Layout (+ colapso mobile) · Tipografía · Color/fondo · Motion · CTA
· Imagen · Mejora §15 · DoD visual.** Las firmas «...» son literales.

---

### `S0-nav` — Nav sticky + barra CTA
- **Arquetipo:** — (chrome translúcido).
- **Layout:** isotipo Drako (izq) · anclas centro (T3: "Ver stock", "Financiación", "FAQ") · `💬 Escribinos`
  (T1 compacto, der). Altura ≤ 72px. **Mobile:** isotipo + hamburguesa (morph a "X"); menú overlay glass
  full-screen con links en stagger; la barra CTA T1 va **fija abajo** (`G-sticky-cta`, ver §10).
- **Tipografía:** wordmark en display; anclas en body 15px.
- **Color/fondo:** `--glass` + `backdrop-blur` + hairline inferior `--border`; show/hide al scroll (aparece
  sólido al subir, translúcido arriba del todo).
- **Motion:** show/hide en scroll (transform, no layout); hamburguesa morph.
- **CTA:** T1 compacto (nav) + T3 anclas.
- **Mejora §15:** **B11** — nav mobile real (no `display:none` sin reemplazo) + `G-sticky-cta` real.
- **DoD:** CTA visible siempre (desktop top / mobile bottom); tap target ≥ 48px; una sola línea en desktop.

### `S1-hero` — Hero (híbrido) → spec completa en §11
- **Arquetipo:** A · Inmersivo. **Composición:** NO centrado por defecto (`VARIANCE>4`) → texto abajo-izq
  o split, foto outcome a la derecha/fondo, shader ambiental detrás.
- **Layout:** titular (≤3 líneas) + subhead (≤20 palabras) + [T2 "Encontrá tu auto"] + [T3 "Ver stock"] +
  microcopy `✅ «NO TRABAJAMOS CONSIGNACIÓN»`. Máx 4 elementos de texto (skills hero-stack). **Mobile:**
  stack vertical, foto arriba o full-bleed con scrim, CTAs full-width.
- **Tipografía:** `--display-lg` (Anton), titular con una palabra en `--drk-red`.
- **Color/fondo:** carbón + foto + shader (§11); scrim para AA del titular sobre imagen.
- **Motion:** reveal del titular (fade-up) + parallax suave; shader lazy (no bloquea LCP).
- **CTA:** **T2 dominante** above-the-fold (no el nav).
- **Imagen:** slot hero outcome (LCP, priority).
- **Copy candidato (PRD):** "Comprá de dueño directo. Sin intermediarios ni vueltas." / subhead: "Somos
  dueños de todo lo que ves acá. Elegí, negociá directo y llevátelo hoy. «SOLO LO BUENO»."
- **DoD:** LCP < 2.5s (foto, no shader); titular ≤ 3 líneas; 1 CTA dominante (T2); imagen = outcome real.

### `S2-confianza` — Barra de confianza
- **Arquetipo:** C · Prueba social.
- **Layout:** fila 1 = slogan «SOLO LO BUENO» **separado** de las métricas; fila 2 = contadores
  (`C-stat`): `+98.8K` TikTok · `+867K` likes · `+39K` Facebook · `+31K` Instagram · **"X autos entregados"**
  (métrica de compra, apalanca `S10`). Íconos sociales vía `logo_search` (§10b). **Mobile:** 2×2 o scroll-x.
- **Tipografía:** números en display condensado (`tabular-nums`), labels body xs uppercase.
- **Color/fondo:** franja `--drk-surface` con hairlines arriba/abajo; opcional franja bandera fina.
- **Motion:** number ticker al entrar en viewport (una vez).
- **CTA:** —.
- **Mejora §15:** **B09** — separar slogan de métricas; sumar métrica de compra ("autos entregados").
- **DoD:** números data-driven (no hardcode en JSX); animan una sola vez; slogan ≠ fila de stats.

### `S3-problema` — El problema
- **Arquetipo:** B · Contenido claro (variante editorial, texto protagonista).
- **Layout:** bloque de texto centrado-estrecho o split; frase revelada **por líneas** al scrollear. **Mobile:**
  1 columna.
- **Tipografía:** `--display-md`; palabras clave del dolor ("intermediarios", "consignación") en rojo.
- **Color/fondo:** carbón base, denso en aire; sin card (usar negative space, no "caja oscura").
- **Motion:** GSAP text-reveal (opacidad 0.15→1 por línea, scrub) — comunica el "peso" del dolor.
- **CTA:** — (puente narrativo a `S4`).
- **Copy (PRD):** "Comprar usado da miedo: no sabés si el que te vende es el dueño o solo intermedia. Con
  consignación, nadie te responde por el auto."
- **DoD:** conecta explícito el dolor con el diferenciador de `S4`; no es una "caja" más.

### `S4-solucion` — La solución / diferenciadores
- **Arquetipo:** B · Contenido claro. **Layout:** bento de 4 `C-pilar-card` con ritmo (no 4 iguales
  planas): 1 card puede ir a doble ancho o con imagen; `grid-flow-dense`, sin celdas vacías. **Mobile:** 1 col.
- **Pilares (firmas intactas):** 1) **Dueños del stock** — «NO TRABAJAMOS CONSIGNACIÓN». 2) **Curaduría** —
  «SOLO LO BUENO». 3) **Negociás directo** — precio «CONVERSABLE». 4) **Financiación propia + parte de pago**
  — «Recibimos tu vehículo como parte de pago».
- **Tipografía:** títulos de card en display sm; cuerpo body.
- **Color/fondo:** cards double-bezel sobre carbón; al menos 1-2 con variación visual (icono grande/tinte),
  no 4 cajas iguales.
- **Motion:** stagger de entrada de las 4 cards (30–80 ms).
- **CTA:** **UNA sola** T1 de sección al cierre: `💬 Escribinos por WhatsApp`. **No** un CTA por card.
- **Mejora §15:** **B06** — quitar los 4 "Consultar" idénticos → 1 CTA de sección.
- **DoD:** 4 pilares con firmas literales intactas; 1 solo CTA; bento con ritmo (sin celda vacía).

### `S4b-quienes-somos` — Quiénes somos
- **Arquetipo:** B · Contenido claro (tratamiento **humano/cálido**, rompe la monotonía — foto real
  protagonista).
- **Layout:** split foto (equipo/local, chomba roja) + texto ≤ 80 palabras; o foto grande arriba + texto
  debajo. **Mobile:** stack, foto arriba.
- **Tipografía:** título display; cuerpo body con leading holgado.
- **Color/fondo:** superficie cálida `--drk-surface` o tinte, distinto de `S4` (contraste de peso).
- **Motion:** reveal de foto (materializa: blur+scale) + texto por líneas.
- **CTA:** **una sola** y ligera: T3 "Ver stock" o `💬` T1 compacto (no compite).
- **Imagen:** slot equipo + local (foto real).
- **Copy (PRD, ≤80 palabras):** "Somos Drako. Y sí, somos de verdad. Compramos y vendemos usados importados
  en Asunción. Los autos que ves son nuestros — no intermediamos ni trabajamos con consignación. Elegimos
  «SOLO LO BUENO», te atendemos nosotros mismos y respondemos por cada auto. Estamos en Av. Eusebio Ayala:
  pasá a vernos cuando quieras."
- **Mejora §15:** **B02** — **NO** re-lista los 4 pilares de `S4` (síntesis en 1 línea); arquetipo distinto.
- **DoD:** ≤80 palabras; foto real (no stock); menciona ubicación; no repite pilares; 1 solo CTA.

### `S9-como-comprar` — Cómo comprar (3 pasos)  *(render acá, tras `S4b`)*
- **Arquetipo:** B · Contenido claro (timeline).
- **Layout:** timeline vertical de 3 pasos con progreso ligado al scroll. **Mobile:** timeline compacta 1 col.
- **Pasos:** 1) Elegí tu auto del stock → 2) Escribinos por WhatsApp (ya sabés cuál y cómo pagás) → 3)
  Coordinás y **llevátelo hoy** (paso 3 acentuado en verde = destino conversión).
- **Tipografía:** número de paso en display grande; título display sm; cuerpo body.
- **Color/fondo:** carbón; línea de timeline con acento; paso 3 en verde.
- **Motion:** GSAP scroll-progress rellena la línea; cada paso hace reveal al llegar.
- **CTA:** T1 al cierre `💬 Escribinos ahora`.
- **Mejora §15:** **B05** — renderizado **antes** de la conversión (`S7`), para bajar complejidad percibida.
- **DoD:** 3 pasos claros; cierra con T1; el paso 3 comunica urgencia («llevátelo hoy»).

### `S5-showcase` — Showcase curado
- **Arquetipo:** A · Inmersivo (**editorial, grande** — se diferencia fuerte de `S6`).
- **Layout:** **3 autos "Destacados"** con tratamiento protagonista: imagen grande, profundidad 3D/parallax,
  specs mínimas, precio "desde". NO es una grilla densa. Conector de 1 línea hacia `S6`: "Estos son los
  destacados — mirá todo el stock 👇". **Mobile:** cards apiladas grandes, 1 col.
- **Tipografía:** modelo/año en display; precio en display condensado rojo; specs body.
- **Color/fondo:** ancla inmersiva; foto full-bleed por card o card grande con imagen dominante.
- **Motion:** parallax de la foto + hover premium (scale de imagen dentro de `overflow-hidden`, `-2deg`
  opcional en desktop, sin rotación en mobile).
- **CTA por card:** **T2 "Me interesa este"** → abre `C-calificador` **pre-cargado con ese auto** (`sig-auto`).
- **Imagen:** slot auto héroe 3/4 (×3).
- **Mejora §15:** **B02** — `S5` (editorial, 3 autos) ≠ `S6` (grilla densa). Prohibido dos grillas iguales.
- **DoD:** 3 autos con tratamiento editorial; precio "desde" visible; cada card carga el auto en `S7`.

### `S6-catalogo` — Catálogo filtrable
- **Arquetipo:** E · Servicio/denso (contrasta con `S5`: grilla **compacta y densa**).
- **Layout:** filtros (marca · rango precio · año · caja) + grilla `C-vehiculo-card` compacta
  (`repeat(auto-fill, minmax(260px,1fr))`). Filtros: aside sticky en desktop / drawer o barra colapsable en
  **mobile** (no aside fijo). **Mobile:** 1–2 col, filtros en drawer.
- **Tipografía:** más funcional; títulos body bold, precio condensado.
- **Color/fondo:** superficie plana `--drk-surface`, cards de 1 nivel (no double-bezel, para no recargar).
- **Motion:** **layout animation** de Motion (`layout`) al filtrar (entrada/salida de cards); reveal simple.
- **CTA por card:** T2 "Me interesa este" → `C-calificador` con auto+Ref. Filtros = T3.
- **Estado vacío:** mensaje + T1 a WhatsApp ("No encontramos ese, pero escribinos y lo buscamos").
- **Mejora §15:** **B02** — inequívocamente distinto de `S5` (densidad, card liviana, filtros).
- **DoD:** filtros funcionales sobre data demo; markup semántico + schema.org `Vehicle`; precio `null`→"Consultar";
  estado vacío con CTA.

### `S7-calificador` — Calificador "Encontrá tu auto"  **[NÚCLEO]**
- **Arquetipo:** D · Formulario/wizard. **Presentación primaria: modal/drawer** invocado desde hero y cards
  (no una sección-gigante fija). Si además queda como sección, va **compacta**.
- **Layout:** wizard multi-paso, **1 columna**, con barra de progreso. **Divulgación progresiva:** si
  "¿Tenés usado? = Sí" → se revelan acá mismo los campos de tasación (marca/modelo/año/km), no en otro form.
  **Mobile:** drawer full-height, 1 campo/bloque por paso.
- **Flujo:** 1) Auto (pre-cargado si viene de card, o rango de presupuesto) → 2) ¿Tenés usado? Sí/No
  (+ campos si Sí) `sig-usado` → 3) Forma de pago: Contado/Financiado `sig-pago` → 4) Cierre.
- **Tipografía:** labels **arriba** del input (nunca placeholder-as-label); step-label en color acento.
- **Color/fondo:** double-bezel `--r-lg`, foco al centro, scrim detrás si es modal.
- **Motion:** transición entre pasos (`--ease-drawer`), progreso animado, campos de usado con reveal.
- **CTA cierre:** **T1** `💬 Hablar con mis datos` → abre `wa.me` con el mensaje calificado (PRD §5).
- **Reglas:** máx 3 preguntas antes del CTA; ningún dato personal obligatorio; se puede saltar a WhatsApp
  directo en cualquier paso (no bloquear al decidido); validación inline; "Sin compromiso. Te respondemos
  al toque."
- **Mejora §15:** **B03/B08** — consolida la tasación adentro; modal/drawer, no sección gigante.
- **DoD:** genera deep-link con las señales capturadas; dispara `EV-calificador-submit`; funciona con 1 sola
  señal; single-column; validación inline.

### `S10-entregas` — Galería de entregas / prueba social
- **Arquetipo:** A · Inmersivo. **Layout:** marquee/grid de fotos de entrega (cliente + vendedor de chomba
  roja frente al local) + testimonios cortos (demo swappable) + contador de entregas (`C-stat`). **Mobile:**
  marquee 1 fila o carrusel swipe.
- **Tipografía:** título display; testimonios body (máx 3 líneas c/u); atribución nombre + (rol/ciudad).
- **Color/fondo:** ancla visual fuerte; fotos con grado cálido; máscara/fade en bordes del marquee.
- **Motion:** marquee lineal continuo (una sola instancia de marquee en toda la página) + reveal de grid;
  parallax sutil.
- **CTA:** — (confianza; el T1 vive en `S9`/`S11`).
- **Imagen:** slot entregas (≥6, reales).
- **Mejora §15:** compensa las 0 reviews del DMR con prueba social real (ritual de entrega).
- **DoD:** ≥6 piezas; testimonios en data swappable (marcados demo); una sola marquee en la página.

### `S11-financiacion` — Facilidades / financiación
- **Arquetipo:** E · Servicio/denso. **Layout:** 3 modos de pago en cards claras (financiación propia ·
  contado · parte de pago) + acá **vive la entrada a la tasación** (`S8`). **Mobile:** 1 col.
- **Tipografía:** títulos display sm; requisitos body.
- **Color/fondo:** superficie plana; íconos `🏦`/`✅` como marcadores.
- **Motion:** reveal simple + stagger de las 3 cards.
- **CTA:** T1 `💬 Escribinos ahora`. Requisitos `[completar: cliente]`.
- **Copy (PRD):** "Financiación propia, sin bancos de por medio. Al contado, el mejor precio. Y recibimos tu
  usado. Vos elegís cómo."
- **DoD:** responde las 3 formas de pago; cierra con T1; datos faltantes marcados `[completar: cliente]`.

### `S8-tasacion` — Tasá tu usado (punto de entrada, cerca de `S11`)
- **Arquetipo:** D · Formulario (pero **NO** un segundo form grande competidor).
- **Layout:** bloque compacto tipo "banner" con 1 línea + botón: **"¿Solo querés saber cuánto vale el tuyo?"**
  que **abre el `C-calificador` enfocado en el paso del usado**. No es un form de 4 inputs suelto. **Mobile:** full-width.
- **Tipografía:** título display sm; copy body.
- **Color/fondo:** tinte sutil que lo separa de `S11`.
- **Motion:** hover del botón; al abrir, drawer del calificador en el paso usado.
- **CTA:** T1 `💬 Quiero mi tasación`.
- **Copy (PRD):** "¿Tenés un auto? Entregalo como parte de pago. Pasame los datos y te digo cuánto te tomo. 🚙"
- **Mejora §15:** **B03/B10** — punto de entrada al hilo único; nunca 2 columnas; reubicado lejos de `S7`.
- **DoD:** abre el calificador en el paso del usado; dispara `EV-tasacion-submit`; sin campos personales
  obligatorios; single-column.

### `S12-faq` — FAQ = motor de deflección  **[NÚCLEO]**
- **Arquetipo:** E · Servicio/denso. **Layout:** acordeón `C-faq` (`<details>`/animado), 1 columna,
  ancho lectura. **Mobile:** igual, full-width.
- **Tipografía:** pregunta body bold; respuesta body muted; ícono +/− (rota, no cambia layout).
- **Color/fondo:** superficie plana, calmada (sección de servicio, no ancla).
- **Motion:** accordion collapse animado (height/opacity con `--ease-out`); dispara `EV-faq-open`.
- **CTA:** cada respuesta **cierra el tema** (no "consultanos"), salvo la que requiere cotización real.
- **Preguntas (≥7, firmas intactas):** consignación → «NO TRABAJAMOS CONSIGNACIÓN»; precio → «CONVERSABLE»;
  parte de pago → sí (link a tasación); financiación/requisitos `[completar: cliente]`; garantía → «SOLO LO
  BUENO» `[completar detalle]`; ubicación/horario → Av. Eusebio Ayala `[completar: cliente]`; importados → `REC.IMPORT`.
- **DoD:** ≥7 preguntas autocontenidas; datos faltantes marcados; `EV-faq-open` disparando.

### `S13-cta-final` — CTA final + captación
- **Arquetipo:** D · Formulario (cierre). **Layout:** CTA T1 de urgencia **dominante** + `C-lead-form`
  fallback (nombre + WhatsApp + 1 señal) **visualmente subordinado**. **Mobile:** stack, T1 arriba full-width.
- **Tipografía:** titular `--display-lg` de cierre.
- **Color/fondo:** ancla de cierre; tinte radial rojo sutil (identidad) detrás, sin glow rojo de botón.
- **Motion:** reveal de cierre; el T1 puede tener hover magnético.
- **CTA:** **T1 dominante** `💬 Ir directo al WhatsApp`; form ≤3 campos, botón "Que me escriban".
- **Copy (PRD):** "¿Todavía no te decidís? Dejanos tu WhatsApp y te escribimos nosotros. Sin compromiso."
- **DoD:** WhatsApp primario dominante; form ≤3 campos, subordinado; dispara `EV-lead-form-submit`.

### `S14-footer` — Footer
- **Arquetipo:** E · Servicio/denso. **Layout:** dirección (Av. Eusebio Ayala) + **mapa embebido** ·
  horarios `[completar: cliente]` · redes (IG/FB/TikTok vía `logo_search`) · WhatsApp T1 · isotipo · nota
  legal. **Mobile:** 1 col apilada; mapa full-width.
- **Tipografía:** headings body bold; datos body muted; isotipo/wordmark display.
- **Color/fondo:** el más oscuro (`#000`-ish dentro de la familia cálida) o `--drk-carbon`; franja bandera fina.
- **Motion:** mínimo (sección de cierre funcional).
- **CTA:** T1 `💬 WhatsApp` + links de redes (T3).
- **DoD:** mapa embebido; links de redes correctos; WhatsApp T1; isotipo presente.

### `G-*` — Globales
- **`G-whatsapp-float`:** botón flotante circular **T1 directo** (para el ya-decidido), abajo-derecha; sube
  sobre `G-sticky-cta` en mobile. Ícono WhatsApp (no emoji suelto).
- **`G-sticky-cta`:** barra fija inferior **sólo mobile**, T1 full-width `💬 Escribinos`. Resuelve **B11**.
- **`G-seo`:** metadata, OG image, schema.org (`AutoDealer` + `Vehicle`), sitemap/robots.
- **`G-analytics`:** capa de eventos `EV-*` (PRD §8.4).

---

## 10. Componentes (registry visual)

Specs visuales de los componentes del PRD §10. Todos consumen sólo los tipos del PRD §6 (data swappable) y
usan los tokens de §3. **Estados completos obligatorios** (no sólo el estado feliz): default, hover, active,
focus, loading, empty, error.

### `C-whatsapp-cta` — botón/enlace WhatsApp calificado (T1)
- **Visual:** pill `--wpp-green` + label `--wpp-ink` + ícono WhatsApp/`💬`; hover `--glow-wpp` + `translateY(-1px)`;
  `:active scale(0.97)`. Variante **compacta** (nav) y **full** (secciones). Variante flotante (círculo).
- **Comportamiento:** genera `https://wa.me/595985861006?text=<encoded>` con el perfil (PRD §5); degrada sin
  campos (sin `undefined`); setea `origen` para analítica (no visible en el texto).
- **Estados:** loading "Abriendo WhatsApp…"; focus ring azul.

### `C-vehiculo-card` — card de vehículo (2 variantes)
- **Destacada (`S5`):** imagen dominante (parallax/hover scale), modelo/año display, **precio "desde"**
  condensado rojo (o "Consultar" si `precioDesde:null`), specs clave (caja/motor/km), badge `REC.IMPORT`,
  double-bezel. CTA **T2** "Me interesa este" → `C-calificador` con `sig-auto`.
- **Compacta (`S6`):** card 1 nivel, foto 4:3, título body bold, precio, CTA T2. Densa, liviana.
- **Estados:** hover (lift + image scale en `overflow-hidden`); `precioDesde:null`→"Consultar"; skeleton al cargar.

### `C-calificador` — wizard de calificación (modal/drawer)
- **Visual:** double-bezel `--r-lg`, barra de progreso, 1 columna, transición entre pasos (`--ease-drawer`).
- **Divulgación progresiva:** "usado = Sí" revela campos de tasación inline.
- **Estados:** validación inline por campo ("Poné tu número de WhatsApp"), reductor de riesgo "Sin compromiso.
  Te respondemos al toque.", loading en submit T1. Salida directa a WhatsApp disponible en todo paso.

### `C-tasacion` — entrada a tasación (`S8`)
- **Visual:** banner compacto (no form de 4 inputs suelto) con 1 línea + T1 `💬 Quiero mi tasación` que abre
  `C-calificador` en el paso del usado.

### `C-pilar-card` — card de diferenciador (`S4`)
- **Visual:** double-bezel; título display sm; cuerpo con firma «...» intacta; ícono/tinte de variación en
  1–2 cards. **Sin CTA por card** (el CTA es 1 por sección).

### `C-faq` — acordeón (`S12`)
- **Visual:** fila con pregunta body bold + ícono +/− que rota; respuesta con collapse animado. Dispara
  `EV-faq-open`. Autocontenida.

### `C-lead-form` — form fallback (`S13`)
- **Visual:** nombre + WhatsApp + 1 señal (select "¿qué buscás?"); label arriba, error abajo, single-column;
  botón "Que me escriban" (subordinado al T1 de la sección).
- **Estados:** validación inline, success ("Te escribimos al toque"), error claro.

### `C-stat` — contador animado (`S2`,`S10`)
- **Visual:** número display condensado `tabular-nums` + label xs uppercase; number-ticker al entrar (una vez).

### `nav` (`S0`) · `G-sticky-cta` · `G-whatsapp-float`
- Ver §9. Nav: glass + blur, show/hide, mobile hamburguesa→overlay. Sticky-cta: barra T1 fija mobile.
  Float: T1 circular directo.

---

## 10b. Integración con 21st.dev Magic MCP

> **Estado (esta sesión):** el server `21st` está **✔ Connected** pero sus tools no están cargados en la
> sesión actual (se inyectan al iniciar Claude Code). Para invocarlos **en vivo, reiniciá Claude Code**
> (verificá con `/mcp`). Este doc define **cómo** usarlos; la **implementación** (sesión nueva) los llama.

**Regla de re-tokenización (CRÍTICA).** 21st genera componentes **shadcn/ui + Tailwind con estilos propios**.
**Nunca se shippean as-is.** Todo output pasa por re-tokenización a Drako **antes** de integrarse:

1. Colores → tokens §3 (carbón cálido, `--drk-red` = identidad, **T1 verde WhatsApp**). Borrar cualquier
   acento ajeno (azul shadcn default, etc.).
2. Tipografía → Anton (display) / Geist (body). Fuera Inter.
3. Radios/sombras/espaciado → tokens §3 (shape lock, double-bezel donde aplique).
4. Jerarquía de CTA → §4 (el botón "primary" de shadcn NO es automáticamente el T1; el T1 es sólo el destino
   WhatsApp).
5. Motion → tokens §5 + `prefers-reduced-motion`.
6. Copy → voseo + firmas «...» (§0/§7 del PRD).

> shadcn/ui es sustrato válido (design-taste-frontend §2.A: "you own the code… never ship default state").
> 21st scaffolding + shadcn + tokens Drako = coherente.

**Mapa de tools → dónde usarlos:**
| Tool (comando) | Uso en Drako |
|---|---|
| `21st_magic_component_builder` (`/ui`) | andamiar componentes ricos: `C-calificador` (wizard + divulgación progresiva), `C-vehiculo-card` (hover), catálogo `S6` (layout animation), `C-faq`, marquee `S10`, `C-stat`, `G-sticky-cta`/`G-whatsapp-float` |
| `21st_magic_component_inspiration` (`/21`) | traer patrones de referencia **antes** de construir: hero, bento de pilares `S4`, muro de entregas `S10` |
| `21st_magic_component_refiner` | elevar el boceto v0 / una primera pasada a nivel premium |
| `logo_search` (SVGL) | íconos sociales IG/FB/TikTok/WhatsApp para `S2`, nav, footer (en vez de hand-roll) |

**Prompt-pattern sugerido** (para que el output ya venga cerca del sistema):
> "[componente] para landing automotriz oscura; dark carbon `#1F1B1C`, acento rojo `#DF1C24` sólo identidad,
> CTA verde WhatsApp; display condensada tipo Anton, body Geist; radios pill/16px; voseo es-PY; motion sutil
> con `prefers-reduced-motion`."

**Checklist de re-tokenización (antes de integrar cualquier output de 21st):**
- [ ] Sin Inter ni colores ajenos; tokens §3 aplicados.
- [ ] T1 = verde WhatsApp (no el "primary" por defecto); rojo sólo identidad.
- [ ] Shape lock y double-bezel respetados.
- [ ] Motion con tokens §5 + reduced-motion.
- [ ] Copy en voseo, firmas «...» intactas, emojis según §3.9.
- [ ] Estados completos (hover/active/focus/loading/empty/error).

---

## 11. Hero híbrido (`S1`) — spec detallada

Reconcilia el PRD (shader WebGL) con la skill de conversión (imagen de *outcome*). **3 capas:**

1. **Foto outcome = LCP.** Cliente feliz con su auto/llaves frente al local (foto real de Drako). Es el
   Largest Contentful Paint: `next/image` `priority`, `< 200KB`, con scrim para AA del titular. **Esta capa
   define el LCP, no el shader.**
2. **Shader WebGL ambiental (detrás).** R3F + drei, **arte-dirección:** sobre carbón, humo/energía lenta que
   sugiere el aliento del dragón + barridos tenues de luz roja/azul (franjas bandera) de **baja intensidad**,
   paleta bloqueada al sistema. Ambiental, nunca compite con el texto ni con la foto. Motivo de marca "fuerte
   sólo acá" (§7).
3. **Fallback estático.** Gradiente/imagen para: `prefers-reduced-motion`, sin soporte WebGL, y el primer
   paint. El hero **se ve completo y correcto sin el shader**.

**Estrategia LCP / carga (crítica):**
```tsx
import dynamic from "next/dynamic";
// Shader fuera del SSR y del path de LCP; monta después del paint.
const HeroShader = dynamic(() => import("./HeroShader"), {
  ssr: false,
  loading: () => null,           // el fallback estático ya está pintado debajo
});
```
- El shader se monta **post-hydration**, gated por `useReducedMotion()` + detección de WebGL. Si cualquiera
  falla → sólo fallback.
- `Canvas` de R3F con `dpr` acotado (`[1, 1.5]`), `frameloop="demand"` o pausado fuera de viewport, sin
  bloquear el hilo principal.
- **DoD del hero:** LCP < 2.5s medido con el shader **desactivado** (la foto manda); shader nunca en el
  camino del first paint; `prefers-reduced-motion` → estático; titular ≤3 líneas; 1 CTA dominante (T2).

---

## 12. Accesibilidad y mobile

- **Contraste AA** auditado (§3.1): 4.5:1 body / 3:1 texto grande. Botones y forms verificados (el verde
  lleva tinta casi-negra; el rojo no es body text).
- **Tap targets ≥ 48×48px**; fuente base **≥ 16px** (evita zoom iOS en inputs).
- **Sin scroll horizontal:** `main` con `overflow-x-hidden`; animaciones off-screen no generan scrollbar.
- **Teclado:** foco visible (ring azul), orden lógico, wizard y forms navegables; `Esc` cierra modal/drawer.
- **`prefers-reduced-motion / -transparency / -contrast`** respetados (§5.4).
- **Mobile:** `G-sticky-cta` real (T1 full-width) + nav mobile con overlay (resuelve **B11**); colapso 1
  columna declarado por sección; imágenes responsive (`max-width:100%`).

---

## 13. Checklist pre-flight (puerta final antes de implementar)

Merge del pre-flight de las skills + PRD §13 + mejoras §15 (`B01`–`B13`).

**Jerarquía y conversión**
- [ ] `B01` — 1 sola identidad de acción: **verde = conversión, rojo = identidad**; máx 1 CTA dominante/viewport.
- [ ] `B06` — `S4` con 1 CTA de sección (sin 4 "Consultar").
- [ ] `B07` — léxico CTA verbo+valor en voseo; `💬` sólo en T1; sin "Enviar/Consultar" a secas.
- [ ] Sin CTAs de intención duplicada; label del botón cabe en 1 línea en desktop.

**Estructura y ritmo**
- [ ] `B02` — `S5` (editorial) ≠ `S6` (grilla densa); nunca dos grillas iguales seguidas.
- [ ] `B03/B08` — calificador + tasación en un solo hilo; `S7` modal/drawer; sin 2 forms grandes seguidos.
- [ ] `B04` — arquetipos de sección alternados; sin monotonía de "caja oscura"; fondos varían.
- [ ] `B05` — `S9` renderizado antes de la conversión.
- [ ] `B09` — `S2` separa slogan de métricas + suma "autos entregados".
- [ ] Eyebrow ≤ 1 cada 3 secciones; una familia de layout no se repite; máx 2 split imagen+texto seguidos.
- [ ] Bento sin celdas vacías (`grid-flow-dense`); hero ≤3 líneas y entra en viewport.

**Craft visual**
- [ ] Sin fuentes prohibidas (Inter fuera); Anton/Geist vía `next/font`.
- [ ] Tokens §3 aplicados; sin valores mágicos; shape lock respetado; double-bezel en cards ancla.
- [ ] Sin sombras negras duras ni bordes 1px grises genéricos; glow sólo en T1.
- [ ] Íconos Phosphor 1 familia; emojis sólo como marcadores (§3.9); logos vía `logo_search`.
- [ ] Motivo dragón/bandera "firma controlada" (fuerte sólo en hero).

**Motion y performance**
- [ ] Transiciones con cubic-bezier propias (no `linear`/`ease-in-out` default); nada entra estático.
- [ ] Sólo `transform`+`opacity`; `backdrop-blur` sólo en fixed/sticky.
- [ ] `prefers-reduced-motion/-transparency/-contrast` respetados; shader hero con fallback.
- [ ] LCP mobile < 2.5s (foto, shader diferido); hero < 200KB; página < 2MB.

**Contenido y datos**
- [ ] Firmas «NO TRABAJAMOS CONSIGNACIÓN» / «SOLO LO BUENO» / «CONVERSABLE» / «Recibimos tu vehículo como
  parte de pago» intactas; voseo en todo copy.
- [ ] `S4b` ≤80 palabras, foto real, no re-lista pilares.
- [ ] FAQ ≥7 autocontenidas; datos faltantes `[completar: cliente]`.
- [ ] Precios "desde"; `precioDesde:null`→"Consultar"; data swappable; tipos del PRD §6.
- [ ] SEO: SSR + schema.org (`AutoDealer`+`Vehicle`) + OG + sitemap; eventos `EV-*` disparando.

**Mobile / a11y**
- [ ] `B10/B12` — forms single-column, validación inline, reductor de riesgo.
- [ ] `B11` — sticky CTA mobile real + nav mobile.
- [ ] `B13` — corregir typos/markup del boceto (`Instagam`, `<a><button>` anidado).
- [ ] Tap ≥48px, fuente ≥16px, sin scroll horizontal, contraste AA, teclado.

**Integración 21st**
- [ ] Todo output de 21st re-tokenizado (checklist §10b) antes de integrarse.

---

## 14. Trazabilidad (decisión de diseño → fuente)

| Decisión de diseño | Fuente |
|---|---|
| Carbón cálido `#1F1B1C` (corrige `#050505`) | DMR §3.1 (decisión de carbón cálido) |
| Rojo = identidad / verde = conversión | PRD §15.2 + design-taste-frontend (color/CTA lock) |
| Display condensada (Anton) fiel al wordmark | DMR §3.2 + decisión cliente ("showroom premium") |
| Body Geist (fuera Inter) | high-end-visual-design / design-taste-frontend (ban Inter) |
| Emojis como marcadores | DMR §5 + design-taste-frontend §3.D (override social-native) |
| Hero híbrido (foto LCP + shader) | PRD §S1 (shader) + landing-page-design (hero = outcome) + decisión cliente |
| Arquetipos de ritmo visual | PRD §15.5 (B04) + design-taste-frontend §4.7 |
| Tokens de easing/duración/spring | review-animations/STANDARDS + apple-design |
| Lenis+GSAP / Motion / next/font (API) | context7 (verificado 2026-07) |
| Firma controlada dragón/bandera | DMR §3.1/§3.3 (isotipo) + brandkit (restraint) |
| Fotos reales (slots) | DMR §3.3 (fotografía 100% propia) + decisión cliente |
| Orden de render (S9 antes de conversión) | PRD §15.6 (B05) |
| Integración/re-tokenización 21st | design-taste-frontend §2.A (shadcn "never ship default") |

---

> **Siguiente paso.** Este doc está listo para implementar. Para usar los tools de 21st en vivo,
> reiniciá Claude Code (sesión nueva). Cualquier sección se puede ajustar comentando su número
> (ej. "§3.1 color" o "§9 · S5-showcase") — la modificamos juntos.




