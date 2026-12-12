# VisionPath — Brand kit reutilizable

Resumen exacto de lo que usa VisionPath hoy, para copiarlo a otros proyectos. Todo sale de este repo:
`src/styles/global.css` (web), `brand/templates/base.css` (Instagram) y `brand/BRAND.md` (guía editorial completa).
Archivos listos para copiar: [`isotipo.svg`](isotipo.svg) y [`tokens.css`](tokens.css).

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
Degradé solo para el logo: `#FF3B30` → `#FF8F4F`.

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

Solo el ícono, `viewBox="0 0 1092 1092"`, sin fondo ni filete. Archivo: [`isotipo.svg`](isotipo.svg).

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1092 1092" role="img" aria-label="VisionPath">
  <defs>
    <linearGradient id="vp-a" x1="0" x2="1">
      <stop offset="0" stop-color="#FF3B30"/><stop offset="1" stop-color="#FF8F4F"/>
    </linearGradient>
    <linearGradient id="vp-b" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#FF8F4F"/><stop offset="1" stop-color="#FF3B30"/>
    </linearGradient>
  </defs>
  <polygon points="200,58 880,58 880,725 693,725 693,325" fill="url(#vp-a)"/>
  <polygon points="200,58 693,325 693,1020 200,755" fill="url(#vp-b)"/>
</svg>
```

- Plano trasero: gradiente horizontal `#FF3B30 → #FF8F4F`. Plano frontal: gradiente vertical `#FF8F4F → #FF3B30`.
- En instagram va solo el ícono (56 px), nunca con el texto "VISIONPATH".
- En la web el logo es `public/logoVP.png` junto al texto `Vision` + `Path.` (con "Path" en `#FF5500`).
- Si ponés dos isotipos en una misma página, cambiá los `id` de los gradientes para que no choquen.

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
