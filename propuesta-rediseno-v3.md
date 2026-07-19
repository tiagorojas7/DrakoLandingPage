# Propuesta de rediseño (intento 3) — Landing Drako Automotores

> Documento de **análisis y propuesta**, no de implementación. Ningún archivo de código fue tocado para producir esto. Todo lo que sigue nace de: (1) el feedback textual del cliente, (2) el DMR y el PRD como fuente de verdad de marca/negocio, (3) una lectura línea por línea de `design.md` (la spec ya aprobada) contra el código real en `components/sections/*.tsx`, y (4) referencias verificadas en 21st.dev — no inventadas.

---

## 0. Por qué los dos intentos anteriores no funcionaron (y por qué este parte de otro lado)

Los intentos 1 y 2 fallaron porque agregaron **decoración** (un logo redibujado, una grilla técnica) sin resolver el problema real que el cliente describió: *"no me está gustando cómo se muestra la información"* — no es un problema de un elemento suelto, es un problema **sistémico de variedad**. Antes de ir sección por sección, dos hallazgos transversales que explican gran parte del rechazo y que ninguna corrección puntual va a arreglar si no se nombran primero:

**Hallazgo A — Un solo recurso decorativo reciclado seis veces.** La página entera se apoya en la misma muleta visual para dar "peso premium": un glifo tipográfico gigante semi-transparente de fondo (`opacity` entre 0.022 y 0.12). Aparece en `Problema.tsx:70` (una comilla enorme), `Solucion.tsx:162-171` (números fantasma "01"–"04"), `Showcase.tsx:164-171` ("SOLO LO BUENO" de fondo), `Financiacion.tsx:148-157` (números fantasma "01"–"03" — literalmente la misma técnica que `Solucion.tsx`), `CtaFinal.tsx:61-72` (una "D" gigante) y `Footer.tsx:31-42` ("DRAKO" gigante). Usado una o dos veces, el recurso es elegante. Usado seis veces es una plantilla que se repite — y es plantilla de SaaS, no de concesionaria: ninguna marca "de alto prestigio" resuelve seis secciones distintas con la misma trampa tipográfica.

**Hallazgo B — Dos de las secciones más importantes son el mismo componente con el texto cambiado.** `S4-solucion` (por qué comprar en Drako) y `S11-financiacion` (cómo pagar) no solo *se parecen*: son el mismo build. `Financiacion.tsx:9` lo admite en el propio comentario del código — *"Sticky scroll cards (igual que S4)"* — y `Solucion.tsx:14` admite el origen — *"patrón 21st.dev"*, es decir, un patrón de landing SaaS traído sin adaptar a la categoría del negocio. Mismo array de datos con forma `{num, icon, titulo, firma, body, accent, stat}`, mismo diccionario de estilos por acento, mismo `sticky` con `top: calc(76px + i*10px)`, mismo panel derecho con un stat gigante. Esto **contradice el propio `design.md`**, que en `§6` (línea 459-460) prohíbe explícitamente repetir una familia de layout, y que en su propia spec por sección pedía cosas distintas para cada una: `S4` como **bento** (`design.md:582-583`, "grid-flow-dense, sin celdas vacías") y `S11` como **cards planas de servicio** (`design.md:685`, "Arquetipo E... 3 modos de pago en cards claras"). Ninguna de las dos se construyó como estaba especificado; ambas se construyeron igual entre sí.

**Hallazgo C (menor, de paleta) — el carbón se enfrió más de lo que el DMR pide.** El DMR es explícito: `#1F1B1C` es "una decisión de diseño hacia un carbón cálido... da solidez sin la frialdad de un negro absoluto" (`dmr-drako-automotores.md:26`), y `design.md:80-82` repite la instrucción ("se corrige el `#050505` frío del boceto v0"). El token real en producción (`app/globals.css:17`, `--color-carbon: #0f0d0e`) es más oscuro y frío que el propio `--drk-carbon` que `design.md:111` había fijado. No es la causa principal del rechazo, pero sí empuja la página entera un poco hacia el registro "fintech oscuro" en vez de "salón cálido de autos" — vale corregirlo junto con el resto.

