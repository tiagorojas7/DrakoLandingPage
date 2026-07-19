---
title: "PRD — Landing Page Drako Automotores"
cliente: "Drako Automotores"
tipo: "Product Requirements Document"
version: "1.2"
fecha: "2026-07-15"
estado: "aprobado-para-diseño"
idioma_producto: "es-PY (voseo)"
objetivo_norte: "Maximizar CONTACTOS CALIFICADOS de WhatsApp (no volumen de mensajes)"
agentes_consumidores:
  - design-system   # define paleta aplicada, tipografía, tokens, tratamiento de shaders/motion
  - implementacion  # construye la landing en el stack definido
fuente_verdad:
  - "dmr-drako-automotores.md"            # DMR: negocio, persona, identidad, FODA
  - ".agents/skills/landing-page-design/SKILL.md"  # reglas de conversión
stack:
  framework: "Next.js (App Router) + TypeScript"
  estilos: "Tailwind CSS"
  motion_ui: "Framer Motion"
  scroll_timelines: "GSAP + ScrollTrigger"
  shaders_3d: "React Three Fiber + drei"
  smooth_scroll: "Lenis"
conversion:
  canal_unico: "WhatsApp"
  numero_local: "0985 861 006"
  numero_intl: "595985861006"
---

# PRD — Landing Page Drako Automotores

## Cómo leer este documento (para agentes)

Convenciones parseables usadas en todo el PRD:

| Marcador | Significado |
|---|---|
| `> DECISIÓN:` | Elección ya confirmada por el cliente. No re-litigar. |
| `> DISEÑO:` | Decisión visual **delegada** al agente de design-system (paleta/tipografía/motion fino). El PRD da el *qué/por qué*, no el *cómo se ve*. |
| `> COPY:` | Texto candidato en voseo. Borrador editable; respeta la voz. |
| `> MEJORA:` | Corrección/refinamiento **obligatorio** surgido de la auditoría del boceto v0 (§15). |
| `«...»` | **Firma literal del DMR**. Se usa textual, NO se parafrasea. |
| `S#-slug` | ID estable de **sección** (ej. `S7-calificador`). |
| `C-slug` | ID estable de **componente** reutilizable (ej. `C-vehiculo-card`). |
| `EV-slug` | ID de **evento de analítica**. |

- IDs = contrato entre agentes. No renombrar sin actualizar el Registry (§10).
- El orden de secciones ES la arquitectura de conversión. No reordenar sin justificación.

> **v1.1:** este PRD incorpora la **auditoría del primer boceto estructural** (`boceto/index.html`).
> Las mejoras obligatorias están en **§15** y referenciadas con `> MEJORA:` en las secciones afectadas.

---

## 1. Resumen ejecutivo y objetivo

Drako Automotores vende usados importados en Asunción 100% por redes sociales, cerrando todo por
**un único WhatsApp** (`0985 861 006`). Hoy ese canal se satura de consultas que no llevan a la
venta (curiosos, "¿cuánto sale?", "¿dónde están?", "¿aceptan mi auto?"), y agotan al dueño.

**Esta landing NO busca más mensajes: busca MEJORES mensajes.** Es un **filtro**: absorbe el ruido
con auto-servicio, genera deseo y confianza, **califica** al visitante, y deriva a WhatsApp sólo al
comprador real — **con el contexto ya cargado** (auto de interés + perfil de pago). De paso crea el
activo propio indexable que el DMR marca como ausente (debilidad + oportunidad).

> DECISIÓN: Métrica norte = **contacto calificado de WhatsApp** (mensaje que llega con auto/Ref. y
> al menos una señal de perfil), no la apertura total del chat.

### 1.1. Principio rector — la landing como filtro de leads

| # | Función del filtro | Cómo se implementa en la página |
|---|---|---|
| 1 | **Deflectar el ruido** | FAQ-motor (`S12`), precios "desde" (`S5`/`S6`), "Cómo comprar" (`S9`), footer con ubicación/horarios (`S14`) responden lo que hoy se pregunta por chat. |
| 2 | **Calificar antes de contactar** | Calificador (`S7`) y "Tasá tu usado" (`S8`) arman el perfil en la página. |
| 3 | **Handoff calificado** | Todo CTA de WhatsApp (`C-whatsapp-cta`) va pre-cargado con auto + señales (§5). |
| 4 | **Copy que auto-selecciona** | Mensajes que hablan al comprador serio (contado / parte de pago / requisitos) para que el curioso se retire solo (§7). |

---

## 2. Objetivos, no-objetivos y KPIs

### 2.1. Objetivos
- O1 — Aumentar la **proporción de leads calificados** que llegan a WhatsApp.
- O2 — **Reducir la carga** de consultas no-calificadas al dueño (deflección).
- O3 — Crear un **activo propio indexable** (SEO) que no dependa del algoritmo de terceros.
- O4 — Formalizar **prueba social** (ritual de foto de entrega) que hoy no se capitaliza.

### 2.2. No-objetivos
- NO es e-commerce: sin carrito, checkout ni pago online. El cierre es humano por WhatsApp.
- NO reemplaza el trato personal de Drako: lo potencia entregando el lead ya tibio.
- NO persigue volumen bruto de mensajes.
- NO incluye (esta fase): CMS, panel de stock, login, multi-idioma (ver §12).

### 2.3. KPIs

| KPI | Definición | Meta orientativa |
|---|---|---|
| Tasa de contacto calificado | Contactos WA con auto/Ref. + ≥1 señal / total contactos WA | ≥ 60% |
| % perfil completo | Contactos con auto + usado(si) + forma de pago | ≥ 40% |
| Tasa de deflección | Sesiones que abren FAQ/"cómo comprar" y NO piden contacto genérico | monitorear tendencia |
| Submits calificador (`S7`) | Envíos completados de `C-calificador` | monitorear |
| Submits tasación (`S8`) | Envíos de `C-tasacion-form` | monitorear |
| Scroll depth | % que llega a `S9`+ | ≥ 50% |
| LCP | Largest Contentful Paint (mobile) | < 2.5 s |

---

## 3. Buyer persona y criterio de calificación

### 3.1. Persona — "Diego" (DMR §4)
Comprador práctico de Asunción; **ya tiene auto** y quiere renovar; **negocia en conversación**,
no en proceso autogestionado; **sensible al precio, paga al contado**; interactúa en redes (comenta,
espera respuesta); llega muchas veces por **entretenimiento/humor** antes que por intención de compra;
**desconfía de intermediarios/consignatarios**.

