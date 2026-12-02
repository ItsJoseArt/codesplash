# CodeSplash --- Arquitectura Técnica del Sistema

**Nombre del proyecto:** CodeSplash
**Versión del documento:** 1.3
**Estado:** Implementada (Fase 5 completada)
**Basado en:** `PROJECT.md` (v2.0), `REQUERIMIENTOS.md` (v1.0) y `GUIA_MAESTRA.md` (v2.0)

---

## 1. Visión general de la arquitectura

CodeSplash adopta una **arquitectura híbrida modular basada en Islas (Islands Architecture)** utilizando **Astro** como framework principal, **React** para los módulos interactivos y **Tailwind CSS** para el sistema de diseño.

Esta arquitectura responde a dos necesidades críticas del proyecto:
1. **Máximo rendimiento y SEO en el Tech Blog:** Las páginas editoriales, categorías y vistas informativas se generan como HTML estático puro (SSG) en tiempo de compilación, eliminando JavaScript innecesario.
2. **Interactividad rica y escalable en la Suite de Herramientas:** Cada herramienta digital funciona como una aplicación React autocontenida e independiente, cargada únicamente en su ruta específica y ejecutada 100 % en el navegador durante el MVP.

---

## 2. Stack tecnológico oficial (MVP)

| Capa | Tecnología | Justificación técnica |
| :--- | :--- | :--- |
| **Framework Core** | Astro 7 (`output: "static"`) | Generación estática ultrarrápida, Content Collections tipadas y soporte nativo para islas React. |
| **Interactividad (UI Tools)** | React 19 + TypeScript (estricto) | Gestión de estado complejo en tiempo real (validación JSON, sliders de compresión de imagen, generador criptográfico) con tipado estricto. |
| **Estilos** | Tailwind CSS v4 (`@tailwindcss/vite`) | Tokens del tema declarados en CSS con `@theme`; consistencia visual y CSS mínimo en producción. |
| **Contenido Editorial** | Markdown / MDX (`@astrojs/mdx`) + Content Collections | Validación automática de metadatos (frontmatter) mediante esquemas Zod y soporte para componentes dentro de artículos. |
| **Buscador** | Índice JSON estático en compilación + isla React | Búsqueda unificada instantánea (artículos + herramientas) sin costos de API externas ni latencia de red. |
| **Tipografía** | `@fontsource-variable` (Inter, Space Grotesk, JetBrains Mono) | Fuentes autoalojadas: sin peticiones a terceros y sin saltos de diseño. |
| **Gestor de paquetes** | pnpm | Obligatorio (ver `CLAUDE.md`). Nunca `npm` ni `npx`. |
| **Control de Versiones** | Git + GitHub | Flujo de ramas ordenado y despliegue continuo. |
| **Hosting y CI/CD** | Netlify | Despliegue automático desde GitHub, CDN global, HTTPS gratuito y soporte nativo para formularios estáticos (Netlify Forms). |

---

## 3. Estructura de directorios (implementada)

*(Estructura real del repositorio tras la Fase 8. Cualquier cambio estructural debe reflejarse aquí).*

