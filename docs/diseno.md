# Diseño — Agencia de desarrollo web para PyMEs mexicanas

**Documento de dirección de arte.** Define paleta, tipografía, espaciados, grid, cards, botones, iconografía, animaciones, sombras, bordes, gradientes y microinteracciones con el detalle suficiente para que otro diseñador reproduzca la página exactamente.
**Estado:** pre-implementación. No contiene código. Es el brief visual que el frontend materializará en CSS/Tailwind/CSS-in-JS.
**Fuentes de verdad (en orden de precedencia):** `copywriting.md` (textos finales) · `arquitectura-sitio.md` (estructura y componentes por sección) · `maestro.md` (decisiones estratégicas y tokens conceptuales) · `estrategia-landing-agencia-pymes-mx.md` (investigación de 46 agencias).
**Referencias estéticas (a interpretar, no a copiar):** Stripe, Linear, Apple, Clay, Vercel.
**Principio rector:** cada decisión visual debe reducir la desconfianza o el costo de decisión de un dueño de PyME mexicano. Si no, se elimina.

---

## 0. Manifiesto visual

La página **no se ve** como las 46 agencias analizadas. Esas agencias usan hero dark con gradiente blobs, 100 % sans-serif geométrica, azul/teal como acento, carrusel infinito de logos grises, stats gigantes animadas, badges Google Premier y Awwwards, mockups 3D abstractos. La página **sí se ve** como una agencia-boutique premium con calidez editorial: fondo off-white cálido, display serif en headlines, verde profundo como acento, fotografía real de dueños de PyME, mono en datos, whitespace extremo.

La regla para detectar clichés: si un elemento podría aparecer en un template de ThemeForest o en la landing de WebFX, no entra.

---

## 1. Paleta

### 1.1 Tokens de color

| Token | HEX | RGB | Uso |
|---|---|---|---|
| `--bg` | `#FAFAF7` | 250, 250, 247 | Fondo base de toda la página. Off-white cálido, no blanco puro. |
| `--bg-elevated` | `#FFFFFF` | 255, 255, 255 | Fondo de cards y inputs cuando están sobre `--bg`. Solo en hover y modales. |
| `--ink` | `#0F0F0E` | 15, 15, 14 | Tinta principal. Texto, íconos, bordes. Charcoal, no negro puro. |
| `--ink-70` | `#0F0F0E` 70 % opacidad | — | Texto secundario, descripciones, subheads. |
| `--ink-50` | `#0F0F0E` 50 % opacidad | — | Captions, mono pequeño, metadata. |
| `--ink-30` | `#0F0F0E` 30 % opacidad | — | Placeholders, hairlines sutiles, divisores. |
| `--accent` | `#0E5E4A` | 14, 94, 74 | Verde profundo. Acento primario. CTAs terciarios, links, hover de bordes, checks, números de fase. |
| `--accent-hover` | `#0A4A3A` | 10, 74, 58 | Verde profundo oscurecido 8 % para hover de botones. |
| `--accent-bg` | `rgba(14, 94, 74, 0.04)` | 14, 94, 74, 0.04 | Verde profundo 4 %. Fondo de cajas destacadas (risk reversal, hover de subpromesas). |
| `--accent-bg-8` | `rgba(14, 94, 74, 0.08)` | 14, 94, 74, 0.08 | Verde profundo 8 %. Fondo de hover de filtros, badges activos. |
| `--accent-bright` | `#1A8F6F` | 26, 143, 111 | Verde profundo luminoso. Solo en la sección dark (CTA final) para bordes y acentos sobre charcoal. |
| `--secondary` | `#C9633A` | 201, 99, 58 | Terracota. Acento secundario. Badges de vertical, micro-marcas, highlights puntuales. |
| `--secondary-bg` | `rgba(201, 99, 58, 0.10)` | 201, 99, 58, 0.10 | Terracota 10 %. Fondo de badges de vertical. |
| `--whatsapp` | `#25D366` | 37, 211, 102 | Verde WhatsApp oficial. **Solo** en botones WhatsApp funcionales, nunca en paleta de marca. |
| `--whatsapp-hover` | `#1FAE55` | 31, 174, 85 | WhatsApp oscurecido 6 %. Hover de botones WhatsApp. |
| `--dark` | `#0E0E10` | 14, 14, 16 | Charcoal para la única sección dark (CTA final). |
| `--dark-2` | `#141416` | 20, 20, 22 | Gradiente inferior de la sección dark. |
| `--on-dark` | `#FAFAF7` | 250, 250, 247 | Texto sobre dark. Off-white, no blanco puro. |
| `--on-dark-60` | `#FAFAF7` 60 % opacidad | — | Captions y mono sobre dark. |
| `--google-yellow` | `#FFC107` | 255, 193, 7 | Estrella de Google Reviews. Único color externo fuera de la paleta. |
| `--hairline` | `rgba(15, 15, 14, 0.10)` | 15, 15, 14, 0.10 | Hairlines divisores entre secciones y dentro de cards. |
| `--hairline-soft` | `rgba(15, 15, 14, 0.06)` | 15, 15, 14, 0.06 | Hairlines más sutiles (filas de tabla comparativa, divisores internos). |

### 1.2 Reglas de uso

- **Fondo único**: toda la página es `--bg` excepto la Sección 10 (CTA) que es `--dark`. No hay secciones alternadas claro/oscuro como en WebFX/Big Drop.
- **Acento dominante**: `--accent` (verde profundo). Aparece en links, checks, números de fase, bordes en hover, badges activos. **Nunca** como fondo de sección completa.
- **Acento secundario**: `--secondary` (terracota). Solo en badges de vertical y micro-marcas puntuales. No más de 1 % de la superficie visual.
- **WhatsApp green**: estrictamente funcional. Si aparece en un contexto no-WhatsApp, está mal.
- **Prohibido**: azul, teal, púrpura, naranja saturado, gradientes arcoíris, neon, degradados radiales saturados. La paleta es **3 colores + 1 funcional**.
- **Prohibido**: negro puro `#000` y blanco puro `#FFF`. Siempre charcoal y off-white.

### 1.3 Sobre fondo charcoal (Sección 10 — CTA)

- Texto principal: `--on-dark`.
- Subhead: `--on-dark` 80 % opacidad.
- Risk reversal y trust line: `--on-dark-60`.
- Acento: `--accent-bright` (no `--accent`, que sobre dark se ve apagado).
- Botón WhatsApp: sigue siendo `--whatsapp` (es funcional, no de marca).
- Botón calculadora: fondo transparent, border `rgba(250, 250, 247, 0.40)`, texto `--on-dark`.
- Gradiente sutil de `--dark` (arriba) a `--dark-2` (abajo). Imperceptible, no decorativo.

---

## 2. Tipografía

### 2.1 Familias

| Token | Familia | Proveedor | Uso |
|---|---|---|---|
| `--font-display` | **Fraunces** (variable, eje SOFT y WONK en 0) | Google Fonts (open-source) | Headlines H1, H2, H3. Display serif moderna editorial. Diferenciación frente al 100 % sans-serif de las 46 agencias. |
| `--font-body` | **Inter** (variable) | Google Fonts | Body, subheads, UI, navegación, descripciones. Sans-serif geométrica limpia. |
| `--font-mono` | **JetBrains Mono** (variable) | Google Fonts | Eyebrows, datos, precios, métricas, timeline, CTAs secundarios, código. Credibility técnica sin jerga (toma de Linear/Vercel). |

**Justificación de Fraunces**: es open-source (gratuita), variable (un solo archivo sirve para todos los pesos), tiene personalidad editorial sin caer en serif clásica tipo Tiempos, y **ninguna de las 46 agencias analizadas usa serif en hero** (investigación §2.4). Es la decisión visual con mayor relación costo-diferenciación.

**Pesos**: display en regular/medium (no bold), body en regular, mono en medium. Bold solo en mono para métricas (`+42 % PEDIDOS`).

### 2.2 Escala tipográfica

| Token | Familia | Peso | Tamaño desktop | Tamaño mobile | Leading | Tracking | Uso |
|---|---|---|---|---|---|---|---|
| `--text-hero` | Fraunces | 400 | 80px | 44px | 1.05 | -0.02em | H1 del Hero (Sección 1) |
| `--text-h2` | Fraunces | 400 | 56px | 32px | 1.10 | -0.015em | Headlines de sección |
| `--text-h3` | Fraunces | 400 | 30px | 22px | 1.20 | -0.01em | Subtítulos dentro de sección, nombres de producto, nombres de negocio en cards |
| `--text-subhead` | Inter | 400 | 20px | 18px | 1.50 | 0 | Subheads de sección |
| `--text-body` | Inter | 400 | 16px | 16px | 1.60 | 0 | Body, descripciones, listas |
| `--text-body-lg` | Inter | 400 | 18px | 17px | 1.55 | 0 | Body grande (intro de método, respuestas de FAQ abiertas) |
| `--text-ui` | Inter | 500 | 14px | 14px | 1.40 | 0 | Botones, nav, tags, labels |
| `--text-mono` | JetBrains Mono | 500 | 14px | 13px | 1.40 | 0.02em | Eyebrows, métricas, precios, timeline, captions |
| `--text-mono-lg` | JetBrains Mono | 500 | 18px | 16px | 1.30 | 0.02em | Métricas grandes en cards de caso |
| `--text-mono-xl` | JetBrains Mono | 500 | 48px | 32px | 1.10 | 0 | Precios en cards de producto |
| `--text-mono-hero` | JetBrains Mono | 500 | 64px | 40px | 1.10 | 0 | Números de fase 01/02/03/04 en Proceso |

