# VisionPath — Brand kit reutilizable

Resumen exacto de lo que usa VisionPath hoy, para copiarlo a otros proyectos. Todo sale de este repo:
`src/styles/global.css` (web), `brand/templates/base.css` (Instagram) y `brand/BRAND.md` (guía editorial completa).
Archivos listos para copiar: [`isotipo.svg`](isotipo.svg), [`tokens.css`](tokens.css) y las variantes en [`assets/`](assets/) (foto de perfil, tarjetas, lockup horizontal).

La marca tiene **dos registros**. No los mezcles.

| | Web (sitio) | Instagram (@wearevisionpath) |
|---|---|---|
| Fondo | Oscuro, `#050505` | Crema plano, `#F5F3EE` |
| Acento | `#FF5500` (muchos usos) | `#F24E1E` (un solo lugar por placa) |
| Títulos | Inter, bold/black, mayúsculas en el Hero | Instrument Serif 400 + una palabra en itálica naranja |
| Sensación | Futurista, industrial, "Astro Dark" | Página de revista, mucho aire |

## Paleta

### Web
| Token | Hex | Uso |
|---|---|---|
| `background` | `#050505` | Fondo general |
| `surface` | `#121212` | Tarjetas |
| (panel) | `#0A0A0A` | Paneles y cards (`bg-[#0A0A0A]`) |
| `primary` | `#FF5500` | Vision Orange, acento principal |
| `secondary` | `#FF8800` | Ámbar, detalles |
| `accent` | `#E5E5E5` | Texto de lectura |
| `muted` | `#737373` | Texto secundario |

Selección de texto: fondo `#FF5500`, texto blanco.

Título "metal fundido" (`.text-glow-pop`), degradé vertical sobre texto con `background-clip: text`:
`linear-gradient(180deg, #FFFFFF 10%, #FFDAB9 45%, #FF5500 55%, #BF2800 90%)` más `filter: drop-shadow(0 2px 0 rgba(0,0,0,1))`.

Glow del Hero: `radial-gradient(ellipse at center, rgba(255,85,0,0.20) 0%, rgba(0,0,0,0) 70%)`.
Sombra de acento: `box-shadow: 0 0 20px rgba(255, 85, 0, 0.3)`.

### Instagram
| Token | Hex | Uso |
|---|---|---|
| `--crema` | `#F5F3EE` | Fondo plano de todas las placas (sin degradés) |
| `--tinta` | `#1A1A1A` | Títulos y texto principal |
| `--naranja` | `#F24E1E` | Único acento: la palabra en itálica del título. Vibrante, nunca apagado |
| `--tinta-suave` | `#5C5A55` | Texto secundario, contador, firma |

El naranja aparece en **un solo lugar por placa** (la itálica), además del logo. Sin degradés en fondos ni texto.

### Isotipo
Degradé solo para el logo (como trazo): `#FF3B30` → `#FF8F4F`.

## Tipografía

### Web
- **Inter** (`--font-sans`, fallback `ui-sans-serif, system-ui, sans-serif`). Se carga con `Inter:wght@300;400;600;700;900` (700 y 900 para `font-bold` y `font-black`).
- Títulos grandes: `font-black`, `tracking-tighter`, `leading-[0.9]`, mayúsculas en el Hero. Etiquetas de sección: monoespaciada, mayúsculas, `tracking-widest`, con prefijo `///`.

### Instagram
- **Títulos:** Instrument Serif 400, `letter-spacing: -0.03em`, `line-height: 1.02`, `word-spacing: .1em`. Fallback Playfair Display con los mismos valores.
- **Énfasis:** una palabra o frase corta en *itálica* de Instrument Serif, color `#F24E1E`.
- **Cuerpo, contador y firma:** Inter. Cuerpo 500 a 40 px, interlineado 1.3, `letter-spacing: -0.01em`. Contador y firma 400–500, 20–22 px.
- Tamaños sobre 1080 px de ancho: portada 132–150 px, título interno 96–110 px, cuerpo 38–42 px.
- Nunca negrita pesada, nunca más de dos familias.
- Google Fonts: `family=Instrument+Serif:ital@0;1&family=Inter:wght@400;500`.

## Isotipo (SVG)

Solo el ícono en **wireframe** (contorno fino, `fill="none"`, sin relleno), `viewBox="0 0 1092 1092"`, fondo transparente. Archivo: [`isotipo.svg`](isotipo.svg).

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1092 1092" role="img" aria-label="VisionPath">
  <defs><linearGradient id="vp-g" gradientUnits="userSpaceOnUse" x1="200" y1="58" x2="880" y2="1020"><stop offset="0" stop-color="#FF3B30"/><stop offset="1" stop-color="#FF8F4F"/></linearGradient></defs>
  <g fill="none" stroke="url(#vp-g)" stroke-width="14" stroke-linejoin="miter" stroke-miterlimit="10"><path d="M200,755 V58 H880 V725 H200" stroke-linecap="square"/><path d="M200,58 L693,325 V1020 L200,755" stroke-linecap="butt"/></g>
