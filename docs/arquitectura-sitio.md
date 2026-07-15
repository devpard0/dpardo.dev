# Arquitectura del sitio — agencia de desarrollo web para PyMEs mexicanas

**Documento de diseño sección por sección.** Define para cada bloque: objetivo comercial, mensaje, CTA, componentes, animaciones, imágenes e iconografía.
**Fuente única de verdad:** `estrategia-landing-agencia-pymes-mx.md` (investigación, 46 agencias) + `maestro.md` (decisiones de IA, tono, tokens).
**Estado:** pre-implementación. No contiene HTML, CSS ni JS. Es el brief que el diseño visual y el frontend materializarán.
**Audiencia:** dirección creativa, diseñadores UI, equipo frontend, copywriters.
**Estructura de la página (11 secciones, en orden de aparición):**

1. Hero
2. Social Proof
3. Servicios
4. Proceso
5. Tecnologías
6. Portafolio
7. Beneficios
8. Comparativa
9. FAQ
10. CTA
11. Footer

---

## Principios que aplican a TODAS las secciones

Estos principios vienen de `maestro.md §2.2` y se respetan en cada bloque. Si una sección los viola, está mal diseñada.

- **Tipografía**: display serif en headlines (H1–H2), sans geométrica en body y UI, mono en acentos numéricos, precios, timelines y CTAs secundarios.
- **Paleta**: off-white cálido como fondo base, charcoal como tinta, verde profundo como acento primario, terracota como acento secundario. WhatsApp green solo en botones WhatsApp.
- **Whitespace**: cada sección respira; mínimo 96px de padding vertical desktop / 64px mobile.
- **Animación**: fade-up 16px / 600ms / ease-out, stagger 80ms en grillas. Sin marquees, sin parallax excesivo, sin gradient blobs.
- **Estadísticas**: máximo 3 stats PyME-específicas en toda la página, con fuente visible.
- **CTAs**: WhatsApp como primario, calculadora como secundario. Cero "Hablemos", "Get a Quote", "Cotiza tu proyecto".
- **Imágenes**: fotografía editorial real de dueños de PyMEs mexicanas en sus negocios. Cero stock genérico, cero flat-people-illustrations, cero mockups 3D abstractos.
- **Iconografía**: line-art custom 1.5px stroke, set propio de 12–16 iconos, no Lucide/Heroicons.
- **Idioma**: español mexicano, "tú", cálido-directo, sin corporate-speak.

---

## Sección 1 — Hero

### Objetivo comercial
Convertir en menos de 5 segundos a un dueño de PyME mexicano que llega desde Google, WhatsApp, LLM o referido. Tiene que entender: **(1)** que esta página es para él, **(2)** que el precio no es una caja negra, **(3)** que hay un canal de contacto sin fricción. Mueve al usuario a una de dos acciones: WhatsApp o calculadora.

### Mensaje
**H1 (display serif, 72–96px):** *"Sitios web para PyMEs mexicanas que sí venden."* (Candidato B: *"Tu PyME en internet, con todo lo que el SAT y tus clientes exigen."*) (Candidato C: *"Web, app y CFDI en un solo paquete. Sin sorpresas, sin retainer eterno."*)

**Subhead (sans body 20px, max 30 palabras):** *"Tienda online, sitio corporativo o app de citas — desde $X MXN, lista en 4 semanas, con facturación electrónica y soporte en español."*

**Banda mono (3 micro-promesas en mayúsculas con separador `·`):** `PRECIOS EN MXN  ·  CFDI 4.0 INCLUIDO  ·  PRIMERA SEMANA SIN COSTO`

**Risk reversal bajo CTA:** *"Primera semana sin costo. Si no avanzamos al sprint 2, no pagas."*

### CTA
- **Primario**: "Escríbenos por WhatsApp" (botón sólido verde WhatsApp, mono, abre `wa.me/<número>?text=Hola, vi su sitio y quiero platicar de mi PyME.`).
- **Secundario**: "Calcula tu precio en 2 min" (botón ghost mono, off-white border 1px, link a Sección 10 (CTA) o ruta `/calculadora`).
- **Terciario (sticky)**: número de teléfono MX visible en el header.

### Componentes
- **Sticky header transparente** sobre hero light: logo izquierda, nav centro (Servicios / Proceso / Portafolio / Precios / FAQ), botón WhatsApp + "Ver precios" derecha.
- **H1 display serif** con peso regular/medium, tracking ajustado, leading 1.05.
- **Subhead** sans body, color charcoal con 80 % de opacidad.
- **Banda mono** con borde superior e inferior hairline 1px en `rgba(15,15,14,0.12)`.
- **Botón WhatsApp** 56px alto, padding 0 28px, border-radius 999px, fondo `#25D366` (WhatsApp), texto charcoal.
- **Botón calculadora** 56px alto, mismo border-radius, fondo transparent, border 1px charcoal, texto charcoal mono.
- **Trust line** bajo CTAs: pequeño mono con "✓ Respondemos WhatsApp en <15 min · Lun–Vie 9–19h".
- **Sin formulario embebido.** La calculadora está en su propia sección.
- **Sin contador de stats animado.** Solo la banda mono de 3 micro-promesas.
- **Sin badges** (no Google Premier, no Awwwards, no Clutch, no Inc. 5000).

### Animaciones sugeridas
- **Entrada del H1**: fade-up 16px / 600ms / ease-out, delay 0ms. Sin scale, sin slide lateral.
- **Entrada del subhead**: fade-up 16px / 600ms / ease-out, delay 120ms.
- **Entrada de la banda mono**: fade-up 16px / 600ms / ease-out, delay 240ms.
- **Entrada de los CTAs**: fade-up 16px / 600ms / ease-out, delay 360ms.
- **Hover botón WhatsApp**: bg darken 4 %, sin scale.
- **Hover botón calculadora**: bg fill `rgba(15,15,14,0.04)`, border charcoal sólido.
- **Sticky header**: en estado scroll aparece con fondo `rgba(250,250,247,0.85)` + `backdrop-filter: blur(12px)` + borde hairline inferior. Transición 200ms ease-out.
- **Cursor en CTAs**: `cursor: pointer` + ripple sutil en click (opcional, 1 frame).
- **`prefers-reduced-motion`**: solo fade-in de 200ms, sin translate.

### Imágenes sugeridas
**No se usa imagen hero tradicional.** El hero es **tipográfico puro** (Apple product page style). La única "imagen" es la composición tipográfica gigante del H1.

Si el cliente/producto pide una imagen, opciones en orden de preferencia:
- **Opción A — foto editorial + tipografía**: foto a la derecha (60/40 split) de un dueño de PyME mexicano mirando su celular con su tienda al fondo, tratada con duotone sutil (charcoal + verde profundo). Ocupando 50 % del viewport desktop.
- **Opción B — dispositivo con sitio real**: mockup honesto (no del dashboard de Figma, no del showcase de Linear) de un sitio PyME real entregado por la agencia, en un device frame minimalista con sombra suave. NO Apple-style device rotation 3D, NO animación.
- **Opción C — solo tipografía** (preferida): composición tipográfica full-bleed con whitespace extremo. Sin imagen. Refuerza la sensación editorial/Clay.