### 3.2. Jerarquía de mensajes (orden en que la página debe convencer)
`Confianza` (dueños, «NO TRABAJAMOS CONSIGNACIÓN») → `Deseo` (autos curados, «SOLO LO BUENO») →
`Facilidad` (WhatsApp directo, financiación propia, parte de pago) → `Urgencia` («llevátelo hoy»).

### 3.3. Definición operativa de "lead calificado"
> DECISIÓN: Un lead es calificado cuando aporta **al menos una** de estas señales (idealmente las 3):

| ID señal | Señal | Por qué califica (DMR) |
|---|---|---|
| `sig-auto` | Auto/modelo específico de interés (Ref.) | Interés puntual = más abajo en el embudo, no "mirando". |
| `sig-usado` | Tiene usado para entregar (parte de pago) | Sólo quien renueva tiene auto para dar; intención real. |
| `sig-pago` | Forma de pago (contado / financiado) | Contado = ideal para Drako («mejor precio contado»); separa capacidad. |

> Nota: NO se pide identidad ni datos sensibles para calificar. La calificación es sobre **intención
> y perfil de compra**, no sobre datos personales (eso baja fricción y respeta la regla del skill de
> "mínimos campos").

---

## 4. Arquitectura de la página (esqueleto de conversión + filtrado)

> DECISIÓN: Página **única, long-scroll, mobile-first**. Un solo CTA primario (WhatsApp calificado),
> repetido tras cada bloque. Secuencia basada en el orden probado del skill, adaptada al rubro y al
> objetivo de calificación.

### 4.1. Mapa de secciones

| Orden | ID | Sección | Rol en el filtro | CTA principal |
|---|---|---|---|---|
| 0 | `S0-nav` | Nav sticky + barra CTA | — | `C-whatsapp-cta` (directo) |
| 1 | `S1-hero` | Hero | Auto-selección | `C-calificador` ("Encontrá tu auto") |
| 2 | `S2-confianza` | Barra de confianza | Confianza | — |
| 3 | `S3-problema` | El problema | Empatía / auto-selección | — |
| 4 | `S4-solucion` | La solución / diferenciadores | Confianza | `C-whatsapp-cta` |
| 4b | `S4b-quienes-somos` | Quiénes somos | Confianza / humanización | 1 CTA ligero (T3 "Ver stock" o T1 compacto) |
| 5 | `S5-showcase` | Showcase curado | Deseo + filtro precio | `C-vehiculo-card` → calificador |
| 6 | `S6-catalogo` | Catálogo filtrable | Deseo + filtro precio/self-serve | `C-vehiculo-card` → calificador |
| 7 | `S7-calificador` | Calificador "Encontrá tu auto" | **Calificación (núcleo)** | WhatsApp pre-cargado |
| 8 | `S8-tasacion` | Tasá tu usado | Calificación (`sig-usado`) | WhatsApp pre-cargado |
| 9 | `S9-como-comprar` | Cómo comprar (3 pasos) | Deflección proceso | `C-whatsapp-cta` |
| 10 | `S10-entregas` | Galería de entregas / prueba social | Confianza | — |
| 11 | `S11-financiacion` | Facilidades / financiación | Deflección pago | `C-whatsapp-cta` |
| 12 | `S12-faq` | FAQ = motor de deflección | **Deflección (núcleo)** | `C-whatsapp-cta` |
| 13 | `S13-cta-final` | CTA final + captación | Cierre + captura | WhatsApp + `C-lead-form` |
| 14 | `S14-footer` | Footer | Deflección ubicación/horarios | `C-whatsapp-cta` |
| — | `G-*` | Globales (flotante, sticky, SEO) | Acceso + descubrimiento | `C-whatsapp-cta` (directo) |

### 4.2. Detalle por sección

Cada sección lista: **Objetivo · Rol en filtro · Contenido/elementos · Copy · Animación · CTA · DoD.**

---

#### `S0-nav` — Nav sticky + barra CTA
- **Objetivo:** acceso permanente a la marca y al contacto.
- **Elementos:** isotipo Drako (dragón/bandera) · anclas a `S6-catalogo`, `S11-financiacion`,
  `S12-faq` · `C-whatsapp-cta` (variante compacta, directo).
- **Mobile:** barra CTA **fija inferior** con WhatsApp full-width (`G-sticky-cta`).
- > COPY: botón nav → "Escribinos". Ancla → "Ver stock".
- > DISEÑO: comportamiento show/hide al scroll, glass/solid, contraste del CTA.
- **DoD:** CTA visible en todo momento (desktop top / mobile bottom); tap target ≥ 48px.

#### `S1-hero` — Hero
- **Objetivo:** comunicar valor en 5s y arrancar la calificación.
- **Rol en filtro:** auto-selección — el mensaje deja claro para quién es Drako.
- **Elementos:** headline (6–12 palabras, outcome) · subheadline (15–25) · imagen **outcome**
  (entrega de llaves / cliente feliz con su auto, NO screenshot) · CTA primario = abre
  `C-calificador` · CTA secundario = "Ver stock" (`S6`) · microcopy de confianza («NO TRABAJAMOS
  CONSIGNACIÓN»).
- > COPY (candidatos, elegir 1): 
  - "Comprá tu próximo auto sin intermediarios ni vueltas."
  - "El auto que buscás, de dueño directo. Sin consignación."
  - subhead: "Somos dueños de todo lo que vendés acá. Elegí, negociá directo y llevátelo hoy. «SOLO LO BUENO»."
  - CTA primario: "Encontrá tu auto" · secundario: "Ver stock"
- > DISEÑO: fondo **shader WebGL** (motivo dragón + franjas bandera, sutil), reveal del titular,
  parallax. Debe tener **fallback estático** (imagen/gradiente) y respetar `prefers-reduced-motion`.
- **Animación:** entrada del titular + shader de fondo lazy (no bloquea LCP).
- **DoD:** LCP < 2.5s con shader diferido; CTA primario abre `S7`; imagen = outcome, no UI.

#### `S2-confianza` — Barra de confianza (social proof bar)
- **Objetivo:** prueba de escala inmediata bajo el hero (regla del skill: social proof tras hero).
- **Elementos (datos reales DMR):** «SOLO LO BUENO» · +98.8K seguidores TikTok · +867K likes ·
  +39K Facebook · +31K Instagram · íconos IG/FB/TikTok.
- > COPY: "Miles ya nos siguen y compran acá 👇" (voseo, emoji-marcador).
- > DISEÑO: contadores animados al entrar en viewport; tratamiento tipo "logos/estadísticas".
- **DoD:** números configurables desde data (no hardcode en JSX); animan una sola vez.