### 2.3 Reglas tipográficas

- **Headlines siempre en Fraunces regular**, no bold. El peso visual viene del tamaño, no del grosor. Esto da sensación editorial/Clay, no SaaS/Linear.
- **Body en Inter regular**. Inter medium solo en UI (botones, nav, tags).
- **Mono en JetBrains Mono medium**. Mono regular se ve débil; bold se ve agresivo. Medium es el balance.
- **Tracking negativo en headlines** (-0.02em en hero, -0.015em en h2). El tracking ajustado da sensación editorial premium.
- **Tracking positivo en mono** (+0.02em). El tracking ligeramente abierto en mono da credibility técnica.
- **Cifras siempre en mono**, siempre tabular-nums (`font-variant-numeric: tabular-nums`). Los precios y métricas se alinean verticalmente si se apilan.
- **Sin mayúsculas en headlines**. Los H1/H2 van en capitalización normal ("Tu PyME en internet, sin pelear con el SAT ni con tu agencia"). Las mayúsculas se reservan para eyebrows en mono.
- **Eyebrows en mono uppercase** con letter-spacing +0.04em (más abierto que el mono normal, da sensación de etiqueta).
- **Máximo 3 pesos por familia** para no inflar el payload de fuentes.

### 2.4 Jerarquía visual en una sección típica

```
[eyebrow mono 14px, --accent]    AGENCIAS HAY MUCHAS. ESTA ES PARA PYMES.
[display serif 56px, --ink]      Nada de logos corporativos.
                                 Esto es con quién trabajamos.
[body 20px, --ink-70]            Tiendas, despachos, restaurantes, talleres.
                                 Dueños reales con un negocio que ver,
                                 no slides en una presentación.
```

El contraste entre la delicadeza del eyebrow mono y el peso del headline serif es el **momento visual** que se repite en cada sección. Es la firma del diseño.

---

## 3. Espaciados

### 3.1 Sistema de espaciado

Baseline de **8px**. Todos los paddings, margins y gaps son múltiplos de 8.

| Token | Valor | Uso |
|---|---|---|
| `--space-1` | 4px | Ajustes finos: padding interno de badge, gap entre icono y texto en botón. |
| `--space-2` | 8px | Padding de tags, gap entre bullets de lista, margin entre eyebrow y headline. |
| `--space-3` | 12px | Padding interno de badges, gap entre items de grilla apretada. |
| `--space-4` | 16px | Padding interno de cards, gap entre filas de tabla, margin entre headline y subhead. |
| `--space-6` | 24px | Padding horizontal de botones, gap entre columnas de grilla. |
| `--space-8` | 32px | Padding interno de cards grandes, gap entre headline y body. |
| `--space-12` | 48px | Padding vertical entre subbloques dentro de una sección. |
| `--space-16` | 64px | Padding vertical mobile de sección. |
| `--space-20` | 80px | Gap entre hero y segunda sección. |
| `--space-24` | 96px | Padding vertical desktop de sección (mínimo). |
| `--space-32` | 128px | Padding vertical desktop de sección (premium, hero y CTA final). |
| `--space-40` | 160px | Padding vertical desktop de la Sección 10 (CTA dark). Solo esta sección respira tanto. |

### 3.2 Reglas

- **Padding vertical de sección**: 96px desktop / 64px mobile mínimo. Hero y CTA final 128–160px desktop. Ninguna sección tiene menos de 64px mobile.
- **Padding horizontal de página**: 24px mobile, 40px tablet, 80px desktop. El contenido nunca toca el borde del viewport.
- **Max-width de contenido**: 1200px centrado para grillas y composiciones. 680px para texto largo (subheads, body centrado, respuestas de FAQ). 480px para eyebrows + headline + subhead centrados.
- **Gap entre grillas**: 24px entre cards en grilla 3-columnas, 32px en grilla 2-columnas, 16px en grilla de subpromesas 3×2.
- **Margin entre eyebrow y headline**: 8px (sin más, el eyebrow pega al headline).
- **Margin entre headline y subhead**: 16px desktop / 12px mobile.
- **Margin entre subhead y body/components**: 32px desktop / 24px mobile.

### 3.3 Regla de respiración

El whitespace es **lujo intencional**. Si una sección parece apretada, no se quita padding: se quita contenido. La página respira más que cualquier competidor del benchmark. Esta es la señal visual más fuerte de "premium" para la PyME (investigación §2.2, principio 1 de `maestro.md §2.2`).

---

## 4. Grid

### 4.1 Grid base

- **12 columnas** en desktop (≥1024px).
- **6 columnas** en tablet (≥640px, <1024px).
- **4 columnas** en mobile (<640px).
- **Gutter**: 24px desktop, 16px tablet/mobile.
- **Margen exterior**: 80px desktop / 40px tablet / 24px mobile.
- **Max-width del contenedor**: 1280px (contenido + margen). El contenido efectivo son 1200px.

### 4.2 Variantes de composición por sección

| Sección | Composición |
|---|---|
| Hero | Centrada. Headline + subhead + banda mono + CTAs en columna de 480–680px centrada. |
| Social Proof | Grilla 4×2 en desktop (8 cards), 2×4 en tablet, 1×8 en mobile. |
| Servicios | Grilla 3×1 (3 cards de producto), 1×3 mobile. |
| Proceso | Subbloque 4A: grilla 4×1 (fases). Subbloque 4B: timeline horizontal de 5 nodos (desktop), vertical (mobile). Subbloque 4C: caja full-width. Subbloque 4D: grilla 4×1 (modelos de engagement). |
| Tecnologías | Nivel A: grilla 3×2 (6 categorías). Nivel B: grilla 4×1 (4 cards de integración MX). |
| Portafolio | Filtros full-width arriba. Grilla 3×2 (6 casos), 1×6 mobile. |
| Beneficios | Grilla 3×2 (6 subpromesas), 1×6 mobile. |
| Comparativa | Tabla 2 columnas, full-width dentro de 1200px. |
| FAQ | Acordeones en columna única de 680px centrada. |
| CTA | Centrada. Headline + subhead + 2 CTAs en columna de 680px centrada. |
| Footer | Grilla 4×1 (4 columnas), 1×4 mobile. |

### 4.3 Breakpoints

| Nombre | Min width | Uso |
|---|---|---|
| `sm` | 640px | Mobile grande. Grillas colapsan a 1 columna. |
| `md` | 768px | Tablet. Grillas de 2 columnas. |
| `lg` | 1024px | Desktop pequeño. Grillas de 3 columnas. Timeline horizontal disponible. |
| `xl` | 1280px | Desktop. Max-width del contenedor. |
| `2xl` | 1536px | Desktop grande. El contenido sigue centrado en 1280px; el fondo se extiende. |

Mobile-first: se diseña para 375px (iPhone SE) y se escala hacia arriba.

---

## 5. Cards

Hay **4 tipos de card** en la página. Cada tipo tiene especificación propia.

### 5.1 Card de PyME (Social Proof y Portafolio)

**Estructura**: foto arriba + bloque de texto abajo.

- **Fondo**: `--bg-elevated` (`#FFFFFF`). Solo en hover.
- **Fondo en reposo**: `transparent`. La card "flota" sobre `--bg` sin fondo, solo con borde.
- **Borde**: 1px `--hairline` en reposo. 1px `--accent` en hover.
- **Border-radius**: 12px.
- **Padding**: 0 (la foto toca el borde superior) + 16px en el bloque de texto inferior.
- **Foto**: aspect ratio 1:1 (Social Proof) o 16:10 (Portafolio). Object-fit cover. Border-radius 12px en las esquinas superiores, 0 en las inferiores (la foto se integra con el bloque de texto).
- **Sombras**: ninguna en reposo. En hover: `0 8px 24px rgba(15, 15, 14, 0.08)`.
- **Hover**: lift -2px (transform translateY(-2px)) + sombra + border-color `--accent`, 200ms ease-out.
- **Foto en hover**: scale 1.03 dentro del contenedor con `overflow: hidden`, 400ms ease-out.

**Tipografía interna**:
- Nombre del dueño: Inter 500, 16px, `--ink`.
- Nombre del negocio: Inter 400, 14px, `--ink-70`.
- Colonia/ciudad: JetBrains Mono 500, 12px, `--ink-50`.
- Métrica: JetBrains Mono 500, 14px, `--accent`. En cards de Portafolio: 18px.
- Badge de vertical: JetBrains Mono 500, 11px, `--ink`, fondo `--secondary-bg`, padding 4px 8px, border-radius 4px.

### 5.2 Card de producto (Servicios)

**Estructura**: eyebrow + nombre + precio + plazo + lista de incluye + lista de no incluye + CTA.