</svg>
```

- Geometría: cuadrado trasero (`200,58 → 880,725`) y hoja delantera (paralelogramo `200,58 · 693,325 · 693,1020 · 200,755`). La hoja es transparente y deja ver la arista inferior del cuadrado. Trazo uniforme de 14 u, uniones y puntas redondeadas (`stroke-linejoin="round"`, `stroke-linecap="round"`, sin picos), un solo degradé de trazo `#FF3B30 → #FF8F4F`.
- En instagram va solo el ícono (56 px), nunca con el texto "VISIONPATH".
- En la web el logo es `public/logoVP.png` junto al texto `Vision` + `Path.` (con "Path" en `#FF5500`).
- Si ponés dos isotipos en una misma página, cambiá los `id` de los gradientes para que no choquen.

### Activos derivados (`brand/assets/`)

Todos salen de `isotipo.svg` (misma geometría wireframe).

| Archivo | Qué es |
|---|---|
| [`assets/isotipo-circular.svg`](assets/isotipo-circular.svg) / [`.png`](assets/isotipo-circular.png) | Foto de perfil de Instagram, 1080x1080. Círculo `#FF3B30 → #FF6A00` con el isotipo wireframe en blanco centrado. El PNG tiene el círculo a sangre y esquinas transparentes. |
| [`assets/isotipo-relleno.svg`](assets/isotipo-relleno.svg) | Versión rellena con degradé (plano trasero horizontal, hoja delantera vertical). Es la fuente de `public/logoVP.png` (1024x1024, transparente), que también sirve de favicon. |
| [`assets/isotipo-naranja.svg`](assets/isotipo-naranja.svg) | Isotipo con el trazo en degradé de marca, fondo transparente. |
| [`assets/isotipo-claro.svg`](assets/isotipo-claro.svg) | Isotipo con trazo blanco, fondo transparente. Para fondos oscuros. |
| [`assets/isotipo-oscuro.svg`](assets/isotipo-oscuro.svg) | Isotipo con trazo `#050505`, fondo transparente. Para fondos claros. |
| [`assets/isotipo-tarjeta-clara.svg`](assets/isotipo-tarjeta-clara.svg) | Tarjeta cuadrada redondeada crema `#F5F3EE` con el isotipo naranja. |
| [`assets/isotipo-tarjeta-oscura.svg`](assets/isotipo-tarjeta-oscura.svg) | Tarjeta cuadrada redondeada `#050505` con el isotipo naranja. |
| [`assets/logo-horizontal.svg`](assets/logo-horizontal.svg) | Lockup para fondos claros: isotipo + `Vision` (tinta) `Path` (`#FF5500`) + `SISTEMAS A MEDIDA • DESARROLLO WEB`. |
| [`assets/logo-horizontal-claro.svg`](assets/logo-horizontal-claro.svg) | Mismo lockup para fondos oscuros (texto blanco). |

- Los círculos y tarjetas escalan el isotipo (0.58–0.6) y mantienen el grosor proporcional. En el lockup el trazo sube a 22 u para que se lea a tamaño chico.
- El texto de los lockups es `<text>` con `font-family="Inter"` (700 y 600), no está convertido a curvas: hace falta Inter instalada o cargada para que se vea igual. Para imprenta o envío a terceros, exportá a curvas desde Figma/Illustrator.

## Textura
Grano de papel con SVG `feTurbulence` (`type="fractalNoise"`, `baseFrequency 0.8`, `numOctaves 2`, `seed 7` en las plantillas), a **3–4 % de opacidad**, `mix-blend-mode: multiply` en Instagram.
En la web: clase `.bg-noise` (data-URI en `global.css`), opacidad 4–5 %, `mix-blend-mode: overlay`.

## Composición (Instagram)
- Feed `1080×1350` (4:5); stories `1080×1920` con 250 px libres arriba y abajo.
- Márgenes laterales de 96 px, al menos un tercio de la placa vacío.
- Elementos fijos: logo (56 px) arriba a la izquierda, contador `01/03` arriba a la derecha (solo en carruseles), bloque central (título + una línea de apoyo o lista corta), `@wearevisionpath` centrado abajo.
- Sin líneas divisoras, filetes, cajas ni metadata extra. Las listas se separan con espacio.

## Voz
- Español rioplatense directo: voseo (`tenés`, `mirá`, `escribinos`), frases cortas y concretas, con datos del oficio.
- Hablamos de estudios jurídicos, pymes y procesos reales. Ejemplos antes que adjetivos.
- Prohibido: emojis, exclamaciones, "revolucionamos", "llevamos tu negocio al siguiente nivel", "en el mundo actual", "soluciones innovadoras", "potenciá", tríadas vacías, hashtags dentro de las placas.
- Caption: primera línea que funcione sola, párrafos cortos, cierre con una acción concreta, 3 a 5 hashtags sobrios al final.

La guía completa vive en [`BRAND.md`](BRAND.md); las plantillas de Instagram están en `templates/`.
