# Maestro — Landing agencia de desarrollo web para PyME mexicana

**Documento rector de arquitectura de información, copy y dirección visual.**
**Fuente única de verdad:** `estrategia-landing-agencia-pymes-mx.md` (46 agencias analizadas en EE.UU., Europa, LatAm).
**Estado:** pre-diseño. No contiene código ni wireframes. Es el brief que el diseño y el frontend materializarán después.
**Rol desde el que se escribe:** Product Designer senior + UX Writer + Creative Director + Frontend Engineer.
**Referencias estéticas declaradas (a interpretar, no a copiar):** Stripe, Linear, Apple, Clay, Vercel.

---

## 0. Principio rector

La página **no competirá** contra WebFX/Digital Silk/Netguru/TSH. Esas agencias venden a CTOs y enterprise con heroes "AI-native", logos Fortune 500 y precios ocultos. La PyME mexicana no es ese buyer.

La página **competirá** contra el dolor PyME: la agencia que desaparece tras el pago, el freelancer que entrega tarde, el primo que sabe "algo" de web, la factura sin CFDI, el retainer eterno, la caja negra de precios. (Fuente: §5.1, §4.2 punto 9, §2.9 gap detectado.)

Cada decisión de IA, copy, color y orden debe responder a una pregunta: **¿esto reduce la desconfianza o el costo de decisión de un dueño de PyME mexicano?** Si no, se elimina.

La página debe sentirse como una agencia-boutique premium, moderna y técnicamente seria (Vercel/Linear) pero con calidez editorial y tono humano (Clay/Apple), nunca como ThemeForest, nunca como sitio corporativo enterprise de Multiplica/Tsoft, nunca como landing sales-densa tipo WebFX.

---

## 1. Síntesis del documento de investigación (lo que no podemos ignorar)

### 1.1 Patrones del molde canónico a MANTENER (convierten)

- Hero primero, trust bar segundo, CTA band penúltimo, footer último. (§2.2)
- Sticky header con teléfono + CTA siempre visible. (§2.2, §2.3)
- Sección de casos con métrica concreta. (§2.2, §2.5 punto 6)
- Testimoniales con foto + nombre + cita. (§2.6)
- Proceso numerado. (§2.2 punto 9)
- CTA repetido en hero, medio y final. (§2.3)
- Tipografía sans-serif moderna y legible. (§2.4)
- 10–13 secciones totales. (§2.2)

### 1.2 Patrones del molde a ROMPER (diferenciadores)

- **No publicar precios** → publicar precios en MXN por producto empaquetado. (§2.7, §4.1 punto 1, §5.5)
- **Logos Fortune 500 / enterprise** → logos de PyMEs locales con foto del dueño y métrica. (§4.1 punto 2, §5.3 posición 2)
- **Badges Google Premier / Clutch** → tabla "Agencia típica vs Nosotros" + Google Reviews. (§4.2 punto 10, §5.3 posición 3, §5.6 plataforma)
- **Stats anónimas gigantes ("$10B revenue", "750+ experts")** → stats PyME-específicas pocas y concretas. (§5.2 stats, §2.1)
- **Carrusel infinito de logos en gris** → galería de PyMEs con foto, dueño, colonia, métrica. (§2.4, §5.6)
- **"Let's Talk / Hablemos"** → "Escríbenos por WhatsApp" como CTA primario. (§4.1 punto 4, §5.4)
- **"AI-native delivery / Agentic SDLC"** → IA aplicada a la operación del cliente (asistente WhatsApp, chatbot citas, reseñas automáticas). (§4.4 punto 16, §2.1 keywords 2026)
- **"Transformación digital / experiencias digitales"** → lenguaje de negocio PyME (ventas, leads, facturación, deducciones). (§5.2 tono, §2.9 cluster local)
- **Azul/teal como acento dominante** → paleta propia (ver §2.3). (§2.4 acento dominante)
- **100 % sans-serif geométrica** → introducir display serif editorial en headlines. (§2.4)
- **Hero oscuro con gradiente blobs** → hero claro con whitespace extremo. (§2.4)

### 1.3 Oportunidades a CAPITALIZAR (espacios en blanco)

1. Precios públicos en MXN/USD. (§4.1 punto 1)
2. Portfolio PyME local con dueño y métrica. (§4.1 punto 2)
3. Integración CFDI 4.0 / PAC / SAT / facturación electrónica. (§4.1 punto 3)
4. Funnel nativo WhatsApp con respuesta <15 min. (§4.1 punto 4)
5. Spanish moderno, cálido, directo, "tú". (§4.1 punto 5, §2.9 gap)
6. Calculadora pública de precio interactiva. (§4.3 punto 11, §5.5)
7. Nicho vertical declarado (retail, despachos, restaurantes). (§4.3 punto 12, §5.7 punto 5)
8. Trust signals PyME-específicos (RFC, CFDI, MSI, deducible). (§4.3 punto 14)
9. IA aplicada a operación PyME (no a delivery interno). (§4.4 punto 16)
10. Engagement models visibles (estilo Nomtek). (§4.5 punto 17)
11. MSI + facturación deducible. (§4.5 punto 18)
12. Plan de mantenimiento post-launch visible. (§4.5 punto 19)

### 1.4 Diferenciadores a CONSTRUIR y comunicar (raras pero replicables)

- **Metodología propietaria bautizada en español** (estilo WebFX RevenueCloudFX, pero para PyME). (§5.7 punto 1, §2.8)
- **Risk reversal contractual**: primera semana sin costo + mes a mes + entrega de código. (§4.2 punto 6, §5.7 punto 4, §3 Selleo + Thrive)
- **Producto empaquetado con scope/tiempo/precio fijos** (estilo Bixlabs 12-week MVP). (§4.2 punto 7, §3 Bixlabs)
- **Timeline por semana/día público** (estilo Brainhub). (§3 Brainhub, §5.7 punto 7)
- **Tabla comparativa "Agencia típica vs Nosotros"** (estilo HigherVisibility). (§4.2 punto 10, §3 HigherVisibility)
- **Nicho vertical declarado** (estilo Maxburst, Light-it). (§5.7 punto 5, §3 Maxburst/Light-it)
- **Tracking de fuente post-LLM** en form ("ChatGPT/Claude/Gemini/Perplexity"). (§4.3 punto 15, §3 Bixlabs)
- **Manifiesto** opcional como página separada (estilo Icalia). (§3 Icalia)

### 1.5 Tono a ADOPTAR

- **Tú, no usted.** Español mexicano, moderno, cálido-directo. (§5.8)
- **Lenguaje de negocio PyME**: ventas, leads, facturación, deducciones, clientes, tiempo ahorrado. (§5.8)
- **Calidez con autoridad**: como un buen contador joven que sabe de su ramo. (§5.8)
- **Confrontación suave contra los clichés** que han dañado a la PyME, sin nombrar competidores. (§5.8, §4.2 punto 9)
- **Cero pretensión**: no adoptar "AI-native engineering partner for CTOs". La PyME no es CTO. (§5.8)
- **Evitar vocabulario prohibido**: "transformación digital", "soluciones integrales", "experiencias digitales", "experiencias omnicanal", "agentic SDLC", "nearshore", "staff augmentation". (§5.2, §5.8)

### 1.6 Riesgos a MITIGAR en el diseño

