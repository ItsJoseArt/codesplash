# CodeSplash --- Hoja de Ruta y Plan de Evolución (Roadmap)

**Nombre del proyecto:** CodeSplash
**Versión del documento:** 1.0
**Estado:** Planificación y documentación
**Basado en:** `GUIA_MAESTRA_CODESPLASH.md` (v2.0), `PROJECT.md` (v2.0), `REQUIREMENTS.md` (v1.0), `ARCHITECTURE.md` (v1.0) y `DESIGN_SYSTEM.md` (v1.0)

---

## 1. Propósito del documento

Este documento establece la secuencia oficial de fases, prioridades, entregables, dependencias y criterios de salida para construir **CodeSplash** de forma ordenada y sin improvisaciones.

El desarrollo se divide en **tres grandes horizontes**:
1. **Horizonte 1 (Fases 0 a 10): Construcción y lanzamiento del MVP.** Portal funcional, ultrarrápido y gratuito con Tech Blog (15 artículos) + 3 herramientas digitales 100 % en navegador.
2. **Horizonte 2 (Fase 11): Expansión de herramientas, mascota animada y monetización.** Incorporación de nuevas utilidades cliente, evaluación de backend para PDF/File Converter, integración del personaje de gota digital y activación gradual de ingresos.
3. **Horizonte 3 (Fase 12): Consolidación, mantenimiento y evolución continua.**

---

## 2. Resumen de Fases y Prioridades

| Fase | Nombre de la Fase | Prioridad | Dependencia previa | Estado actual |
| :--- | :--- | :--- | :--- | :--- |
| **Fase 0** | Organización inicial y alcance | Crítica | Ninguna | Completada |
| **Fase 1** | Documentación del proyecto (`Documentacion/`) | Crítica | Fase 0 | Completada |
| **Fase 2** | Definición de contenido y estrategia editorial | Alta | Fase 1 | Completada |
| **Fase 3** | Diseño UX/UI y flujos de pantalla | Alta | Fases 1 y 2 | Completada |
| **Fase 4** | Preparación del entorno de desarrollo | Crítica | Fases 1, 2 y 3 | Completada |
| **Fase 5** | Implementación de la estructura base (Blog + Core) | Crítica | Fase 4 | Completada |
| **Fase 6** | Implementación de las 3 Herramientas del MVP | Crítica | Fase 5 | Completada (verificadas en navegador con 46 pruebas automatizadas) |
| **Fase 7** | Redacción y carga de los 15 artículos iniciales | Alta | Fases 2 y 5 | **En revisión** (15 de 15 redactados, pendiente de revisión editorial e imágenes de portada) |
| **Fase 8** | SEO técnico, analítica y rendimiento | Alta | Fases 6 y 7 | Completada (Lighthouse 100 en las 4 categorías; analítica lista para activar) |
| **Fase 9** | Pruebas y control de calidad (QA) | Crítica | Fase 8 | Pendiente |
| **Fase 10** | Publicación en Netlify y Search Console | Crítica | Fase 9 | Pendiente |
| **Fase 11** | Escalabilidad de herramientas, mascota y monetización | Media | Fase 10 | Futuro |
| **Fase 12** | Mantenimiento y evolución continua | Continua | Fase 10 | Futuro |

---

## 3. Detalle por Fase (Hitos y Criterios de Salida)

### Fase 0 --- Organización inicial y alcance (COMPLETADA)
- **Hitos:** Carpeta `CodeSplash` abierta en VS Code, carpeta `documentation/` creada, definición de roles (Usuario, Gemini, Claude Code, GitHub, Netlify) y regla de no instalar código antes de cerrar documentación.
- **Criterio de salida:** Cumplido.

### Fase 1 --- Documentación del proyecto (COMPLETADA)
- **Hitos:** Elaborar y aprobar los 8 documentos rectores dentro de `CodeSplash/documentation/`:
  - `GUIA_MAESTRA_CODESPLASH.md` (v2.0 — Aprobado)
  - `PROJECT.md` (v2.0 — Aprobado)
  - `REQUIREMENTS.md` (v1.0 — Aprobado)
  - `ARCHITECTURE.md` (v1.0 — Aprobado)
  - `DESIGN_SYSTEM.md` (v1.0 — Aprobado)
  - `ROADMAP.md` (v1.0 — En revisión)
  - `CONTRIBUTING.md` (Pendiente)
  - `CLAUDE.md` (Pendiente)