La corrección de fondo, entonces, no es "cambiar la grilla del hero" — es **devolverle a la página su recurso más fuerte, que es la fotografía real de Drako, y dejar de sustituirla por trucos tipográficos de fondo**. Cada sección de abajo aplica ese principio de forma distinta (nunca la misma fórmula dos veces).

---

## 1. `S1-hero` — foco especial

Esta es la sección que motivó el rechazo directo ("horrible y poco serio"). El feedback del cliente es preciso: quiere una **foto protagonista de fondo**, no un patrón. Hoy `Hero.tsx` no tiene eso — tiene un layout partido (texto 55% izquierda / foto enmarcada chica 440px máx a la derecha, `HeroPhoto.tsx:21`) sobre un fondo de grilla técnica con viñeta (`HeroBackdrop.tsx`, comentario propio en línea 9-11: *"piso técnico de grilla... lee como taller/precisión"*). Es exactamente el objeto del rechazo, ya identificado por el propio código como "técnico" — la marca no vende precisión de taller, vende confianza cálida y cercanía.

Además, la foto que sí existe está enjaulada: corner-brackets rojos en las cuatro esquinas (`HeroPhoto.tsx:23-24`, "detalle técnico/premium" según el comentario) son el mismo lenguaje visual de instrumentación/HUD que la grilla rechazada — hay que sacarlos, no solo la grilla.

### Tres direcciones (foto de fondo + contraste de título)

**Dirección 1 — Retrato editorial full-bleed. [Recomendada, para lanzar ya]**
La foto ocupa el 100% del viewport del hero como capa base — no una card de 440px, la foto ES el fondo. Recorte tipo revista automotriz premium (Robb Report / GQ auto features): cliente + auto, foco en el momento de entrega. El titular se ancla **abajo-izquierda** (nunca centrado — `design.md:69`, "prohibido el hero centrado por defecto" por `VARIANCE=7`), en Oswald extra bold, una palabra en `--color-drako`. El contraste se resuelve con un scrim de un solo gradiente vertical — sólido en la base, transparente arriba — la técnica estándar de portada editorial, no la superposición actual de tres capas (grilla + viñeta + dos scrims cruzados, `HeroBackdrop.tsx:33-86`) que compite entre sí y termina leyendo "panel técnico". Se elimina el marco con esquineros. **Sin foto real hoy:** el mismo `BrandImage` (`components/media/BrandImage.tsx`) ya tiene la resolución correcta para esto — degradé cálido con tinte de marca + isotipo como marca de agua + `shimmer-sweep` — solo hay que usarlo a pantalla completa en vez de metido en una card de 440px; a esa escala el placeholder ya se siente "contenido premium cargando", no "imagen rota".

**Dirección 2 — Panel partido asimétrico 60/40. [Alternativa, más conservadora]**
Si se prefiere no depender de un scrim fuerte (por ejemplo si una foto real tiene fondo muy cargado y arriesga legibilidad), un split real: panel de foto al 58-60% sangrando hasta el borde del viewport (no una card centrada con padding), panel de texto al 40% restante sobre `--color-carbon` sólido, separados por una diagonal roja fina (el motivo de marca "firma controlada" de `design.md §7`, no una grilla). Menos cinematográfico que la Dirección 1, pero garantiza contraste perfecto sin depender de la foto. Mismo tratamiento de placeholder que la Dirección 1, a escala de panel.

**Dirección 3 — Cinemascope con reveal. [Capa adicional, no para el día uno]**
Igual que la Dirección 1, pero con un Ken Burns lentísimo (`scale(1.06)→scale(1.0)` en ~8s, se desactiva con `prefers-reduced-motion`) y el titular usando el `VerticalCutRevealLines` que ya existe y funciona bien (`Hero.tsx:33-43`, no tocar). Exige una foto real fuerte porque queda totalmente expuesta, sin nada detrás para disimular — por eso se recomienda como mejora post-lanzamiento, cuando el cliente confirme una foto de entrega realmente buena, no como base del placeholder.