#### `S3-problema` — El problema
- **Objetivo:** crear empatía con el dolor del comprador y auto-seleccionar audiencia.
- **Contenido:** la desconfianza al comprar usado — intermediarios, consignatarios, autos
  "maquillados", precios inflados por comisión.
- > COPY: "Comprar usado da miedo: no sabés si el que te vende es el dueño o solo intermedia. Con
  consignación, nadie te responde por el auto." → puente a `S4`.
- > DISEÑO: scroll-triggered, texto revelado por líneas.
- **DoD:** conecta explícitamente el dolor con el diferenciador de `S4`.

#### `S4-solucion` — La solución / diferenciadores
- **Objetivo:** posicionar el diferenciador central como respuesta al dolor.
- **Pilares (4 cards, `C-pilar-card`):**
  1. **Dueños del stock** — «NO TRABAJAMOS CONSIGNACIÓN». Respondemos por cada auto.
  2. **Curaduría** — «SOLO LO BUENO». No entra cualquier auto.
  3. **Negociás directo** — precio «CONVERSABLE», sin comisiones de por medio.
  4. **Financiación propia + parte de pago** — «Recibimos tu vehículo como parte de pago».
- > COPY: títulos cortos en voseo; cada card cierra con micro-CTA `C-whatsapp-cta`.
- > DISEÑO: entrada con stagger/parallax de cards.
- > MEJORA (§15.2 / B06): los 4 `C-pilar-card` NO llevan un CTA cada uno (hoy hay 4 «Consultar» idénticos = ruido). Un solo CTA T1 para toda la sección.
- **DoD:** los 4 pilares presentes con las firmas literales intactas.

#### `S4b-quienes-somos` — Quiénes somos
- **Objetivo:** dar contexto de identidad al **usuario nuevo** (el que llega frío desde un video de
  TikTok sin conocer la marca): qué es Drako, qué hace y por qué es distinto. Humaniza y genera confianza.
- **Rol en filtro:** confianza / credibilidad. NO es paso de conversión ni de calificación.
- > NOTA (anti-redundancia, §15 / B02): **NO repite los 4 pilares de `S4`**. `S4` = la *oferta*
  (argumento "por qué comprar acá"); `S4b` = la *identidad* (quiénes son las personas y el negocio
  detrás). Los diferenciadores se **sintetizan en 1 línea**, no se re-listan.
- **Ubicación:** insertada como `S4b` para **no renumerar `S5`–`S14`** (contrato de IDs con el boceto
  intacto). Render **después de `S4-solucion`**, antes de "cómo comprar"/showcase. Breve y escaneable:
  quien ya conoce Drako la pasa de largo sin fricción.
- **Contenido/elementos:**
  - **Qué hacen** (1 línea): compra-venta directa de usados importados en Asunción.
  - **Por qué distintos** (síntesis, 1 línea): dueños del stock, no intermediarios ni consignación; «SOLO LO BUENO».
  - **Quiénes son** (humanización): equipo con cara visible (chomba roja) · **local físico real** en
    Av. Eusebio Ayala (prueba de que existen y permanecen) · comunidad de miles en redes · identidad
    paraguaya (dragón + bandera).
  - **Foto real** del equipo/local (no stock; coherente con DMR §3.3 — fotografía 100% propia).
- > COPY (candidato, ≤ ~80 palabras, voseo):
  - Título: "Somos Drako. Y sí, somos de verdad."
  - Cuerpo: "Compramos y vendemos usados importados en Asunción. La diferencia es simple: los autos
    que ves son nuestros — no intermediamos ni trabajamos con consignación. Elegimos «SOLO LO BUENO»,
    te atendemos nosotros mismos y respondemos por cada auto. Estamos en Av. Eusebio Ayala: pasá a
    vernos cuando quieras."
  - Micro (opcional): "Miles nos siguen todos los días en TikTok, Instagram y Facebook."
- > DISEÑO: tratamiento **humano/cálido** con la foto real como protagonista — buen candidato para un
  arquetipo de sección distinto (§15.5, ritmo visual) que rompa la monotonía de "caja oscura". Reveal
  de foto + texto por líneas.
- **CTA:** **una sola** y ligera (no competir): recomendado T3 "Ver stock" o `C-whatsapp-cta` compacto (T1).
- **DoD:** cuerpo ≤ ~80 palabras; foto real (no stock); menciona ubicación; NO re-lista los pilares de
  `S4`; 1 solo CTA.

#### `S5-showcase` — Showcase curado
- **Objetivo:** generar deseo con 4–6 autos héroe seleccionados.
- **Rol en filtro:** deseo + **filtro de presupuesto** (muestra "desde Gs X").
- **Elementos:** `C-vehiculo-card` (destacados) con foto 3/4 frontal, modelo/año, **precio "desde"**,
  specs clave (caja, motor, km), badge `REC.IMPORT`. CTA de card → abre `C-calificador`
  **pre-cargado con ese auto** (`sig-auto`).
- > DECISIÓN: precio como **rango / "desde Gs X"** (filtra sin cerrar la negociación; sigue CONVERSABLE).
- > DISEÑO: cards con profundidad 3D/parallax, hover premium.
- > MEJORA (§15.4a / B02): `S5` y `S6` deben ser inequívocamente distintos (o unificarse). Prohibido dos grillas visualmente iguales, consecutivas, con la misma card y botón.
- **DoD:** cada card carga el auto en el calificador; precio "desde" visible.

#### `S6-catalogo` — Catálogo filtrable
- **Objetivo:** self-serve del stock + activo indexable (resuelve "no indexable" del DMR).
- **Rol en filtro:** el visitante filtra por presupuesto/marca **solo**, sin preguntar.
- **Elementos:** grilla de `C-vehiculo-card` · filtros: **marca · rango de precio · año · caja** ·
  orden por precio. CTA por card → `C-calificador` con auto+Ref.
- > DISEÑO: filtrado con **layout animation** (Framer `layout`), transición de entrada/salida de cards.
- **DoD:** filtros funcionales sobre la data demo; cada card indexable (markup semántico + schema.org
  `Vehicle`, ver §8); estado vacío con CTA a WhatsApp.