- **Fondo**: `transparent` en reposo. `--bg-elevated` en hover.
- **Borde**: 1px `--hairline`. 1px `--accent` en hover.
- **Border-radius**: 12px.
- **Padding**: 32px.
- **Sombras**: ninguna en reposo. En hover: `0 12px 32px rgba(15, 15, 14, 0.10)`.
- **Hover**: lift -3px + sombra + border-color `--accent`, 200ms.
- **Divisoria interna**: hairline 1px `--hairline-soft` entre el bloque precio/plazo y la lista de incluye.
- **Lista de incluye**: bullets con icono `✓` custom en `--accent` 16px + texto Inter 400 15px `--ink-70`. Gap 8px entre bullets.
- **Lista de no incluye**: bullets con guion `—` en mono `--ink-50` + texto Inter 400 14px `--ink-50`. Gap 6px.

**Tipografía interna**:
- Eyebrow: JetBrains Mono 500, 11px, `--accent`, uppercase, letter-spacing +0.04em.
- Nombre: Fraunces 400, 30px, `--ink`, leading 1.20.
- Precio: JetBrains Mono 500, 48px, `--ink` en reposo, `--accent` en hover de la card. Tabular-nums.
- Plazo: Inter 400, 16px, `--ink-70`.
- CTA "Empezar este paquete": botón secundario (ver §6.2).

### 5.3 Card de subpromesa (Beneficios)

**Estructura**: icono + título + descripción.

- **Fondo**: `transparent` en reposo. `--accent-bg` (verde 4 %) en hover.
- **Borde**: ninguno. La subpromesa no es una card cerrada, es una unidad tipográfica + icono.
- **Border-radius**: 12px (en hover, cuando aparece el fondo).
- **Padding**: 24px.
- **Hover**: fondo `--accent-bg` + el icono cambia de `--ink` a `--accent`, 200ms.
- **Sin sombras**. La elevación la da el fondo, no la sombra.

**Tipografía interna**:
- Icono: 32×32px, line-art 1.5px stroke, `--ink` en reposo, `--accent` en hover.
- Título: Fraunces 400, 22px, `--ink`, leading 1.20.
- Descripción: Inter 400, 16px, `--ink-70`, leading 1.50, max-width 28ch.

### 5.4 Card de modelo de engagement (Proceso 4D)

**Estructura**: nombre + descripción.

- **Fondo**: `transparent`. `--bg-elevated` en hover.
- **Borde**: 1px `--hairline`. 1px `--accent` en hover.
- **Border-radius**: 12px.
- **Padding**: 24px.
- **Hover**: lift -2px + border-color `--accent`, 200ms. Sin sombra (es una grilla apretada, la sombra ensucia).
- **Tipografía**: nombre en Fraunces 400 20px `--ink`, descripción en Inter 400 14px `--ink-70`.

### 5.5 Reglas generales de cards

- **Border-radius uniforme de 12px** en todas las cards. 8px en inputs, 999px en botones. Sin 16px+ (cliché "rounded" SaaS, anti-patrón de `maestro.md §2.3`).
- **Sin sombras en reposo**. Las sombras son solo en hover, suaves y largas. Una card estática con sombra hardcoded es cliché ThemeForest.
- **Sin fondos saturados**. Las cards son transparentes sobre `--bg` en reposo. Solo en hover aparece `--bg-elevated` o `--accent-bg`.
- **Bordes hairline** (1px `--hairline`) en reposo. Los bordes definen la card sin gritar.

---

## 6. Botones

Hay **3 variantes de botón** + 1 floating.

### 6.1 Botón WhatsApp (primario universal)

- **Fondo**: `--whatsapp` (`#25D366`).
- **Texto**: `--ink` (charcoal sobre verde, máximo contraste y sensación "real" no clínica).
- **Fuente**: JetBrains Mono 500, 16px, letter-spacing +0.02em.
- **Altura**: 56px desktop / 48px mobile.
- **Padding**: 0 28px desktop / 0 20px mobile.
- **Border-radius**: 999px (pill completo).
- **Icono WhatsApp**: 20×20px SVG oficial, color `--ink`, a la izquierda del texto, gap 10px.
- **Borde**: ninguno.
- **Sombras**: ninguna en reposo. En hover: `0 4px 16px rgba(37, 211, 102, 0.30)`.
- **Hover**: fondo `--whatsapp-hover` (darken 6 %), sin scale, 200ms.
- **Focus**: outline 2px `--accent` offset 2px.
- **Active**: fondo `--whatsapp-hover` darken 4 % adicional, sin scale.
- **Estado cargando**: spinner 16px `--ink` a la izquierda (reemplaza icono), texto se mantiene.

### 6.2 Botón secundario (calculadora, "Empezar este paquete", etc.)

- **Fondo**: `transparent` en reposo. `rgba(15, 15, 14, 0.04)` en hover.
- **Texto**: `--ink`.
- **Fuente**: JetBrains Mono 500, 16px, letter-spacing +0.02em.
- **Altura**: 56px desktop / 48px mobile (igual al primario para alinear en fila).
- **Padding**: 0 28px desktop / 0 20px mobile.
- **Border-radius**: 999px.
- **Borde**: 1px `--ink` en reposo. 1px `--accent` en hover.
- **Sin icono**. Solo texto.
- **Hover**: fondo `rgba(15, 15, 14, 0.04)` + border `--accent`, 200ms. Sin scale.
- **Focus**: outline 2px `--accent` offset 2px.
- **Sobre dark (Sección 10)**: texto `--on-dark`, border `rgba(250, 250, 247, 0.40)`, hover bg `rgba(250, 250, 247, 0.08)`, hover border `--on-dark` 80 % opacidad.

### 6.3 Botón terciario (links de anchor, "Ver casos →", "Leer caso →")

- **Fondo**: transparent, siempre.
- **Texto**: `--accent`.
- **Fuente**: Inter 500, 14px (UI) o 16px (body link).
- **Padding**: 0 (es un link, no un botón con padding).
- **Border-radius**: n/a.
- **Borde**: ninguno.
- **Hover**: texto `--accent-hover` + underline aparece (text-decoration underline, 1px `--accent`, 150ms).
- **Flecha** `→` al final del texto: se desplaza 4px a la derecha en hover, 200ms.
- **Focus**: outline 2px `--accent` offset 2px.

### 6.4 Floating WhatsApp button (persistente)

- **Aparece**: tras 2º scroll del usuario (no antes, no distract en hero).
- **Posición**: fixed, bottom 24px, right 24px. Mobile: bottom 16px, right 16px.
- **Forma default**: círculo 56px (desktop) / 48px (mobile), fondo `--whatsapp`, icono WhatsApp 24px `--ink` centrado.
- **Sombras**: `0 4px 16px rgba(37, 211, 102, 0.40)`.
- **Badge** (desktop, hover o focus): se despliega a la izquierda del círculo, fondo `--bg-elevated`, borde 1px `--hairline`, border-radius 999px, padding 8px 16px, texto JetBrains Mono 500 13px `--ink` con "Respondemos en menos de 15 min". Slide-right 200ms ease-out.
- **Badge after-hours**: mismo badge pero con texto "Te respondemos a las 9:00" en `--ink-70`.
- **Mobile**: badge aparece en tap, no en hover. Se cierra al segundo tap o al scrollear.
- **Entrada**: fade-in + slide-up 8px, 400ms ease-out.
- **`prefers-reduced-motion`**: aparece sin animación, siempre visible desde el inicio.

### 6.5 Reglas generales de botones

- **Border-radius 999px** (pill) en todos los botones primarios y secundarios. No 8px ni 12px en botones: el pill es parte de la firma del diseño.
- **Altura 56px desktop / 48px mobile** en primario y secundario. Terciario no tiene altura fija (es link).
- **Sin scale en hover**. El scale es cliché SaaS. El feedback viene del cambio de color y del fondo.
- **Sin gradiente en botones**. Sólidos o transparentes.
- **Focus visible siempre**: outline 2px `--accent` offset 2px. Nunca se elimina el outline (accesibilidad).

---

## 7. Iconografía

### 7.1 Sistema

- **Set propio de 16 iconos** line-art, 1.5px stroke, sin relleno, color heredado del contexto (`--ink` en reposo, `--accent` en hover/activo).
- **Estilo**: editorial, trazos limpios, sin adornos. Referencia: iconos de Linear y Vercel en su versión más sobria, pero con trazo más editorial (no tan geométrico).
- **Tamaño base**: 24×24px en SVG viewport. Se renderizan a 16, 20, 24, 32px según contexto.
- **Stroke-linecap**: round. **Stroke-linejoin**: round. **Vector-effect**: non-scaling-stroke (mantiene 1.5px en cualquier tamaño).
- **Sin círculos de fondo**. El icono se sostiene solo, sin contenedor.
- **Sin relleno**. Solo stroke.
- **Prohibido**: Lucide, Heroicons, Phosphor, Tabler, Feather, Bootstrap Icons, Material Icons. Set propio o nada.

### 7.2 Inventario de iconos