**Recomendación decisiva:** Dirección 1 ahora (funciona igual de bien con placeholder que con foto real), sumar el Ken Burns de la Dirección 3 en cuanto haya una foto ganadora confirmada. Guardar la Dirección 2 en el bolsillo solo si una foto específica da problemas de contraste.

**Referencia 21st.dev:** *Classy Hero* (id `1946`, autor `jatin-yadav05`) — hero premium en blanco y negro con tipografía elegante y mucho espacio negativo. No se copia su paleta (B&N no sirve para mostrar autos reales) ni su tipografía — se adapta el **principio**: una sola imagen fuerte + tipografía contenida + cero elementos decorativos compitiendo, que es justo lo opuesto del "panel técnico" actual. Segunda referencia, solo para la técnica de profundidad: *Modern Hero Section* (id `5156`, `ravikatiyar162`) usa un titular que se superpone parcialmente al borde de una imagen para dar profundidad — se adapta esa superposición puntual del texto sobre el borde de la foto, **no** su collage de múltiples imágenes flotantes (Drako debe mostrar una foto fuerte, no un collage, mientras el material real es limitado).

**Tipografía:** Oswald extra-bold condensada (ya en uso, ver veredicto tipográfico global en §Cierre) a `--display-lg`, una palabra en rojo. Funciona para "alto prestigio" siempre que quede sola sobre la foto con scrim — hoy compite con la grilla y por eso no rinde.

---

## `S2-confianza`

**Diagnóstico:** De las secciones mejor logradas del sitio hoy. `Confianza.tsx` ya es un arquetipo distinto (C · prueba social, franja `--drk-surface`, contadores animados) y no repite el lenguaje de card del resto. Único detalle menor: los íconos de redes van dentro de badges circulares con ring/bg de color (`Confianza.tsx:24-27`) — el mismo átomo visual "ícono en insignia de color" que después se repite en `S4` y `S11`. No es grave acá, pero es una repetición de vocabulario a tener presente.

**Dirección propuesta:** mantener la estructura (slogan a la izquierda, grilla de métricas a la derecha) — es un arquetipo legítimo y ya diferenciado. Único ajuste: aplanar los íconos (sin badge de color, solo ícono + número) para que esta franja se sienta "cifra pura", no "feature card", y así quede más lejos del lenguaje de `S4`/`S11` una vez rediseñadas.

**Referencia 21st.dev:** no hace falta reemplazar nada. Se cita *Ruixen Stats* (id `5120`) solo como validación externa de que contador animado + layout asimétrico es un patrón premium reconocido — no se toma código de ahí.

**Tipografía:** números en Oswald `tabular-nums`, tal cual `design.md §3.2` — correcto, no tocar.

---

## `S3-problema`

**Diagnóstico:** Otra de las secciones ya bien resueltas. El scrub de palabras con GSAP (`Problema.tsx:34-51`) y la ausencia total de "caja" (texto flotando sobre negative space, sin card) es exactamente el arquetipo B editorial que `design.md` pedía para romper la monotonía de "caja oscura" (`design.md:695-697`, B04). La comilla decorativa gigante de fondo (`Problema.tsx:68-74`) es una instancia del Hallazgo A transversal, pero acá es la dosis correcta: casi invisible (`opacity: .022`), no compite con el texto.

**Dirección propuesta:** no tocar la estructura. Si se ajusta algo del Hallazgo A en el resto de la página, usar exactamente esta dosis de esta sección como calibración de "cuánto es demasiado" en las demás.

**Referencia 21st.dev:** no aplica — el scrub de texto es a medida y ya está al nivel correcto.

**Tipografía:** `--display-md` con palabras clave en rojo — funciona, no cambiar.

---

## `S4-solucion`