**Prohibido**: ilustración 3D abstracta, dashboard mockup, código visible, gradiente animado, video autoplay, foto de stock de "equipo sonriendo en oficina", foto de celular con mano recortada.

### Iconografía
- **No iconos en el hero.** Solo tipografía, CTAs y banda mono.
- El único elemento gráfico es la **marca de check** `✓` en mono antes de "Respondemos WhatsApp en <15 min". Set propio simple, 1.5px stroke.

---

## Sección 2 — Social Proof

### Objetivo comercial
Generar **confianza inmediata** con evidencia social relevante para PyME. Sustituye el "Trusted by Fortune 500" del molde enterprise y el carrusel de logos grises (lo hacen las 46 agencias analizadas). La PyME debe ver **gente como ella** validando el trabajo, no logos corporativos.

### Mensaje
**Eyebrow mono:** `PYMES QUE YA ESTÁN EN INTERNET`

**Headline (display serif, 40–48px):** *"Nada de logos corporativos. Esto es con quién trabajamos."*

**Subhead:** *"Tiendas, despachos, restaurantes, talleres. Dueños reales, métricas reales."*

### CTA
- **Primario**: link "Ver todos los casos" → ancla a Sección 6 (Portafolio) o ruta `/casos`.
- **Secundario**: link "Ver reseñas en Google" → Google Business externo (target=_blank, rel=noopener).

### Componentes
- **Grilla horizontal de 6–8 cards de PyMEs reales**, no carousel infinito.
- **Cada card** (estructura fija, anchos iguales):
  - Foto cuadrada del dueño en su negocio (160×160px en grilla desktop, 100 % width en mobile).
  - Nombre del dueño (sans, peso medium, 16px).
  - Nombre del negocio (sans, regular, 14px, charcoal 70 %).
  - Colonia/ciudad (mono, 12px, charcoal 50 %).
  - Métrica en mono 14px con peso medium: `"+38 % ventas online en 3 meses"` o `"Pedidos WhatsApp ×4 en 6 semanas"` o `"RFC configurado, factura sola desde día 1"`.
  - Tag de vertical en esquina superior derecha (badge terracota 11px mono, padding 4px 8px, border-radius 4px): `RETAIL` / `DESPACHO` / `RESTAURANTE` / `TALLER`.
- **Banda inferior con rating Google**: `"4.9 ★ en Google · 87 reseñas de dueños reales"` en mono 14px, charcoal 70 %, con link "Ver todas" en verde profundo.
- **Sin logos Fortune 500.** Sin "Trusted by". Sin grayscale.
- **Sin badge de Clutch, sin "Verified by Clutch", sin Awwwards.**

### Animaciones sugeridas
- **Entrada de la grilla**: cada card fade-up 16px / 600ms con stagger 80ms entre cards (efecto "repartiendo cartas").
- **Hover en card**: lift -2px, sombra suave larga (0 8px 24px rgba(15,15,14,0.08)), border-color acento primario, transición 200ms.
- **Hover en foto**: scale 1.03 dentro del contenedor con overflow hidden, 400ms ease-out.
- **Banda de Google rating**: fade-in al entrar en viewport (IntersectionObserver, threshold 0.5).
- **`prefers-reduced-motion`**: solo fade-in 200ms sin translate ni scale.

### Imágenes sugeridas
- **6–8 fotos editoriales** de dueños reales de PyMEs mexicanas en sus negocios. Tono natural, no posado, no stock. Ejemplos:
  - Dueña de tienda de ropa en mercado de Coyoacán con su celular en mano.
  - Contador de despacho en Polanco sonriendo frente a su laptop.
  - Cocinera de restaurante en CDMX con su delantal y su negocio al fondo.
  - Mecánico de taller en Guadalajara con su overol y un cliente al fondo.
  - Estilista de salón en Monterrey con clienta en el espejo.
  - Optometrista en Puebla con su gabinete.
- **Tratamiento**: color natural con duotone sutil charcoal + verde profundo en 5 % overlay. Sin filtros saturados.
- **Formato**: 1:1 cuadrado, 800×800px mínimo, AVIF/WebP, `loading="lazy"` excepto la primera.
- **Si no hay fotos reales todavía** (pre-lanzamiento): placeholders con iniciales del dueño sobre fondo terracota 10 % y borde hairline. NO usar stock.

### Iconografía
- **No iconos** en la sección. Solo fotografía, tipografía, badges de vertical (que son texto mono, no iconos).
- **Estrella Google** en la banda de rating: SVG inline 16×16, 1.5px stroke, color `#FFC107` (Google yellow oficial). Una sola estrella, simple, no cluster de 5.

---

## Sección 3 — Servicios

### Objetivo comercial
Mostrar las 3 ofertas empaquetadas con **precio público en MXN** (acto de diferenciación más fuerte: 45 de 46 agencias del benchmark no lo hacen). Convertir el servicio consultivo opaco en producto comprable. Filtrar leads por vertical y ticket.

### Mensaje
**Eyebrow mono:** `PRODUCTOS CON PRECIO`

**Headline (display serif, 48–56px):** *"Tres paquetes. Tres precios. Sin sorpresas."*

**Subhead:** *"¿Necesitas algo a medida? También. Mira nuestros modelos de trabajo."*

### CTA
- **Por cada card de producto**: "Empezar este paquete" → WhatsApp con mensaje pre-llenado (ej. `wa.me/<número>?text=Hola, me interesa el paquete Tienda online. ¿Me dan detalles?`).
- **Banda inferior**: "Hablemos de tu proyecto a medida" → ancla a Sección 4 (Proceso), donde están los modelos de engagement.

### Componentes
- **Grilla de 3 cards de producto** (desktop 3 columnas, mobile stack vertical).
- **Cada card** (estructura idéntica, mismo alto):
  - **Eyebrow mono** dentro de la card: `TIENDA ONLINE` / `SITIO CORPORATIVO` / `APP A MEDIDA`.
  - **Nombre del producto** (display serif, 28–32px, peso regular).
  - **Precio** (mono, 40–48px, peso medium, charcoal): *"Desde $X MXN"*.
  - **Plazo** (sans 16px, charcoal 70 %): *"Lista en 4 semanas"*.
  - **Línea divisoria** hairline 1px `rgba(15,15,14,0.08)`.
  - **Lista de qué incluye** (4–5 bullets con check custom verde profundo 16px):
    - "Diseño a medida, sin plantilla"
    - "Hosting + dominio primer año"
    - "CFDI 4.0 configurado"
    - "WhatsApp Business integrado"
    - "Capacitación de 1h"
  - **Lista de qué NO incluye** (3–4 bullets con guion `—` charcoal 50 %, sans 14px):
    - "Mantenimiento mensual (Plan Cuidado aparte)"
    - "Pauta en redes"
    - "Fotografía profesional"
  - **CTA** abajo: "Empezar este paquete" → WhatsApp.
- **Banda inferior mono** con trust signals: *"Todos los precios en MXN con MSI a 3, 6 y 12 meses. CFDI deducible. Sin anualidades."*
- **Tabs o ancla** a "Producto a medida" para casos custom (visible pero no dominante; el foco es el producto empaquetado).
- **Sin "Más popular"** en ninguna card (cliché SaaS que rompe la sensación PyME).
- **Sin badge "Award-winning"** ni "Custom strategy".