| # | Nombre | Uso | Descripción visual |
|---|---|---|---|
| 1 | `check` | Listas de "incluye" en Servicios, risk reversal en Proceso, columna "Nosotros" en Comparativa | Trazo de check simple, una sola línea diagonal + una curva corta. 16×16. |
| 2 | `cross` | Columna "Agencia típica" en Comparativa | Trazo de X simple, dos diagonales. 16×16. |
| 3 | `whatsapp` | Botones WhatsApp y floating button | Logo oficial de WhatsApp en SVG. Único icono de marca externa. 20×20. |
| 4 | `star` | Banda de Google Reviews en Social Proof y Comparativa | Estrella de 5 puntas, trazo simple. 16×16. Color `--google-yellow`. |
| 5 | `plus` | Accordion de FAQ (cerrado) | Signo + simple, dos líneas perpendiculares. 16×16. |
| 6 | `minus` | Accordion de FAQ (abierto) | Signo − simple, una línea horizontal. 16×16. |
| 7 | `arrow-right` | CTAs terciarios con flecha ("Ver casos →") | Flecha simple hacia la derecha, trazo + cabeza. 14×14. Se desplaza 4px en hover. |
| 8 | `tag-mxn` | Beneficios: "Precio público en MXN" | Etiqueta de precio con `MXN` debajo. 32×32. |
| 9 | `clock-check` | Beneficios: "Tiempo garantizado" | Reloj con check dentro, no cronómetro. 32×32. |
| 10 | `cfdi-doc` | Beneficios: "CFDI y SAT" y Tecnologías Nivel B | Documento con líneas y un sello circular. 32×32. |
| 11 | `chat-bubble` | Beneficios: "WhatsApp como canal" | Burbuja de chat con tres puntos suspensivos. 32×32. No el logo oficial. |
| 12 | `shield-pulse` | Beneficios: "Mantenimiento post-launch" | Escudo con una línea de pulso/ECG dentro. 32×32. |
| 13 | `card-msi` | Beneficios: "Facturación deducible + MSI" | Tarjeta con `3` / `6` / `12` apilados y un check. 32×32. |
| 14 | `store` | Tecnologías Nivel B: "Mercado Libre" | Mano sosteniendo una caja o tienda con toldo. 32×32. |
| 15 | `bank-card` | Tecnologías Nivel B: "Herramientas locales" | Tarjeta con banda magnética o banco estilizado. 32×32. |
| 16 | `calendar-x` | Proceso 4C: "Sin anualidades" | Calendario con una X sobre un año completo. 24×24. |

### 7.3 Iconos decorativos de fase (Proceso 4A, opcional)

Si se usan, son 4 iconos line-art 24×24 con el mismo estilo:
- 01 Descubrir: lupa sobre un documento.
- 02 Diseñar: grid 2×2 con un círculo en una celda.
- 03 Construir: bloques apilados con un destello.
- 04 Escalar: gráfico de barras ascendente minimalista.

### 7.4 Reglas

- **Color por defecto**: `--ink`. En hover o estado activo: `--accent`. En sección dark: `--on-dark` y `--accent-bright`.
- **Trazo siempre 1.5px** sin importar el tamaño de render (gracias a `vector-effect: non-scaling-stroke`).
- **Stroke-linecap round** y **stroke-linejoin round** en todos. Sin `butt` ni `miter` (esos se ven técnicos/agresivos, no editoriales).
- **Sin animación de draw** en reposo. El draw (stroke-dasharray animado) solo aparece en hover de subpromesas (Beneficios), como microinteracción técnica sutil.

---

## 8. Animaciones

### 8.1 Tokens de motion

| Token | Curva | Duración | Uso |
|---|---|---|---|
| `--ease-out` | `cubic-bezier(0.22, 1, 0.36, 1)` | 600ms | Entradas de sección, fade-ups. |
| `--ease-out-fast` | `cubic-bezier(0.22, 1, 0.36, 1)` | 200ms | Hovers, cambios de color, bordes. |
| `--ease-in-out` | `cubic-bezier(0.65, 0, 0.35, 1)` | 300ms | Acordeones, despliegues de badge. |
| `--ease-timeline` | `cubic-bezier(0.65, 0, 0.35, 1)` | 800ms | Draw de la línea del timeline en Proceso. |

### 8.2 Entrada de secciones (scroll-triggered)

- **Trigger**: IntersectionObserver, threshold 0.15 (la sección entra 15 % en viewport).
- **Animación**: fade-up 16px / 600ms / `--ease-out`.
- **Stagger** en grillas: 80ms entre items, hasta un máximo de 8 items (más allá, todos entran juntos para no tardar).
- **Delay máximo**: 600ms (4× stagger). Después de 600ms, el resto entra simultáneamente.
- **Una sola vez**: al entrar, no se anima de nuevo al hacer scroll up.
- **`prefers-reduced-motion`**: sin fade-up, solo fade-in 200ms. Sin stagger.

### 8.3 Hovers

- **Cards**: lift -2px (translateY) + sombra + border-color `--accent`, 200ms `--ease-out-fast`.
- **Cards de producto (Servicios)**: lift -3px + sombra más larga, 200ms.
- **Foto dentro de card**: scale 1.03 (Social Proof) o 1.04 (Portafolio), 400ms `--ease-out`.
- **Botón WhatsApp**: bg `--whatsapp-hover` + sombra `0 4px 16px rgba(37, 211, 102, 0.30)`, 200ms. Sin scale.
- **Botón secundario**: bg `rgba(15, 15, 14, 0.04)` + border `--accent`, 200ms.
- **Botón terciario (link con flecha)**: color `--accent-hover` + underline aparece + flecha `→` se desplaza 4px, 200ms.
- **Subpromesa (Beneficios)**: bg `--accent-bg` + icono cambia a `--accent`, 200ms.
- **Filtro pill (Portafolio)**: bg `--accent-bg-8` + border `--accent`, 200ms. Active state: bg `--accent` + texto `--on-dark`.
- **Accordion (FAQ)**: icono `+` rota 45° → `×` (o 90° → `−`), 200ms. Fila bg `rgba(15, 15, 14, 0.02)`.
- **Link de footer**: color `--ink-70` → `--accent`, 150ms. Underline aparece 150ms.
- **Logo de marca (Tecnologías Nivel A)**: de charcoal 70 % a color original, 200ms.
- **`prefers-reduced-motion`**: sin hovers animados. Los cambios de color son instantáneos.

### 8.4 Animaciones específicas por sección

**Hero**
- H1: fade-up 16px / 600ms / delay 0ms.
- Subhead: fade-up 16px / 600ms / delay 120ms.
- Banda mono: fade-up 16px / 600ms / delay 240ms.
- CTAs: fade-up 16px / 600ms / delay 360ms.
- Trust line: fade-in / 600ms / delay 480ms.
- Sin animaciones de scroll en el hero. Es estático después de la entrada.

**Proceso 4B — Timeline**
- Línea verde: draw de izquierda a derecha con stroke-dasharray, 800ms `--ease-timeline`. Empieza cuando el subbloque entra 30 % en viewport.
- Nodos: aparecen secuencialmente con stagger 200ms después de que la línea pasa por su posición.
- Hover en nodo: nodo escala 1.1× + bg `--accent` + resto del timeline atenúa 50 % opacidad, 200ms.
- `prefers-reduced-motion`: línea aparece sólida sin draw, nodos fade-in simultáneos.

**Comparativa — Tabla**
- Filas aparecen secuencialmente con fade-up 8px / 400ms y stagger 80ms (efecto "recorriendo la lista").
- Iconos `✓` y `✕` aparecen 120ms después que el texto de su fila, fade-in sutil (sin scale, sin bounce).
- `prefers-reduced-motion`: todas las filas simultáneas.

**FAQ — Accordion**
- Open: `max-height` transition 300ms `--ease-in-out` + icono rota 200ms.
- Close: same reverse.
- Solo un accordion abierto a la vez por bloque (Dinero, Confianza, Técnico). Al abrir uno, cierra el anterior del mismo bloque.

**CTA final (Sección 10)**
- Headline: fade-up 24px / 700ms (más travel que el resto, refuerza el cierre).
- Subhead: fade-up 16px / 600ms / delay 150ms.
- CTAs: fade-up 16px / 600ms / delay 300ms.
- Risk reversal + trust line: fade-in / 600ms / delay 450ms.

**Tecnologías Nivel A — Logos**
- Primera carga: fade-in tipo "decryption" con stagger 30ms en orden aleatorio (efecto Vercel "registry install"). Cada logo pasa de charcoal 70 % a su color original brevemente y vuelve a charcoal.
- Hover: del charcoal 70 % al color original, 200ms. Vuelve al salir.
- `prefers-reduced-motion`: logos aparecen en charcoal sin decryption.

### 8.5 Prohibiciones de motion

- **Sin marquees** de logos o testimoniales (lo hacen las 46 agencias).
- **Sin parallax** en hero o secciones.
- **Sin gradient blobs animados**.
- **Sin autoplay de video** con o sin sonido.
- **Sin skeleton loaders** innecesarios (solo en calculadora y filtros de Portafolio).
- **Sin scale en botones**. El feedback viene del color/fondo.
- **Sin bounce/elastic** en entradas. Solo `ease-out` suave.
- **Sin contadores animados** en stats gigantes (anti-patrón de la investigación §2.1). Los 3 stats PyME se muestran estáticos.

