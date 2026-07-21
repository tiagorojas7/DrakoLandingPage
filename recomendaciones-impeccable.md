# Recomendaciones de UI/UX — Landing Drako Automotores

> Hoja de ruta basada en la skill **impeccable** (`.agents/skills/2-diseno-pulido-y-auditoria-de-ui-ux/impeccable/`).
> Es un plan de acción, **no** una implementación. Cada punto indica **qué comando** aplicar, **sobre qué sección/archivo** y **por qué**.
>
> **Alcance:** este documento se enfoca en las secciones que **no** están siendo intervenidas en esta tanda por otros agentes (Nav, Solución, Showcase, Catálogo, CalificadorSection, Financiación, Tasación). Concentra el esfuerzo en **Hero, Confianza, Problema, Quiénes Somos, Entregas, FAQ, CTA Final, Footer** y en **mejoras transversales** de todo el sitio.

---

## 1. Resumen de señales (qué reportaron los scripts)

### `context.mjs` → falta `PRODUCT.md`
El script devolvió **`NO_PRODUCT_MD`**: el proyecto **no tiene `PRODUCT.md`**. Sí existe un `DESIGN.md` muy completo (design system, tokens, motion, IDs de sección) y un PRD referenciado.

- **Recomendación:** correr `$impeccable init` (o `document`) una vez para generar `PRODUCT.md` con el registro/negocio/audiencia. No bloquea nada, pero es el "contrato de contexto" que el resto de los comandos de la skill leen para no trabajar a ciegas. Bajo esfuerzo, alto valor a futuro (cada auditoría posterior arranca con contexto real en vez de inferirlo del código).
- El proyecto **nunca fue "critiqueado"** con la skill (no hay snapshot de `critique`). Antes de un `polish` grande conviene un `$impeccable critique` de la página completa para tener una línea base de puntaje/prioridades.

### `detect.mjs` (motor local de "slop", sin red) → **gradient-text**
Corrido sobre las 8 secciones del alcance + `globals.css` + secciones vecinas. Único defecto que el motor marca como **warning** (es una prohibición dura de la skill: *"gradient text"*):

| Archivo | Línea | Hallazgo |
|---|---|---|
| `components/sections/Confianza.tsx` | **96** | Slogan «SOLO LO BUENO» renderizado como **texto con gradiente** (`bg-clip-text` + `bg-gradient`). |
| `app/globals.css` | **435** | Utilidad `.text-gradient-drako` (gradiente sobre texto). |
| `app/globals.css` | **443** | Utilidad `.text-gradient-flag` (gradiente sobre texto). |

> Nota: el `detect.mjs` es un motor liviano y **conservador** para TSX/CSS (detecta un puñado de familias: gradient-text, eyebrows, over-rounding, ghost-card, stripes, etc.). Que solo aparezca gradient-text **no** significa que no haya más para mejorar: los hallazgos de las secciones 2–3 salen de la lectura del código contra las reglas de `SKILL.md`, no del motor. Se puede re-correr manualmente en cualquier momento:
> `node .agents/skills/2-diseno-pulido-y-auditoria-de-ui-ux/impeccable/scripts/detect.mjs --json components/sections/*.tsx`

---

## 2. Recomendaciones priorizadas

### 🔴 Alto impacto

**A1 · `typeset` / `quieter` → Confianza.tsx:96 — sacar el gradiente del slogan de marca.**
La firma «SOLO LO BUENO» está pintada con un gradiente rojo (`from-drako via-drako-bright to-[#ff7a80]`). Es una de las **prohibiciones absolutas** de la skill ("gradient text es decorativo, nunca significativo"). Además es *la frase de marca* — merece máximo peso, no un efecto que la lee como IA. Reemplazar por **color sólido** (`text-drako` o `text-cloud`) y dar énfasis con **peso/tamaño**, no con gradiente. Mientras estemos ahí: revisar las utilidades muertas `.text-gradient-drako` / `.text-gradient-flag` en `globals.css:435-447` (no se usan en componentes) y eliminarlas para que nadie las reintroduzca.

**A2 · `audit` / `harden` → contraste de texto terciario (`muted-2`) en todo el sitio.**
Medición real de contraste WCAG del token `--color-muted-2` (`#8a8283`):

| Sobre fondo | Ratio | Veredicto (texto normal, AA = 4.5:1) |
|---|---|---|
| `carbon` (base) | 4.55 | Pasa por poco |
| `ink` (footer) | 5.01 | Pasa |
| `surface` | **4.13** | **Falla** |
| `elevated` (inputs) | **3.65** | **Falla** |