#### `S7-calificador` — Calificador "Encontrá tu auto"  **[NÚCLEO DEL FILTRO]**
- **Objetivo:** convertir interés difuso en **lead calificado** y abrir WhatsApp con el perfil.
- > MEJORA (§15.4b / B03, §15.2 / B08): cuando "¿Tenés usado? = Sí", **revelar progresivamente** los campos de tasación acá mismo (no en un form aparte). Primario como **modal/drawer** invocado desde hero y cards; si queda como sección, compacta. El submit es CTA **T1** (verde WhatsApp).
- **Flujo (mini-pasos, `C-calificador`):**
  1. **Auto** — modelo/Ref. pre-cargado (si viene de card) o selección de rango de presupuesto.
  2. **¿Tenés usado para entregar?** — Sí/No (+ opcional: marca/modelo/año si "Sí") → `sig-usado`.
  3. **Forma de pago** — Contado / Financiado → `sig-pago`.
  4. **Cierre** → botón "Hablar por WhatsApp" que abre `wa.me` con el mensaje calificado (§5).
- > DECISIÓN: es el **camino principal** del embudo híbrido. El botón flotante (`G-whatsapp-float`)
  queda como atajo directo para el ya-decidido.
- > DISEÑO: multi-paso animado (transición entre pasos, progreso), ligero y sin fricción.
- **Reglas:** máximo 3 preguntas antes del CTA; ningún dato personal obligatorio; se puede saltar al
  WhatsApp directo en cualquier paso (no bloquear al decidido).
- **DoD:** genera el deep-link con las señales capturadas; dispara `EV-calificador-submit`; funciona
  aunque el usuario complete solo 1 señal.

#### `S8-tasacion` — Tasá tu usado (parte de pago)
- **Objetivo:** activar el diferenciador «Recibimos tu vehículo como parte de pago» y capturar `sig-usado`.
- > MEJORA (§15.4b / B03): NO es un segundo formulario competidor pegado a `S7`. Pasa a ser **punto de entrada** ("¿Solo querés saber cuánto vale el tuyo?") que **abre el calificador enfocado en el paso del usado**. Reubicar cerca de `S11-financiacion`, lejos de `S7`.
- **Elementos (`C-tasacion-form`):** marca · modelo · año · km (+ opcional estado). CTA → WhatsApp
  con los datos del usado precargados.
- > COPY: "¿Tenés un auto? Entregalo como parte de pago. Pasame los datos y te digo cuánto te tomo. 🚙"
- > DISEÑO: form animado, corto, un dato por paso o una columna.
- **DoD:** arma deep-link con datos del usado; dispara `EV-tasacion-submit`; sin campos personales
  obligatorios.

#### `S9-como-comprar` — Cómo comprar (3 pasos)
- **Objetivo:** reducir complejidad percibida y **deflectar** "¿cómo es el proceso?".
- > MEJORA (§15.6 / B05, recomendada y reversible): renderizar esta sección **antes** de la conversión — después de `S4-solucion`, antes de showcase/catálogo — para que el proceso se entienda antes de pedir el compromiso. El ID no cambia; cambia el orden de render.
- **Pasos:** 1) Elegí tu auto del stock → 2) Escribinos por WhatsApp (ya sabés cuál y cómo pagás) →
  3) Coordinás y **llevátelo hoy**.
- > DISEÑO: timeline con scroll-progress.
- **DoD:** 3 pasos claros; cierra con `C-whatsapp-cta`.

#### `S10-entregas` — Galería de entregas / prueba social
- **Objetivo:** confianza mediante el ritual real de Drako (compensa las 0 reviews del DMR).
- **Elementos:** grid/marquee de **fotos de entrega** (cliente + vendedor de chomba roja frente al
  local) · testimonios cortos (demo realista, swappable) · contador de entregas.
- > DISEÑO: grid/marquee con reveal; tratamiento de foto auténtica (no stock).
- > DISEÑO: definir si testimonios usan estrellas/quotes.
- **DoD:** mínimo 6 piezas de entrega; testimonios en data swappable; marcado como contenido demo.

#### `S11-financiacion` — Facilidades / financiación
- **Objetivo:** reemplaza el bloque "pricing" del skill; **deflecta** dudas de pago.
- **Contenido:** financiación **propia** (requisitos básicos) · «mejor precio contado» · parte de
  pago · negociación CONVERSABLE.
- > COPY: "Financiación propia, sin bancos de por medio. Al contado, el mejor precio. Y recibimos
  tu usado. Vos elegís cómo."
- **DoD:** responde las 3 formas de pago; cierra con `C-whatsapp-cta`.

#### `S12-faq` — FAQ = motor de deflección  **[NÚCLEO DEL FILTRO]**
- **Objetivo:** responder ARRIBA el ruido recurrente para que **no llegue por WhatsApp**.
- **Preguntas mínimas (acordeón, `C-faq`):**
  1. ¿Trabajan con consignación? → «NO TRABAJAMOS CONSIGNACIÓN». Somos dueños de todo el stock.
  2. ¿El precio es negociable? → Sí, es «CONVERSABLE», sobre todo al contado.
  3. ¿Aceptan mi auto como parte de pago? → Sí. Tasalo en `S8-tasacion`.
  4. ¿Cómo es la financiación? ¿Qué requisitos? → Financiación propia; requisitos básicos [DISEÑO/CLIENTE: completar].
  5. ¿Tienen garantía / los autos están revisados? → «SOLO LO BUENO», curaduría [completar detalle].
  6. ¿Dónde están y en qué horario? → Av. Eusebio Ayala, Asunción; horarios [completar]; mapa en footer.
  7. ¿Son autos importados? → Sí, `REC.IMPORT`.
- > NOTA: cada respuesta debe cerrar el tema (no "consultanos por WhatsApp") salvo la que requiere
  cotización real. Ese es el mecanismo de deflección.
- > DISEÑO: acordeón animado.
- **DoD:** ≥ 7 preguntas; cada una autocontenida; datos faltantes marcados para el cliente.

#### `S13-cta-final` — CTA final + captación
- **Objetivo:** cerrar con urgencia y **capturar al indeciso** sin competir con el CTA principal.
- **Elementos:** repetición del CTA WhatsApp calificado con urgencia + **form fallback liviano**
  (`C-lead-form`: nombre + WhatsApp + 1 señal de calificación, ej. "¿qué buscás?").
- > DECISIÓN: el form fallback es el "te contactamos nosotros" y **routea al WhatsApp/CRM de Drako**;
  es secundario, visualmente subordinado al botón de WhatsApp.
- > COPY: "¿Todavía no te decidís? Dejanos tu WhatsApp y te escribimos nosotros. Sin compromiso."
- > DISEÑO: CTA destacado, énfasis de cierre.
- **DoD:** WhatsApp primario dominante; form ≤ 3 campos; dispara `EV-lead-form-submit`.

#### `S14-footer` — Footer
- **Objetivo:** deflectar ubicación/horarios y cerrar identidad.
- **Elementos:** dirección (Av. Eusebio Ayala, Asunción) + **mapa** · horarios · redes (IG/FB/TikTok)
  · WhatsApp · isotipo · nota legal.
