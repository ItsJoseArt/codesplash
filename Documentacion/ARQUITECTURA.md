# CodeSplash --- Arquitectura Técnica del Sistema

**Nombre del proyecto:** CodeSplash
**Versión del documento:** 1.1
**Estado:** Planificación y documentación
**Basado en:** `PROJECT.md` (v2.0), `REQUIREMENTS.md` (v1.0) y `GUIA_MAESTRA_CODESPLASH.md` (v2.0)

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
| **Framework Core** | Astro (última versión estable) | Generación estática ultrarrápida, Content Collections tipadas y soporte nativo para islas React. |
| **Interactividad (UI Tools)** | React + TypeScript | Gestión de estado complejo en tiempo real (validación JSON, sliders de compresión de imagen, generador criptográfico) con tipado estricto. |
| **Estilos** | Tailwind CSS | Desarrollo rápido basado en tokens de diseño oscuro, consistencia visual y CSS mínimo en producción. |
| **Contenido Editorial** | Markdown / MDX + Astro Content Collections | Validación automática de metadatos (frontmatter) mediante esquemas Zod y soporte para componentes dentro de artículos. |
| **Buscador** | Índice JSON estático en compilación + Filtro React | Búsqueda unificada instantánea (artículos + herramientas) sin costos de API externas ni latencia de red. |
| **Control de Versiones** | Git + GitHub | Flujo de ramas ordenado y despliegue continuo. |
| **Hosting y CI/CD** | Netlify | Despliegue automático desde GitHub, CDN global, HTTPS gratuito y soporte nativo para formularios estáticos (Netlify Forms). |

---

## 3. Estructura de directorios prevista

*(Nota: Esta estructura se creará únicamente al iniciar la Fase 4 de implementación).*

```text
CodeSplash/
├── documentation/                 # Documentación maestra y especificaciones aprobadas
│   ├── GUIA_MAESTRA_CODESPLASH.md
│   ├── PROJECT.md
│   ├── REQUIREMENTS.md
│   ├── ARCHITECTURE.md
│   ├── DESIGN_SYSTEM.md
│   ├── ROADMAP.md
│   ├── CONTRIBUTING.md
│   ├── CLAUDE.md
│   └── EDITORIAL_PLAN.md
├── public/                        # Activos estáticos públicos sin procesar
│   ├── favicon.svg
│   ├── robots.txt
│   └── images/
│       └── og-default.png         # Imagen por defecto para redes sociales
├── src/
│   ├── assets/                    # Imágenes editoriales optimizadas por Astro
│   ├── components/                # Componentes reutilizables
│   │   ├── layout/                # Header, Footer, Navbar, MobileMenu, SeoHead
│   │   ├── blog/                  # ArticleCard, CategoryBadge, TableOfContents, SeriesNav
│   │   ├── tools/                 # Contenedores comunes (ToolWorkspace, PrivacyBadge, ToolCard)
│   │   ├── search/                # SearchModal / SearchBar interactivo (React)
│   │   └── ui/                    # Botones, badges, alertas y primitivos visuales
│   ├── tools/                     # Módulos independientes de cada herramienta (React)
│   │   ├── json-formatter/        # Lógica y UI del Formateador/Validador JSON
│   │   ├── image-compressor/      # Lógica y UI del Compresor/Redimensionador de Imágenes
│   │   └── password-generator/    # Lógica y UI del Generador de Contraseñas
│   ├── content/                   # Colecciones de contenido editorial (Astro Content Collections)
│   │   ├── config.ts              # Esquemas de validación Zod
│   │   └── blog/                  # Artículos organizados o etiquetados por categoría
│   │       ├── informatica/
│   │       ├── moviles/
│   │       ├── software/
│   │       └── programacion/
│   ├── data/                      # Configuración estructurada del sitio
│   │   ├── categories.ts          # Definición de las 4 categorías del blog
│   │   ├── tools.ts               # Registro maestro de herramientas y familias
│   │   └── navigation.ts          # Enlaces principales y de footer
│   ├── layouts/                   # Plantillas base de página
│   │   ├── BaseLayout.astro       # Estructura HTML global, fuentes, SEO y tema oscuro
│   │   ├── ArticleLayout.astro    # Plantilla de lectura editorial (con soporte de series)
│   │   └── ToolPageLayout.astro   # Plantilla estándar para herramientas digitales
│   ├── pages/                     # Enrutamiento basado en archivos de Astro
│   │   ├── index.astro            # Página de inicio híbrida
│   │   ├── blog/
│   │   │   ├── index.astro        # Índice general del blog
│   │   │   ├── [category]/
│   │   │   │   └── [...page].astro # Listado paginado por categoría
│   │   │   └── [slug].astro       # Vista individual de artículo
│   │   ├── herramientas/
│   │   │   ├── index.astro        # Directorio general de herramientas por familia
│   │   │   └── [slug].astro       # Ruta dinámica que monta cada herramienta
│   │   ├── buscar.astro           # Página dedicada de resultados de búsqueda
│   │   ├── sobre-nosotros.astro   # Página institucional
│   │   ├── contacto.astro         # Página de contacto
│   │   ├── privacidad.astro       # Política de privacidad y aviso legal
│   │   ├── search-index.json.ts   # Endpoint estático que genera el índice del buscador
│   │   └── 404.astro              # Página de error 404 personalizada
│   ├── services/                  # Capa de abstracción para procesamiento y futuras APIs
│   │   └── processing/            # Interfaces para procesamiento local vs. servidor futuro
│   ├── styles/
│   │   └── global.css             # Configuración base de Tailwind y variables de tema
│   └── utils/                     # Funciones auxiliares (fechas, tiempo de lectura, SEO)
├── astro.config.mjs
├── tailwind.config.mjs
├── tsconfig.json
└── package.json