**Diagnóstico:** Acá está el Hallazgo B en detalle. `Solucion.tsx` construye los 4 pilares como una pila de cards "sticky" que se van apilando al scrollear, cada una con un número fantasma gigante de fondo (líneas 162-171) y un ícono metido en una insignia de color (líneas 176-183) — un patrón de landing SaaS (el propio comentario del archivo dice "patrón 21st.dev", línea 14) que no tiene nada de "showroom" y que además es **idéntico** al que se usa en `S11-financiacion` (ver esa sección). `design.md` pedía para esta sección un **bento** de 4 cards con ritmo variable (`design.md:582-583`), no una pila cinemática — otro punto donde el código se alejó de su propia spec.

**Dirección propuesta:** Reemplazar por una **lista numerada "quiet luxury"**: los 4 pilares como filas compactas (número real, título, firma en una línea) que en hover/foco (o en scroll-focus en mobile) revelan un panel de foto grande al costado ilustrando ese pilar — "Dueños del stock" → foto del patio/showroom; "Curaduría" → foto de una revisión; "Negociás directo" → un momento de WhatsApp/mano; "Financiación propia" → entrega de llaves. Esto cambia el arquetipo por completo (nada de sticky, nada de ícono-en-insignia) y **pone la fotografía real al centro** en vez del truco tipográfico — que es exactamente lo que "alto prestigio" necesita y lo que hoy falta. Con placeholder (`BrandImage`) funciona igual de bien que con fotos reales: cada fila revela el mismo tratamiento de placeholder ya validado en el hero.

**Referencia 21st.dev:** *lumina-interactive-list* (id `9952`, autor `hardikkashiyani123456788`) — descrito literalmente como una lista hover "quiet luxury" con navegación numerada 01-06 que revela una imagen destacada al pasar el mouse. Es prácticamente la dirección de arriba ya construida. Se retokeniza por completo: paleta a los tokens de Drako (carbón/rojo/azul), tipografía a Oswald/Geist — se adapta solo la **técnica de interacción** (fila numerada → imagen revelada) y el espaciado editorial contenido, nunca su paleta ni su tipografía originales.

**Tipografía:** los números pasan de "fantasma" (12% opacidad, puro fondo) a numerales reales — Oswald sólido, en `--color-drako` o `--color-muted-2` según si la fila está activa. Los títulos no necesitan ir todos en `font-black` uppercase al mismo peso — variar el peso entre fila inactiva/activa da la jerarquía que hoy falta por uniformidad.

---

## `S4b-quienes-somos`

**Diagnóstico:** Ya es una de las secciones más cercanas al tono "alto prestigio" que pide el cliente, precisamente porque se apoya en una foto real (aunque hoy placeholder) en vez de en cards — split foto/texto (`QuienesSomos.tsx`), respeta el límite de ~80 palabras, no relista los pilares de `S4`. Es el arquetipo humano/cálido que `design.md` pedía (`design.md:596-597`).

**Dirección propuesta:** sin cambios estructurales. Único detalle a futuro: cuando llegue la foto real, aplicarle el mismo tratamiento de borde/scrim cálido que se define para el hero (§1) para que toda la fotografía del sitio se sienta un solo sistema, no "el hero tiene un tratamiento especial y el resto son rectángulos redondeados sueltos". Hoy, con placeholder, el tono `red` de `BrandImage` (`QuienesSomos.tsx:27`) ya cumple.

**Referencia 21st.dev:** no aplica — es un patrón simple y ya resuelto correctamente; forzar una referencia acá sería inventar variedad donde no hace falta.

**Tipografía:** `--display-md`, más chica que el hero — correcto, es una sección "más callada" a propósito.

---

## `S5-showcase`