- **DoD:** mapa embebido; links de redes correctos; WhatsApp `C-whatsapp-cta`.

#### `G-*` — Elementos globales
- `G-whatsapp-float`: botón flotante WhatsApp **directo** (para el decidido).
- `G-sticky-cta`: barra CTA fija inferior en mobile.
- `G-seo`: metadata, OG image, datos estructurados (§8).
- `G-analytics`: capa de eventos (§8.4).

---

## 5. Especificación: WhatsApp deep-link calificado (`C-whatsapp-cta`)

> DECISIÓN: canal único WhatsApp. Número internacional **`595985861006`** (PY +595, sin el 0 inicial).

- **Formato:** `https://wa.me/595985861006?text=<mensaje-url-encoded>`
- **Plantilla base (voseo), parametrizada por perfil:**

```
Hola! Me interesa el {modelo} {año} (Ref. {ref}, desde {precioDesde}).
Pago: {formaPago}. {usadoLinea}
Vengo de la web 🚗
```

- `usadoLinea`: si `tieneUsado` → `"Entrego mi {usadoMarca} {usadoModelo} {usadoAnio} como parte de pago."`; si no → `"Sin usado para entregar."`
- Campos ausentes se omiten con degradación limpia (sin `undefined` en el texto).
- **Encoding:** `encodeURIComponent` sobre el mensaje completo.

### 5.1. Variantes por origen (para atribución y calidad de lead)

| Origen | ID CTA | Payload mínimo |
|---|---|---|
| Nav / hero directo | `cta-directo` | genérico ("Quiero info del stock") |
| Card showcase/catálogo | `cta-card` | `sig-auto` (modelo, ref, desde) |
| Calificador | `cta-calificador` | `sig-auto` + `sig-usado` + `sig-pago` |
| Tasación | `cta-tasacion` | `sig-usado` (datos del usado) |
| CTA final | `cta-final` | según lo capturado |
| Flotante | `cta-float` | genérico |

- Cada variante setea un parámetro de origen para analítica (§8.4), NO visible en el texto al usuario.

### 5.2. Contrato del componente

```ts
type WhatsAppOrigen =
  | 'directo' | 'card' | 'calificador' | 'tasacion' | 'final' | 'float';

interface WhatsAppCtaProps {
  origen: WhatsAppOrigen;
  perfil?: LeadCalificado;   // ver §6
  label: string;             // texto del botón (voseo)
}
```

**DoD:** genera URL válida y encodeada; degrada sin campos; emite `EV-whatsapp-open` con `origen` y señales presentes.

---

## 6. Modelo de datos (demo, swappable)

> DECISIÓN: data demo estructurada en archivo aislado (`/data/vehiculos.ts` o `.json`), **swappable**
> por listings reales o CMS **sin tocar componentes**. Data basada en el catálogo real observado
> (DMR §2): Toyota Auris, Corolla, Yaris/Vitz; Subaru Impreza; Mini Cooper.

```ts
interface Vehiculo {
  id: string;
  marca: string;              // "Toyota"
  modelo: string;             // "Auris"
  anio: number;               // 2013
  ref: string;                // "313" (referencia interna Drako)
  precioDesde: number | null; // Gs; null => "consultar"
  moneda: 'PYG';
  km: number | null;
  caja: 'automatica' | 'manual';
  motor: string;              // "1.5cc"
  combustible: 'nafta' | 'diesel' | 'hibrido';
  estado: 'REC.IMPORT' | 'usado';
  fotos: string[];            // 3/4 frontal, lateral, interior
  destacado: boolean;         // true => aparece en S5-showcase
  badges?: string[];          // ["Importado", "Automático"]
}

interface LeadCalificado {
  origen: string;             // §5.1
  autoId?: string;            // sig-auto
  ref?: string;
  modelo?: string;
  anio?: number;
  precioDesde?: number | null;
  rangoPresupuesto?: [number, number];
  tieneUsado?: boolean;       // sig-usado
  usado?: { marca?: string; modelo?: string; anio?: number; km?: number };
  formaPago?: 'contado' | 'financiado';  // sig-pago
}

interface LeadFallback {        // C-lead-form (S13)
  nombre: string;
  whatsapp: string;
  interes?: string;           // 1 señal de calificación (texto libre corto o select)
}
```

**DoD:** componentes consumen sólo estos tipos; cambiar la data no requiere tocar JSX; `precioDesde:
null` renderiza "Consultar".

---

## 7. Contenido y voz (aplicación del DMR §5)

### 7.1. Reglas de voz (fijas)
- **Voseo siempre:** "escribime", "llevátelo", "elegí", "pasame", "vos". Nunca "usted" ni "nuestra empresa".
- **Urgencia de cierre** en cada bloque de acción: «llevátelo hoy», no "consultanos cuando quieras".
- **Emojis = marcadores de sección** (📞 contacto, 🏦 financiación, ✅ specs, 🚙 auto), no decoración suelta.
- **Firmas literales intactas:** «NO TRABAJAMOS CONSIGNACIÓN», «SOLO LO BUENO», «CONVERSABLE», «Recibimos tu vehículo como parte de pago».
- **Humor nativo TikTok:** permitido en piezas de contenido/entretenimiento, **NO** en el copy de
  venta directa (que se mantiene urgente y funcional). El copy de conversión no hace chistes.

### 7.2. Copy de auto-selección (mecanismo de filtro)
- Encuadrar requisitos y perfil para que el no-comprador se retire solo, sin hostilidad:
  - "Al contado te hago el mejor precio." (filtra por capacidad, sin excluir financiado)
  - "Si tenés un auto, lo tomo como parte de pago." (habla al que renueva = persona real)
- Fórmulas de titular del skill adaptadas (usar en `S1`/secciones):
  - [outcome] sin [dolor] → "Tu próximo auto, sin intermediarios."
  - Stop [dolor]. Start [outcome] → "Basta de consignación. Comprá de dueño directo."

**DoD:** ninguna firma literal parafraseada; CTAs son órdenes cortas en voseo; sin "Submit/Enviar" genérico.

---

## 8. Requisitos técnicos y no-funcionales

### 8.1. Stack y rol de cada librería
> DECISIÓN (stack):