---

## 9. Sombras

### 9.1 Tokens

| Token | Valor | Uso |
|---|---|---|
| `--shadow-card-hover` | `0 8px 24px rgba(15, 15, 14, 0.08)` | Hover de cards de PyME (Social Proof, Portafolio). |
| `--shadow-product-hover` | `0 12px 32px rgba(15, 15, 14, 0.10)` | Hover de cards de producto (Servicios). |
| `--shadow-whatsapp` | `0 4px 16px rgba(37, 211, 102, 0.40)` | Floating WhatsApp button y hover del botón WhatsApp. |
| `--shadow-accent-box` | `0 4px 24px rgba(14, 94, 74, 0.08)` | Caja de risk reversal (Proceso 4C) al entrar en viewport. |
| `--shadow-input-focus` | `0 0 0 3px rgba(14, 94, 74, 0.20)` | Focus de inputs (calculadora, formulario). |
| `--shadow-none` | `none` | Reposo de cards, botones en reposo. |

### 9.2 Reglas

- **Sombras solo en hover o focus**. Nunca en reposo. Una card con sombra estática es cliché ThemeForest.
- **Sombras siempre suaves y largas**. El offset Y es alto (8–12px) y el blur es 3–4× el offset. La sombra "levanta" sin gritar.
- **Color de sombra**: siempre basado en `--ink` (charcoal) con opacidad baja, excepto la del WhatsApp que es verde.
- **Sin sombras múltiples** (no layered shadows tipo Material Design). Una sola sombra por elemento.
- **Sin sombras internas** (inset). No hay inputs con inset shadow.

---

## 10. Bordes

### 10.1 Tokens

| Token | Valor | Uso |
|---|---|---|
| `--radius-card` | `12px` | Cards de PyME, producto, modelo de engagement. |
| `--radius-input` | `8px` | Inputs de calculadora y formulario. |
| `--radius-button` | `999px` (pill) | Botones primario y secundario. |
| `--radius-badge` | `4px` | Badges de vertical, badges de eyebrow. |
| `--radius-pill` | `999px` | Filtros de Portafolio, badges con texto. |
| `--radius-0` | `0` | Imagen hero de caso (esquinas superiores siguen el radius de la card). |
| `--border-hairline` | `1px solid rgba(15, 15, 14, 0.10)` | Borde de cards en reposo, divisores entre secciones. |
| `--border-hairline-soft` | `1px solid rgba(15, 15, 14, 0.06)` | Divisores internos de cards, filas de tabla comparativa. |
| `--border-accent` | `1px solid #0E5E4A` | Borde de cards en hover, bordes activos. |
| `--border-accent-strong` | `2px solid #0E5E4A` | Caja de risk reversal (Proceso 4C). |
| `--border-input` | `1px solid rgba(15, 15, 14, 0.20)` | Inputs en reposo. |
| `--border-input-focus` | `1px solid #0E5E4A` | Inputs en focus. |

### 10.2 Reglas

- **Border-radius 12px en cards**, 8px en inputs, 999px en botones. **Nunca 16px o 24px+** (cliché "rounded" SaaS).
- **Bordes hairline** (1px con opacidad baja) en reposo. Los bordes definen la card sin gritar.
- **Bordes accent** (1px o 2px `--accent`) en hover, focus o estado activo.
- **Sin bordes dobles**. No `border + outline` simultáneos (excepto focus accesible).
- **Sin bordes decorativos** (dashed, dotted, gradient borders).

---

## 11. Gradientes

### 11.1 Gradientes permitidos (sutiles, casi imperceptibles)

| Token | Valor | Uso |
|---|---|---|
| `--gradient-dark` | `linear-gradient(180deg, #0E0E10 0%, #141416 100%)` | Fondo de la Sección 10 (CTA). Sutil de arriba a abajo. |
| `--gradient-hero-photo` | `linear-gradient(135deg, rgba(15, 15, 14, 0.10) 0%, rgba(14, 94, 74, 0.08) 100%)` | Overlay sobre foto editorial del hero (si se usa Opción A). Duotone sutil charcoal + verde. |

### 11.2 Reglas

- **Solo 2 gradientes en toda la página**. El del CTA dark (funcional, da profundidad al fondo) y el del overlay del hero (opcional, da coherencia cromática a la foto).
- **Gradientes sutiles**: la diferencia entre el color inicial y el final es de 6 unidades RGB máximo. No se notan como gradiente, se notan como "profundidad".
- **Prohibido**: gradientes radiales saturados, gradientes arcoíris, gradientes en blobs animados, gradientes en botones, gradientes en texto, gradientes en backgrounds de sección (excepto el dark del CTA).

---

## 12. Microinteracciones

### 12.1 Selection de texto

- `::selection` { background: `rgba(14, 94, 74, 0.20)`, color: `--ink` }
- El verde profundo al seleccionar texto refuerza la marca sin saturar.

### 12.2 Scroll

- **Scroll suave** en anchors: `scroll-behavior: smooth` + `scroll-margin-top: 80px` (compensa el sticky header).
- **Sin scroll snap** en secciones (excepto posible scroll snap en subpromesas mobile de Beneficios, opcional).
- **Scroll progress bar** (opcional): barra superior 2px `--accent` que indica el avance de la página. Solo si no compite con el sticky header. Recomendado: abajo del header, no arriba.

### 12.3 Cursor

- **Cursor default**: `cursor: pointer` en botones, links, cards, filtros, accordions. `cursor: text` en inputs. `cursor: default` en el resto.
- **Sin cursor custom**. No se cambia el cursor por un SVG propio (cliché de agencia "creativa").
- **Sin parallax en cursor**. El cursor no mueve elementos.

### 12.4 Focus visible

- **Outline**: `2px solid --accent`, `outline-offset: 2px`.
- **Visible en todos los elementos navegables por teclado**: links, botones, inputs, accordions, filtros.
- **Nunca `outline: none`** sin un fallback visible.

### 12.5 Sticky header

- **Estado inicial (hero en viewport)**: transparente, sin fondo, sin borde. El logo y el nav flotan sobre el hero.
- **Estado scroll (post-hero)**: fondo `rgba(250, 250, 247, 0.85)` + `backdrop-filter: blur(12px)` + borde inferior hairline 1px `--hairline`. Transición 200ms `--ease-out-fast`.
- **Altura**: 72px desktop / 56px mobile.
- **Contenido**: logo izquierda (160px ancho), nav centro (Servicios · Proceso · Portafolio · Precios · FAQ), CTAs derecha (botón WhatsApp pequeño 40px alto + link "Ver precios").
- **Mobile**: nav colapsa en menú hamburguesa. El botón WhatsApp se mantiene visible.

### 12.6 Ripple en botones (opcional, sutil)

- Al hacer click en un botón primario o secundario, un ripple circular muy sutil (1 frame, sin animación extendida) aparece desde el punto de click.
- Color: `rgba(15, 15, 14, 0.10)` sobre botones claros, `rgba(250, 250, 247, 0.20)` sobre botones WhatsApp.
- Sin bibliotecas. CSS puro o JS mínimo.

### 12.7 Hover en fila de tabla (Comparativa)

- Fila completa: bg `rgba(15, 15, 14, 0.02)`.
- Columna "Nosotros": bg pasa de `--accent-bg` a `--accent-bg-8` (verde 4 % → verde 8 %).
- 200ms `--ease-out-fast`.

### 12.8 Hover en logo de Tecnologías

- Logo en charcoal 70 % por defecto.
- Hover: transición a color original del logo, 200ms.
- Al salir: vuelve a charcoal 70 %, 200ms.
- Sin scale, sin lift.

### 12.9 Floating WhatsApp button

- **Entrada**: tras 2º scroll, fade-in + slide-up 8px / 400ms `--ease-out`.
- **Persistente**: no desaparece al llegar al footer.
- **Hover (desktop)**: badge "Respondemos en menos de 15 min" se despliega a la izquierda con slide-right 200ms.
- **Tap (mobile)**: badge aparece en tap, se cierra en segundo tap o al scrollear.
- **After hours (fuera de Lun–Vie 9–19h)**: badge dice "Te respondemos a las 9:00" en `--ink-70`.
- **`prefers-reduced-motion`**: button siempre visible desde el inicio, sin animación de entrada.

---

## 13. Composición visual por sección (resumen)

Esta sección traduce el diseño a composición visual. No repite copy (ver `copywriting.md`) ni componentes detallados (ver `arquitectura-sitio.md`). Solo describe la **disposición visual**.

### 13.1 Hero

Composición centrada, tipográfica, sin imagen principal.