`muted-2` se usa como color de **placeholder** (`globals.css:190`) sobre inputs (`elevated`/`surface`) → **3.65–4.13:1, falla AA**. La skill marca explícitamente que *el placeholder necesita 4.5:1, no el gris muted por defecto*. También lo usa el bottom-bar del Footer (13px) y captions. **Acción:** subir `--color-muted-2` hacia el extremo `cloud` del ramp (apuntar a ≥4.5:1 sobre `elevated`), o usar `muted` (que da 6:1) para placeholders y textos <18px. Es el arreglo de accesibilidad de mayor retorno.

**A3 · `harden` → Problema.tsx:88 — el texto arranca casi invisible (opacity 0.12).**
El párrafo protagonista se renderiza con `opacity: 0.12` inline y solo se revela con un `scrub` de GSAP al scrollear. Riesgo: si el JS no corre (render headless, error, o el usuario no llega a scrollear hasta el final del rango), el mensaje central de la sección queda **ilegible al 12%**. La skill es explícita: *"las animaciones de reveal deben realzar un default ya visible; no condicionar la visibilidad a una transición"*. **Acción:** subir el piso a ~0.35–0.4 (legible sin animar) y que el scrub lleve de ahí a 1, o revelar por línea en vez de por palabra desde un estado ya legible. Con `prefers-reduced-motion` ya queda a opacidad plena (correcto) — el problema es el usuario **sin** reduced-motion.

**A4 · `polish` → Hero.tsx (headline) baja de `display-xl` (108px) al techo de la skill.**
`--text-display-xl` tiene `clamp(... , 6.75rem)` = **108px** de máximo, y el H1 del Hero lo usa. La skill fija el **techo de heading hero/display en clamp() max ≤ 6rem (~96px)**: por encima "la página grita, no diseña". **Acción:** bajar el max de `display-xl` a ≤6rem (o usar `display-lg`, que ya tope 5.5rem). Es un ajuste de un token; mejora percepción de craft sin tocar layout.

### 🟡 Medio impacto

**M1 · `typeset` / `quieter` → epidemia de "eyebrows" (kicker uppercase en casi toda sección).**
Hay ~9 secciones con el mismo patrón "texto chico mayúsculas con tracking" arriba del título: Hero ("Usados importados · Asunción"), Confianza ("La comunidad Drako"), FAQ ("FAQ"), Financiación ("Cómo pagar"), ComoComprar, Catálogo, Tasación, Solución, Showcase. La skill lo llama **tell de IA**: *"un kicker con nombre propio como sistema de marca es voz; un eyebrow en cada sección es gramática de IA"*. **Acción (transversal):** elegir otra cadencia — dejar el eyebrow solo donde aporta (2–3 secciones clave) y variar el resto (arranque directo por el H2, o un lead corto). Empezar por las del alcance: **FAQ:38, Confianza:94, Footer:93** (este último es un `<h3>` de columna, se puede resolver distinto).

**M2 · `animate` / `polish` → romper el "reflejo uniforme" de entrada.**
Casi todas las secciones entran con el mismo `whileInView` `opacity + y:24` fade-up (Confianza, Entregas, FAQ, CTA Final…). La skill acepta el motion, pero marca como tell *"el reflejo uniforme: una entrada idéntica aplicada a cada sección"*. **Acción:** que cada reveal encaje con lo que revela (p. ej. stagger en la grilla de métricas de Confianza, wipe/mask en el heading del CTA Final, entrada lateral ya presente en FAQ). El easing `[0.23,1,0.32,1]` compartido está bien — no lo toquen; lo que hay que variar es la *coreografía*, no la curva.

**M3 · `quieter` → glassmorphism decorativo en tarjetas.**
`Entregas.tsx` (cards de testimonio, `backdrop-blur-sm`) y `CtaFinal.tsx:119` (form fallback, `backdrop-blur-md`) usan glass como decoración por defecto. La skill: *"glassmorphism como default → raro y con propósito, o nada"*. Sobre fondos oscuros con imágenes detrás el blur no aporta legibilidad real. **Acción:** evaluar reemplazar el blur por una superficie sólida (`surface`/`elevated`) con hairline; el nav translúcido (`.glass`) sí es un uso legítimo y se mantiene.

**M4 · `clarify` / `harden` → CTA Final: el form dice "guardamos tu WhatsApp" pero no persiste.**
En `CtaFinal.tsx:34-43` el submit solo dispara analytics y muestra "¡Listo!… te contactamos nosotros", sin enviar el lead a ningún lado. Para una landing cuyo objetivo **es** capturar leads calificados, es el punto más caro de fallar. **Acción:** conectar el submit a un endpoint/WhatsApp deep-link real y endurecer estados (loading, error de red, doble submit). Hoy el usuario cree que dejó su dato y no salió a ningún lado.

### 🟢 Bajo impacto (pulido fino)