| Capa | Tecnología | Rol |
|---|---|---|
| Framework | Next.js (App Router) + TypeScript | SSR/SSG para SEO + estructura |
| Estilos | Tailwind CSS | utilidades; tokens los define design-system |
| Motion UI | Framer Motion | entradas, layout animation (catálogo), micro-interacciones |
| Scroll timelines | GSAP + ScrollTrigger | secuencias ligadas al scroll (`S3`, `S9`) |
| Shaders / 3D | React Three Fiber + drei | fondo shader del hero (`S1`) |
| Smooth scroll | Lenis | scroll suave global |

### 8.2. Performance budget (regla del skill)
- Hero image < 200 KB · peso total página < 2 MB · LCP mobile < 2.5s · JS crítico controlado.
- > DECISIÓN: **shaders/R3F cargan lazy** y **fuera del path de LCP**, con **fallback estático**
  (imagen/gradiente). Nunca bloquean el first paint.
- Lazy-load de todo lo below-the-fold (catálogo, galería).
- Respetar `prefers-reduced-motion`: degradar shader y animaciones a estados estáticos.

### 8.3. SEO / indexabilidad (oportunidad DMR)
- Render SSR/SSG; metadata por página; título/descripcion orientados a "usados importados Asunción".
- **Datos estructurados schema.org:** `AutoDealer`/`LocalBusiness` (Drako, dirección, redes) +
  `Vehicle`/`Product` por auto del catálogo.
- `sitemap.xml`, `robots.txt`, OG image (`G-seo`) para compartir en redes.
- Markup semántico y accesible en el catálogo para indexación.

### 8.4. Analítica de calificación (`G-analytics`)

| Evento | ID | Dispara en |
|---|---|---|
| Apertura WhatsApp | `EV-whatsapp-open` | cualquier `C-whatsapp-cta` (con `origen` + señales) |
| Submit calificador | `EV-calificador-submit` | `S7` completado |
| Submit tasación | `EV-tasacion-submit` | `S8` completado |
| Submit lead fallback | `EV-lead-form-submit` | `S13` |
| Apertura FAQ | `EV-faq-open` | expandir `C-faq` (mide deflección) |
| Scroll depth | `EV-scroll-depth` | hitos 25/50/75/100% |

### 8.5. Accesibilidad y mobile
- Tap targets ≥ 48×48px · fuente ≥ 16px (evita zoom iOS) · sin scroll horizontal · contraste AA ·
  navegación por teclado en forms · `prefers-reduced-motion` respetado.

---

## 9. Boundary con el agente de design-system

El PRD entrega el **qué/por qué**; el agente de diseño resuelve el **cómo se ve**. Queda delegado
(todo lo marcado `> DISEÑO:` a lo largo del doc), en particular:

- Paleta **aplicada** (a partir de la referencia de marca: negro `#1F1B1C`, rojo `#DF1C24`, azul
  `#0238A2`, blanco `#EFEFEF`) y modo claro/oscuro si aplica.
- Tipografía final (referencia: wordmark condensado tipo Anton/Bebas — confirmar).
- Design tokens (espaciado, radios, sombras, escalas).
- Tratamiento visual y arte del **shader** del hero y del motion fino de cada sección.
- Estilo de `C-vehiculo-card`, cards de pilares, acordeón, forms.

> El agente de diseño NO cambia: orden de secciones, lógica de calificación, copy de firmas
> literales, ni el contrato de datos/eventos.

---

## 10. Registry de componentes reutilizables

| ID | Componente | Usado en | Notas |
|---|---|---|---|
| `C-whatsapp-cta` | Botón/enlace WhatsApp calificado | global | §5; variantes por `origen` |
| `C-vehiculo-card` | Card de vehículo | `S5`, `S6` | precio "desde"; CTA → calificador |
| `C-calificador` | Wizard de calificación | `S7`, abierto desde cards | 3 señales; multi-paso |
| `C-tasacion-form` | Form tasá tu usado | `S8` | captura `sig-usado` |
| `C-pilar-card` | Card de diferenciador | `S4` | firmas literales |
| `C-faq` | Acordeón FAQ | `S12` | motor de deflección |
| `C-lead-form` | Form fallback | `S13` | nombre + WhatsApp + interés |
| `C-stat` | Contador animado | `S2`, `S10` | data-driven |

---

## 11. Estados y contenido demo
- `precioDesde: null` → UI "Consultar". Estado vacío de catálogo → CTA a WhatsApp.
- Testimonios y fotos de entrega: **contenido demo realista**, claramente swappable, basado en el
  ritual real del DMR (no inventar clientes reales con nombre y apellido verificables).
- Datos faltantes que dependen del cliente (requisitos de financiación, horarios, garantía) quedan
  marcados `[completar]` en el copy para que el cliente los provea.

---

## 12. Fuera de alcance / fases futuras
- CMS real y panel de administración de stock.
- Integración CRM real (esta fase: leads routean a WhatsApp/registro simple).
- Reviews automatizadas de Google/Facebook (apalancar el ritual de entrega — oportunidad DMR).
- Multi-idioma. Blog/SEO de contenidos. Campañas de retargeting sobre los leads capturados.

---

## 13. Verificación (Definition of Done del PRD → implementación)

- [ ] Todas las secciones `S0`–`S14` (+ `S4b-quienes-somos`) presentes y en orden.
- [ ] `S4b-quienes-somos` breve (≤ ~80 palabras), con foto real (no stock) y **sin repetir** los 4 pilares de `S4`.
- [ ] Cada punto del embudo tiene rol de filtro explícito (deflección o calificación).
- [ ] `C-whatsapp-cta` genera deep-link válido, encodeado y calificado en todas las variantes (§5).
- [ ] Calificador (`S7`) funciona con 1, 2 o 3 señales y no bloquea al decidido.
- [ ] FAQ (`S12`) responde ≥ 7 preguntas autocontenidas (deflección real).
- [ ] Precios "desde" visibles en `S5`/`S6`; `null` → "Consultar".
- [ ] Data (`Vehiculo`/`Lead*`) aislada y swappable; componentes tipados.
- [ ] Firmas literales «...» intactas; voz en voseo; sin "Enviar/Submit" genérico.
- [ ] LCP < 2.5s con shader diferido y fallback; `prefers-reduced-motion` respetado.
- [ ] SEO: SSR + schema.org (`AutoDealer` + `Vehicle`) + OG + sitemap.
- [ ] Eventos `EV-*` disparando (§8.4).
- [ ] Mobile: sticky CTA, tap targets ≥ 48px, fuente ≥ 16px, sin scroll horizontal.