**Diagnóstico:** Una de las construcciones más fuertes del sitio. El scroll horizontal cinemático con reveal de gris→color por card (`Showcase.tsx:19-67`) es genuinamente premium y está correctamente diferenciado de la grilla densa de `S6` (cumple el mandato B02 de `design.md`). El único riesgo real es que ese efecto depende 100% de tener fotos reales con detalle — sobre el placeholder plano de `BrandImage` (un degradé de color) "revelar de gris a color" no tiene nada que revelar, el truco queda invisible.

**Dirección propuesta:** mantener la estructura intacta. Ajuste puntual solo para el **estado sin fotos**: mientras haya placeholder, cambiar el filtro de `grayscale→color` por un fade de opacidad/brillo (el placeholder ya está tintado con el color de marca, así que un fade simple sí se nota) y reactivar el grayscale→color en cuanto entren las fotos reales de los autos.

**Referencia 21st.dev:** *Cinematic Product Scroll Section* (id `17441`, `a.karamooz3232`) — citada solo como validación externa de que esta técnica exacta (grises→color ligado al scroll) es un patrón premium reconocido. No hay nada que tomar de ahí: la implementación actual ya está a ese nivel.

**Tipografía:** precio en Oswald condensado sobre rojo — correcto según spec, no tocar.

---

## `S6-catalogo`

**Diagnóstico:** Correctamente resuelta como el contrapunto "denso/de servicio" a `S5` — filtros funcionales, animación de layout al filtrar (`Catalogo.tsx:207-226`). Que se vea más plana que el resto es **intencional** (`design.md` la define como Arquetipo E, "sin double-bezel, para no recargar"), no es un defecto a corregir.

**Dirección propuesta:** sin rebuild. Único cuidado de cara a "alto prestigio": una vez cargado el stock real, verificar que la card compacta (`VehiculoCard`, variante `compacta`) mantenga el mismo grado de color y el badge `REC.IMPORT` consistentes — la densidad no debe leerse como "barato" cuando haya 15-20 autos reales en pantalla.

**Referencia 21st.dev:** no aplica.

**Tipografía:** funcional (body bold), a propósito más discreta que `S5` — correcto, no subir a peso display acá (competiría con el registro premium de `S5`).

---

## `S7-calificador`

**Diagnóstico:** La banda compacta (`CalificadorSection.tsx`) cumple exactamente lo que pedía `design.md`: es solo una invitación al wizard modal, no la superficie principal — por eso está bien que sea modesta (bezel simple, 3 pasos en pill, un CTA).

**Dirección propuesta:** sin cambios. Esta sección está deliberadamente callada por diseño; agregarle decoración sería ruido, no mejora.

**Referencia 21st.dev:** no aplica.

**Tipografía:** consistente con el sistema, correcta.

---

## `S8-tasacion`

**Diagnóstico:** El banner de entrada (`Tasacion.tsx`) cumple el mandato del PRD de NO ser un segundo formulario compitiendo con `S7` — está bien resuelto y visualmente distinto (banner horizontal vs. bezel centrado). Detalle menor: el degradé radial de color detrás de la card elevada (`Tasacion.tsx:28-36`) es una cuarta aparición del mismo átomo "glow radial detrás de card redondeada" (también en el hero, en `S7` y en la cabecera de `S11`) — no amerita rediseño, pero es otra repetición de vocabulario a tener en el radar si el cliente vuelve a sentir "todo igual" después de estos cambios.

**Dirección propuesta:** mantener.

**Referencia 21st.dev:** no aplica.

**Tipografía:** correcta, sin cambios.

---

## `S9-como-comprar`

**Diagnóstico:** Otra sección fuerte: timeline vertical con línea de progreso animada por scroll (GSAP scrub, `ComoComprar.tsx:51-68`) — motion con propósito narrativo real (la línea que se llena = "te estás acercando a manejarlo"), no decorativo. Los números de paso van en círculos sólidos rellenos (`ComoComprar.tsx:111-120`), no en el "número fantasma" del Hallazgo A — este es, de hecho, el tratamiento correcto de numeral que el resto del sitio debería imitar.