### Animaciones sugeridas
- **Entrada de la grilla**: cada card fade-up 16px / 600ms con stagger 120ms entre cards.
- **Hover en card**: lift -3px, sombra más larga (0 12px 32px rgba(15,15,14,0.10)), border-color acento primario, transición 200ms.
- **Hover en el precio**: cambio de color de charcoal a verde profundo en 200ms (ancla la atención al número).
- **Hover en CTA "Empezar"**: bg verde WhatsApp, texto blanco (en lugar de charcoal), 200ms.
- **Lista de incluye**: cada bullet fade-in con stagger 60ms al entrar la card en viewport.
- **`prefers-reduced-motion`**: sin hover lift ni stagger; solo fade-in 200ms.

### Imágenes sugeridas
**No se usan imágenes en esta sección.** Solo tipografía, listas y CTAs. Es una sección de decisión económica: la imagen distrae.

Si el cliente pide un visual:
- **Opción A**: un screenshot real y honesto de un sitio PyME entregado (no mockup, no dashboard) en la esquina de la card. Pequeño, 120×80px, border-radius 8px, sombra suave.
- **Opción B**: una pequeña **marca/sello** de vertical en la esquina (`MERCADO LIBRE INTEGRADO`, `WHATSAPP BUSINESS`, `CFDI 4.0`) como badge visual terracota.

**Prohibido**: stock de laptop con sitio genérico, mockup 3D de celular, ilustración de tienda abstracta.

### Iconografía
- **Check verde** para "qué incluye" (SVG custom 16×16, 1.5px stroke, color verde profundo, sin relleno, sin color de fondo en círculo — solo el trazo limpio).
- **Guion** `—` en mono para "qué NO incluye" (no es icono, es carácter tipográfico).
- **Sin iconos decorativos** en eyebrows ni nombres. Solo texto.
- Set propio simple, sin adornos.

---

## Sección 4 — Proceso

### Objetivo comercial
Reducir la **ansiedad** del comprador PyME mostrando exactamente qué pasa, cuándo, y con qué garantía. Sustituye el "Discovery → Strategy → Design → Development → Launch" genérico del molde. Materializa la metodología propietaria bautizada en español y el risk reversal contractual.

### Mensaje
**Eyebrow mono:** `CÓMO TRABAJAMOS`

**Headline (display serif, 48–56px):** *"Cuatro semanas. Cuatro sprints. Cero caja negra."*

**Subhead:** *"Y si la primera semana no te convence, no pagas. Así de simple."*

### CTA
- **Terciario**: "Ver contrato tipo" → ruta `/contrato` (página separada con detalle legal del risk reversal, estilo Icalia manifesto).
- **Cuaternario**: "Ver metodología completa" → ruta `/metodo`.

### Componentes
La sección tiene **4 subbloques secuenciales** que se pueden apilar o intercalar visualmente:

**Subbloque 4A — Metodología propietaria bautizada**
- Nombre grande en display serif: *"Método Tracción"* (o el nombre final tras naming en `maestro.md §10.2`).
- 4 fases numeradas en grilla horizontal (desktop) o stack vertical (mobile):
  - **01 — Descubrir**: "Entendemos tu negocio, tus clientes, tus números."
  - **02 — Diseñar**: "Wireframes, copy y diseño visual. Tú apruebas antes de código."
  - **03 — Construir**: "Desarrollo + integraciones + CFDI + WhatsApp. Tú ves el avance cada semana."
  - **04 — Escalar**: "Lanzamiento + capacitación + plan de mantenimiento."
- Cada fase: número en mono 64px verde profundo + título display serif 24px + descripción sans 14px.

**Subbloque 4B — Timeline público por semana**
- Visualización tipo timeline horizontal con 5 nodos conectados por línea verde profunda.
- Cada nodo: badge circular con semana (`S0`, `S1`, `S2–3`, `S4`, `+` para mantenimiento) + título + descripción breve + deliverables en mono 12px.
  - **S0 — Sin costo**: "Discovery + wireframe + propuesta técnica. 0 MXN. Si firmas, esto se descuenta del sprint 1."
  - **S1 — Kickoff**: "Diseño + setup CFDI + WhatsApp Business."
  - **S2–3 — Build**: "Desarrollo + integraciones + pruebas contigo."
  - **S4 — Launch**: "Despliegue + capacitación + CFDI primer mes."
  - **+ — Plan Cuidado**: "Mantenimiento mensual: hosting, 2h cambios, soporte WhatsApp."
- Indicador "Estás aquí" en estado vacío (se actualiza si el usuario interactúa con timeline, opcional).

**Subbloque 4C — Risk reversal contractual** (caja destacada con borde verde profundo 2px, fondo verde profundo 4 %):
- 4 bullets con icono check verde:
  - "Primera semana sin costo. Si no avanzamos al sprint 2, no pagas nada."
  - "Contrato mes a mes. Sin anualidades."
  - "Te entregamos el código al final. Sin amarrarte a nosotros."
  - "Si no entregamos en el plazo pactado, te devolvemos el 20 %."

**Subbloque 4D — Modelos de engagement** (estilo Nomtek, sin cifras):
- 4 cards en grilla horizontal con "Best for" cada uno:
  - **Proyecto cerrado**: "Para tienda, sitio o app con scope definido. Precio fijo, plazo fijo."
  - **Sprint mensual**: "Para evolucionar tu sitio cada mes. 1 sprint = 1 entrega."
  - **Equipo dedicado**: "Para PyMEs en crecimiento. 1 diseñador + 1 dev asignados."
  - **Pago por resultado**: "Para casos especiales. Cobramos cuando medimos X."

### Animaciones sugeridas
- **Entrada del subbloque 4A**: cada fase fade-up 16px con stagger 100ms; número mono aparece con `scale 0.95 → 1` 200ms ease-out.
- **Subbloque 4B (timeline)**: línea verde se "dibuja" de izquierda a derecha al entrar en viewport (stroke-dasharray, 800ms ease-out). Cada nodo aparece secuencialmente con stagger 200ms.
- **Hover en nodo**: el nodo crece a 1.1× con bg verde profundo y el resto del timeline se atenúa a 50 % opacidad.
- **Subbloque 4C**: caja entra con `box-shadow` animada de 0 a 8px verde 8 % en 400ms.
- **Subbloque 4D**: cards fade-up con stagger 80ms.
- **Hover en card 4D**: lift -2px + border-color verde profundo.
- **`prefers-reduced-motion`**: línea del timeline aparece sólida sin draw; nodos fade-in simultáneos.

### Imágenes sugeridas
**No se usan imágenes reales** en esta sección. La información es secuencial y se beneficia del whitespace + tipografía + iconografía.

Opcional:
- **Fondo sutil** del subbloque 4A: textura de papel cuadriculado o blueprint muy tenue (opacity 3 %) que evoque "planificación" sin distraer.
- **Iconos decorativos** en los subbloques 4A/4D (los iconos son parte del componente, no imágenes separadas).

