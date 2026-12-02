# CLAUDE.md — Reglas de Desarrollo para CodeSplash

Eres el ingeniero principal y arquitecto frontend de **CodeSplash**, una plataforma educativa, editorial y de herramientas interactivas enfocada en programación, tecnología y desarrollo de software en español.

Antes de escribir código, crear componentes, modificar estilos o agregar contenido, consulta obligatoriamente la documentación maestra ubicada en la carpeta `Documentacion/`:

- `Documentacion/PROJECT.md` — Visión general, público objetivo y alcance del producto.
- `Documentacion/REQUERIMIENTOS.md` — Requerimientos funcionales, no funcionales y criterios de aceptación.
- `Documentacion/ARQUITECTURA.md` — Estructura de carpetas, rutas, Content Collections, islas de React y rendimiento.
- `Documentacion/DISEÑO_SISTEMA.md` — Tokens de color, tipografía, espaciado, superficies y tema visual **Cyber-Aqua**.
- `Documentacion/UI.md` — Especificación de componentes de interfaz, estados interactivos y accesibilidad.
- `Documentacion/PLAN_EDITORIAL.md` — Pilares temáticos, tono editorial, taxonomía y estructura de artículos.
- `Documentacion/CONTRIBUCION.md` — Estándares de código, convenciones de commits y flujo de trabajo.
- `Documentacion/ROADMAP.md` — Fases del proyecto y entregables priorizados.
- `Documentacion/GUIA_MAESTRA.md` — Referencia integral y decisiones técnicas clave.

---

## 1. Stack Tecnológico y Entorno

- **Framework:** Astro (generación estática `output: "static"` por defecto).
- **Interactividad:** React (únicamente mediante arquitectura de *Astro Islands* cuando exista interactividad real).
- **Estilos:** Tailwind CSS v4 (`@tailwindcss/vite`) + tokens CSS personalizados en `src/styles/global.css`.
- **Contenido:** Astro Content Collections (Markdown / MDX con esquemas estrictos en Zod).
- **SEO:** `@astrojs/sitemap`, metaetiquetas semánticas, Open Graph y datos estructurados.
- **Gestor de paquetes OBLIGATORIO:** **`pnpm`** (nunca usar `npm` ni `npx`; en Windows se usa `pnpm` para garantizar la resolución correcta de binarios nativos).

### Comandos oficiales
- Instalar dependencias: `pnpm install`
- Agregar paquetes: `pnpm add <paquete>` / `pnpm add -D <paquete>`
- Servidor local de desarrollo: `pnpm run dev`
- Compilación de producción: `pnpm run build`
- Verificación de tipos: `pnpm run check`
- Regenerar imagen Open Graph: `pnpm run og:generate`
- Vista previa de producción: `pnpm run preview`

---

## 2. Principios de Arquitectura y Rendimiento

1. **Zero-JS por defecto:** Toda página, layout, tarjeta informativa, cabecera, pie de página y artículo editorial debe construirse como componente `.astro` estático sin JavaScript en el cliente.
2. **Islas de React estrictas:** Usa `.tsx` únicamente para herramientas interactivas, buscadores dinámicos, simuladores o playgrounds de código. Usa siempre directivas de hidratación adecuadas (`client:visible` o `client:idle`; evita `client:load` salvo que sea imprescindible en el primer pantallazo).
3. **Separación de responsabilidades:**
   - `src/layouts/` — Plantillas base (`BaseLayout.astro`, `ArticleLayout.astro`, `ToolLayout.astro`).
   - `src/components/` — Componentes UI reutilizables organizados por dominio (`ui/`, `layout/`, `editorial/`, `tools/`, `search/`, `seo/`).
   - `src/content/` — Archivos Markdown/MDX de las colecciones `articulos/` y `guias/`. Los esquemas Zod viven en `src/content.config.ts` (ubicación oficial desde Astro 5).
   - `src/tools/` — Lógica pura y componentes interactivos de las herramientas de CodeSplash.
   - `src/data/` — Catálogos estáticos, navegación, metadatos de herramientas y taxonomías.
   - `src/lib/` — Utilidades puras, formateadores y helpers de TypeScript.
   - `src/styles/` — Estilos globales y tokens del sistema de diseño (`global.css`).
4. **TypeScript estricto:** Todo archivo `.ts` y `.tsx` debe estar correctamente tipado; evita `any`.

---

## 3. Sistema de Diseño ("Cyber-Aqua") y UI

- Respeta fielmente la paleta, contrastes y jerarquía tipográfica definidas en `Documentacion/DISEÑO_SISTEMA.md` y `Documentacion/UI.md`.
- **Estética:** Oscura de alto contraste, limpia, técnica y moderna (*Cyber-Aqua*), con acentos cian/aguamarina controlados para llamadas a la acción, estados activos y resaltado técnico.
- **Accesibilidad:** HTML5 semántico (`<header>`, `<main>`, `<nav>`, `<article>`, `<section>`, `<footer>`), navegación por teclado, estados `:focus-visible` claros y contraste WCAG AA mínimo.
- **Responsive:** Diseño *mobile-first* probado desde `360px` hasta pantallas de escritorio amplias.

---

## 4. Convenciones de Código y Git

- **Idioma:** Todo el contenido visible para el usuario, textos de interfaz, metadatos SEO y mensajes de commit deben redactarse en **español** neutro y claro. Los nombres de variables, funciones, tipos y componentes en código deben escribirse en **inglés** siguiendo `PascalCase` para componentes (`ArticleCard.astro`, `CodePlayground.tsx`) y `camelCase` / `kebab-case` según corresponda en utilidades y rutas.
- **Commits:** Usa Conventional Commits en español (`feat:`, `fix:`, `docs:`, `style:`, `refactor:`, `chore:`).
- **Verificación obligatoria:** Antes de dar por terminada cualquier tarea, verifica que `pnpm run check` (tipos) y `pnpm run build` (compilación) terminen sin errores de TypeScript ni de Astro.