**Dirección propuesta:** mantener la estructura. Usar este mismo criterio de numeral (sólido, legible, funcional — no decoración de fondo) como modelo al reconstruir `S4` y `S11`, en vez de inventar un tercer estilo de número.

**Referencia 21st.dev:** *Timeline-02* (id `5534`, `ruixen.ui`) citada solo como confirmación externa de que este patrón de línea de progreso vertical es un estándar premium — no requiere cambios de código.

**Tipografía:** numeral de paso en display grande — correcto según spec.

---

## `S10-entregas`

**Diagnóstico:** El marquee de fotos de entrega + testimonios + contador (`Entregas.tsx`) está bien construido y respeta la regla de `design.md` de "un solo marquee en toda la página". El placeholder actual alterna solo dos tonos (`red`/`carbon`, `Entregas.tsx:59`) en 12 tiles — un marquee existe para transmitir volumen/variedad, y 12 copias casi idénticas de un mismo gradiente placeholder logran el efecto contrario mientras no haya fotos reales.

**Dirección propuesta:** mantener la estructura. Variar el placeholder más allá de 2 tonos alternados — rotar entre carbón/rojo/azul y variar levemente posición/escala del isotipo de marca de agua por tile — para que el marquee no lea como "12 copias de una imagen rota" antes de que lleguen las fotos reales de entregas.

**Referencia 21st.dev:** no aplica — marquee + testimonios es la elección correcta para este contenido, no hace falta buscar variedad externa.

**Tipografía:** correcta, sin cambios.

---

## `S11-financiacion`

**Diagnóstico:** Es el segundo protagonista del Hallazgo B. `Financiacion.tsx` es un clon estructural de `Solucion.tsx` — mismo comentario de cabecera lo admite (`Financiacion.tsx:9`, *"Sticky scroll cards (igual que S4)"*), mismo `sticky` con `top: calc(76px + i*10px)`, mismo número fantasma gigante (líneas 148-157), mismo panel de stat a la derecha. Esto no solo repite el problema de `S4`: además **contradice** la propia spec de `design.md` para esta sección, que pedía Arquetipo E — "servicio/denso", "3 modos de pago en cards claras" (`design.md:685`) — es decir, algo calmo y funcional, no una pila cinemática tipo ancla inmersiva.

**Dirección propuesta:** Reconstruir como 3 cards planas, calmas, en fila (o apiladas en mobile) — sin sticky, sin número fantasma, sin glow radial dramático. Cada card: ícono monolínea chico (o sin ícono), título, firma, 2-3 líneas de cuerpo y, como diferenciador real frente a `S4`, una fila de chips de requisitos al pie (la nota "Cédula · comprobante de ingresos · entrega inicial" ya existe en los datos, `Financiacion.tsx:20`) tratados como tags literales de checklist, no como decoración. Esto le da a `S11` un registro de "servicio/lista de requisitos" inconfundiblemente distinto del registro "editorial/fotográfico" que se propone para `S4` — variedad real, no dos listados de features con distinto color.

**Referencia 21st.dev:** *Pricing Card* (id `5115`, `sshahaider`, sistema de cards con efecto glass) citada únicamente por la referencia de layout — 3 cards calmas en fila. Se descarta explícitamente su tratamiento glassmorphism (no aplica, `design.md` pide superficies planas para `S6`/`S11`) y su encuadre de "pricing" (Drako no vende planes, financia un auto de tres formas) — se adapta solo la densidad/disposición, todo lo demás se reconstruye con los tokens de Drako.

**Tipografía:** mismo criterio que `S4` — fuera el numeral fantasma, numerales chicos y funcionales tipo badge ("01/02/03"), no tipografía de fondo a pantalla completa.

---

## `S12-faq`

**Diagnóstico:** Encabezado sticky + acordeón (`FaqSection.tsx`) — sección ya distinta y correctamente resuelta (Arquetipo E, callada, funcional). No se encontraron problemas estructurales.

**Dirección propuesta:** mantener tal cual.