**B1 · `polish` → Quiénes Somos: par borde+sombra ancha (patrón "ghost-card").**
`QuienesSomos.tsx:40` combina `ring-1 ring-border` + `shadow-[var(--shadow-amb)]` (sombra de 48px de blur). La skill desaconseja borde 1px + sombra ≥16px como decoración en el mismo elemento. En una foto es tolerable, pero conviene elegir uno (o borde, o sombra definida). Revisar también las cards de Catálogo (`bg-gradient + shadow-amb + ring`) — fuera de alcance directo, anotarlo.

**B2 · `polish` → Footer/CTA Final: watermarks de marca muy tenues.**
El "DRAKO" gigante del Footer (`white/[0.030]`) y el isotipo del CTA Final (`opacity-[0.09]`) están al borde de no verse. No es un bug — pero si la idea es "firma de identidad recurrente", subir un punto de opacidad la hace intencional en vez de accidental. Cosmético.

**B3 · `delight` → Confianza / Entregas: rematar el count-up.**
El contador animado de Confianza y el marquee de Entregas ya tienen vida. Un toque de `delight` de bajo costo: un micro-pop al terminar el count-up, o resaltar "autos entregados" (el número que más vende confianza). Solo si sobra tiempo — no es prioridad.

---

## 3. Mejoras transversales (todo el sitio)

1. **`audit` de accesibilidad completo.** Además de A2 (contraste `muted-2`): verificar orden de foco, `aria` de los acordeones/carruseles, jerarquía de headings (que no haya saltos H2→H4), y focus-visible en todos los interactivos. El focus-ring azul (`flag-focus`) ya está definido a nivel base — bien.
2. **`typeset` de consistencia.** Resolver M1 (eyebrows) y A4 (techo display) de forma sistémica sobre los tokens de `globals.css`, no sección por sección. El par tipográfico Oswald (display condensada) + Geist (body) es correcto y **no** está en la lista de fuentes-reflejo de la skill — mantenerlo. (Nota menor: `DESIGN.md` menciona "Anton", el código usa Oswald; alinear la doc.)
3. **`optimize` de performance.** El sitio carga GSAP+ScrollTrigger, Motion, Lenis y (según DESIGN.md) R3F/drei. Auditar que lo pesado (WebGL/shader del hero) sea **lazy** y no entre al bundle crítico ni compita con el LCP (la foto del hero ya es `priority`, bien). Confirmar `will-change`/`transform`-only en las animaciones de scroll para no forzar layout.
4. **`harden` de motion/edge-cases.** Un solo criterio para "reveal que arranca legible" (arreglar A3 y auditar el resto), y textos con datos variables (números grandes en el count-up, nombres largos en testimonios, horarios `[completar: cliente]` del Footer).
5. **Consistencia de motion.** El easing y el patrón `useReducedMotion()` están aplicados de forma pareja (muy bien). El trabajo transversal es de *coreografía* (M2), no de curvas.

---

## 4. Qué NO tocar / qué ya está bien

- **Sistema de tokens (`globals.css`)** — sólido: familia carbón cálido, escala fluida con `clamp()`, radios topados en 24px (sin over-rounding), z-index y easing con nombre. No rehacer; solo ajustar los valores puntuales citados (A2, A4).
- **Jerarquía de CTAs (una acción = un color).** Verde = WhatsApp/conversión, rojo = identidad. Está bien resuelto y es un boundary del PRD/DESIGN.md — **no** inventar un tercer color de acción ni "mejorar" el sistema de botones.
- **`prefers-reduced-motion` / `prefers-reduced-transparency` / `prefers-contrast`.** Ya cubiertos a nivel CSS **y** con `useReducedMotion()` en componentes. Excelente base de accesibilidad de motion — no tocar.
- **Contraste del texto principal (`cloud`) y secundario (`muted`).** 12–17:1 y 6–8:1 respectivamente. AA/AAA de sobra. El problema de contraste es **solo** `muted-2` (A2).
- **Fotos reales como material central** (Hero, Quiénes Somos, Entregas). Es exactamente lo que pide la skill ("imagen real primero"). No reemplazar por ilustraciones ni divs decorativos.
- **El pairing tipográfico y el uso de marquee/count-up.** Correctos y con pausa en hover / fallback reduced-motion. Solo pulir remates (B3), no reescribir.
- **No duplicar trabajo en curso:** Nav, Solución, Showcase, Catálogo, CalificadorSection, Financiación y Tasación ya están siendo intervenidos por otros agentes — no incluirlos en este backlog.

---

### Orden sugerido de ejecución
1. `init` (crear `PRODUCT.md`) + `critique` de la página completa → línea base.
2. Alto impacto: **A1** (gradient slogan), **A2** (contraste placeholders/muted-2), **A3** (Problema opacity), **A4** (techo display).
3. Medio: **M4** (form real del CTA), **M1** (eyebrows), **M2** (coreografía), **M3** (glass).
4. Transversales: `audit` a11y + `optimize` performance.
5. Bajo/`delight`: solo si sobra tiempo.