**Mejoras obligatorias del boceto v0 (§15):**
- [ ] Jerarquía de CTA aplicada (§15.2): T1/T2/T3, **1 CTA dominante por viewport**, sin rojo/verde compitiendo.
- [ ] `S5` y `S6` diferenciados o unificados — nunca dos grillas iguales seguidas (§15.4a).
- [ ] Calificador y tasación consolidados en un solo hilo (§15.4b) — sin dos formularios grandes seguidos.
- [ ] Ritmo visual aplicado — sin monotonía de "caja oscura" (§15.5).
- [ ] `S9-como-comprar` reubicado antes de la conversión (§15.6).
- [ ] Léxico de CTA estandarizado, verbo + valor (§15.7); sin "Consultar/Enviar" a secas.
- [ ] Formularios single-column + validación inline + reductor de riesgo (§15.8).
- [ ] Barra CTA sticky mobile real + nav mobile definido (B11).

---

## 14. Trazabilidad (cada decisión → su fuente)

| Elemento del PRD | Fuente |
|---|---|
| WhatsApp único + número | DMR §2 (canal de cierre) |
| «NO TRABAJAMOS CONSIGNACIÓN» como eje | DMR §2, §5, §6 (diferenciador repetido) |
| Precio "desde"/CONVERSABLE | DMR §2 (precios negociables, contado) + decisión usuario |
| Parte de pago / tasación | DMR §2, §4 (recibe usado; persona que renueva) |
| Prueba social = foto de entrega | DMR §2, §3.3 (ritual documentado) |
| Mobile-first / long-scroll | DMR §2 (TikTok canal dominante) |
| Filtro de leads (objetivo) | Feedback del cliente (dueño saturado de consultas sin cierre) |
| Catálogo indexable / SEO | DMR §6 (debilidad: cero sitio web / oportunidad) |
| Voz voseo + firmas | DMR §5 (guía de voz y tono) |
| Paleta de referencia | DMR §3.1 |
| Quiénes somos (humanización) | DMR §2 (local físico, dueños directos), §3.3 (fotografía/equipo propios), §5 (voz cercana) |
| Secuencia de secciones | landing-page-design/SKILL.md (§ Section Order) adaptada |

---

## 15. Auditoría del boceto v0 (`boceto/index.html`) → mejoras obligatorias

**Contexto:** primer boceto estructural en HTML. Traduce fielmente la arquitectura (orden e IDs
`S0`–`S14` correctos, firmas literales bien puestas, precio "desde", voseo) — se valida como base.
Pero acumula **redundancias y monotonía visual** que lo hacen sentir confuso y largo para el
cliente. Las mejoras de abajo son **obligatorias** para el design-system: no re-arquitecturan,
refinan jerarquía, consolidan y diferencian.

### 15.1 Diagnóstico (por qué se siente confuso)
1. **Sin jerarquía de acción:** rojo y verde se usan indistintamente para "hacé clic", sin regla →
   el cliente no sabe cuál es *la* acción.
2. **Autos duplicados:** dos grillas casi idénticas y consecutivas (`S5` showcase + `S6` catálogo)
   se leen como el mismo bloque dos veces.
3. **Formularios superpuestos:** `S7` calificador pregunta por el usado; `S8` tasación es otro form
   entero sobre el usado → redundante y pesado.
4. **Monotonía visual:** casi toda sección es la misma "caja oscura redondeada" con `h3` rojo
   idéntico → las secciones se funden y se pierde la narrativa.
5. **Proceso tarde:** "Cómo comprar" (`S9`) aparece **después** de pedir la conversión (`S7`/`S8`).

### 15.2 Sistema de jerarquía de CTAs  [OBLIGATORIO — B01]
Regla de oro: **una sola identidad visual para "la acción de conversión"** en toda la página, y
debe ser el elemento **más visible** de su viewport. Nunca dos colores para el mismo significado
de "actuar".

| Tier | Rol | Regla visual | Aplica a |
|---|---|---|---|
| **T1 — Conversión** | el clic abre WhatsApp de inmediato | tratamiento único, sólido, máximo contraste — el elemento más fuerte del viewport | `C-whatsapp-cta` (nav, `S4`, `S9`, `S11`, `S13`, footer, `G-whatsapp-float`), submit `S7`, submit `S8` |
| **T2 — Avance** | lleva a un paso intermedio en la página | sólido, subordinado a T1, distinto de T1 | "Encontrá tu auto" (`S1`), "Me interesa" (`C-vehiculo-card`) |
| **T3 — Navegación** | anclas, filtros, links | outline / texto, bajo peso | nav anchors, "Ver stock", filtros `S6` |

- **Regla de viewport:** máximo **1 CTA dominante visible a la vez**. Above the fold domina el T2
  "Encontrá tu auto"; el WhatsApp del nav va **compacto** (no compite).
- > DISEÑO: definir la paleta de cada tier con contraste AA. **Recomendación:** unificar el camino
  de conversión en el **verde WhatsApp** (el destino siempre es WhatsApp) y reservar el **rojo de
  marca** para identidad/acento (logo, headings, «firmas», hovers), **no** para botones que compiten
  con la conversión. En el boceto rojo y verde compiten sin regla; hay que resolverlo.

### 15.3 Hallazgos priorizados

| ID | Sev | Afecta | Problema (qué confunde) | Regla | Fix obligatorio |
|---|---|---|---|---|---|
| B01 | Alta | global | Rojo/verde usados indistintamente para "actuar" | SKILL "Multiple competing CTAs → parálisis" | Aplicar §15.2 (T1/T2/T3 + 1 dominante/viewport) |
| B02 | Alta | `S5`+`S6` | Dos grillas de autos consecutivas se leen como duplicado | Claridad / no repetición | Diferenciar fuerte o unificar (§15.4a) |
| B03 | Alta | `S7`+`S8` | Calificador ya pregunta por usado; tasación repite el tema en otro form | SKILL Form ("minimize fields") | Consolidar en un hilo (§15.4b) |
| B04 | Alta | global | Monotonía: toda sección = misma caja oscura | Jerarquía / ritmo visual | Sistema de ritmo visual (§15.5) |
| B05 | Media | `S9` vs `S7`/`S8` | "Cómo comprar" llega después de la conversión | SKILL Section Order | Reordenar: `S9` sube tras `S4` (§15.6) |
| B06 | Media | `S4` | 4 «Consultar» idénticos = sobrecarga de CTA | SKILL "don't crowd CTAs" | 1 CTA por sección (§15.2) |
| B07 | Media | CTAs varios | Labels vagos/inconsistentes ("Consultar", "Enviar") | SKILL CTA text (verbo+valor) | Léxico de CTA (§15.7) |
| B08 | Media | `S7` | Calificador como sección fija gigante infla la página y compite con el catálogo | Claridad / longitud | Modal/drawer primario; sección compacta si queda (§15.4b) |
| B09 | Media | `S2` | Mezcla slogan + métricas; métricas no son de compra (likes) | SKILL Social Proof | Separar «SOLO LO BUENO» de stats; sumar "X autos entregados" |
| B10 | Media | `S8` | Form en 2 columnas sin responsive → se rompe en mobile | SKILL "single-column layout" | 1 columna (§15.8) |
| B11 | Media | mobile | Nav links `display:none` sin reemplazo; falta barra CTA sticky real | SKILL Mobile ("sticky CTA") | Nav mobile + `G-sticky-cta` real |
| B12 | Baja | forms | Sin microcopy reductor de riesgo ni validación inline | SKILL Form / reduce risk | "Sin compromiso…" + validación inline (§15.8) |
| B13 | Baja | contenido | Typo "Instagam"; `<a><button>` anidado inválido | QA | Corregir en implementación |