**Referencia 21st.dev:** no aplica — un acordeón de FAQ es un patrón resuelto; en "alto prestigio" una FAQ gana por claridad y contención, no por novedad visual, que es justo lo que ya tiene.

**Tipografía:** pregunta en bold, respuesta en muted — correcto según spec.

---

## `S13-cta-final`

**Diagnóstico:** Cierre fuerte (`CtaFinal.tsx`) — la "D" gigante translúcida de fondo (líneas 61-72) es la segunda aparición del recurso del Hallazgo A (la primera es la "DRAKO" del footer) y acá funciona como debe: es el cierre de un par deliberado apertura/cierre con el footer, no una repetición más en el medio del scroll.

**Dirección propuesta:** mantener sin cambios. Precisamente porque en `S4`/`S10`/`S11` se retira este mismo recurso (Hallazgo A), esta "D" recupera su impacto como remate — hoy es la quinta o sexta vez que el usuario ve el mismo truco al llegar acá, y por eso no pesa; con las otras secciones corregidas, va a ser la segunda, y va a leer mucho más fuerte.

**Referencia 21st.dev:** no aplica — ya está al nivel correcto.

**Tipografía:** `--display-lg` de cierre — correcta.

---

## Cierre — veredicto de tipografía (global)

`design.md §3.2` especificaba **Anton** como display. La implementación real (`app/layout.tsx:6-11`, `app/globals.css:11`) migró calladamente a **Oswald**, con un comentario propio que explica el porqué: *"Display condensada refinada con pesos variables → jerarquía real (reemplaza a Anton)"*. **Se ratifica esa decisión**: Anton es una condensada muy pesada y bloqueada a un solo peso — funciona para un cartel de local o un flyer de oferta (que es, de hecho, el registro real del wordmark físico de Drako según el DMR), pero sobre una landing completa se vuelve gritona y "cartel de descuento" en vez de "salón premium". Oswald, al tener peso variable, permite exactamente lo que falta en el resto del sitio: **jerarquía por variación de peso**, no todo en `font-black` uppercase al mismo volumen. Se mantiene como familia display; el ajuste real no es de fuente sino de **disciplina de uso** — dejar de poner casi todos los `h2`/`h3` en `font-black uppercase` al mismo nivel (visible en `Solucion.tsx`, `Financiacion.tsx`, `ComoComprar.tsx`, `CtaFinal.tsx`) y reservar el peso máximo para 2-3 momentos reales de la página (hero, CTA final), dejando al resto respirar en pesos intermedios. Esa variación de peso, sumada a retirar el Hallazgo A y unificar `S4`/`S11` en direcciones distintas, es lo que va a hacer que la página deje de sentirse "una fórmula repetida catorce veces" y empiece a sentirse como el "componente ideal por sección" que pidió el cliente.

## Resumen ejecutivo para presentar al cliente

1. **El hero cambia de raíz**: la grilla desaparece, entra una foto real a pantalla completa (o el placeholder de marca a esa misma escala mientras no hay foto) con el título en contraste sobre un scrim simple — sin marco técnico, sin instrumentación visual.
2. **"Por qué Drako" y "Cómo pagar" dejan de ser la misma sección con otro texto**: la primera se vuelve una lista editorial que revela fotos reales al tocarla; la segunda se vuelve tres cards de servicio calmas con los requisitos como checklist.
3. **Se retira el truco tipográfico de fondo (números y letras gigantes semi-transparentes) de la mitad de la página**, dejándolo solo donde ya funciona como remate (CTA final + footer) — eso por sí solo va a hacer que el resto se sienta más variado sin construir nada nuevo.
4. **Ningún dato de marca se inventa**: paleta (`#DF1C24` / `#1F1B1C` / `#0238A2` / `#EFEFEF`) y tipografía condensada se mantienen fieles al DMR; ninguna propuesta asume fotos de stock ni generadas por IA — todo asume fotografía real de Drako, con un sistema de placeholder de marca ya construido y validado para el tiempo mientras esas fotos no existen.