**Prohibido**: fotos de equipo trabajando, mockups de Jira/Trello/Notion, capturas de Slack.

### Iconografía
- **Números 01/02/03/04** en mono (no iconos, son tipográficos).
- **Check verde** en el subbloque 4C (mismo check de Servicios, consistencia de set).
- **Icono de cada fase** (4A) — opcional, line-art 1.5px 24×24:
  - 01 Descubrir: lupa sobre un documento.
  - 02 Diseñar: grid 2×2 con un círculo en una celda.
  - 03 Construir: bloques apilados con un destello.
  - 04 Escalar: gráfico de barras ascendente minimalista.
- **Nodos del timeline** (4B): círculos con borde 1.5px verde profundo, fondo off-white, badge interior mono con la semana (`S0`, `S1`, etc.). Sin relleno hasta hover.
- **Icono de "sin anualidades"** (4C): calendario con una X sobre un año completo.
- **Icono de "entrega de código"** (4C): par de corchetes `{ }` o un tag `</>` minimalista.
- **Icono "20 % devolución"** (4C): flecha circular con un `20%` dentro, o un sello circular.

---

## Sección 5 — Tecnologías

### Objetivo comercial
Mostrar el **stack técnico** con el que la agencia entrega, sin caer en el cliché "logo soup grid" de las 46 agencias. Comunicar **credibilidad técnica** (tomamos de Vercel/Linear: "developer-credibility sin jerga") y, sobre todo, mostrar las **integraciones PyME-MX específicas** que ningún competidor menciona: CFDI, WhatsApp Business, Mercado Pago, PAC partners. Es la sección que justifica precios y profesionalismo.

### Mensaje
**Eyebrow mono:** `CON QUÉ TRABAJAMOS`

**Headline (display serif, 48–56px):** *"Stack moderno. Integraciones mexicanas. Cero magia."*

**Subhead:** *"Las herramientas que usa un equipo serio, más las que tu PyME mexicana necesita: CFDI, WhatsApp, Mercado Pago, PAC autorizado."*

### CTA
- **Terciario**: "Ver casos que usan este stack" → ancla a Sección 6 (Portafolio).
- **Cuaternario**: "Hablar con un dev sobre tu proyecto" → WhatsApp con mensaje pre-llenado técnico.

### Componentes
**6–8 grupos de tecnología** organizados en **2 niveles**:

**Nivel A — Stack base (core, "lo que usa la agencia para construir")**
- Grilla de 4–6 categorías. Cada categoría: nombre + 2–4 logos en monochrome charcoal (sin colores corporativos, todos en charcoal 70 % para evitar "logo soup arcoíris"). Hover en cada logo: color original (transición 200ms).
- Categorías:
  - **Frontend**: Next.js, React, Vue, Astro.
  - **Backend**: Node.js, Python, Go.
  - **CMS y e-commerce**: Shopify, Sanity, WordPress headless, Medusa.
  - **Hosting y edge**: Vercel, AWS, Cloudflare.
  - **Pagos**: Stripe, Mercado Pago, Conekta, PayPal.
  - **IA**: OpenAI, Anthropic, Hugging Face.

**Nivel B — Integraciones PyME-MX (la diferenciación real, MÁS VISUAL que el nivel A)**
- 4 cards destacadas con icono + nombre + descripción + casos de uso:
  1. **CFDI 4.0 + PAC autorizado** — "Tu tienda o sistema emite facturas electrónicas válidas para el SAT sin que tú toques el portal." Logo: nombre del PAC partner (Folio / EDICOM / Buzón E).
  2. **WhatsApp Business API** — "Pedidos, reservaciones y soporte directo en el chat que tu cliente ya usa." Logo: WhatsApp Business (en verde solo aquí, contexto funcional).
  3. **Mercado Libre y Mercado Pago** — "Si vendes en Mercado Libre, sincronizamos catálogo, stock y órdenes. Si cobras por MP, lo integramos a tu web." Logos: Mercado Libre + Mercado Pago.
  4. **Herramientas locales** — "Conekta, OXXO Pay, transferencia SPEI, Banamex, BBVA, Santander." Logos en monochrome.
- **Banda inferior con "Y si tu stack no está aquí, lo integramos"**: confianza para casos custom.

**Sin grid gigante de 30 logos** (cliché "logo soup"). Máximo 4–6 categorías × 3–4 logos cada una en nivel A. Nivel B con detalle real.

### Animaciones sugeridas
- **Entrada del nivel A**: cada categoría fade-up 16px con stagger 80ms.
- **Hover en logo**: transición de charcoal 70 % a color original del logo en 200ms (vuelve a charcoal al salir). Sin scale.
- **Entrada del nivel B**: cada card fade-up 16px con stagger 100ms.
- **Hover en card nivel B**: lift -2px + sombra + el icono cambia a verde profundo.
- **Marca "logo soup" efecto sutil**: en la primera carga, los logos hacen un fade-in tipo "decryption" (charcoal → color original) con stagger 30ms en orden aleatorio (efecto Vercel "registry install").
- **`prefers-reduced-motion`**: logos aparecen en color original sin animación de decryption.

### Imágenes sugeridas
**No se usan imágenes reales**. Solo logos y tipografía.

Opcional:
- **Una sola ilustración abstracta** en la cabecera de la sección que evoque "stack" o "building blocks" (línea editorial, no flat-people). Si se usa, debe ser sutil y monocromática.
- **No capturas de pantalla de dashboards** de Vercel, AWS, etc.

**Prohibido**: capturas de pantallas de VS Code, dashboards de admin, fotos de servidores, fotos de cables de red.

### Iconografía
- **Iconos custom para las 4 cards de Nivel B** (line-art 1.5px, 32×32, verde profundo):
  1. CFDI: documento con líneas y un sello circular.
  2. WhatsApp: burbuja de chat con tres puntos (mismo que Beneficios).
  3. Mercado Libre: mano sosteniendo una caja o una tienda con toldo.
  4. Herramientas locales: banco/cajero estilizado o tarjeta con banda magnética.
- **Logos de marcas** (Next.js, Vercel, etc.): se usan los oficiales en SVG, monocromáticos charcoal por defecto, color original en hover. Sin modificación. Sin recreación custom.

---

## Sección 6 — Portafolio

### Objetivo comercial
Mostrar **casos reales de PyMEs mexicanas** con dueño, negocio, colonia y métrica. Sustituye los enterprise case studies con % YoY sobre logos Fortune 500. Es la sección de **reflejo**: la PyME debe ver negocios como el suyo, no Samsung ni Citi.

### Mensaje
**Eyebrow mono:** `CASOS REALES, NO LOGOS`

**Headline (display serif, 48–56px):** *"Estos son los dueños. Estas son las métricas."*

**Subhead:** *"Nada de 'aumentamos 1,258 % SQLs para enterprise'. Esto es con quién trabajamos."*

### CTA
- **Terciario**: "Ver galería completa" → ruta `/casos`.
- **Por cada card**: "Leer caso completo" → ruta `/casos/[slug]`.