- **Criterio de salida:** Todos los documentos guardados, sincronizados y confirmados por el propietario.

### Fase 2 --- Definición de contenido y estrategia editorial (COMPLETADA)
- **Hitos:**
  1. Delimitar fronteras temáticas entre *Informática*, *Móviles*, *Software* y *Programación*.
  2. Crear la plantilla estándar de artículo (estructura de encabezados, metadatos, tono y nivel técnico).
  3. Definir el plan exacto de los **15 artículos iniciales** (5 informática, 3 móviles, 3 software, 4 programación) con título SEO, intención de búsqueda, palabras clave y esquema.
  4. Definir estándares para imágenes y textos alternativos.
- **Criterio de salida:** Lista y esquemas de los 15 artículos aprobados antes de redactarlos.

### Fase 3 --- Diseño UX/UI (COMPLETADA)
- **Hitos:**
  1. Mapa del sitio completo y jerarquía de navegación.
  2. Especificación visual/wireframes de: Inicio híbrido, Categoría, Artículo, Directorio de Herramientas, Herramienta individual y Buscador.
  3. Definición de micro-interacciones dinámicas y contenedores reservados (`MascotSlot`) para la futura gota digital.
  4. Revisión de estados vacíos, carga, éxito, error y sin coincidencias.
- **Criterio de salida:** Flujos y pantallas validados para que Claude Code implemente sin ambigüedades.

### Fase 4 --- Preparación del entorno de desarrollo (COMPLETADA)
- **Hitos:**
  1. Verificar instalación de Node.js (LTS) y pnpm en el equipo.
  2. Inicializar proyecto Astro + TypeScript + React + Tailwind CSS.
  3. Crear la estructura de carpetas exacta definida en `ARCHITECTURE.md`.
  4. Configurar tipografías, tokens de `DESIGN_SYSTEM.md` y archivo `CLAUDE.md` en la raíz si corresponde.
  5. Inicializar repositorio Git y conectar con GitHub.
- **Criterio de salida:** `pnpm run dev` y `pnpm run build` funcionan sin errores ni advertencias críticas.

### Fase 5 --- Implementación de la estructura base (COMPLETADA)
- **Hitos:**
  1. `BaseLayout.astro`, `Navbar` con glassmorphism, menú móvil y `Footer`.
  2. Página de inicio híbrida (Hero dinámico + acceso a herramientas + artículos destacados).
  3. Colecciones de contenido (`src/content.config.ts`), vistas de categoría paginadas y plantilla `ArticleLayout.astro`.
  4. Directorio `/herramientas` conectado al registro modular `src/data/tools.ts`.
  5. Buscador estático unificado (`/search-index.json` + componente React) y páginas institucionales/legales + `404.astro`.
- **Criterio de salida:** Navegación completa funcional en móvil y escritorio con contenido de prueba.

### Fase 6 --- Implementación de las 3 Herramientas Digitales del MVP
- **Hitos:**
  1. **Formateador y Validador JSON** (`src/tools/formateador-json/`): formateo, minificación, validación con línea de error, carga de `.json` y copiado.
  2. **Compresor y Redimensionador de Imágenes** (`src/tools/compresor-imagenes/`): soporte JPG/PNG/WebP, slider de calidad, redimensionamiento proporcional, comparativa de peso y descarga local.
  3. **Generador de Contraseñas Seguras** (`src/tools/generador-contrasenas/`): `crypto.getRandomValues()`, longitud 8–64, filtros de caracteres, medidor de entropía y copiado rápido.
- **Criterio de salida:** Las 3 herramientas pasan sus pruebas de aceptación y funcionan 100 % sin conexión una vez cargada la página.

### Fase 7 --- Carga de contenido inicial
- **Hitos:**
  1. Redactar los 15 artículos definidos en la Fase 2 siguiendo el estándar editorial.
  2. Verificar precisión técnica, bloques de código, enlaces internos (conectando artículos con las herramientas cuando sea útil) e imágenes optimizadas.