```
[sticky header transparente: logo · nav · WhatsApp + Ver precios]

           [eyebrow mono 14px verde, centrado]
        AGENCIAS HAY MUCHAS. ESTA ES PARA PYMES.

      [H1 Fraunces 80px charcoal, centrado, max-width 10ch]
      Tu PyME en internet, sin pelear
      con el SAT ni con tu agencia.

        [subhead Inter 20px charcoal 70%, centrado, max-width 56ch]
        Tienda online, sitio corporativo o app de citas. Desde [$X MXN],
        lista en 4 semanas, con CFDI y soporte en español. La primera
        semana no pagas: si no te convence, nos vamos.

    [banda mono 14px, borde hairline superior e inferior, padding 16px vertical]
    PRECIOS EN MXN  ·  CFDI 4.0 INCLUIDO  ·  PRIMERA SEMANA SIN COSTO

                  [botón WhatsApp 56px]   [botón calculadora 56px]
                  Escríbenos por WhatsApp  Calcula tu precio en 2 min

            ✓ Respondemos WhatsApp en menos de 15 min · Lun a Vie, 9 a 19h

                Primera semana sin costo. Si no avanzamos al sprint 2, no pagas.
```

**Padding vertical**: 128px desktop / 80px mobile superior, 96px inferior.
**Max-width del bloque centrado**: 680px (headline + subhead), 540px (banda mono), 480px (CTAs).
**Alineación**: todo centrado.
**Fondo**: `--bg`.

### 13.2 Social Proof

Composición de grilla 4×2 (desktop), respiración sobre `--bg`.

```
[eyebrow mono verde, izquierda]
PYMES QUE YA ESTÁN EN INTERNET

[H2 Fraunces 56px charcoal, izquierda, max-width 16ch]
Nada de logos corporativos.
Esto es con quién trabajamos.

[subhead Inter 20px charcoal 70%, izquierda, max-width 56ch]
Tiendas, despachos, restaurantes, talleres. Dueños reales con un
negocio que ver, no slides en una presentación.

[grilla 4 columnas × 2 filas, gap 24px]
┌─────────┐ ┌─────────┐ ┌─────────┐ ┌─────────┐
│  foto   │ │  foto   │ │  foto   │ │  foto   │
│  1:1    │ │  1:1    │ │  1:1    │ │  1:1    │
├─────────┤ ├─────────┤ ├─────────┤ ├─────────┤
│Mariana  │ │Rafael   │ │Patricia │ │Jorge    │
│Aroma... │ │Refac... │ │Lara &...│ │Óptica...│
│Roma N.  │ │Del Valle│ │San Pedro│ │Centro   │
│+42 %... │ │Inv...   │ │Citas... │ │RFC...   │
│[RESTAUR]│ │[TALLER] │ │[DESPACH]│ │[RETAIL] │
└─────────┘ └─────────┘ └─────────┘ └─────────┘
┌─────────┐ ┌─────────┐ ┌─────────┐ ┌─────────┐
│  foto   │ │  foto   │ │  foto   │ │  foto   │
│  1:1    │ │  1:1    │ │  1:1    │ │  1:1    │
├─────────┤ ├─────────┤ ├─────────┤ ├─────────┤
│Claudia  │ │Eduardo  │ │  ...    │ │  ...    │
│Estudio..│ │Taller...│ │         │ │         │
│Coyoacán │ │Zapopan  │ │         │ │         │
│Clases...│ │Cotiz... │ │         │ │         │
│[SERVIC] │ │[TALLER] │ │         │ │         │
└─────────┘ └─────────┘ └─────────┘ └─────────┘

[banda inferior centrada, mono 14px]
4.9 ★ en Google · 87 reseñas de dueños reales · Ver todas
```

**Padding vertical**: 96px desktop / 64px mobile.
**Max-width**: 1200px.
**Alineación**: headline izquierda, grilla centrada, banda inferior centrada.
**Fondo**: `--bg`.

### 13.3 Servicios

Composición de grilla 3×1, cards altas, foco en precio.

```
[eyebrow mono verde, centrado]
PRODUCTOS CON PRECIO

[H2 Fraunces 56px, centrado]
Tres paquetes. Tres precios. Sin sorpresas.

[subhead Inter 20px charcoal 70%, centrado, max-width 56ch]
Si tu proyecto cabe en uno de estos, ya sabes cuánto cuesta y cuánto
tarda. Si no, te toca uno a medida y lo platicamos por WhatsApp en
15 minutos.

[grilla 3 columnas, gap 24px, cards mismo alto]
┌──────────────┐ ┌──────────────┐ ┌──────────────┐
│ TIENDA ONLINE│ │ SITIO CORP.  │ │ APP A MEDIDA │
│              │ │              │ │              │
│ Tienda online│ │ Sitio corp.  │ │ App de reser.│
│              │ │              │ │              │
│ Desde $X MXN │ │ Desde $Y MXN │ │ Desde $Z MXN │
│ (mono 48px)  │ │              │ │              │
│              │ │              │ │              │
│ Lista en 4   │ │ Lista en 3   │ │ Lista en 6   │
│ semanas      │ │ semanas      │ │ semanas      │
│ ─────────── │ │ ─────────── │ │ ─────────── │
│ ✓ Diseño...  │ │ ✓ Diseño...  │ │ ✓ Diseño...  │
│ ✓ Hosting... │ │ ✓ Hosting... │ │ ✓ Hosting... │
│ ✓ CFDI 4.0   │ │ ✓ CFDI 4.0   │ │ ✓ CFDI 4.0   │
│ ✓ WhatsApp   │ │ ✓ Formulario │ │ ✓ WhatsApp   │
│ ✓ Capacit.   │ │ ✓ Capacit.   │ │ ✓ Capacit.   │
│              │ │              │ │              │
│ — Mantenim.  │ │ — Mantenim.  │ │ — Mantenim.  │
│ — Pauta      │ │ — Blog       │ │ — App nativa │
│ — Foto prod. │ │ — Reservas.  │ │ — Inventario │
│              │ │              │ │              │
│ [Empezar...] │ │ [Empezar...] │ │ [Empezar...] │
└──────────────┘ └──────────────┘ └──────────────┘

[banda inferior centrada, mono 14px]
Todos los precios en MXN con MSI a 3, 6 y 12 meses. CFDI deducible.
Sin anualidades.

[CTA terciario centrado]
¿Necesitas algo a medida? Platicamos en 15 min, sin compromiso →
```

**Padding vertical**: 96px desktop / 64px mobile.
**Max-width**: 1200px (grilla), 680px (headline).
**Alineación**: centrada en todos los elementos.
**Fondo**: `--bg`.
**Cards**: borde hairline en reposo, borde accent + sombra en hover, lift -3px.

### 13.4 Proceso

Composición vertical con 4 subbloques apilados, mucho whitespace.

```
[eyebrow mono verde, izquierda]
CÓMO TRABAJAMOS

[H2 Fraunces 56px, izquierda, max-width 14ch]
Cuatro semanas. Cuatro sprints. Cero caja negra.

[subhead Inter 20px charcoal 70%, izquierda, max-width 56ch]
Y si la primera semana no te convence, no pagas. Así de simple.

─ 48px de gap vertical ─

[Subbloque 4A — Método Tracción]
[Fraunces 30px charcoal]
Método Tracción

[Inter 18px charcoal 70%, max-width 56ch]
No es Agile, no es Scrum, no es Waterfall. Es lo que funciona con
PyMEs mexicanas: cuatro sprints de una semana, cada uno con algo
tangible en tus manos, cada uno con tu aprobación antes de avanzar.

[grilla 4 columnas, gap 24px]
01 — Descubrir    02 — Diseñar     03 — Construir   04 — Escalar
(mono 64px verde) (mono 64px verde)(mono 64px verde)(mono 64px verde)
Entendemos tu     Wireframes, copy Desarrollo +    Lanzamiento,
negocio, tus      y diseño visual. integraciones,  capacitación y
clientes y tus     Tú apruebas     CFDI y WhatsApp. plan de mant.
números. No tu    antes de código. Tú ves el avance Tu sitio no se
"transformación   Visual.          cada semana.     queda huérfano.
digital". Tu
cobranza, tu
ticket, tu margen.

─ 64px de gap vertical ─

[Subbloque 4B — Timeline]
[timeline horizontal de 5 nodos conectados por línea verde]
●──────●──────●──────●──────●
S0      S1     S2-3   S4     +
Sin     Kickoff Build   Launch  Plan
costo                  Cuidado

[cada nodo con descripción debajo, mono 12px para deliverables]

─ 64px de gap vertical ─

[Subbloque 4C — Risk reversal, caja destacada]
┌────────────────────────────────────────────────────────┐
│ │ borde 2px --accent, fondo --accent-bg, padding 32px   │
│ │                                                       │
│ │  Lo que firma un equipo que confía en lo que entrega. │
│ │  (Fraunces 24px charcoal)                             │
│ │                                                       │
│ │  ✓ Primera semana sin costo. Si no avanzamos al       │
│ │    sprint 2, no pagas nada.                           │
│ │  ✓ Contrato mes a mes para mantenimiento. Sin         │
│ │    anualidades.                                       │
│ │  ✓ Te entregamos el código al final. Sin amarrarte    │
│ │    a nosotros.                                        │
│ │  ✓ Si no entregamos en el plazo pactado, te           │
│ │    devolvemos el 20 % del proyecto.                   │
│ │                                                       │
│ └────────────────────────────────────────────────────────┘

─ 64px de gap vertical ─

[Subbloque 4D — Modelos de engagement]
[Fraunces 30px charcoal, izquierda]
No todo proyecto cabe en un paquete.

[grilla 4 columnas, gap 24px, cards con borde hairline]
Proyecto cerrado  Sprint mensual   Equipo dedicado  Pago por resultado
Para tienda...     Para evolucionar Para PyMEs...    Para casos...
Mejor cuando...    Mejor cuando...  Mejor cuando...  Mejor cuando...

[CTAs terciarios]
Ver contrato tipo →
Ver el Método Tracción completo →
```