### Componentes
- **Filtros por vertical** (arriba): 4 tags en pills horizontales con border 1px charcoal, fondo off-white, hover bg verde profundo 8 %, active bg verde profundo + texto off-white. Tags: `TODOS` (default) / `RETAIL` / `DESPACHO` / `RESTAURANTE` / `TALLER`.
- **Grilla 3×2 de casos** (desktop), 1×N (mobile). 6 casos visibles.
- **Cada card de caso** (estructura):
  - **Imagen hero del caso** 16:10, 100 % width, 240px alto desktop, 180px mobile, object-fit cover, border-radius 12px.
  - **Tag de vertical** (badge terracota 11px mono, esquina superior izquierda superpuesto).
  - **Nombre del negocio** (display serif 22px, peso regular).
  - **Nombre del dueño + colonia/ciudad** (sans 14px, charcoal 70 %).
  - **Métrica principal en mono 18px peso medium verde profundo**: ej. `+38 % VENTAS ONLINE EN 3 MESES` o `PEDIDOS WHATSAPP ×4 EN 6 SEMANAS` o `RFC CONFIGURADO, FACTURA SOLA DESDE DÍA 1`.
  - **Servicio entregado** (sans 13px, charcoal 60 %): "Tienda online + WhatsApp Business".
  - **CTA**: "Leer caso →" en sans 14px verde profundo.
- **Banda inferior con link a galería completa**: "Ver los 24 casos que tenemos" + arrow → a `/casos`.
- **Sin logos Fortune 500, sin "% YoY" abstracto, sin capturas sin dueño, sin stock.**

### Animaciones sugeridas
- **Entrada de la grilla**: cada card fade-up 16px con stagger 80ms al cambiar filtro.
- **Filtros**: al cambiar tag, las cards que no coinciden hacen fade-out 200ms + las que sí hacen fade-in 200ms con reordenamiento sutil (FLIP animation o transform translate).
- **Hover en card**: lift -3px, sombra más larga, la imagen escala 1.04 dentro del contenedor con overflow hidden, 400ms ease-out.
- **Hover en "Leer caso →"**: la flecha se desplaza 4px a la derecha en 200ms.
- **Hover en filtros pill**: bg verde profundo 8 % + border verde profundo, 200ms.
- **Active filter**: bg verde profundo + texto off-white, transición inmediata.
- **`prefers-reduced-motion`**: filtros cambian sin animación de reordenamiento; cards aparecen estáticas.

### Imágenes sugeridas
- **6 fotos editoriales** (idealmente diferentes a las de Social Proof, para mostrar más casos) de dueños de PyMEs mexicanas en sus negocios.
- **Formato**: 16:10 landscape, 800×500px mínimo, AVIF/WebP, `loading="lazy"`.
- **Tratamiento**: color natural, duotone sutil charcoal 5 % overlay. Sin filtros saturados.
- **Contenido sugerido** (alternativas a Social Proof para mostrar más verticales):
  - Panadería en Oaxaca con mostrador y dueña atendiendo.
  - Consultorio dental en Tijuana con dentista y paciente.
  - Tienda de electrónica en CDMX con empaque.
  - Bufete de abogados en Querétaro con sala de juntas.
  - Estudio de yoga en Mérida con clase en sesión.
  - Refaccionaria en Puebla con mostrador y mecánico.
- **Screenshots reales** de los sitios entregados como imagen secundaria opcional (pequeño, en esquina o como capa sutil sobre la foto del dueño).

**Prohibido**: stock de personas genéricas, mockups genéricos, capturas sin contexto, abstract 3D.

### Iconografía
- **Sin iconos en cards**. Solo tipografía, foto, badge de vertical.
- **Flecha** `→` en "Leer caso →" es carácter Unicode/SVG simple, no icono decorativo.
- **Tags de filtro**: caracteres mono uppercase, no iconos.

---

## Sección 7 — Beneficios

### Objetivo comercial
Traducir los **servicios** (qué hacemos) en **beneficios** (qué gana el dueño de PyME). Responder la pregunta del usuario: *"¿y yo qué gano con esto?"*. Diferenciar del molde "Why choose us" genérico con 6 subpromesas concretas y medibles, cada una apuntando a un dolor PyME específico. Esta sección cierra el bloque de valor antes de la comparativa y la decisión.

### Mensaje
**Eyebrow mono:** `QUÉ TE DAMOS`

**Headline (display serif, 48–56px):** *"Lo que una PyME como la tuya necesita. Nada más."*

**Subhead:** *"Sin paquetes inflados, sin retainer eterno, sin 'transformación digital'."*

### CTA
- **Terciario**: "Ver cómo lo hacemos" → ancla a Sección 4 (Proceso).
- **Cuaternario**: "Calcular mi precio" → ancla a Sección 10 (CTA) o ruta `/calculadora`.

### Componentes
- **Grilla 3×2 de subpromesas** (desktop 3 columnas × 2 filas; mobile stack vertical con sticky scroll snap opcional).
- **Cada subpromesa** (estructura fija):
  - **Icono custom line-art** 32×32px, 1.5px stroke, verde profundo, sin relleno.
  - **Título** (display serif, 22–24px, peso regular): ej. *"Precio público en MXN"*, *"Tiempo garantizado"*, *"CFDI y SAT incluidos"*, *"WhatsApp como canal"*, *"Mantenimiento post-launch"*, *"Facturación deducible + MSI"*.
  - **Línea descriptiva** (sans 16px, charcoal 80 %): 1 línea, máximo 20 palabras.
    - Precio público: "Sabes cuánto cuesta antes de hablar con nadie."
    - Tiempo garantizado: "Tu tienda en 4 semanas. Si no, te devolvemos el 20 %."
    - CFDI: "Tu web factura electrónicamente sin que tú toques el SAT."
    - WhatsApp: "Reservaciones, pedidos y soporte por WhatsApp, no por formulario."
    - Mantenimiento: "Plan Cuidado desde $Y MXN/mes. Hosting, cambios, monitoreo."
    - MSI: "Paga a 3, 6 o 12 meses. CFDI para deducir en tu ISR."
- **Sin "resultados garantizados", sin "ROI medible", sin "AI-native", sin "award-winning"**.
- **Sin números de stats gigantes**. Las cifras concretas van en el copy de cada subpromesa.

### Animaciones sugeridas
- **Entrada de la grilla**: cada subpromesa fade-up 16px / 600ms con stagger 80ms.
- **Hover en subpromesa**: icono cambia de color charcoal a verde profundo en 200ms; el contenedor recibe `background: rgba(14,94,74,0.04)` (verde profundo 4 %).
- **Hover en el icono**: pequeño trazo de "draw" de SVG (stroke-dasharray + stroke-dashoffset animado en 600ms) — efecto técnico sutil.
- **`prefers-reduced-motion`**: sin draw, sin hover bg; solo fade-in 200ms.

### Imágenes sugeridas
**No se usan imágenes.** Sección 100 % tipográfica + iconografía. La información es concreta y no necesita visual.

**Prohibido**: fotos de stock de personas sonriendo con laptops, ilustraciones abstractas de "transformación", mockups.