- Publicar precios atrae price-sensitive → mitigar con rangos por producto + upsell en call, precios visibles solo para empaquetados. (§6)
- Copy negativo-posicional puede verse poco profesional → confrontar **prácticas**, no agencias. (§6)
- Nicho reduce TAM → empezar con 2–3 verticales, expandir después. (§6)
- Risk reversal requiere disciplina operativa → scope de semana 1 = discovery + wireframe + propuesta técnica. (§6)
- IA aplicada al cliente requiere casos comprobables → solo prometer 1–2 casos piloto ya entregados. (§6)

---

## 2. Dirección visual y de marca

### 2.1 Referencias — qué tomamos de cada una (sin copiar ninguna)

| Referencia | Tomamos | No tomamos |
|---|---|---|
| **Stripe** | Cuidado tipográfico extremo, gradientes sutiles, "data as design" (cifras y código como elementos visuales), borde suave, hover states precisos, sensación de producto serio | Estética payment/B2B fintech, demo cards con dashboard |
| **Linear** | Restraint del motion, alta densidad respirada, mono font para acentos numéricos, sensación "producto serio, no marketing", alto contraste tipográfico | Dark mode por defecto, keyboard shortcuts UI, target developer |
| **Apple** | Whitespace extremo, jerarquía tipográfica gigante, scroll-driven storytelling, video loops discretos, producto como protagonista | Minimalismo tech frío, hero a pantallas con dispositivo central |
| **Clay** | Serif display editorial para headlines, tono personal y cálido, sensación de agencia-boutique no corporativa, "playful-professional" | Color palette cálida saturada, estética CRM/SaaS |
| **Vercel** | Velocidad percibida, precisión geométrica, mono accents, "developer-credibility" sin jerga | Dark mode terminal, código visible en hero, target dev |

### 2.2 Principios de diseño

1. **Whitespace como lujo**. La PyME asocia espacio en blanco con premium. La página respira más que cualquier competidor. (Apple, Stripe)
2. **Tipografía como protagonista**. Una display serif moderna en headlines + sans limpia en body + mono en acentos numéricos. Esto **rompe el molde 100 % sans-serif** de las 46 agencias. (§2.4)
3. **Data como diseño**. Cifras, precios, timelines y métricas son elementos visuales, no texto. (Stripe, Vercel)
4. **Motion preciso, no decorativo**. Fade-ups sutiles, contadores solo en 3 stats clave, hover lift 2px. Cero parallax excesivo, cero gradient blobs animados, cero marquees infinitos. (Linear)
5. **Cero elementos ThemeForest**: sin flat-people-illustrations, sin icon libraries genéricas, sin gradient backgrounds saturados, sin "trusted by" carruseles grises, sin cards con sombra hardcoded.
6. **Calidez editorial**. El lector debe sentir "esto lo escribió una persona, no un comité de marketing". (Clay)
7. **Velocidad percibida y real**. LCP < 2s, sin autoplay videos, imágenes lazy-load, fuentes auto-display. (Vercel)

### 2.3 Sistema de tokens (conceptual — el frontend lo concretará)