```text
CodeSplash/
├── Documentacion/                 # Documentación maestra y especificaciones aprobadas
├── .env.example                   # Variables de entorno opcionales (URL, analítica, Search Console)
├── CLAUDE.md                      # Reglas de desarrollo para Claude Code
├── public/                        # Activos estáticos servidos tal cual
│   ├── favicon.svg / favicon.ico
│   └── images/
│       └── og-default.png         # Imagen Open Graph por defecto (se genera con `pnpm run og:generate`)
├── scripts/
│   └── generate-og-image.mjs      # Genera og-default.png desde un SVG con los tokens Cyber-Aqua
├── src/
│   ├── content.config.ts          # Esquemas Zod de las colecciones (ubicación oficial desde Astro 5)
│   ├── components/
│   │   ├── layout/                # Navbar (menú móvil sin JS + atajo Ctrl/⌘ K) y Footer
│   │   ├── ui/                    # Primitivos: Icon, Badge, ButtonLink, PageHeader, EmptyState, MascotSlot
│   │   ├── editorial/             # ArticleCard, ArticleGrid, CategoryNav, Pagination, TableOfContents, SeriesNav
│   │   ├── tools/                 # ToolCard, PrivacyBadge y ToolMount (asocia cada slug con su isla)
│   │   ├── search/                # SiteSearch.tsx — isla React del buscador
│   │   └── seo/                   # SeoHead (metadatos), JsonLd (datos estructurados) y Analytics
│   ├── content/                   # Archivos Markdown / MDX (la configuración vive en src/content.config.ts)
│   │   ├── articulos/             # Artículos independientes (análisis, comparativas, consejos)
│   │   └── guias/                 # Lecciones de rutas y cursos (usan series + seriesOrder)
│   ├── data/                      # Catálogos estáticos tipados
│   │   ├── site.ts                # Nombre, lema, descripción e idioma del sitio
│   │   ├── navigation.ts          # Enlaces del Navbar y del Footer
│   │   ├── categories.ts          # Las 4 categorías oficiales del blog
│   │   ├── analytics.ts           # Analítica sin cookies configurada por variables de entorno
│   │   └── tools.ts               # Registro maestro de herramientas y familias (RNF-07)
│   ├── layouts/
│   │   ├── BaseLayout.astro       # HTML global, SeoHead, analítica, precarga de fuentes, "Saltar al contenido"
│   │   ├── ArticleLayout.astro    # Lectura editorial: autor, TOC, serie, JSON-LD TechArticle + migas, relacionados
│   │   └── ToolLayout.astro       # Herramienta: aviso de privacidad, área de trabajo, guía de uso, JSON-LD
│   ├── lib/                       # Utilidades puras de TypeScript
│   │   ├── content.ts             # Consultas del blog (une articulos + guias, borradores, series, relacionados)
│   │   ├── format.ts              # Fechas en español y tiempo de lectura
│   │   ├── icons.ts               # Trazos SVG de la iconografía
│   │   ├── search.ts              # Normalización y puntuación del buscador (compartida por endpoint e isla)
│   │   └── structured-data.ts     # Constructores Schema.org (WebSite, Organization, TechArticle, WebApplication, BreadcrumbList)
│   ├── pages/
│   │   ├── index.astro            # Inicio híbrido (hero, herramientas, artículos, categorías)
│   │   ├── blog/
│   │   │   ├── index.astro        # Índice general del blog
│   │   │   ├── [category]/
│   │   │   │   └── [...page].astro # Listado paginado por categoría (9 por página)
│   │   │   └── [slug].astro       # Vista individual de artículo o lección
│   │   ├── herramientas/
│   │   │   ├── index.astro        # Directorio por familias + "Próximamente"
│   │   │   └── [slug].astro       # Monta cada herramienta del registro
│   │   ├── buscar.astro           # Buscador unificado (isla SiteSearch)
│   │   ├── search-index.json.ts   # Índice estático del buscador generado en compilación
│   │   ├── rss.xml.ts             # Feed RSS del blog
│   │   ├── robots.txt.ts          # robots.txt con la URL real (bloquea los deploy previews)
│   │   ├── sobre-nosotros.astro
│   │   ├── contacto.astro         # Formulario Netlify Forms (con honeypot)
│   │   ├── contacto/gracias.astro # Confirmación de envío (noindex)
│   │   ├── privacidad.astro       # Política de privacidad y aviso legal
│   │   └── 404.astro
│   ├── styles/
│   │   └── global.css             # Tailwind v4, tokens Cyber-Aqua, estilos base y .prose-cs
│   └── tools/                     # Un módulo por herramienta: lógica pura (.ts) + isla React (.tsx)
│       ├── shared/                # Piezas comunes: useCopyToClipboard.ts, download.ts
│       ├── generador-contrasenas/ # generator.ts + PasswordGenerator.tsx (disponible)
│       ├── formateador-json/      # json-tools.ts + JsonFormatter.tsx (disponible)
│       └── compresor-imagenes/    # image-tools.ts + image-processing.ts + ImageCompressor.tsx (disponible)
├── astro.config.mjs               # URL del sitio, barra final, integraciones, variables (astro:env) y Tailwind
├── tsconfig.json                  # Extiende astro/tsconfigs/strict
└── package.json
```

> **Nota:** No existe `tailwind.config.mjs`. Con Tailwind CSS v4 la configuración del tema se declara en CSS mediante `@theme` dentro de `src/styles/global.css`.

### 3.1 Utilidades de Tailwind disponibles

Los tokens de `DISEÑO_SISTEMA.md` se exponen como clases de Tailwind:

| Grupo | Clases |
| :--- | :--- |
| Fondos | `bg-canvas`, `bg-surface`, `bg-surface-elevated`, `bg-glass` |
| Marca | `bg-brand`, `bg-brand-hover`, `bg-brand-muted`, `text-brand`, `bg-brand-secondary` |
| Texto | `text-primary`, `text-secondary`, `text-muted`, `text-on-brand` |
| Bordes | `border-subtle`, `border-active` |
| Estados | `success`, `warning`, `error`, `info` (con cualquier prefijo: `text-`, `bg-`, `border-`) |
| Tipografía | `font-display`, `font-sans`, `font-mono` |
| Movimiento | `ease-splash` |

> El fondo principal es `bg-canvas` (no `bg-base`) para no chocar con la utilidad de tamaño `text-base` de Tailwind.

---

## 4. Decisiones técnicas implementadas (Fases 5 a 8)

### 4.1 Contenido editorial
- **Dos colecciones, un solo blog:** `articulos` y `guias` comparten el mismo esquema y se publican juntas en `/blog/<slug>/`. `src/lib/content.ts` las une y las ordena por fecha.
- **Slug = nombre del archivo** (sin carpetas). Debe ser único entre ambas colecciones y no puede coincidir con una categoría (`programacion`, `informatica`, `software`, `moviles`). Si ocurre, la compilación falla con un mensaje claro.
- **Borradores:** con `draft: true` el artículo se ve en `pnpm run dev` (con la etiqueta "Borrador") y nunca se publica en producción.
- **Validaciones del esquema:** `heroImageAlt` es obligatorio si hay `heroImage`; `series` y `seriesOrder` van juntos; `updatedDate` no puede ser anterior a `pubDate`.
- **Plantilla:** `src/content/articulos/plantilla-de-articulo.md` (borrador) documenta el frontmatter y la estructura de `PLAN_EDITORIAL.md` §4.
- **Imágenes editoriales:** se guardan en `src/assets/blog/` y se referencian con ruta relativa en `heroImage` para que Astro las optimice.

### 4.2 Herramientas
- Cada herramienta se registra en `src/data/tools.ts` con un `status`:
  - `in-development`: la página existe con estado "En construcción", lleva `noindex` y queda fuera del sitemap.
  - `available`: se indexa, entra en el sitemap y añade JSON-LD `WebApplication`.
- **Patrón de módulo:** cada herramienta vive en `src/tools/<slug>/`, con la lógica pura separada de la interfaz (`*.ts` sin React ni DOM, fácil de probar) y una isla `*.tsx`.
- **Montaje:** `src/components/tools/ToolMount.astro` asocia cada slug con su isla (`client:visible`). Para añadir una herramienta se importa su componente allí y se cambia su `status` a `available` en `tools.ts`.
- **Privacidad:** los resultados sensibles (como las contraseñas) se generan solo en el cliente, nunca durante la compilación, para que no queden en el HTML.
- **Piezas compartidas:** `src/tools/shared/` reúne la lógica común de las islas (copiar con confirmación de 2 s, descargar archivos generados en el navegador).
- **Formateador JSON sin `JSON.parse`:** usa un analizador propio (`json-tools.ts`) que conserva el texto original de cada valor y reorganiza los tokens. Así no se pierde precisión en números grandes (por ejemplo, IDs mayores que 2^53) y los errores salen en español con línea y columna exactas en cualquier navegador. Está probado frente a `JSON.parse` con miles de entradas mutadas al azar.
- **Compresor de imágenes:**
  - El formato se detecta por la firma del archivo (primeros bytes), no por la extensión. HEIC, AVIF y GIF reciben mensajes específicos.
  - Procesa con canvas (`OffscreenCanvas` si está disponible) y aplica la orientación EXIF al decodificar. Reduce por mitades para que no queden bordes dentados.
  - Las dimensiones se limitan a 16 384 px por lado y unos 16,7 millones de píxeles (el límite de Safari en iOS).
  - Rellena de blanco la transparencia al convertir a JPG. Detecta cuándo el navegador no sabe codificar WebP y avisa.
  - Recodificar elimina los metadatos EXIF/GPS (ventaja de privacidad que se muestra en la interfaz). La lógica pura (`image-tools.ts`) está separada del trabajo con canvas (`image-processing.ts`).