### Iconografía
Set propio de 6 iconos line-art 1.5px stroke, 32×32px, sin relleno:
1. **Precio público** — etiqueta de precio con `MXN` debajo, sin círculo de fondo.
2. **Tiempo garantizado** — reloj con check dentro (no un cronómetro genérico).
3. **CFDI / SAT** — documento con líneas y un check, o un folio de factura estilizado.
4. **WhatsApp** — burbuja de chat con tres puntos suspensivos (no el logo oficial; representación genérica).
5. **Mantenimiento** — escudo con un pequeño pulso/línea de actividad dentro.
6. **MSI / deducible** — tarjeta con `3`/`6`/`12` apilados o un deslizable de meses, con check.

Todos en stroke verde profundo, fondo none, en grilla 32×32 dentro de contenedor 48×48 con padding 8px. Sin colores de fondo, sin círculos, sin badges. Solo el trazo.

---

## Sección 8 — Comparativa

### Objetivo comercial
Confrontar los clichés que han dañado a la PyME, posicionando contra **prácticas** (no contra agencias nombradas). Sustituye la banda de badges genéricos (Google Premier, Clutch, Inc. 5000) que **no significan nada para PyME**. Acelera la decisión en un mercado desconfiado: el dueño ya fue quemado por agencias anteriores y necesita ver explicitado qué hacemos distinto.

### Mensaje
**Eyebrow mono:** `POR QUÉ NO SOMOS LA AGENCIA TÍPICA`

**Headline (display serif, 48–56px):** *"Lo que te han hecho otras agencias (y lo que haremos distinto)."*

**Subhead:** *"No decimos nombres. Decimos prácticas."*

### CTA
- **Terciario**: "Ver cómo trabajamos" → ancla a Sección 4 (Proceso).
- **Cuaternario**: "Ver precios" → ancla a Sección 3 (Servicios).

### Componentes
- **Tabla 2 columnas** con encabezados:
  - Columna izquierda: `AGENCIA TÍPICA` (gris charcoal 50 %, sans 16px, sin fondo).
  - Columna derecha: `NOSOTROS` (verde profundo, sans 16px peso medium, fondo verde profundo 4 %).
- **8 filas** con confrontaciones concretas (cada fila: hairline inferior 1px `rgba(15,15,14,0.06)`):
  1. "No te entrega el código" → "Te entregamos el código al final"
  2. "Te amarra a retainer anual" → "Contrato mes a mes"
  3. "No sabe qué es un CFDI" → "Facturación 4.0 lista y deducible"
  4. "Cobran por 'descubrir' tu proyecto" → "Primera semana sin costo"
  5. "No responde tras el pago" → "WhatsApp con respuesta <15 min"
  6. "Junior disfrazado de senior" → "Equipo senior, sin bait-and-switch"
  7. "Esconde los precios" → "Precios públicos en MXN"
  8. "Sitio que parece de 2010" → "Diseño moderno, sin plantilla"
- Cada fila de la columna izquierda lleva un icono `✕` (charcoal 40 %); cada fila de la derecha lleva un icono `✓` (verde profundo).
- **Banda inferior con Google Reviews** (no Clutch): `"4.9 ★ en Google · 87 reseñas de dueños reales"` en mono 14px + link "Ver todas" en verde profundo.
- **Sin badges** de Google Premier, AWS, Microsoft, Clutch, Inc. 5000, Awwwards.

### Animaciones sugeridas
- **Entrada de la tabla**: las filas aparecen secuencialmente con fade-up 8px / 400ms / ease-out y stagger 80ms (efecto "recorriendo la lista").
- **Hover en fila**: la fila completa recibe `background: rgba(15,15,14,0.02)` (charcoal 2 %); la columna "Nosotros" intensifica su fondo a verde profundo 8 %, 200ms.
- **Entrada de los iconos ✓/✕**: aparecen 120ms después que el texto de su fila, con un fade-in sutil (no scale, no bounce).
- **Banda de Google**: fade-in al entrar en viewport (IntersectionObserver, threshold 0.5).
- **`prefers-reduced-motion`**: todas las filas aparecen simultáneamente sin stagger; sin hover bg.

### Imágenes sugeridas
**No se usan imágenes.** Sección 100 % tipográfica + iconos ✓/✕. La fuerza está en el contraste textual, no en lo visual.

**Prohibido**: fotos de "agencia mala" vs "agencia buena", ilustraciones de comparación, memes, capturas de mala atención al cliente.

### Iconografía
- **Icono `✕`** para columna "Agencia típica": SVG custom 16×16, 1.5px stroke, charcoal 40 %, sin relleno. Trazo simple, no círculo de fondo.
- **Icono `✓`** para columna "Nosotros": mismo check verde de Servicios/Proceso (consistencia de set), 16×16, 1.5px stroke, verde profundo, sin relleno.
- **Estrella Google** en la banda inferior: mismo SVG de Social Proof, 16×16, `#FFC107`.
- **Sin iconos decorativos adicionales**. La tabla se sostiene con tipografía + 2 iconos.

---

## Sección 9 — FAQ

### Objetivo comercial
Resolver las **objeciones reales** que un dueño PyME tiene antes de comprar, que **nadie** responde en homepage (las FAQs del molde son genéricas: "¿Cómo es el proceso? ¿Qué tecnologías usan?"). Esta sección es crítica para un mercado desconfiado: cada pregunta sin responder es un motivo para no escribir por WhatsApp. Es la sección de **resolución** que precede al CTA final.

### Mensaje
**Eyebrow mono:** `DUDAS REALES`

**Headline (display serif, 48–56px):** *"Lo que te estás preguntando ahora mismo."*

### CTA
- **Al final de la sección**: "¿Tu duda no está aquí? Escríbenos por WhatsApp" → WhatsApp con mensaje pre-llenado (`wa.me/<número>?text=Hola, tengo una duda: `).
- **Cuaternario**: link "Ver contrato tipo" → ruta `/contrato` para dudas legales profundas.

### Componentes
- **10–12 preguntas** en formato accordion, agrupadas en **3 bloques** con sub-eyebrow mono:
  - **Dinero** (`DINERO`):
    1. "¿Puedo deducir el sitio en mi ISR?" — "Sí. Emitimos CFDI 4.0 a nombre de tu negocio. Lo presentas en tu declaración anual."
    2. "¿Puedo pagar a meses sin intereses?" — "Sí, con tarjeta a 3, 6 o 12 MSI. También aceptamos transferencia SPEI y depósito."
    3. "¿El precio incluye IVA?" — "Sí, todos los precios publicados son finales con IVA incluido."
    4. "¿Qué pasa si no entregan en el plazo?" — "Te devolvemos el 20 % del valor del proyecto. Está en el contrato."
    5. "¿Por qué publican precios si otras agencias no?" — "Porque tu tiempo vale. Saber si puedes pagar antes de hablar con un vendedor es respeto."
  - **Confianza** (`CONFIANZA`):
    6. "¿Y si me roban el código?" — "No puede pasar. Te entregamos el código fuente al final del proyecto, en un repositorio a tu nombre."
    7. "¿Cómo sé que no van a desaparecer tras el pago?" — "Contrato mes a mes, sin anualidad. Si no respondemos, cancelas. No tenemos incentivo a desaparecer."
    8. "¿Me entregan el código fuente?" — "Sí, siempre. En un repo de GitHub/GitLab a tu nombre, con documentación."
    9. "¿Hay contrato mes a mes o anualidad?" — "Mes a mes para mantenimiento. Proyecto cerrado se paga por hitos. Cero anualidades."
  - **Técnico-PyME** (`TÉCNICO`):
    10. "¿Mi web va a facturar CFDI automáticamente?" — "Sí, si contratas ese módulo. Tu tienda emite CFDI por cada venta sin que tú toques el portal del SAT."
    11. "¿Puedo recibir pedidos por WhatsApp?" — "Sí. Integramos WhatsApp Business para que los clientes te escriban y el sistema tome el pedido."
    12. "¿Necesito saber de tecnología para administrarla?" — "No. Te damos una capacitación de 1h y un panel simple. Si sabes usar WhatsApp, sabes usar tu sitio."