- **Criterio de salida:** Los 15 artículos publicados en `src/content/articulos/` y `src/content/guias/` sin errores de esquema Zod ni enlaces rotos.
- **Estado:** Las 2 rutas (*Ruta Hardware Desde Cero* y *Aprende a Programar*, 4 lecciones cada una) viven en `src/content/guias/` con `series` y `seriesOrder`; los 7 artículos independientes, en `src/content/articulos/`. Los ejemplos de código de Python y JavaScript se ejecutaron para verificarlos, los enlaces internos se comprobaron y las descripciones tienen como máximo 160 caracteres. Pendiente: revisión editorial del propietario e imágenes de portada (`heroImage`, WebP de 200 KB como máximo).

### Fase 8 --- SEO técnico, analítica y rendimiento
- **Hitos:**
  1. Implementar `SeoHead.astro`, etiquetas Open Graph, canonicals, `@astrojs/sitemap` y `robots.txt`.
  2. Añadir datos estructurados JSON-LD (`TechArticle` y `WebApplication`).
  3. Configurar analítica web respetuosa con la privacidad mediante variables de entorno.
  4. Auditar rendimiento y accesibilidad en Lighthouse (objetivo > 90 en todas las métricas).
- **Criterio de salida:** Sitio optimizado, rastreable y auditado antes de salir a producción.
- **Estado:** `SeoHead.astro`, JSON-LD (`WebSite`, `Organization`, `TechArticle`, `WebApplication`, `BreadcrumbList`), RSS, `robots.txt` dinámico, URL del sitio configurable, barra final en todas las URL y analítica sin cookies activable por variables de entorno (`.env.example`). Lighthouse: 100/100/100/100 en móvil y escritorio. Pendiente al publicar: elegir proveedor de analítica y añadir el código de verificación de Search Console en Netlify.

### Fase 9 --- Pruebas y control de calidad (QA)
- **Hitos:** Ejecutar checklist completo de QA: responsive (360px a 1440px+), buscador, casos límite en las 3 herramientas (archivos pesados, JSON corrupto, formatos inválidos), navegación por teclado y consola limpia.
- **Criterio de salida:** Cero errores críticos o bloqueantes.

### Fase 10 --- Publicación en Netlify
- **Hitos:**
  1. Vincular repositorio definitivo de GitHub en Netlify.
  2. Configurar build (`pnpm run build`), directorio `dist` y variables de entorno.
  3. Verificar HTTPS, probar el sitio en producción y dar de alta el `sitemap-index.xml` en Google Search Console.
- **Criterio de salida:** MVP público en vivo y funcionando correctamente.

---

## 4. Plan de Expansión Post-MVP (Fase 11)

Una vez publicado y validado el MVP con tráfico real, CodeSplash evolucionará en oleadas controladas:

### Oleada 11.1 --- Identidad Dinámica y Mascota "Gota Digital"
- Diseño vectorial/animado (SVG/Lottie ligero) del personaje gota digital en azul piscina.
- Integración en los contenedores `MascotSlot` del Hero, estados de herramientas y página 404.

### Oleada 11.2 --- Nuevas Herramientas 100 % Navegador (Sin costo de servidor)
- **Generador de Códigos QR** (*Productivity Tools*): enlaces, texto, Wi-Fi, colores personalizados, descarga PNG/SVG.
- **Calculadora de Subredes IP** (*Productivity / Network Tools*): máscara, red, broadcast, rango de hosts.
- **Conversor de Colores y Contrastes** (*Productivity / Design Tools*): HEX, RGB, HSL, paletas y verificador WCAG.
- **Utilidades Developer adicionales:** Codificador/Decodificador Base64, Generador de UUID y Probador de Expresiones Regulares (Regex).

### Oleada 11.3 --- Herramientas Avanzadas con Backend Desacoplado
- Evaluación de demanda y despliegue de microservicio externo (Docker + LibreOffice / Ghostscript) para habilitar:
  - **PDF Tools:** Unir, dividir, comprimir y rotar PDF.
  - **File Converter:** Word a PDF, PDF a Word, Excel a CSV, PowerPoint a PDF.

### Oleada 11.4 --- Monetización Gradual
- Solicitud de Google AdSense (activando los espacios no invasivos `AdSlot` ya previstos).
- Integración de enlaces de afiliados relevantes en guías de hardware/software.
- Evaluación de funciones Freemium (ej. procesamiento masivo por lotes en herramientas pesadas) solo si las métricas confirman demanda.

---

**Fin del documento --- Hoja de Ruta y Plan de Evolución (ROADMAP.md)**