**Padding vertical**: 96px desktop / 64px mobile.
**Max-width**: 1200px (grillas), 680px (texto largo).
**Alineación**: izquierda (eyebrow, headline, subhead, 4A, 4D), centrada (4C caja).
**Fondo**: `--bg`. Opcional: textura blueprint muy tenue (opacity 3 %) en 4A.

### 13.5 Tecnologías

Composición de 2 niveles apilados.

```
[eyebrow mono verde, izquierda]
CON QUÉ TRABAJAMOS

[H2 Fraunces 56px, izquierda]
Stack moderno. Integraciones mexicanas. Cero magia.

[subhead Inter 20px charcoal 70%, izquierda, max-width 56ch]
Las herramientas que usa un equipo serio, más las que tu PyME
mexicana necesita y que ninguna agencia estadounidense te va a
integrar: CFDI, WhatsApp Business, Mercado Pago y un PAC autorizado
por el SAT.

─ 48px de gap vertical ─

[Nivel A — Stack base]
[grilla 3 columnas × 2 filas, gap 24px]
Frontend         Backend          CMS y e-commerce
[logo][logo]     [logo][logo]     [logo][logo]
[logo][logo]     [logo]           [logo]

Hosting y edge   Pagos            IA
[logo][logo]     [logo][logo]     [logo][logo]
[logo]           [logo]           [logo]

[todos los logos en charcoal 70%, color original en hover]

─ 64px de gap vertical ─

[Nivel B — Integraciones PyME-MX]
[grilla 4 columnas, gap 24px, cards con icono + texto]
┌──────────────┐ ┌──────────────┐ ┌──────────────┐ ┌──────────────┐
│ [icono cfdi] │ │ [icono chat] │ │ [icono store]│ │ [icono bank] │
│ CFDI 4.0 +   │ │ WhatsApp     │ │ Mercado Libre│ │ Herramientas │
│ PAC autoriz. │ │ Business API │ │ y Mercado P.│ │ locales      │
│              │ │              │ │              │ │              │
│ Tu tienda... │ │ Pedidos...   │ │ Si vendes... │ │ Conekta...   │
└──────────────┘ └──────────────┘ └──────────────┘ └──────────────┘

[banda inferior centrada, mono 14px]
Y si tu stack no está aquí, lo integramos. Lo hemos hecho con sistemas
de inventario propietarios, ERPs viejos y CRMs raros.

[CTAs terciarios]
Ver casos que usan este stack →
Hablar con un dev sobre tu proyecto →
```

**Padding vertical**: 96px desktop / 64px mobile.
**Max-width**: 1200px (grillas), 680px (texto largo).
**Alineación**: izquierda.
**Fondo**: `--bg`.

### 13.6 Portafolio

Composición de filtros + grilla 3×2.

```
[eyebrow mono verde, izquierda]
CASOS REALES, NO LOGOS

[H2 Fraunces 56px, izquierda]
Estos son los dueños. Estas son las métricas.

[subhead Inter 20px charcoal 70%, izquierda, max-width 56ch]
Nada de "aumentamos 1,258 % de SQLs para enterprise". Esto es con
quién trabajamos: gente con un negocio que ver, una colonia y un
contador.

─ 32px de gap vertical ─

[filtros en pills horizontales, izquierda]
[ TODOS ] [ RETAIL ] [ DESPACHO ] [ RESTAURANTE ] [ TALLER ]
(active: bg verde + texto off-white; hover: bg verde 8 %)

─ 32px de gap vertical ─

[grilla 3 columnas × 2 filas, gap 24px]
┌──────────────┐ ┌──────────────┐ ┌──────────────┐
│ [foto 16:10] │ │ [foto 16:10] │ │ [foto 16:10] │
│ [RESTAURANTE]│ │ [TALLER]     │ │ [DESPACHO]   │
│              │ │              │ │              │
│ Aroma Café   │ │ Refaccionaria│ │ Lara &       │
│              │ │ El Rayo      │ │ Asociados    │
│ Mariana O.   │ │ Rafael M.    │ │ Patricia L.  │
│ Roma Norte   │ │ Del Valle    │ │ San Pedro    │
│              │ │              │ │              │
│ +42 % PEDIDOS│ │ INV. EN LÍNEA│ │ CITAS SIN    │
│ WHATSAPP...  │ │ VENTAS X2... │ │ LLAMADAS...  │
│ (mono 18px   │ │              │ │              │
│  verde)      │ │              │ │              │
│              │ │              │ │              │
│ Tienda online│ │ Tienda + inv.│ │ Sitio + app  │
│ + WhatsApp   │ │              │ │ reserv.      │
│              │ │              │ │              │
│ Leer caso →  │ │ Leer caso →  │ │ Leer caso →  │
└──────────────┘ └──────────────┘ └──────────────┘
[segunda fila igual]

[banda inferior centrada]
Ver los 24 casos que tenemos →
```

**Padding vertical**: 96px desktop / 64px mobile.
**Max-width**: 1200px (grilla), 680px (headline).
**Alineación**: izquierda.
**Fondo**: `--bg`.
**Filtros**: pills con border 1px charcoal, bg off-white, hover bg verde 8 %, active bg verde + texto off-white.

### 13.7 Beneficios

Composición de grilla 3×2, sin cards cerradas, icono + tipografía.

```
[eyebrow mono verde, centrado]
QUÉ TE DAMOS

[H2 Fraunces 56px, centrado]
Lo que una PyME como la tuya necesita. Nada más.

[subhead Inter 20px charcoal 70%, centrado, max-width 56ch]
Sin paquetes inflados, sin retainer eterno, sin "transformación
digital". Cosas que puedes medir en tu cobranza, no en slides de
una presentación.

─ 48px de gap vertical ─

[grilla 3 columnas × 2 filas, gap 16px, sin bordes en reposo]
┌──────────────┐ ┌──────────────┐ ┌──────────────┐
│ [icono 32px] │ │ [icono 32px] │ │ [icono 32px] │
│ Precio públi.│ │ Tiempo garan.│ │ CFDI y SAT   │
│ (Fraunces 22)│ │ (Fraunces 22)│ │ (Fraunces 22)│
│              │ │              │ │              │
│ Sabes cuánto │ │ Tu tienda en │ │ Tu web factu.│
│ cuesta antes │ │ 4 semanas... │ │ electrónic...│
│ de hablar... │ │              │ │              │
└──────────────┘ └──────────────┘ └──────────────┘
┌──────────────┐ ┌──────────────┐ ┌──────────────┐
│ [icono 32px] │ │ [icono 32px] │ │ [icono 32px] │
│ WhatsApp...  │ │ Mantenimien..│ │ Facturación..│
│              │ │              │ │              │
│ Reservacion.│ │ Plan Cuidado │ │ Paga a 3, 6  │
│ pedidos y... │ │ desde $Y...  │ │ o 12 meses...│
└──────────────┘ └──────────────┘ └──────────────┘
[en hover: bg verde 4 % + icono cambia a verde]

[CTAs terciarios centrados]
Ver cómo lo hacemos →
Calcular mi precio →
```

**Padding vertical**: 96px desktop / 64px mobile.
**Max-width**: 1200px (grilla), 680px (headline).
**Alineación**: centrada.
**Fondo**: `--bg`.

### 13.8 Comparativa

Composición de tabla 2 columnas, full-width.

```
[eyebrow mono verde, izquierda]
POR QUÉ NO SOMOS LA AGENCIA TÍPICA

[H2 Fraunces 56px, izquierda, max-width 18ch]
Lo que te han hecho otras agencias
(y lo que haremos distinto).

[subhead Inter 20px charcoal 70%, izquierda, max-width 56ch]
No decimos nombres. Decimos prácticas. Si alguna te suena, ya sabes
por qué estás leyendo esto.

─ 48px de gap vertical ─

[tabla 2 columnas, full-width dentro de 1200px]
                AGENCIA TÍPICA              NOSOTROS
                (charcoal 50 %)            (verde, bg verde 4 %)
─────────────────────────────────────────────────────────────
✕  No te entrega el código    │   ✓  Te entregamos el código al final
─────────────────────────────────────────────────────────────
✕  Te amarra a retainer anual │   ✓  Contrato mes a mes
─────────────────────────────────────────────────────────────
✕  No sabe qué es un CFDI     │   ✓  Facturación 4.0 lista y deducible
─────────────────────────────────────────────────────────────
[5 filas más...]

[banda inferior centrada, mono 14px]
4.9 ★ en Google · 87 reseñas de dueños reales · Ver todas

[CTAs terciarios]
Ver cómo trabajamos →
Ver precios →
```

**Padding vertical**: 96px desktop / 64px mobile.
**Max-width**: 1200px (tabla), 680px (headline).
**Alineación**: izquierda.
**Fondo**: `--bg`.
**Tabla**: sin bordes externos, hairline-soft entre filas, hover bg charcoal 2 %.