### 15.4 Consolidaciones estructurales

**(a) Autos — showcase vs catálogo (`S5`/`S6`) [B02]:** inequívocamente distintos o unificados.
- **Recomendado — diferenciar:** `S5` = 3 autos "Destacados" con tratamiento editorial/inmersivo
  grande (imagen protagonista, profundidad 3D); `S6` = "Todo el stock", grilla compacta y densa con
  filtros, cards livianas. Conector de una línea ("Estos son los destacados — mirá todo el stock 👇").
- **Alternativa — unificar:** una sección con fila de destacados arriba + grilla filtrable debajo.
- **Prohibido:** dos grillas visualmente iguales, consecutivas, con la misma card y el mismo botón.

**(b) Formularios — calificador + tasación (`S7`/`S8`) [B03/B08]:** un solo hilo de calificación.
- El calificador (`S7`) es el embudo. Con "¿Tenés usado? = **Sí**", **revelar progresivamente** los
  campos de tasación (marca/modelo/año/km) en el mismo flujo.
- `S8-tasacion` deja de ser un segundo form competidor: se vuelve **punto de entrada** ("¿Solo
  querés saber cuánto vale el tuyo?") que **abre el calificador enfocado en el paso del usado**.
  Reubicar cerca de `S11-financiacion`, lejos de `S7`.
- Resultado: el cliente nunca ve dos formularios grandes seguidos preguntando lo mismo.

### 15.5 Sistema de ritmo visual (anti-monotonía)  [OBLIGATORIO — B04]
> DISEÑO: romper la sameness del boceto (todo caja oscura). Requisitos:
- Definir **arquetipos de sección** con tratamientos distintos (momento inmersivo/hero-like, bloque
  de contenido claro, bloque de prueba social, bloque de formulario) y **alternarlos** para crear ritmo.
- Variar fondo/densidad/escala entre secciones contiguas (no dos "cajas oscuras" iguales seguidas).
- Los `h3` no pueden ser todos idénticos (rojo-uppercase-Bebas) en cada sección; jerarquía
  tipográfica con variación.
- Los momentos "ancla" (`S1` hero, `S5` showcase, `S10` entregas) destacan visualmente por encima
  de las secciones de servicio (`S12` FAQ, `S11` financiación).
- Consistencia de sistema (tokens) SÍ; uniformidad plana NO — buscar **contraste de peso** entre secciones.

### 15.6 Reordenamiento recomendado  [B05 — reversible]
- Renderizar **`S9-como-comprar`** **después de `S4-solucion`** (antes de showcase/catálogo). Razón:
  el proceso de 3 pasos reduce complejidad y debe entenderse **antes** de pedir la conversión.
- Orden de render sugerido:
  `S1 → S2 → S3 → S4 → S4b → S9 → S5 → S6 → S7(+usado) → S10 → S11(+entrada S8) → S12 → S13 → S14`.
- Los IDs no cambian; cambia el orden de render.

### 15.7 Léxico de CTA (estandarizar labels)  [B07]

| Contexto | Antes (boceto) | Estandarizado (verbo + valor, voseo) | Tier |
|---|---|---|---|
| Nav | "💬 Escribinos" | "💬 Escribinos" ✓ | T1 |
| Hero primario | "Encontrá tu auto" | "Encontrá tu auto" ✓ | T2 |
| Hero secundario | "Ver stock" | "Ver stock" ✓ | T3 |
| Solución (`S4`) | "💬 Consultar" ✗ (×4) | quitar de cards → 1 CTA sección: "💬 Escribinos por WhatsApp" | T1 |
| Card auto | "Me interesa" | "Me interesa este" / "Lo quiero" | T2 |
| Submit calificador | "Hablar por WhatsApp con mis datos" | "💬 Hablar con mis datos" ✓ | T1 |
| Submit tasación | "Enviar datos para tasación" ✗ | "💬 Quiero mi tasación" | T1 |
| `S9`/`S11` | "Escribinos ahora" / "Consultar opciones" | "💬 Escribinos ahora" | T1 |
| Lead form (`S13`) | "Que me contacten" | "Que me escriban" ✓ | — |

- Regla: nada de "Enviar/Consultar" a secas; siempre **verbo + valor** en voseo. Emoji 💬 solo en T1.

### 15.8 Estándar de formularios (refina §8.5 / SKILL Form)  [B10/B12]
- **Una sola columna** siempre (corrige `S8` 2-col); en mobile jamás 2-col.
- **Divulgación progresiva** en `S7` (revelar tasación si "usado = Sí").
- **Validación inline** con mensajes claros ("Poné tu número de WhatsApp"), no al submit.
- **Reductor de riesgo** junto a cada CTA de form: «Sin compromiso. Te respondemos al toque.»
- **Mínimos campos:** ningún dato personal obligatorio en `S7`/`S8` (solo `S13` pide nombre + WhatsApp).
- Botón submit = verbo + valor (ver §15.7).

### 15.9 Social proof relevante a compra (`S2`)  [B09]
- Separar el slogan «SOLO LO BUENO» de las métricas (no mezclarlos en la misma fila).
- Las métricas de redes (likes/seguidores) dan escala pero no intención de compra: **sumar una
  métrica de compra** — "X autos entregados" — apalancando el ritual de entrega (`S10`).

### 15.10 Qué conservar del boceto (no romper)
- Orden e IDs `S0`–`S14` como columna vertebral.
- Precio "desde" + "Consultar" cuando `precioDesde = null` (`S5`/`S6`).
- FAQ como acordeón autocontenido (`S12`).
- Firmas literales «...» ya bien colocadas.
- Float WhatsApp (`G-whatsapp-float`) + intención de sticky mobile.
- Voseo en todo el copy.