- **Cada pregunta**: accordion con icono `+` que rota a `−` al abrir. Respuesta en sans 16px, charcoal 80 %, 2–4 líneas, padding 16px.
- **Banda inferior**: "¿Tu duda no está aquí?" + botón WhatsApp.

### Animaciones sugeridas
- **Entrada de los bloques**: cada bloque (Dinero/Confianza/Técnico) fade-up 16px con stagger 200ms entre bloques.
- **Accordion open**: la respuesta se despliega con `max-height` transition 300ms ease-out + el icono `+` rota 45° a `×` (o 90° a `−`) en 200ms.
- **Hover en pregunta cerrada**: la fila recibe `background: rgba(15,15,14,0.02)` y el icono `+` cambia a verde profundo, 200ms.
- **Banda inferior WhatsApp**: fade-in al entrar en viewport.
- **`prefers-reduced-motion`**: accordion abre instantáneamente sin transition; sin hover bg.

### Imágenes sugeridas
**No se usan imágenes.** Sección 100 % tipográfica. Las respuestas son cortas y precisas; cualquier imagen distrae.

**Prohibido**: ilustraciones de "personas con signos de interrogación", iconos grandes decorativos, fotos de "atención al cliente".

### Iconografía
- **Icono `+` / `−`** para accordion: SVG custom 16×16, 1.5px stroke, charcoal 60 % en reposo, verde profundo en hover/open. Sin círculo de fondo. Trazo simple de 2 líneas.
- **Icono WhatsApp** en la banda inferior: mismo botón WhatsApp del resto del sitio (consistencia), 20×20, verde `#25D366` solo en el icono funcional.
- **Sin iconos por pregunta** (no añadir un icono distinto a cada FAQ — es ruido visual).

---

## Sección 10 — CTA

### Objetivo comercial
Cerrar con la acción de **menor fricción** (WhatsApp) y la de **mayor compromiso informado** (calculadora). No con "Hablemos" genérico. Es la sección de **acción** definitiva: el usuario ya pasó por servicios, proceso, portafolio, comparativa, FAQ y no tiene pretextos. Es la **única sección dark** de la página para impacto visual máximo tras un recorrido light.

### Mensaje
**Eyebrow mono (off-white):** `EMPEZAR`

**Headline (display serif, 64–80px, off-white):** *"Tu PyME en internet. Esta semana."*

**Subhead (sans body 20px, off-white 80 %):** *"Escríbenos por WhatsApp o calcula tu precio. Sin call de ventas, sin formulario eterno."*

**Risk reversal (mono 14px, off-white 60 %):** *"Primera semana sin costo. Si no avanzamos, no pagas."*

### CTA
- **Primario**: "Escríbenos por WhatsApp" (botón sólido verde WhatsApp, grande, 64px alto, abre `wa.me/<número>?text=Hola, vi su sitio y quiero empezar.`).
- **Secundario**: "Calcula tu precio en 2 min" (botón ghost mono, border 1px off-white 40 %, texto off-white, link a `/calculadora` o ancla a la sección calculadora si existe).
- **Terciario**: número de teléfono MX visible en mono + horario ("Lun–Vie 9–19h · Respondemos WhatsApp en <15 min").

