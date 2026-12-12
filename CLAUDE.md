# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Comandos

No hay linter, formatter ni tests configurados. Lo único que valida el código es el build.

```powershell
npm install
npm run dev        # http://localhost:4321
npm run build      # genera dist/ (21 páginas + sitemap-index.xml)
npm run preview    # sirve dist/
npx astro check    # type-check (requiere @astrojs/check, no está instalado)
```

## Stack y deploy

Sitio estático de marketing de VisionPath (estudio de producto digital). Astro 5 + Tailwind CSS 4 (vía `@tailwindcss/vite`, sin `tailwind.config`; el tema vive en `src/styles/global.css`). Se despliega en Vercel (`vercel.json` redirige `/` → `/es`). Dominio: `https://wearevisionpath.com` (`astro.config.mjs`).

## Arquitectura

- **i18n manual `es`/`en`, con prefijo siempre** (`prefixDefaultLocale: true`). Hay dos fuentes de texto distintas, y conviene saber cuál usar:
  - `src/i18n/ui.ts` + `useTranslations()` / `getLangFromUrl()` en `src/utils/i18n.ts`: solo claves de UI compartidas (navbar, etc.). El idioma se deduce del primer segmento del pathname.
  - Muchos componentes (`Contact`, `links.astro`, etc.) traen su propio objeto `content = { es, en }` inline.
  - Cualquier texto nuevo debe existir en ambos idiomas.
- **Páginas**: `src/pages/{es,en}/index.astro` son dos copias casi idénticas que componen las secciones (Hero → Services → Workflow → TechStack → Projects → ClientLogos → Concepts → Contact → Footer). Cambiar el orden o agregar una sección implica editar **ambas**. `Trust` y `Templates` existen pero están desactivados/comentados. `src/pages/index.astro` es solo un redirect a `/es/`.
- **Rutas dinámicas** `src/pages/[lang]/`: `case/[id].astro` (un estudio de caso por entrada de `projectsData`) y `links.astro` (landing tipo link-in-bio). Ambas generan `es` y `en` en `getStaticPaths`.
- **Datos de proyectos**: `src/data/projects.ts` alimenta `Projects.astro` y las páginas de caso. Las imágenes se referencian por nombre de archivo en `public/`; el campo `link` apunta a `/${lang}/case/<id>`.
- **Legales**: Markdown en `src/pages/{es,en}/legal/*.md` renderizados con `LegalLayout.astro` (usa `frontmatter.title` y `frontmatter.date`). Los slugs difieren por idioma (`privacidad`/`terminos` vs `privacy`/`terms`).
- **Layout** (`src/layouts/Layout.astro`): único punto de `<head>`/SEO, `ClientRouter` (View Transitions), scroll suave con Lenis (cargado por CDN, solo ≥1024px) y `CookieBanner`.
- **Analytics**: `@vercel/analytics` se inyecta solo si el usuario aceptó el banner (`localStorage.visionpath_consent`).
- **Formulario de contacto**: POST por `fetch` a Formspree (`Contact.astro`), sin backend propio.

## Navegación con ClientRouter

Como el sitio usa View Transitions, los `<script>` de componentes **no se reejecutan** en cada navegación. Lo que necesite correr en cada página debe engancharse a `astro:page-load` (ver `Navbar.astro` y `Workflow.astro`) y limpiar sus listeners/observers previos. Un `<script>` suelto con `getElementById` en el top-level solo corre la primera vez. Patrón vigente: función `init` idempotente (flag `data-*` en el nodo, `disconnect()` de observers previos) registrada solo con `document.addEventListener('astro:page-load', init)`, que también se dispara en la carga inicial. Los `<script is:inline>` del `<body>` **sí** se reejecutan en cada navegación: guardá el estado en `window` (ver `window.__vp` en `Layout.astro`, `__vpNavbarBound` en `Navbar.astro`) para no duplicar listeners ni redeclarar `let/const` globales. El efecto magnético de botones está en `src/utils/magnetic.ts`.

## SEO e imágenes

`Layout.astro` recibe `title`, `description` y `noindex` opcionales; genera `canonical` y `hreflang` (es/en/x-default) a partir del pathname, mapeando los slugs legales (`privacidad`↔`privacy`, `terminos`↔`terms`). El 404 usa `noindex` y resuelve su idioma en el cliente. Las imágenes de `public/` están en WebP (máx. 1920 px); `og-image.png`, `logoVP.png` y `favi.png` quedan en PNG a propósito (redes sociales y favicon). La textura de ruido es la clase local `.bg-noise` de `global.css`. `Trust` y `Templates` existen pero no están montadas en ninguna página.

## Marca

La referencia visual y de voz está en `brand/BRAND.md` (paleta crema/tinta/naranja `#F24E1E`, Instrument Serif + Inter, voseo rioplatense, sin emojis). Ojo: ese documento define la marca para **Instagram** (`brand/templates/`, `brand/exports/` ignorado por git); la web en sí es oscura (`bg-black`, acento `--color-primary` naranja, Inter). Para reutilizar la marca en otros proyectos están `brand/brand-kit.md` (paleta, tipografías, textura y voz), `brand/isotipo.svg` y `brand/tokens.css`. Mantené el naranja y el tono de voz de `BRAND.md` al escribir copy, y no mezcles el estilo editorial crema en la web sin que lo pidan.
