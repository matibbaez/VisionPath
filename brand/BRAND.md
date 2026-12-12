# VisionPath — Guía de marca para Instagram (@wearevisionpath)

Fuente: `public/VisionPath.png`, `public/logoVP.png` y `src/styles/global.css`.
Instagram es la versión editorial de la marca: papel crema, títulos grandes en serif con una palabra en itálica naranja, mucho aire. Tiene que sentirse como una página de revista, no como un documento corporativo. Cero emojis.

## Paleta

| Token | Hex | Uso |
|---|---|---|
| `--crema` | `#F5F3EE` | Fondo plano de todas las placas (sin degradés) |
| `--tinta` | `#1A1A1A` | Títulos y texto principal |
| `--naranja` | `#F24E1E` | Único acento: la palabra en itálica del título. Vibrante, nunca apagado |
| `--tinta-suave` | `#5C5A55` | Texto secundario, contador, firma |

Gradiente del logo (solo en el isotipo): `#FF3B30` → `#FF8F4F`.
Regla: el naranja aparece en **un solo lugar por placa** (la itálica del título), además del logo. Sin degradés en fondos ni texto.

## Tipografía

- **Títulos:** `Instrument Serif` (Google Fonts), peso 400. `letter-spacing: -0.03em`, `line-height: 1.02`. Fallback: `Playfair Display` con los mismos valores.
- **Énfasis:** una palabra o frase corta en *itálica* de Instrument Serif, color `#F24E1E`.
- **Cuerpo, contador y firma:** `Inter`, limpia y compacta. Cuerpo 500 a 40 px, interlineado 1.3, `letter-spacing: -0.01em`. Contador y firma 400–500, 20–22 px.
- Tamaños en 1080 px de ancho: título de portada 132–150 px; título interno 96–110 px; cuerpo 38–42 px.
- Nunca negrita pesada, nunca más de dos familias.

## Composición

- Mucho espacio en blanco: bloque central con márgenes laterales de **96 px** y al menos un tercio de la placa vacío.
- Elementos fijos, y nada más:
  1. Logo (solo el ícono, 56 px) arriba a la izquierda, sin texto al lado.
  2. Contador `01/03` arriba a la derecha, en Inter chica y gris. **Solo en carruseles**; en placa única no va.
  3. Bloque central: título + una línea de apoyo (o lista corta).
  4. `@wearevisionpath` centrado abajo, en chico.
- **Sin líneas horizontales divisoras**, sin filetes, sin cajas, sin metadata extra (nada de URL, "seguí →" ni etiquetas de rubro).
- Las listas se separan con espacio, no con líneas.
- Formatos: feed `1080×1350` (4:5), stories `1080×1920` (9:16, con 250 px libres arriba y abajo).

## Textura

Grano de papel sutil con SVG `feTurbulence` (baseFrequency 0.8, 2 octavas) a **3–4 % de opacidad**, `mix-blend-mode: multiply`. Sin viñeta ni degradés grises en los bordes: el fondo es crema plano con grano.

## Logo

Solo el ícono, en **wireframe** (contorno fino sin relleno), SVG con viewBox `0 0 1092 1092`. Fuente única: `brand/isotipo.svg`.

- Cuadrado trasero: `M200,755 V58 H880 V725 H200` y hoja delantera: `M200,58 L693,325 V1020 L200,755`, ambos con `fill="none"`, trazo de 14 u, `stroke-linejoin="round"` y `stroke-linecap="round"`.
- Trazo en degradé `#FF3B30 → #FF8F4F` (blanco o `#050505` en las variantes lisas).
- Las plantillas ya publicadas (`excel-*`, `sistemas-01`, `reclamaya-*`) conservan el isotipo relleno anterior. **Las placas nuevas usan el wireframe.**
- Sin fondo blanco ni filete. Nunca acompañado del texto "VISIONPATH" en las placas.
- La versión rellena (web: `public/logoVP.png`) está en `brand/assets/isotipo-relleno.svg`.

## Voz

- Español rioplatense directo: voseo (`tenés`, `mirá`, `escribinos`), frases cortas, concretas, con datos del oficio.
- Hablamos de estudios jurídicos, pymes y procesos reales. Ejemplos antes que adjetivos.
- Prohibido: emojis, exclamaciones, "revolucionamos", "llevamos tu negocio al siguiente nivel", "en el mundo actual", "soluciones innovadoras", "potenciá", tríadas vacías, hashtags dentro de las placas.
- Caption: primera línea que funcione sola, párrafos cortos, cierre con una acción concreta, 3 a 5 hashtags sobrios al final.

## Archivos

- `brand/templates/` — HTML/CSS fuente (`base.css` común).
- `brand/exports/` — PNG finales y captions (ignorado por git).