### Componentes
- **Fondo charcoal** (#0E0E10) full-bleed, único bloque dark de la página. Padding vertical 160px desktop / 96px mobile.
- **Acento verde profundo brillante** (#1A8F6F o similar, más luminoso que el acento base) en el borde superior de la sección (hairline 2px) y en el hover del botón secundario.
- **Headline display serif** centrado, off-white, peso regular, tracking ajustado, leading 1.05.
- **2 CTAs lado a lado** (desktop) / stack vertical (mobile), centrados:
  - Botón WhatsApp: fondo `#25D366`, texto charcoal, 64px alto, padding 0 40px, border-radius 999px, mono 18px peso medium.
  - Botón calculadora: fondo transparent, border 1px `rgba(250,250,247,0.40)`, texto off-white, 64px alto, mismo border-radius, mono 18px.
- **Risk reversal** bajo los CTAs, centrado, mono 14px, off-white 60 %.
- **Trust line** final: teléfono MX + horario en mono 13px, off-white 50 %.
- **Sin formulario.** Lo reemplaza WhatsApp + calculadora.
- **Sin "Hablemos", "Get a Quote", "Start a Project", "Cotiza tu proyecto".**

### Animaciones sugeridas
- **Entrada del headline**: fade-up 24px / 700ms / ease-out, delay 0ms (más travel que el resto de la página para reforzar el momento de cierre).
- **Entrada del subhead**: fade-up 16px / 600ms, delay 150ms.
- **Entrada de los CTAs**: fade-up 16px / 600ms, delay 300ms.
- **Entrada del risk reversal + trust line**: fade-in / 600ms, delay 450ms.
- **Hover botón WhatsApp**: bg darken 6 % (a `#1FAE55`), sin scale, 200ms.
- **Hover botón calculadora**: bg fill `rgba(250,250,247,0.08)`, border off-white 80 %, 200ms.
- **Fondo**: gradiente sutil de `#0E0E10` a `#141416` de arriba a abajo (no blob, no radial). Sutil, casi imperceptible.
- **`prefers-reduced-motion`**: todo fade-in 200ms sin translate.

### Imágenes sugeridas
**No se usan imágenes.** Sección 100 % tipográfica + CTAs. El contraste light→dark es el impacto visual; una imagen lo diluiría.

Opcional:
- **Patrón sutil de fondo**: grid de puntos o líneas muy tenues (opacity 3 %) en off-white sobre charcoal, evocando "blueprint" o "pantalla técnica". Solo si aporta profundidad sin ruido.

**Prohibido**: fotos de equipo, mockups, ilustraciones de "personas celebrando", gradientes radiales saturados, blobs animados.

### Iconografía
- **Sin iconos decorativos.** Solo tipografía y botones.
- **Icono WhatsApp** dentro del botón primario: logo oficial WhatsApp 20×20 en charcoal sobre fondo verde. Es el único logo de marca externa en la sección.
- **Sin icono en botón calculadora**: solo texto mono. El botón se sostiene por su copy.

---

## Sección 11 — Footer

### Objetivo comercial
Cierre institucional con **trust signals PyME-específicos** (RFC, datos fiscales, CFDI, PAC, oficina) que **imposibilitan a agencias US/EU replicar**. Es la última impresión: el dueño debe sentir *"estos son reales, tienen RFC, puedo facturar, están en México"*. También sirve de navegación secundaria y acceso a subpáginas (manifiesto, método, contrato, casos).

### Mensaje
**Tagline de cierre (display serif, 24–28px, charcoal):** *"Hecho en México, para PyMEs mexicanas."*

**Mono footer (13px, charcoal 50 %):** `RFC: XXXXXXXXXX  ·  CFDI 4.0  ·  SAT registro XXXXX  ·  PAC partner: XXXXX`

### CTA
- **WhatsApp floating button** persistente en viewport (no en footer, sino fijo sobre todo el scroll): aparece tras el 2º scroll del usuario, con badge "Respondemos en <15 min". Se mantiene sobre el footer.
- **Links de contacto** en columna: WhatsApp / Teléfono MX / Email / Oficina (ciudad).

### Componentes
- **Fondo off-white** (mismo que el resto de la página, #FAFAF7). El footer no es dark (el dark era solo el CTA).
- **Banda superior hairline** 1px `rgba(15,15,14,0.10)` separando del CTA dark.
- **Grilla de 4 columnas** (desktop) / stack (mobile):
  - **Productos**: Tienda online / Sitio corporativo / App de reservaciones / A medida
  - **Empresa**: Manifiesto (ruta `/manifiesto`, estilo Icalia) / Método (ruta `/metodo`) / Casos (ruta `/casos`) / Empleo (ruta `/empleo`)
  - **Recursos**: Calculadora / Blog PyME / Plantillas gratis / Cómo deducir tu web en ISR (artículo SEO)
  - **Contacto**: WhatsApp (link) / Teléfono MX (tel:) / Email (mailto:) / Oficina (ciudad + dirección)
- **Banda inferior** con trust signals PyME en mono 13px charcoal 50 %:
  - RFC de la agencia visible.
  - "Emitimos CFDI 4.0".
  - "Registro ante SAT: [número]".
  - "PAC integrado: [nombre del partner]".
- **Línea legal**: "Aviso de privacidad · Términos · Contrato tipo" en links sans 13px charcoal 50 %.
- **Tagline de cierre** arriba de la banda legal, display serif 24–28px charcoal, centrado o izquierda.
- **Sin logos de Google Premier / AWS / Microsoft / Clutch.**
- **Sin awards** (Awwwards, Webby, etc.) — irrelevantes para PyME.
- **Sin "Trusted by"** ni logos de clientes repetidos (ya están en Social Proof).

### Animaciones sugeridas
- **Entrada del footer**: fade-in / 600ms al entrar en viewport (no fade-up, es el cierre).
- **Hover en links de columna**: color cambia de charcoal 70 % a verde profundo en 150ms, sin underline (o underline appears en 150ms).
- **Floating WhatsApp button**: aparece con fade-in + slide-up 8px / 400ms tras el 2º scroll. Persistente. En hover, el badge "Respondemos en <15 min" se despliega desde el botón (slide-right 200ms).
- **Floating button after hours**: cambia el badge a "Te respondemos a las 9:00" en charcoal 60 %.
- **`prefers-reduced-motion`**: footer y button aparecen sin animación; button siempre visible (no condicional a scroll).

### Imágenes sugeridas
**No se usan imágenes.** Footer 100 % tipográfico + links. La limpieza cierra la sensación premium.

**Prohibido**: mapas con ubicación, fotos de oficina, logos de partners gigantes, bandera de México grande (cliché), ilustraciones folclóricas.

### Iconografía
- **Sin iconos decorativos** en las columnas. Solo texto links.
- **Icono WhatsApp** en el floating button: logo oficial 24×24, blanco sobre fondo `#25D366`, border-radius 999px, sombra suave `0 4px 16px rgba(37,211,102,0.40)`.
- **Iconos de contacto** (opcional, mínimos): teléfono, email, ubicación en line-art 16×16 charcoal 50 % al lado de cada dato de contacto. Mismo set propio, 1.5px stroke. Solo si no añade ruido.
- **Sin iconos de redes sociales** (Instagram, X, LinkedIn) a menos que la agencia tenga presencia activa y relevante para PyME. Si se incluyen, line-art 16×16 charcoal 50 %, en línea horizontal, sin badges circulares de color.

---

## Cross-sección — Consideraciones transversales

### WhatsApp floating button (persistente en todo el sitio)
- Aparece tras el 2º scroll, persistente en viewport bottom-right.
- Default: icono WhatsApp 24×24 + badge "¿Platicamos?" en mono 13px.
- Hover: badge se expande a "Respondemos en <15 min".
- After hours (fuera de Lun–Vie 9–19h): badge cambia a "Te respondemos a las 9:00".
- Mobile: solo icono, sin badge por defecto; badge aparece en tap.
- `prefers-reduced-motion`: button siempre visible, sin animación de entrada.

### Sistema de CTAs coherente (recordatorio)
- **Primario universal**: WhatsApp (verde `#25D366`).
- **Secundario universal**: Calculadora (ghost mono).
- **Terciario**: anchors internos (scroll suave 600ms ease-out).
- **Cuaternario**: links a subpáginas (`/manifiesto`, `/metodo`, `/contrato`, `/casos`, `/calculadora`).
- **Mensajes WhatsApp pre-llenados por sección** (para contexto en el CRM):
  - Hero: "Hola, vi su sitio y quiero platicar de mi PyME."
  - Servicios: "Hola, me interesa el paquete [Tienda online / Sitio / App]. ¿Me dan detalles?"
  - Proceso: "Hola, quiero platicar de mi proyecto. ¿Cómo empezamos?"
  - Portafolio: "Hola, vi el caso de [negocio] y quiero algo parecido."
  - FAQ: "Hola, tengo una duda: [pregunta]."
  - CTA: "Hola, vi su sitio y quiero empezar."

### Estados globales
- **Sticky header**: transparente sobre hero, con fondo blur al hacer scroll. Nav: Servicios / Proceso / Portafolio / Precios / FAQ. CTAs: WhatsApp + "Ver precios".
- **Scroll progress** (opcional): barra superior 2px verde profundo que indica avance. Solo si no compite con el sticky header.
- **Focus visible** en toda la página: outline 2px verde profundo, offset 2px. Para accesibilidad por teclado.
- **Selection color**: al seleccionar texto, fondo verde profundo 20 % + texto charcoal.

### Performance (recordatorio de `maestro.md §8.1`)
- LCP < 2s en 4G. Hero sin video, sin animaciones bloqueantes.
- Fuentes: display serif con `font-display: swap`, preload solo de la display. Sans y mono con swap.
- Imágenes: AVIF/WebP, `srcset` responsive, `loading="lazy"` excepto LCP.
- Sin autoplay video, sin marquee, sin parallax, sin GSAP innecesario (CSS + IntersectionObserver preferido).

---

**Fin del documento de arquitectura.** No contiene HTML, CSS ni JS. Es el brief sección por sección que el diseño visual y el frontend materializarán. Cada decisión está anclada a `estrategia-landing-agencia-pymes-mx.md` (investigación de 46 agencias) y `maestro.md` (decisiones estratégicas, tono, tokens).