- **Fondo base**: off-white cálido (#FAFAF7 o similar). No blanco puro (frío), no gris (corporativo). Diferenciador frente al hero dark + secciones claras de WebFX/Big Drop.
- **Tinta**: charcoal casi negro (#0F0F0E), no negro puro.
- **Acento primario**: verde profundo / cian oscuro (#0E5E4A o similar). **Evitar azul/teal** — es el acento dominante de las 46 (WebFX, Thrive, OuterBox, HigherVisibility, SmartSites). Verde profundo transmite crecimiento + seriedad + diferencia frente al cliché azul-púrpura.
- **Acento secundario**: terracota / ámbar mexicano sutil (#C9633A) para highlights, badges, micro-interacciones. Evoca calidez local sin caer en cliché folclórico.
- **Dark section**: una sola sección en charcoal (#0E0E10) para impacto (candidato: CTA final o metodología propietaria), con acento verde-cian brillante.
- **WhatsApp green**: solo en botones WhatsApp funcionales, no en paleta de marca.
- **Border-radius**: 12px en cards, 8px en inputs, 999px en botones pill. Sin 24px+ (cliché "rounded" SaaS).
- **Sombras**: solo en hover, suaves y largas. Sin sombras hardcoded en cards estáticas.
- **Grid**: 12 columnas desktop, baseline 8px. Contenido centrado max-width 1200px, texto largo max-width 680px.

### 2.4 Tipografía (decisión clave de diferenciación)

- **Display (headlines H1–H3)**: serif moderna editorial. Candidatos: Fraunces, GT Sectra, Tiempos Headline, Söhne Mono Display. El doc constata que "ninguna de las 46 usa serif en hero" (§2.4) — esta es la oportunidad visual más clara de diferenciación tipográfica.
- **Body (H4–body, UI)**: sans-serif geométrica limpia. Candidatos: Inter, Geist, Satoshi. Alineado con el molde pero en body, no en headlines.
- **Mono (acentos numéricos, precios, timeline, código, CTAs secundarios)**: JetBrains Mono, Geist Mono, Söhne Mono. Toma de Linear/Vercel: el mono en cifras y timestamps da credibility técnica sin jerga.
- **Escala**:
  - H1 hero: 72–96px desktop / 40–48px mobile, tracking ajustado, leading 1.05
  - H2 sección: 48–56px / 32px, leading 1.1
  - H3: 28–32px / 22px
  - Body large: 20px / 18px, leading 1.5
  - Body: 16px, leading 1.6
  - Caption/mono: 13–14px
- **Peso**: display en peso regular/medium (no bold), body en regular, mono en medium.

### 2.5 Motion

- Entrada de secciones: fade-up 16px en 600ms, easing ease-out, stagger 80ms entre items de una grilla.
- Contadores animados solo en 3 stats PyME clave (no en stats band de 6 cifras como el molde).
- Hover en cards: lift -2px + sombra suave + border-color acento, 200ms.
- Hover en botones: bg darken 8 %, sin scale (cliché).
- Scroll-driven storytelling en una sola sección (candidato: proceso con timeline).
- **Prohibido**: marquees de logos (las 46 lo hacen), parallax en hero, blobs animados, autoplay video con sonido, skeleton loaders innecesarios.

### 2.6 Iconografía, ilustración, imagen

- **Icons**: custom line-art 1.5px stroke, trazo editorial, no Lucide/Heroicons genéricas. Set propio de 12–16 iconos.
- **Ilustración**: cero flat-people-illustrations (cliché ThemeForest). Cero ilustraciones 3D abstractas (cliché Linear/Vercel copiado mal).
- **Fotografía**: fotos reales de dueños de PyMEs mexicanas en sus negocios (tienda, despacho, restaurante, taller). Tono editorial natural, no stock. Esta es la evidencia social más fuerte y **nadie la usa** (§4.1 punto 2, §5.6).
- **Mockups**: screenshots reales de los sitios entregados, en device frames minimalistas. No mockups genéricos.
- **Hero visual**: candidato — composición tipográfica gigante + un objeto real/fotografía editorial (no ilustración 3D, no dashboard mockup). Posibilidad: una sola foto editorial de un dueño PyME mirando su celular con su tienda visible al fondo, tratada con duotone sutil.

---

## 3. Arquitectura de información

**13 secciones + footer.** Mantiene el largo canónico del molde (10–13, §2.2) pero sustituye contenido en 7 de 13 para diferenciarse. El journey emocional está mapeado en §4.

Cada sección especifica: **propósito, emoción objetivo, elementos clave, copy candidates, CTA, anti-patrón.**

---

### Sección 1 — Hero

**Propósito.** Posicionar en 5 segundos: agencia premium para PyME mexicana, precios visibles, en español, sin retórica de "transformación digital". Romper el molde `[X] Agency que/for [resultado]` (§2.1, §5.2).

**Emoción objetivo.** Reconocimiento: *"por fin alguien que me entiende, no me va a timar y habla como yo"*.

**Elementos clave.**
- H1 con display serif, 8–12 palabras, sin fórmula "agency that/for".
- Subhead 1–2 líneas con prueba concreta (precio desde + tiempo + CFDI).
- Banda fina de 3 micro-promesas en mono: "Precios en MXN · CFDI incluido · Primera semana sin costo".
- CTA dual: primario "Escríbenos por WhatsApp" (verde WhatsApp), secundario "Calcula tu precio en 2 min" (mono, ghost).
- Sin formulario embebido (lo reemplaza la calculadora en §7).
- Sin stat gigante animada (evitar cliché §2.1).
- Sin video autoplay. Opción: hero visual = composición tipográfica + foto editorial.

**Copy candidates (refinar en fase de copy con investigación cualitativa, §10.1).**
- H1 candidatos:
  - *"Sitios web para PyMEs mexicanas que sí venden."* (de §5.2)
  - *"Tu PyME en internet, con todo lo que el SAT y tus clientes exigen."* (de §5.2)
  - *"Web, app y CFDI en un solo paquete. Sin sorpresas, sin retainer eterno."* (de §5.2)
- Subhead candidato: *"Tienda online, sitio corporativo o app de citas — desde $X MXN, lista en 4 semanas, con facturación electrónica y soporte en español. Primera semana sin costo."*
- Micro-promesas: `PRECIOS EN MXN  ·  CFDI 4.0 INCLUIDO  ·  PRIMERA SEMANA SIN COSTO`

**CTA.** Primario: WhatsApp. Secundario: Calculadora.

**Anti-patrón.** No usar "Award-winning", "AI-native", "Transformación digital", "Soluciones integrales", stats gigantes, gradient blobs, hero dark con gradiente, video autoplay, formulario embebido, "Let's Talk", "Get a Quote".

---

### Sección 2 — Trust bar PyME (reemplaza "Trusted by" Fortune 500)

**Propósito.** Sustituir el carrusel infinito de logos en gris (lo hacen las 46, §2.4) por evidencia social **relevante para PyME**: PyMEs locales con foto del dueño, nombre del negocio, colonia/ciudad y métrica concreta. (§5.3 posición 2, §4.1 punto 2, §5.6)

**Emoción objetivo.** Pertenencia: *"trabajan con gente como yo, no con Samsung ni Citi"*.

**Elementos clave.**
- Grilla horizontal de 6–8 PyMEs reales (no carousel infinito).
- Cada card: foto cuadrada del dueño en su negocio + nombre + nombre del negocio + colonia/ciudad + métrica en mono ("+38 % ventas online en 3 meses", "Pedidos WhatsApp x4", "RFC configurado, factura sola").
- Sin logos Fortune 500, sin "Trusted by", sin grayscale.

**Copy candidates.**
- Eyebrow mono: `PYMES QUE YA ESTÁN EN INTERNET`
- Headline: *"Nada de logos corporativos. Esto es con quién trabajamos."* (confrontación suave contra el molde, §5.8)

**CTA.** Terciario: "Ver todos los casos" → anchor a §6.

**Anti-patrón.** No carrusel infinito, no grayscale, no logos sin contexto, no "Trusted by", no Fortune 500, no métricas sin fuente.

---

### Sección 3 — Tabla "Agencia típica vs Nosotros" (reemplaza badges Google Premier / Clutch)

**Propósito.** Confrontar los clichés que han dañado a la PyME, posicionando contra prácticas (no contra agencias nombradas). Sustituye la banda de badges genéricos (Google Premier, Clutch, Inc. 5000) que **no significan nada para PyME**. (§5.3 posición 3, §4.2 punto 10, §3 HigherVisibility, §5.8 confrontación suave)

**Emoción objetivo.** Claridad: *"ahora veo qué me estaba fallando con la agencia anterior"*.

**Elementos clave.**
- Tabla 2 columnas: "Agencia típica" (gris) vs "Nosotros" (acento primario).
- 6–8 filas con confrontaciones concretas:
  - "No te entrega el código" → "Te entregamos el código al final"
  - "Te amarra a retainer anual" → "Contrato mes a mes"
  - "No sabe qué es un CFDI" → "Facturación 4.0 lista y deducible"
  - "Cobran por 'descubrir' tu proyecto" → "Primera semana sin costo"
  - "No responde tras el pago" → "WhatsApp con respuesta <15 min"
  - "Junior disfrazado de senior" → "Equipo senior, sin bait-and-switch"
  - "Esconde los precios" → "Precios públicos en MXN"
  - "Sitio que parece de 2010" → "Diseño moderno, sin plantilla"
- Banda inferior con Google Reviews rating (no Clutch): "4.9 en Google · 87 reseñas de dueños reales". (§5.6 plataforma)
- Sin badges de Google Premier, AWS, Microsoft, Clutch.

**Copy candidates.**
- Eyebrow mono: `POR QUÉ NO SOMOS LA AGENCIA TÍPICA`
- Headline: *"Lo que te han hecho otras agencias (y lo que haremos distinto)."*
- Subhead: *"No decimos nombres. Decimos prácticas."* (mitiga riesgo de copy negativo mal ejecutado, §6)

**CTA.** Terciario: "Ver cómo trabajamos" → anchor a §8.

**Anti-patrón.** No nombrar competidores, no usar tono agresivo ("los demás son basura"), no badges genéricos, no Clutch (no es referente para PyME MX, §5.6), no confrontaciones vagas ("somos mejores").

---

### Sección 4 — Propuesta de valor (6 subpromesas)

**Propósito.** Materializar la propuesta de valor central del §5.1 en 6 subpromesas concretas, cada una respondiendo a un dolor PyME específico. Sustituye el "Why choose us" genérico del molde con iconos sin significado (§2.2 punto 10).

**Emoción objetivo.** Alivio: *"esto es justo lo que necesito, no una promesa abstracta"*.

**Elementos clave.**
- 6 subpromesas en grilla 3×2 (desktop) / 1×6 (mobile):
  1. **Precio público en MXN** — "Sabe cuánto cuesta antes de hablar con nadie."
  2. **Tiempo garantizado** — "Tu tienda en 4 semanas. Si no, te devolvemos el 20 %."
  3. **CFDI y SAT incluidos** — "Tu web factura electrónicamente sin que tú toques el SAT."
  4. **WhatsApp como canal** — "Reservaciones, pedidos y soporte por WhatsApp, no por formulario."
  5. **Mantenimiento post-launch** — "Plan Cuidado desde $Y MXN/mes. Hosting, cambios, monitoreo."
  6. **Facturación deducible + MSI** — "Paga a 3, 6 o 12 meses. CFDI para deducir en tu ISR."
- Cada subpromesa: icono custom line-art + título display serif + 1 línea de body.
- Sin "resultados garantizados", sin "ROI medible", sin "AI-native", sin "award-winning".

**Copy candidates.**
- Eyebrow mono: `QUÉ TE DAMOS`
- Headline: *"Lo que una PyME como la tuya necesita. Nada más."*
- Subhead: *"Sin paquetes inflados, sin retainer eterno, sin 'transformación digital'."*

**CTA.** Terciario: "Ver productos y precios" → anchor a §5.

**Anti-patrón.** No iconos Heroicons/Lucide genéricos, no "soluciones integrales", no "experiencias omnicanal", no stats gigantes, no "dedicated team", no "staff augmentation".

---

### Sección 5 — Productos empaquetados con precio visible

**Propósito.** Convertir el servicio consultivo opaco en **producto comprable** con scope, tiempo y precio fijos. (§4.2 punto 7, §3 Bixlabs, §5.5, §5.3 posición 10). Es el acto de diferenciación más fuerte de la página: **publicar precios** cuando 45 de 46 no lo hacen (§2.7, §4.1 punto 1).

**Emoción objetivo.** Concreción: *"esto no es una consulta, es algo que puedo comprar hoy"*.

**Elementos clave.**
- 3 productos empaquetados (alineado con 2–3 verticales piloto del §10.2):
  - **Tienda online** — "Desde $X MXN · 4 semanas · Shopify o propio · CFDI · WhatsApp"
  - **Sitio corporativo** — "Desde $Y MXN · 3 semanas · Para despachos, consultorios, talleres"
  - **App de reservaciones/pedidos** — "Desde $Z MXN · 6 semanas · WhatsApp Business + calendario"
- Cada producto: card con nombre, precio "desde", plazo, qué incluye, qué no incluye, CTA "Empezar".
- Tab o anchor a "Producto a medida" para los casos custom (con modelos de engagement visibles estilo Nomtek: Proyecto cerrado / Sprint mensual / Equipo dedicado / Pago por resultado — §4.5 punto 17).
- Banda inferior: "Todos los precios en MXN con MSI a 3, 6 y 12 meses. CFDI deducible."

**Copy candidates.**
- Eyebrow mono: `PRODUCTOS CON PRECIO`
- Headline: *"Tres paquetes. Tres precios. Sin sorpresas."*
- Subhead: *"¿Necesitas algo a medida? También. Mira nuestros modelos de trabajo."*

**CTA.** Por card: "Empezar este paquete" → WhatsApp con mensaje pre-llenado. Terciario: "Hablemos de tu proyecto a medida" → anchor a §11.

**Anti-patrón.** No "Custom strategy" como excusa para no mostrar precio, no "Request a Quote" como única opción, no ocultar "qué no incluye", no tres tiers idénticos con el del medio destacado como "Más popular" (cliché SaaS).

---

### Sección 6 — Casos PyME reales

**Propósito.** Mostrar casos con dueño, negocio, colonia, métrica. **Nadie muestra PyMEs** como clientes destacados (§4.1 punto 2, §5.6). Sustituye los enterprise case studies con % YoY sobre logos Fortune 500.

**Emoción objetivo.** Reflejo: *"yo podría ser ese caso, esa podría ser mi tienda"*.

**Elementos clave.**
- Grilla de 6–9 casos reales, cada uno:
  - Foto editorial del dueño en su negocio (no stock, no avatar).
  - Nombre del dueño + nombre del negocio + colonia/ciudad.
  - Métrica concreta en mono: "+38 % ventas online en 3 meses", "Pedidos WhatsApp x4 en 6 semanas", "RFC configurado, factura sola desde día 1".
  - Tag de vertical (Retail / Despacho / Restaurante / Taller).
  - Link a caso completo (subpágina con contexto, antes/después, quote larga).
- Filtros por vertical (3–4 tags).
- Banda inferior: link a galería completa "PyMEs que ya están en internet" (estilo §5.6).

**Copy candidates.**
- Eyebrow mono: `CASOS REALES, NO LOGOS`
- Headline: *"Estos son los dueños. Estas son las métricas."*
- Subhead: *"Nada de 'aumentamos 1,258 % SQLs para enterprise'. Esto es con quién trabajamos."*

**CTA.** Terciario: "Ver galería completa" → /casos.

**Anti-patrón.** No logos Fortune 500, no "% YoY" abstracto, no "casos" sin negocio nombrado, no métricas sin contexto, no screenshot sin dueño, no stock photos.

---

### Sección 7 — Calculadora pública de precio

**Propósito.** Reemplazar la "stats band anónima" del molde (§5.3 posición 7) por una herramienta interactiva que produce un rango MXN personalizado y captura lead. Sustituye el artículo "How much does X cost in 2026" de WebFX/OuterBox (§2.7) por versión interactiva y en MXN. Es el lead magnet principal (§5.4).

**Emoción objetivo.** Transparencia: *"no hay caja negra, puedo saber cuánto me va a costar sin hablar con un vendedor"*.

**Elementos clave.**
- Calculadora interactiva con 4–5 inputs:
  - Tipo de proyecto (Tienda / Sitio corporativo / App / A medida)
  - Número de páginas/secciones
  - Integraciones (CFDI, WhatsApp, calendario, pagos, Mercado Libre)
  - Idiomas (1 / 2 / multi)
  - Plazo deseado (estándar / exprés)
- Output: rango en MXN (no cifra fija para no engañar) + plazo estimado + CTA "Quiero este estimado" que abre WhatsApp con resumen pre-llenado + captura email/teléfono opcional.
- Disclaimer claro: "Estimado referencial. El precio final se confirma en una llamada de 15 min sin compromiso."
- Tracking de fuente post-LLM: dropdown "¿Cómo nos encontraste?" con opciones ChatGPT/Claude/Gemini/Perplexity/Google/Referencia. (§4.3 punto 15, §3 Bixlabs)

**Copy candidates.**
- Eyebrow mono: `CALCULA TU PRECIO`
- Headline: *"Cuánto cuesta tu proyecto. En 2 minutos. Sin hablar con nadie."*
- Subhead: *"Ninguna agencia te dice esto antes de un call. Nosotros sí."*

**CTA.** Output de calculadora: "Quiero este estimado por WhatsApp" (mensaje pre-llenado con resumen).

**Anti-patrón.** No "Request a Quote" como única vía, no "te contactamos en 24h" como sustituto de precio, no captura de email obligatoria antes de mostrar el rango, no disclaimer intimidatorio ("los precios pueden variar sin previo aviso").

---

### Sección 8 — Cómo trabajamos (proceso + timeline + metodología + risk reversal consolidados)

**Propósito.** Combinar en una sola sección grande: (a) proceso numerado, (b) timeline público por semana (estilo Brainhub, §3), (c) metodología propietaria bautizada en español (§5.7 punto 1, §2.8), (d) risk reversal contractual (§4.2 punto 6, §5.7 punto 4). Sustituye el "Process" genérico del molde (§2.2 punto 9) con especificidad temporal y compromiso público.

**Emoción objetivo.** Certeza + cero riesgo: *"sé qué pasa cuándo, y si no avanzan no pago"*.

**Elementos clave.**
- Subbloque 8A — **Metodología propietaria bautizada**. Nombre en español (candidato: "Método Tracción", "Sistema Crecimiento PyME", "Método 4 Sprint" — refinar en fase de copy + registro de marca). 4 fases numeradas con icono custom + 1 línea cada una. Toma de §2.8: bautizar la metodología eleva el precio percibido sin costo.
- Subbloque 8B — **Timeline público por semana** (estilo Brainhub Day-1/Day-4/Day-6/Day-10 pero en semanas PyME):
  - **Semana 0 — Sin costo**: Discovery + wireframe + propuesta técnica.
  - **Semana 1 — Kickoff**: Diseño + setup CFDI + WhatsApp Business.
  - **Semana 2–3 — Build**: Desarrollo + integraciones + pruebas.
  - **Semana 4 — Launch**: Despliegue + capacitación + CFDI primer mes.
  - **Post-launch — Plan Cuidado**: Mantenimiento mensual.
- Subbloque 8C — **Risk reversal contractual** (caja destacada, no sección separada para no inflar la cuenta):
  - "Primera semana sin costo. Si no avanzamos al sprint 2, no pagas nada."
  - "Contrato mes a mes. Sin anualidades."
  - "Te entregamos el código al final. Sin amarrarte a nosotros."
  - "Si no entregamos en el plazo pactado, te devolvemos el 20 %."
- Subbloque 8D — **Modelos de engagement visibles** (estilo Nomtek, §4.5 punto 17, §3 Nomtek): Proyecto cerrado / Sprint mensual / Equipo dedicado / Pago por resultado. Sin cifras, pero con "Best for" cada uno.

**Copy candidates.**
- Eyebrow mono: `CÓMO TRABAJAMOS`
- Headline: *"Cuatro semanas. Cuatro sprints. Cero caja negra."*
- Subhead: *"Y si la primera semana no te convence, no pagas. Así de simple."*

**CTA.** Terciario: "Ver contrato tipo" → /contrato (página separada con risk reversal detallado, estilo Icalia manifesto).

**Anti-patrón.** No "Discovery → Strategy → Design → Development → Launch" genérico (es el molde), no "Agile/Scrum" como jerga vacía, no timeline sin cifras, no "compromiso" sin garantía contractual, no ocultar modelos de engagement.

---

### Sección 9 — IA aplicada a tu operación

**Propósito.** Capitalizar el eje 2026 (IA) **del lado del cliente**, no del delivery interno. El molde dice "AI-native delivery / Agentic SDLC" (§2.1, §2.5 punto 5) que **no le importa a la PyME**. La PyME quiere que su web/app **venda por ella**. (§4.4 punto 16)

**Emoción objetivo.** Aspiración práctica: *"mi web puede hacer cosas que yo no tenía tiempo de hacer"*.

**Elementos clave.**
- 5 casos concretos de IA aplicada a operación PyME (de §4.4):
  1. **Asistente de WhatsApp** que responde cotizaciones 24/7.
  2. **Chatbot que agenda citas** directo en tu calendario.
  3. **Reseñas automáticas** post-venta con recordatorio.
  4. **Catálogo que se actualiza solo** desde tu inventario.
  5. **Resúmenes de ventas mensuales** para tu contador.
- Cada caso: icono custom + título + 1 línea + métrica piloto real (importante: solo prometer 1–2 casos ya entregados para mitigar riesgo §6).
- Sin "AI-native", sin "Agentic", sin "LLM", sin "RAG", sin "modelos", sin "GPT integrado". Lenguaje PyME.
- Tag: "Casos ya entregados" solo en los que sea verdad.

**Copy candidates.**
- Eyebrow mono: `IA QUE VENDE POR TI`
- Headline: *"Tu web no solo se ve bien. Trabaja por ti."*
- Subhead: *"Cinco cosas que tu sitio puede hacer mientras tú atiendes a tus clientes."*

**CTA.** Terciario: "Ver demo de asistente WhatsApp" → /demo (página con demo en vivo o video).

**Anti-patrón.** No "AI-powered solutions", no "transformación con IA", no "inteligencia artificial al servicio de tu negocio", no prometer casos no entregados, no jerga técnica (LLM, RAG, agents), no badge "OpenAI Partner" irrelevante para PyME.

---

### Sección 10 — Testimoniales PyME + video

**Propósito.** Reemplazar testimoniales enterprise con CTO/CEO/Founder + Clutch rating (§2.6) por testimoniales de **dueños de PyME** con Google Reviews + video celular. (§5.6)

**Emoción objetivo.** Validación social cercana: *"esta gente es real, vive cerca de mí y está contenta"*.

**Elementos clave.**
- 6–10 testimoniales con: foto del dueño + nombre + nombre del negocio + colonia/ciudad + cita + métrica + rating de Google (no Clutch).
- 2–3 video testimoniales cortos (30–60s) grabados con celular, autoplay muted on hover. Autenticidad sobre producción. (§5.6)
- Banda con rating agregado de Google: "4.9 ★ en Google · 87 reseñas".
- Sin badge de Clutch, sin "Verified by Clutch", sin "4.8/5 on Clutch".

**Copy candidates.**
- Eyebrow mono: `LO QUE DICEN LOS DUEÑOS`
- Headline: *"No CTOs. No CEOs de enterprise. Dueños como tú."*
- Subhead: *"Cada reseña es de un negocio real, con dirección y todo."*

**CTA.** Terciario: "Ver todas las reseñas en Google" → link externo a Google Business.

**Anti-patrón.** No Clutch badges, no cargos CTO/VP/Head of, no avatares sin foto, no citas sin métrica, no video producido con estudio, no "caso de éxito" sin nombre del negocio.

---

### Sección 11 — Planes y precios visibles + mantenimiento + MSI

**Propósito.** Cumplir la oportunidad #1 (precios públicos en MXN, §4.1 punto 1) con una tabla de precios pública completa. Sustituye el "Pricing oculto tras Get a Quote" del molde (§2.7). Incluye plan de mantenimiento (§4.5 punto 19) y MSI + deducible (§4.5 punto 18).

**Emoción objetivo.** Decisión económica informada: *"puedo pagarlo, puedo deducirlo, no hay letra pequeña"*.

**Elementos clave.**
- Tabla de productos (repinta §5 con detalle):
  - Tienda online — desde $X MXN — 4 semanas
  - Sitio corporativo — desde $Y MXN — 3 semanas
  - App de reservaciones — desde $Z MXN — 6 semanas
- Plan **Cuidado** (mantenimiento mensual): desde $W MXN/mes — hosting, 2 horas de cambios, monitoreo, CFDI mensual, soporte WhatsApp.
- Plan **Crecer** (mantenimiento + optimización): desde $V MXN/mes — todo lo anterior + reportes mensuales + ajustes SEO local + nuevos módulos.
- Banda inferior: "Pago en MXN con MSI a 3, 6 y 12 meses · CFDI 4.0 deducible en ISR · Opción USD para clientes fronterizos".
- Disclaimer: "Los productos a medida se cotizan tras la calculadora o una llamada de 15 min."

**Copy candidates.**
- Eyebrow mono: `PRECIOS PÚBLICOS`
- Headline: *"Esto es lo que cuesta. Sin 'hablemos para cotizar'."*
- Subhead: *"La única agencia en México que te muestra esto antes de un call."*

**CTA.** Por plan: "Empezar" → WhatsApp. Terciario: "Calcula tu proyecto a medida" → anchor a §7.

**Anti-patrón.** No tres tiers idénticos con "Más popular" en el medio (cliché SaaS), no "Custom" como excusa para no mostrar precio en nada, no "Request a Quote" como única opción, no ocultar MSI/CFDI, no "starting from $X" sin contexto de qué incluye.

---

### Sección 12 — FAQ PyME

**Propósito.** Resolver las objeciones reales que un dueño PyME tiene antes de comprar, que **nadie** responde en homepage (las FAQs del molde son genéricas: "¿Cómo es el proceso? ¿Qué tecnologías usan?"). Esta sección es crítica para un mercado desconfiado (§5.1, §6).

**Emoción objetivo.** Resolución: *"todas mis dudas están respondidas, ya no tengo excusa para no empezar"*.

**Elementos clave.**
- 10–12 preguntas en formato accordion, agrupadas en 3 bloques:
  - **Dinero**: "¿Puedo deducir el sitio en mi ISR?", "¿Pagan con MSI?", "¿El precio incluye IVA?", "¿Qué pasa si no me entrega en el plazo?", "¿Por qué publican precios si otras no?"
  - **Confianza**: "¿Y si me roban el código?", "¿Cómo sé que no van a desaparecer tras el pago?", "¿Me entregan el código fuente?", "¿Hay contrato mes a mes o anualidad?"
  - **Técnico-PyME**: "¿Mi web va a facturar CFDI automáticamente?", "¿Puedo recibir pedidos por WhatsApp?", "¿Necesito saber de tecnología para administrarla?", "¿Y si ya tengo un sitio en Wix/Shopify?"
- Cada respuesta: 2–4 líneas, lenguaje PyME, sin jerga, con link a página profunda si aplica.
- Sin "¿Qué tecnologías usan?", "¿Cuántos años de experiencia tienen?", "¿Tienen portfolios?" (FAQs genéricas del molde).

**Copy candidates.**
- Eyebrow mono: `DUDAS REALES`
- Headline: *"Lo que te estás preguntando ahora mismo."*

**CTA.** Terciario al final: "¿Tu duda no está aquí? WhatsApp" → link directo.

**Anti-patrón.** No FAQs genéricas ("¿Cómo trabajo con ustedes?"), no respuestas de 3 párrafos, no jerga, no "contáctanos para más información" como cierre de cada respuesta, no accordion sin search.

---

### Sección 13 — CTA final dual

**Propósito.** Cerrar con la acción de menor fricción (WhatsApp) y la de mayor compromiso (calculadora), no con "Hablemos" genérico. (§5.3 CTA final dual, §5.4)

**Emoción objetivo.** Acción: *"no tengo pretextos, voy a empezar ahora"*.

**Elementos clave.**
- Sección dark (única sección charcoal de la página, §2.3) para impacto.
- Headline display serif gigante en off-white.
- 2 CTAs lado a lado:
  - Primario: "Escríbenos por WhatsApp" (verde WhatsApp, grande).
  - Secundario: "Calcula tu precio en 2 min" (mono, ghost, off-white).
- Risk reversal recordado en una línea: "Primera semana sin costo. Si no avanzamos, no pagas."
- Teléfono MX visible, horario de respuesta WhatsApp (<15 min en horario hábil).
- Sin formulario (lo reemplaza WhatsApp + calculadora).

**Copy candidates.**
- Eyebrow mono (off-white): `EMPEZAR`
- Headline: *"Tu PyME en internet. Esta semana."*
- Subhead: *"Escríbenos por WhatsApp o calcula tu precio. Sin call de ventas, sin formulario eterno."*

**CTA.** Primario: WhatsApp. Secundario: Calculadora → anchor a §7.

**Anti-patrón.** No "Hablemos", no "Get a Quote", no "Start a Project", no formulario de 8 campos, no "te contactamos en 24h", no CTA band en off-white con gradiente (cliché), no solo un CTA (debe ser dual).

---

### Sección 14 — Footer

**Propósito.** Cierre institucional con **trust signals PyME-específicos** (RFC, datos fiscales, CFDI, oficinas) que **imposibilitan a agencias US/EU replicar** (§4.3 punto 14). Sustituye el footer del molde con awards, sitemap de servicios y social.

**Emoción objetivo.** Cierre real: *"estos son reales, tienen RFC, puedo facturar, están en México"*.

**Elementos clave.**
- 4 columnas:
  - **Productos**: Tienda online / Sitio corporativo / App de reservaciones / A medida
  - **Empresa**: Manifiesto (estilo Icalia, página separada) / Método (página separada) / Casos / Empleo
  - **Recursos**: Calculadora / Blog PyME / Plantillas gratis / Cómo deducir tu web en ISR
  - **Contacto**: WhatsApp / Teléfono MX / Email / Oficina (ciudad)
- Banda inferior con trust signals PyME:
  - RFC de la agencia visible.
  - "Emitimos CFDI 4.0".
  - "Registro ante SAT: [número]".
  - "PAC integrado: [nombre del partner]".
  - "Aviso de privacidad · Términos · Contrato tipo".
- Sin logos de Google Premier / AWS / Microsoft / Clutch.
- Sin awards (Awwwards, Webby, etc.) — irrelevantes para PyME.
- Sin "Trusted by" ni logos de clientes en footer (ya está en §2).

**Copy candidates.**
- Tagline cierre: *"Hecho en México, para PyMEs mexicanas."*
- Mono footer: `RFC: XXXXXXXXXX · CFDI 4.0 · SAT registro XXXXX · PAC partner: XXXXX`

**CTA.** WhatsApp floating button persistente (no en footer, en viewport).

**Anti-patrón.** No awards, no badges Google Premier, no sitemap gigante, no "subsidiary of", no logos de clientes repetidos, no "Trusted by Fortune 500".

---

## 4. Mapa emocional del recorrido (story arc)

| # | Sección | Emoción objetivo | Cognitivo |
|---|---|---|---|
| 1 | Hero | Reconocimiento | "me entienden" |
| 2 | Trust bar PyME | Pertenencia | "trabajan con gente como yo" |
| 3 | Tabla comparativa | Claridad | "veo qué me falló antes" |
| 4 | Propuesta de valor | Alivio | "esto es lo que necesito" |
| 5 | Productos con precio | Concreción | "esto lo puedo comprar" |
| 6 | Casos PyME | Reflejo | "yo podría ser ese caso" |
| 7 | Calculadora | Transparencia | "no hay caja negra" |
| 8 | Cómo trabajamos | Certeza + cero riesgo | "sé qué pasa y no pierdo nada" |
| 9 | IA aplicada | Aspiración práctica | "mi web puede trabajar por mí" |
| 10 | Testimoniales | Validación cercana | "dueños como yo están contentos" |
| 11 | Planes y precios | Decisión económica | "puedo pagarlo y deducirlo" |
| 12 | FAQ | Resolución | "no tengo excusa" |
| 13 | CTA final dual | Acción | "empiezo ahora" |
| 14 | Footer | Cierre real | "son reales, están en México" |

**Arco narrativo**: del reconocimiento emocional (1–3) al alivio tangible (4–7) a la confianza operativa (8–10) a la decisión (11–13) al cierre institucional (14). Es el mismo patrón que usa Apple en product pages: problema → solución → prueba → decisión → cierre.

---

## 5. Sistema de CTAs

### 5.1 Jerarquía de CTAs (de mayor a menor fricción para PyME)

1. **WhatsApp** — CTA primario universal. Fricción casi cero: ya lo usan, ya tienen el contacto, respuesta <15 min. (§5.4)
2. **Calculadora** — CTA secundario. Fricción baja: 2 min, sin compromiso, output inmediato. (§5.4, §4.3 punto 11)
3. **Anchor a sección** — CTA terciario. Fricción cero: solo scroll.
4. **Página profunda** — CTA cuaternario. Fricción media: otra URL, más lectura.

### 5.2 Distribución

- **Sticky header**: teléfono MX + WhatsApp + "Ver precios" (anchor a §11).
- **Hero (§1)**: WhatsApp primario + Calculadora secundario.
- **Cada sección §2–§12**: un CTA terciario (anchor) o cuaternario (página profunda).
- **CTA final (§13)**: WhatsApp primario + Calculadora secundario.
- **Footer (§14)**: WhatsApp + email + teléfono.
- **Floating WhatsApp button**: persistente en viewport desde 2º scroll, con badge "Respondemos en <15 min".

### 5.3 Microcopy de CTAs (decisiones de UX writing)

- **WhatsApp primario**: "Escríbenos por WhatsApp" (no "Hablemos", no "Contáctanos", no "Cotiza"). Verbo + canal explícito.
- **Calculadora**: "Calcula tu precio en 2 min" (no "Cotiza tu proyecto", no "Solicita propuesta"). Tiempo + acción concreta.
- **Anchor a precios**: "Ver precios" (no "Ver planes", no "Conocer paquetes").
- **Anchor a casos**: "Ver casos reales" (no "Ver portfolio", no "Nuestro trabajo").
- **Anchor a proceso**: "Ver cómo trabajamos" (no "Nuestro proceso", no "Metodología").
- **Risk reversal bajo CTA**: "Primera semana sin costo. Si no avanzamos, no pagas." (no "Sin compromiso", no "Garantía de satisfacción").

### 5.4 WhatsApp pre-llenado

Cada botón WhatsApp abre `wa.me/<número>?text=<mensaje pre-llenado>` con contexto de la sección desde donde se clickeó:
- Desde Hero: "Hola, vi su sitio y quiero platicar de mi PyME."
- Desde §5 (productos): "Hola, me interesa el paquete [Tienda online / Sitio / App]. ¿Me dan detalles?"
- Desde §7 (calculadora): "Hola, calculé mi proyecto y me dio [rango]. ¿Cómo seguimos?"
- Desde §11 (precios): "Hola, quiero el plan [Cuidado / Crecer]."
- Desde §12 (FAQ): "Hola, tengo una duda: [pregunta]."

---

## 6. Copy guidelines

### 6.1 Voz

- **Tú**, no usted. Español mexicano, moderno, cálido-directo. (§5.8)
- **Calidez con autoridad**: como un buen contador joven que sabe de su ramo. No consultor McKinsey, no agencia hipster, no vendedor telefónico. (§5.8)
- **Cero pretensión**: no adoptar "AI-native engineering partner for CTOs". (§5.8)
- **Confrontación suave contra los clichés** que han dañado a la PyME, sin nombrar competidores. (§5.8)

### 6.2 Vocabulario prohibido (clichés del molde enterprise y nearshore)

- "Transformación digital"
- "Soluciones integrales"
- "Experiencias digitales"
- "Experiencias omnicanal"
- "AI-native / Agentic / AI-augmented"
- "Nearshore / same timezone / no overnight handoffs"
- "Staff augmentation / dedicated team / team augmentation"
- "Award-winning"
- "Results-driven / ROI medible / revenue growth"
- "Custom strategy / one-size-fits-one"
- "Digital product"
- "Time-to-market"
- "Outcome-driven"
- "Senior engineers" (en headline; sí permitido en §3 comparativa como anti-bait-and-switch)

### 6.3 Vocabulario permitido y preferente

- **Negocio PyME**: ventas, leads, pedidos, clientes, facturación, deducciones, ISR, CFDI, RFC, WhatsApp, colonia, dueño, negocio, tienda, despacho, consultorio, taller, restaurante.
- **Tiempo**: semana, sprint, plazo, entrega, "en 4 semanas", "mes a mes".
- **Dinero**: MXN, pesos, MSI, deducible, CFDI, "desde $X", "sin costo", "te devolvemos".
- **Confianza**: código, contrato, garantía, "sin sorpresas", "sin caja negra", "primera semana sin costo".
- **Acción**: escribe, calcula, empieza, agenda, mira, ve.

### 6.4 Longitud y formato

- **H1**: 8–12 palabras. Display serif. Sin fórmula "agency that/for".
- **H2 por sección**: 6–10 palabras. Display serif.
- **Subhead**: 1–2 líneas, 20–30 palabras. Sans body.
- **Body de sección**: 1–3 líneas, máximo 60 palabras por bloque. Si necesita más, subpágina.
- **Eyebrow mono**: 2–4 palabras en mayúsculas, separadas por `·` o espacios.
- **CTA**: 3–6 palabras. Verbo imperativo + objeto + (opcional) tiempo/beneficio.
- **Microcopy de botones y forms**: 2–5 palabras, sin jerga.

### 6.5 Stat-copy (reemplaza stats gigantes del molde)

- **Permitido**: "X PyMEs mexicanas con web nueva", "Y CFDIs emitidos desde sitios nuestros", "Z % de clientes que dedujeron el 100 % del proyecto", "4.9 ★ en Google · 87 reseñas". (§5.2)
- **Prohibido**: "$10B revenue driven", "750+ experts", "1,000+ sites", "1,258 % SQLs", "30 years", "Fortune 500". (§2.1, §5.2)
- **Máximo 3 stats** en toda la página, todos PyME-específicos, con fuente visible.

---

## 7. Microcopy y estados

### 7.1 Forms (calculadora y contacto)

- Solo 3 campos obligatorios en calculadora: Tipo de proyecto + Integraciones + Plazo. Email y teléfono opcionales (captura soft, no gating duro). (§5.4 fricción mínima)
- Placeholder de email: "tu@correo.com (opcional, te mandamos el estimado)".
- Submit copy: "Ver mi estimado" (no "Enviar", no "Solicitar").
- Dropdown "¿Cómo nos encontraste?": Google / ChatGPT / Claude / Gemini / Perplexity / Referencia / Otro. (§4.3 punto 15)
- Estado de éxito: "Listo. Tu estimado es $X–$Y MXN, plazo Z semanas. ¿Lo platicamos por WhatsApp?" + botón WhatsApp con resumen pre-llenado.

### 7.2 WhatsApp floating button

- Default: icono WhatsApp + "¿Platicamos?".
- Hover: icono + "Respondemos en <15 min".
- After hours: "Estamos fuera de horario. Te respondemos a las 9:00. ¿Dejas tu mensaje?".

### 7.3 Estados vacíos y errores

- Calculadora sin suficientes inputs: "Cuéntanos un poco más para darte un buen estimado."
- Error de formulario: "Algo no salió bien. ¿Mejor por WhatsApp? Es más rápido."

### 7.4 Loading y skeletons

- Solo en calculadora (cálculo backend) y en filtros de casos. En todo lo demás: contenido estático, cero skeletons.

---

## 8. Performance, accesibilidad y SEO

### 8.1 Performance

- LCP < 2s en 4G. Hero sin video autoplay, sin animaciones bloqueantes.
- Fuentes: display serif con `font-display: swap`, sans body con `font-display: swap`, mono con `font-display: swap`. Preload solo de la display.
- Imágenes: responsive `srcset`, lazy-load excepto LCP, formato AVIF/WebP.
- Sin autoplay video. Sin marquee. Sin parallax. Sin bibliotecas de animación pesadas (GSAP solo si es estricto; preferir CSS + IntersectionObserver).
- JS mínimo. Sin frameworks pesados sin necesidad (React/Vue solo si la calculadora lo justifica; el resto estático).

### 8.2 Accesibilidad

- Contraste AA mínimo (charcoal sobre off-white, off-white sobre charcoal).
- Focus visible (outline 2px acento primario).
- Todos los CTAs navegables por teclado.
- ARIA labels en accordions, calculadora, floating button.
- Alt en todas las fotos de dueños (con nombre del negocio).
- Sin motion que rompa `prefers-reduced-motion`.

### 8.3 SEO

- Title tag: "Agencia de desarrollo web para PyMEs en México | [Nombre]" (sin "Award-winning", sin "AI-native").
- Meta description: "Sitios web y apps para PyMEs mexicanas. Precios en MXN, CFDI incluido, primera semana sin costo. Escríbenos por WhatsApp."
- H1 único, H2 por sección, jerarquía limpia.
- Schema.org: Organization, LocalBusiness (con dirección MX, RFC), Service (por producto), AggregateRating (Google Reviews), FAQPage.
- Subpáginas SEO: "/cuanto-cuesta-un-sitio-web-pyme-mexico-2026" (estilo WebFX/OuterBox pero en MXN), "/metodo", "/manifiesto", "/casos/[negocio]".
- Copy con keywords PyME MX: "tienda online México", "sitio web para PyME", "desarrollo web con CFDI", "WhatsApp Business para negocios", "facturación electrónica web".

---

## 9. Lo que NO haremos (anti-roadmap)

Para proteger la diferenciación, la página **no** contendrá:

- Carrusel infinito de logos en gris (las 46 lo hacen, §2.4).
- Badges de Google Premier Partner, Microsoft, AWS, Clutch, Inc. 5000, Awwwards, Webby (irrelevantes para PyME, §5.3 posición 3, §4.3 punto 14).
- Logos Fortune 500 o enterprise regional (§5.3 posición 2).
- Stats gigantes animadas tipo "$10B revenue", "750+ experts" (§2.1, §5.2).
- Headlines con fórmula `[X] Agency que/for [resultado]` (§2.1, §5.2).
- "AI-native / Agentic / AI-augmented" en hero o headlines (§2.1, §5.8).
- "Transformación digital / soluciones integrales / experiencias digitales" (§5.8).
- "Hablemos / Cotiza tu proyecto / Agenda una reunión / Get a Quote" como CTA primario (§5.4).
- Formulario de contacto como único canal (§5.4).
- "Request a Quote / Get a Proposal" como gating de precio (§2.7, §5.5).
- Testimoniales de CTO/CEO/Founder con badge Clutch (§5.6).
- Tres tiers idénticos con "Más popular" en el medio (cliché SaaS).
- Flat-people-illustrations, icon libraries genéricas (Lucide/Heroicons), gradient blobs animados, mockups 3D abstractos (clichés ThemeForest / Linear mal copiado).
- Dark mode por defecto (cliché Vercel/Linear; la página es light con una sola sección dark).
- Carrusel de testimoniales autoplay (cliché).
- "Trusted by" en footer.
- Awards en footer.
- Video autoplay con sonido en hero.
- Parallax excesivo.
- Skeleton loaders innecesarios.

---

## 10. Open questions antes del diseño visual

Estas preguntas requieren input del cliente/usuario antes de materializar el diseño. **No son bloqueantes para el brief, pero sí para el copy final y los tokens visuales.**

### 10.1 Validación cualitativa (prioritario, §7 próximo paso 1)

1. ¿Cuál de los 3 headlines candidatos del Hero (§5.2) resuena más con dueños PyME reales? Probar en entrevistas 30 min con 8–12 PyMEs.
2. ¿El término "PyME" es cómo se autoidentifica el dueño, o prefiere "negocio", "empresa chica", "mi negocio"? (Esto cambia todo el copy.)
3. ¿El ticket aceptable para Tienda online es $X MXN? ¿Para Sitio corporativo $Y? ¿Para App $Z? Validar con rangos reales en entrevistas.
4. ¿WhatsApp como primer canal es real para el segmento, o también hay subsegmento que prefiere email/form? Segmentar por vertical.
5. ¿Los 2–3 verticales piloto (retail, despachos, restaurantes) son los correctos, o hay otro más maduro (talleres, clínicas, servicios locales)?

### 10.2 Validación operativa

6. ¿PAC partner cerrado? (Folio / EDICOM / Buzón E). Define el copy de §4 subpromesa 3, §8 CFDI, §11 MSI, §14 footer.
7. ¿Risk reversal contractual formalizado? (Semana 1 gratis, mes a mes, devolución 20 %). Define el copy de §8 subbloque 8C.
8. ¿Nombre de la metodología propietaria registrado? (Candidatos: "Método Tracción", "Sistema Crecimiento PyME", "Método 4 Sprint").
9. ¿Nombre de la agencia y dominio confirmados? (Afecta title tag, footer RFC, SEO).
10. ¿Se cuenta con 6–10 casos PyME reales con foto + dueño + métrica? Si no, ¿se ejecuta proyecto pro bono para generarlos antes de lanzar?

### 10.3 Validación visual

11. ¿Display serif candidato (Fraunces / GT Sectra / Tiempos / Söhne Mono Display) disponible en presupuesto? ¿O se usa variable font gratuita (Fraunces es open-source)?
12. ¿Fotografía editorial de dueños PyME es viable (sesión foto real) o se trabaja con banco de PyMEs reales con permiso?
13. ¿El cliente acepta publicar precios en MXN a pesar del riesgo de atraer solo price-sensitive? (§6)

---

## 11. Próximos pasos (post-aprobación de este maestro)

1. Investigación cualitativa con 8–12 PyMEs (validar §10.1).
2. Cierre de preguntas §10.2 (PAC, risk reversal, naming, casos).
3. Definición final de tokens visuales (colores, tipografía, escala) sobre §2.3 y §2.4.
4. Wireframes de cada una de las 14 secciones sobre este brief.
5. Copy final en español mexicano (refinar todos los "copy candidates" con voz única).
6. Sistema de componentes frontend (botones, cards, accordions, calculadora, floating WhatsApp).
7. Producción de fotografía editorial de dueños PyME.
8. Set de iconos custom line-art (12–16).
9. Build estático + calculadora interactiva + WhatsApp pre-llenado.
10. QA performance + accesibilidad + SEO + mobile.

---

**Fin del documento maestro.** No contiene código. Es el brief rector para diseño visual, copy final y frontend.