### 4.3 Buscador
- `search-index.json` se genera en compilación con las herramientas y los artículos publicados.
- La isla `SiteSearch` (React, `client:load` porque es el propósito único de la página y está en el primer pantallazo) descarga el índice una vez y filtra en memoria, sin tildes ni distinción de mayúsculas. La consulta se sincroniza con `?q=`.
- Sin JavaScript, el formulario sigue funcionando como `GET /buscar/?q=...`.
- **Atajo `Ctrl/⌘ + K`:** script en línea de pocas líneas en el Navbar. Es la única excepción al "cero JS" fuera de las islas.

### 4.4 Rendimiento y SEO (Fase 8)
- Todas las páginas son HTML estático sin JavaScript, salvo `/buscar/` y las herramientas disponibles (cada una carga solo su propia isla).
- **URL del sitio configurable:** `astro.config.mjs` usa `SITE_URL` si existe; si no, la URL que Netlify da en producción (`URL`: dominio propio o `*.netlify.app`) o en los deploy previews (`DEPLOY_PRIME_URL`). Así las canonicals, el sitemap, el RSS y Open Graph siempre apuntan al dominio real.
- **Barra final obligatoria** (`trailingSlash: 'always'`): todas las URL internas terminan en `/`, igual que el sitemap y las canonicals, para evitar redirecciones 301 en Netlify. Los enlaces nuevos deben seguir esta regla (`/blog/`, `/herramientas/<slug>/`); `getPostUrl` y `getToolUrl` ya la aplican.
- **`SeoHead.astro`** emite título, descripción, canonical, `robots` (con `max-image-preview:large` en páginas indexables), autor, Open Graph (con dimensiones y `alt` de la imagen), metadatos `article:*` en artículos, Twitter Card, enlace al RSS y la verificación de Google Search Console (`PUBLIC_GOOGLE_SITE_VERIFICATION`).
- **Datos estructurados** (`src/lib/structured-data.ts` + `JsonLd.astro`, que escapa `<`): `WebSite` con `SearchAction` y `Organization` en la portada; `TechArticle` con autor (`Person`) y `BreadcrumbList` en artículos; `WebApplication` y `BreadcrumbList` en herramientas disponibles.
- **robots.txt y RSS** se generan en compilación (`robots.txt.ts`, `rss.xml.ts`). En los deploy previews y branch deploys de Netlify, `robots.txt` bloquea la indexación.
- **Analítica sin cookies** (`src/data/analytics.ts` + `Analytics.astro`): se activa solo con `PUBLIC_ANALYTICS_PROVIDER` y `PUBLIC_ANALYTICS_ID` (Cloudflare Web Analytics, Plausible, Umami o GoatCounter) y solo en compilaciones de producción. La sección de analítica de `/privacidad/` cambia sola según esta configuración. Variables documentadas en `.env.example`.
- **Tipografías:** Inter y Space Grotesk (subconjunto latino) se precargan en `BaseLayout` para evitar saltos de diseño (CLS).
- **Accesibilidad de color:** `--text-muted` es `#8190A5` (contraste AA sobre todas las superficies) y los bloques de código usan `--bg-surface` como fondo en lugar del gris del tema Shiki `github-dark-dimmed`.
- **Auditoría Lighthouse (Fase 8):** 100 en rendimiento, accesibilidad, buenas prácticas y SEO, en móvil y escritorio, en las 13 páginas auditadas (inicio, blog, categoría, artículos, herramientas, buscador y páginas institucionales).

### 4.5 Verificación
- `pnpm run build`: compilación de producción.
- `pnpm run check`: verificación de tipos de Astro y TypeScript (`@astrojs/check`). Requiere TypeScript 6, porque `astro check` todavía no es compatible con TypeScript 7.
- **Pruebas de navegador (Fase 8):** las tres herramientas se probaron en Chrome headless con 46 comprobaciones automatizadas: generación, longitud y conjuntos de caracteres; formateo, minificado, errores con línea y columna y carga de archivos; orientación EXIF, eliminación de EXIF/GPS, conversión a WebP/JPG, calidad, redimensionado, fondo blanco en JPG y rechazo de HEIC y de archivos no válidos; portapapeles, sin desbordamiento a 360 px y consola sin errores. También el buscador (`?q=` y `Ctrl/⌘ + K`).

---

**Fin del documento --- Arquitectura Técnica del Sistema (ARQUITECTURA.md)**