### 13.9 FAQ

Composición de acordeones en columna única centrada.

```
[eyebrow mono verde, centrado]
DUDAS REALES

[H2 Fraunces 56px, centrado]
Lo que te estás preguntando ahora mismo.

─ 48px de gap vertical ─

[ columna centrada, max-width 680px ]

DINERO
┌─────────────────────────────────────────────────┐
│ ¿Puedo deducir el sitio en mi ISR?            + │
└─────────────────────────────────────────────────┘
[al abrir: respuesta Inter 18px charcoal 70%, padding 16px]
┌─────────────────────────────────────────────────┐
│ ¿Puedo pagar a meses sin intereses?          + │
└─────────────────────────────────────────────────┘
[+ 3 preguntas más de DINERO]

CONFIANZA
[4 preguntas]

TÉCNICO
[4 preguntas]

─ 48px de gap vertical ─

[banda inferior centrada]
¿Tu duda no está aquí? Escríbenos por WhatsApp →
```

**Padding vertical**: 96px desktop / 64px mobile.
**Max-width**: 680px (todo el bloque centrado).
**Alineación**: centrada.
**Fondo**: `--bg`.
**Acordeones**: borde hairline inferior entre preguntas, sin borde externo, hover bg charcoal 2 %.

### 13.10 CTA (sección dark)

Composición centrada, fondo charcoal, único bloque dark.

```
[fondo --dark con gradiente sutil a --dark-2, padding vertical 160px desktop]

           [eyebrow mono 14px --accent-bright, centrado]
           EMPEZAR

        [H1 Fraunces 80px --on-dark, centrado, max-width 12ch]
        Tu PyME en internet.
        Esta semana.

      [subhead Inter 20px --on-dark 80 %, centrado, max-width 56ch]
      Escríbenos por WhatsApp o calcula tu precio en 2 minutos.
      Sin call de ventas, sin formulario eterno, sin "te contactamos
      en 24 horas".

      [botón WhatsApp 64px]      [botón calculadora 64px]
      Escríbenos por WhatsApp     Calcula tu precio en 2 min
      (fondo --whatsapp,          (transparent, border
       texto charcoal)             --on-dark 40 %)

        Primera semana sin costo. Si no avanzamos, no pagas.
        (mono 14px --on-dark 60 %)

        Lun a Vie, 9 a 19h · Respondemos WhatsApp en menos de
        15 min · [55 XXXX XXXX]
        (mono 13px --on-dark 50 %)
```

**Padding vertical**: 160px desktop / 96px mobile.
**Max-width**: 680px (todo centrado).
**Alineación**: centrada.
**Fondo**: `--dark` con gradiente sutil a `--dark-2`.
**Borde superior**: hairline 2px `--accent-bright`.
**Sin imagen**. El contraste light→dark es el impacto.

### 13.11 Footer

Composición de 4 columnas + banda inferior.

```
[fondo --bg, borde superior hairline 1px]

[padding 64px desktop / 40px mobile]

[grilla 4 columnas × 1 fila, gap 24px]
Productos         Empresa          Recursos         Contacto
Tienda online     Manifiesto       Calculadora      WhatsApp
Sitio corporativo Método Tracción  Blog PyME        [55 XXXX XXXX]
App de reserv.    Casos            Plantillas gratis hola@agencia.mx
A medida          Empleo           Cómo deducir...  Oficina: [ciudad]

─ 48px de gap vertical ─

[Fraunces 24px charcoal, izquierda]
Hecho en México, para PyMEs mexicanas.

─ 24px de gap vertical ─

[mono 13px charcoal 50 %]
RFC: XXXXXXXXXX  ·  CFDI 4.0  ·  SAT registro XXXXX  ·  PAC partner: XXXXX

─ 16px de gap vertical ─

[Inter 13px charcoal 50 %]
Aviso de privacidad · Términos · Contrato tipo
```

**Padding vertical**: 64px desktop / 40px mobile.
**Max-width**: 1200px (grilla), 680px (tagline).
**Alineación**: grilla izquierda, tagline izquierda, banda inferior izquierda.
**Fondo**: `--bg`.
**Sin logos de partners**, sin awards, sin "Trusted by".

---

## 14. Reglas de accesibilidad (resumen visual)

- **Contraste AA mínimo** en todos los pares texto/fondo:
  - `--ink` sobre `--bg`: 18.7:1 (AAA).
  - `--ink-70` sobre `--bg`: 13.1:1 (AAA).
  - `--ink-50` sobre `--bg`: 9.4:1 (AAA).
  - `--accent` sobre `--bg`: 5.6:1 (AA).
  - `--on-dark` sobre `--dark`: 17.8:1 (AAA).
  - `--on-dark-60` sobre `--dark`: 10.7:1 (AAA).
  - `--ink` sobre `--whatsapp`: 5.9:1 (AA).
- **Focus visible**: outline 2px `--accent` offset 2px en todos los elementos navegables por teclado. Nunca `outline: none`.
- **Alt en todas las fotos** de dueños con nombre + negocio + ubicación (ver `copywriting.md` anexo).
- **ARIA labels** en accordions, calculadora, floating button, filtros de Portafolio.
- **`prefers-reduced-motion`**: sin fade-up, sin stagger, sin hovers animados, sin draw de timeline. Solo fade-in 200ms.
- **`prefers-color-scheme: dark`**: no se soporta. La página es light por diseño (con una sección dark intencional). No hay dark mode automático.
- **Tamaño mínimo de texto**: 13px (mono captions). Nada por debajo.

---

## 15. Reglas de performance visual

- **Fuentes**: Fraunces variable (un archivo), Inter variable (un archivo), JetBrains Mono variable (un archivo). Total: 3 archivos de fuente. `font-display: swap` en las tres. Preload solo de Fraunces (es la del LCP).
- **Imágenes**: AVIF con fallback WebP. `srcset` responsive. `loading="lazy"` excepto la foto LCP del hero (si la hay). `width` y `height` explícitos para evitar CLS.
- **Iconos**: SVG inline (sin sprite externo, sin icon font). Cada icono es <500 bytes.
- **Animaciones**: CSS + IntersectionObserver. Sin GSAP a menos que la calculadora o el timeline lo requieran. Sin Lottie.
- **Sin autoplay de video**. Sin WebGL. Sin canvas.
- **LCP target**: <2s en 4G. El LCP es el H1 del hero (tipográfico, no imagen).

---

## 16. Anti-patrones visuales (lo que NO se hace)

Para proteger la diferenciación, el diseño **no** contendrá:

- **Hero dark con gradiente blobs** (cliché WebFX, Big Drop, Maxburst).
- **100 % sans-serif geométrica** en headlines (cliché de las 46 agencias). La display serif es innegociable.
- **Azul/teal/púrpura como acento** (cliché WebFX, Thrive, OuterBox, HigherVisibility, SmartSites). Verde profundo o nada.
- **Carrusel infinito de logos en gris** (lo hacen las 46). Grilla de PyMEs con foto y métrica o nada.
- **Stats gigantes animadas** ("$10B revenue", "750+ experts"). Máximo 3 stats PyME, estáticos.
- **Badges Google Premier, AWS, Microsoft, Clutch, Inc. 5000, Awwwards, Webby**. Irrelevantes para PyME.
- **Logos Fortune 500**. PyMEs locales o nada.
- **Flat-people-illustrations** (cliché ThemeForest).
- **Ilustraciones 3D abstractas** (cliché Linear/Vercel copiado mal).
- **Iconos Lucide, Heroicons, Phosphor, Material Icons**. Set propio line-art o nada.
- **Mockups 3D de celular con rotación Apple-style**. Screenshots reales o nada.
- **Sombras hardcoded en cards estáticas**. Sombras solo en hover.
- **Border-radius 16px+** (cliché "rounded" SaaS). 12px en cards, 999px en botones.
- **Dark mode por defecto** (cliché Vercel/Linear). La página es light con una sola sección dark intencional.
- **Carrusel de testimoniales autoplay**. Grilla estática o nada.
- **"Trusted by"** en footer. Ya está en Social Proof.
- **Awards** en footer. Irrelevantes para PyME.
- **Video autoplay con sonido** en hero.
- **Parallax** excesivo.
- **Skeleton loaders** innecesarios.
- **Gradientes saturados** o arcoíris.
- **Cursor custom** (cliché de agencia "creativa").
- **Bordes dashed, dotted, gradient borders**.
- **Sombras internas (inset)** en inputs.
- **Scale en botones** al hover. El feedback viene del color/fondo.
- **Bounce/elastic** en entradas de sección.
- **Letra capital** en párrafos (cliché editorial barato).

---

**Fin del documento de diseño.** No contiene código. Define con detalle suficiente para que otro diseñador reproduzca la página exactamente: paleta, tipografía, espaciados, grid, cards, botones, iconografía, animaciones, sombras, bordes, gradientes, microinteracciones, composición visual por sección, accesibilidad, performance y anti-patrones. Cada decisión está anclada a `copywriting.md` (textos), `arquitectura-sitio.md` (estructura) y `maestro.md` (decisiones estratégicas).
