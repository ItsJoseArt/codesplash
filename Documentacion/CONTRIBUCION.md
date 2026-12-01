# CodeSplash --- Guía de Contribución y Estándares de Trabajo

**Nombre del proyecto:** CodeSplash
**Versión del documento:** 1.0
**Estado:** Planificación y documentación
**Basado en:** `GUIA_MAESTRA_CODESPLASH.md` (v2.0), `ARCHITECTURE.md` (v1.0) y `DESIGN_SYSTEM.md` (v1.0)

---

## 1. Propósito del documento

Este documento establece las convenciones de desarrollo, control de versiones, calidad de código, estilo editorial y flujo de colaboración para **CodeSplash**. Su objetivo es garantizar que cada archivo, componente, herramienta y artículo incorporado al repositorio mantenga coherencia técnica, visual y documental.

---

## 2. Flujo de trabajo y roles

El desarrollo sigue un flujo secuencial estrictamente controlado:

1. **Propietario del proyecto:** Toma decisiones estratégicas, valida cada entregable y autoriza el paso de una fase a la siguiente.
2. **Gemini (Planificación y Auditoría):** Define especificaciones, estructura arquitectónica, revisa cambios y verifica la sincronización documental antes y después de implementar.
3. **Claude Code (Implementación en VS Code):** Ejecuta cambios de código únicamente durante las fases de implementación (Fase 4 en adelante), respetando al 100 % las especificaciones aprobadas en `documentation/`.

### Regla de sincronización documental
Ningún cambio estructural (nueva categoría, nueva herramienta, cambio de ruta o nueva dependencia) se considerará terminado si no se actualizan los documentos correspondientes en `documentation/` (especialmente `ARCHITECTURE.md`, `ROADMAP.md` y `CLAUDE.md`).

---

## 3. Convenciones de Git y GitHub

### 3.1 Estructura de ramas
- `main`: Rama de producción estable. Todo commit en `main` dispara despliegue automático en Netlify. No se trabaja directamente sobre `main` una vez publicado el sitio.
- `develop` (opcional para post-MVP): Rama de integración previa a producción.
- Ramas de trabajo por tarea o fase:
  - `feat/<nombre-corto>`: Nuevas funcionalidades o herramientas (ej. `feat/json-formatter`, `feat/image-compressor`).
  - `content/<nombre-corto>`: Nuevos artículos o actualizaciones editoriales (ej. `content/articulos-iniciales-informatica`).
  - `fix/<nombre-corto>`: Corrección de errores visuales o funcionales (ej. `fix/mobile-navbar-overflow`).
  - `docs/<nombre-corto>`: Cambios exclusivos en documentación (ej. `docs/fase-1-especificaciones`).

### 3.2 Convención de mensajes de commit (Conventional Commits)
Todos los commits deben escribirse en español claro y descriptivo siguiendo el formato `<tipo>(<alcance>): <descripción breve>`:

- `feat(tools): implementar formateador y validador JSON`
- `feat(blog): crear plantilla de articulo y coleccion Zod`
- `style(ui): aplicar paleta cyber-aqua y efectos hover en tarjetas`
- `fix(search): corregir normalizacion de tildes en buscador estatico`
- `content(programacion): añadir guia inicial de TypeScript`
- `docs(architecture): actualizar registro modular de herramientas`
- `chore(deps): configurar Astro con React y Tailwind CSS`

---

## 4. Convenciones de código y arquitectura

### 4.1 Nomenclatura de archivos y carpetas
- **Componentes Astro:** `PascalCase.astro` (ej. `ArticleCard.astro`, `BaseLayout.astro`).
- **Componentes React (Islas):** `PascalCase.tsx` (ej. `JsonFormatterTool.tsx`, `SearchModal.tsx`).
- **Utilidades, datos y servicios TypeScript:** `camelCase.ts` (ej. `tools.ts`, `formatDate.ts`).
- **Rutas y páginas web (`src/pages/`):** `kebab-case` en español (ej. `sobre-nosotros.astro`, `/herramientas/formateador-json`).
- **Artículos Markdown/MDX (`src/content/articulos/` y `src/content/guias/`):** `kebab-case.md` o `.mdx` sin tildes ni caracteres especiales (ej. `como-elegir-ssd-nvme.md`).

### 4.2 Reglas de TypeScript y React
- Utilizar **TypeScript estricto** (`strict: true`). Evitar el uso de `any`; definir interfaces claras para entradas, salidas y estados de herramientas.
- **Islas mínimas:** Usar directivas `client:load` o `client:visible` en Astro únicamente en componentes que requieran interactividad real. Nunca envolver páginas enteras en React.
- **Limpieza de memoria en herramientas:** Toda herramienta que manipule archivos binarios o imágenes (`URL.createObjectURL`, `FileReader`, `Canvas`) debe liberar recursos al desmontar el componente o reemplazar el archivo.

### 4.3 Reglas de estilos (`DESIGN_SYSTEM.md`)
- Utilizar exclusivamente los tokens de color definidos en `DESIGN_SYSTEM.md` (fondo base `#060B14`, superficies `#0D1524`, acento azul piscina `#00D4FF`).
- Prohibido usar colores arbitrarios fuera de la paleta o fondo blanco puro en interfaces principales.
- Toda animación debe basarse en `transform` y `opacity`, respetando `prefers-reduced-motion`.

---

## 5. Estándares editoriales (Tech Blog)

1. **Frontmatter completo:** Ningún artículo puede omitir `title`, `description`, `category`, `pubDate` ni `heroImageAlt` (cuando incluya imagen).
2. **Enlazado interno inteligente:** Siempre que un artículo trate un tema relacionado con una herramienta disponible en CodeSplash (ej. trabajar con APIs REST o optimizar imágenes web), debe incluir un enlace contextual hacia dicha herramienta.
3. **Imágenes:** Formato WebP/AVIF optimizado, peso recomendado inferior a 200 KB por imagen editorial y texto alternativo descriptivo en español.

---

## 6. Lista de verificación antes de confirmar una tarea (Definition of Done)

Antes de dar por finalizada cualquier implementación o pull request:
- [ ] El proyecto compila limpiamente sin errores de TypeScript ni de Astro (`pnpm run build` y `pnpm run check`).
- [ ] No existen errores ni advertencias críticas en la consola del navegador.
- [ ] La interfaz funciona correctamente en vista móvil (`360px`) y escritorio (`1280px+`).
- [ ] Se respetan las reglas de privacidad local (ningún dato de herramientas sale del navegador).
- [ ] No hay claves, tokens ni archivos temporales subidos al repositorio (`.env` en `.gitignore`).
- [ ] Los documentos afectados en `documentation/` están al día.

---

**Fin del documento --- Guía de Contribución y Estándares de Trabajo (CONTRIBUTING.md)**