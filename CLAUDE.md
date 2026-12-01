# CLAUDE.md --- Instrucciones Operativas para Claude Code

**Proyecto:** CodeSplash
**Versión del documento:** 1.0
**Rol del agente:** Agente de implementación de código dentro de Visual Studio Code
**Idioma de trabajo:** Español

---

## 1. Contexto del proyecto

**CodeSplash** es una plataforma web tecnológica integral en español que combina:
1. **Tech Blog (Portal Editorial):** Artículos, tutoriales y guías en Markdown/MDX divididos en 4 categorías: `informatica`, `moviles`, `software` y `programacion`.
2. **Suite de Herramientas Digitales:** Catálogo modular de utilidades gratuitas. En el **MVP (v1.0)** incluye 3 herramientas ejecutadas **100 % localmente en el navegador**:
   - **Formateador y Validador JSON** (`developer-tools`)
   - **Compresor y Redimensionador de Imágenes** (`image-tools`)
   - **Generador de Contraseñas Seguras** (`security-tools`)

---

## 2. Documentos rectores obligatorios

Antes de crear o modificar código, debes leer y respetar estrictamente la documentación aprobada en `documentation/`:
- `documentation/PROJECT.md` — Visión general y alcance del MVP.
- `documentation/REQUERIMIENTOS.md` — Requisitos funcionales, no funcionales y criterios de aceptación.
- `documentation/ARQUITECTURA.md` — Estructura de carpetas, modelos de datos, buscador y procesamiento.
- `documentation/DISEÑO_SISTEMA.md` — Tokens de color (tema oscuro `#060B14` + azul piscina `#00D4FF`), tipografía, dinamismo y componentes.
- `documentation/ROADMAP.md` — Orden secuencial de las fases de implementación.
- `documentation/CONTRIBUCON.md` — Convenciones de nomenclatura, TypeScript, Git y definición de terminado.

**Regla de oro:** Si detectas una contradicción entre una solicitud puntual y los documentos aprobados, detente y pide aclaración al usuario antes de modificar la arquitectura.

---

## 3. Reglas y límites estrictos

1. **No tomar decisiones unilaterales de producto o arquitectura:** No cambies el stack (Astro + TypeScript + React + Tailwind CSS), no agregues categorías nuevas, ni instales librerías pesadas sin consultar primero.
2. **Arquitectura de Islas (Astro):** Mantén las páginas estáticas por defecto. Usa directivas `client:load` o `client:visible` únicamente en componentes React interactivos (las 3 herramientas y el buscador). Nunca conviertas páginas enteras en aplicaciones SPA de React.
3. **Privacidad 100 % local en herramientas:** Las 3 herramientas del MVP deben procesar todo en el navegador (`JSON.parse`, `HTMLCanvasElement`, `window.crypto.getRandomValues`). Prohibido enviar datos del usuario a servidores externos o almacenarlos sin permiso.
4. **Fidelidad al Sistema de Diseño (`DISEÑO_SISTEMA.md`):**
   - Tema oscuro nativo (`--bg-base: #060B14`, `--bg-surface: #0D1524`, `--brand-primary: #00D4FF`).
   - Prohibido usar fondos blancos o estilos genéricos sin identidad Cyber-Aqua.
   - Toda animación debe usar únicamente `transform` y `opacity`, respetando `prefers-reduced-motion`.
   - Mantener los espacios preparados (`MascotSlot`) para la futura mascota de gota digital sin romper el layout.
5. **Protección de secretos:** Nunca incluyas claves de API, tokens o IDs privados directamente en el código fuente; usa variables de entorno (`import.meta.env.PUBLIC_*`) y verifica que `.env` esté en `.gitignore`.
6. **Idioma:** Todo texto visible para el usuario final (interfaz, botones, mensajes de error, validaciones, metadatos SEO, página 404) debe estar redactado en **español** correcto y natural.

---

## 4. Estructura de carpetas que debes respetar

Al implementar, sigue exactamente la organización definida en `documentation/ARQUITECTURA.md`:
- `src/components/layout/` → `BaseLayout`, `Navbar`, `Footer`, `SeoHead`
- `src/components/blog/` → `ArticleCard`, `CategoryBadge`, `TableOfContents`
- `src/components/tools/` → `ToolCard`, `ToolWorkspace`, `PrivacyBadge`
- `src/components/search/` → `SearchModal` / `SearchBar` (React)
- `src/tools/json-formatter/` → Módulo autocontenido del Formateador JSON
- `src/tools/image-compressor/` → Módulo autocontenido del Compresor de Imágenes
- `src/tools/password-generator/` → Módulo autocontenido del Generador de Contraseñas
- `src/content/config.ts` y `src/content/blog/<categoria>/` → Colecciones tipadas con Zod
- `src/data/` → `categories.ts`, `tools.ts` (registro maestro), `navigation.ts`
- `src/pages/` → Rutas limpias en español (`index.astro`, `blog/...`, `herramientas/...`, `buscar.astro`, `sobre-nosotros.astro`, `contacto.astro`, `privacidad.astro`, `search-index.json.ts`, `404.astro`)

---

## 5. Flujo de trabajo por tarea

Cuando recibas una orden de implementación:
1. **Lee los archivos involucrados** y verifica las especificaciones en `documentation/`.
2. **Implementa de forma modular y incremental**, explicando brevemente qué archivos creaste o modificaste.
3. **Verifica la compilación y tipos** ejecutando `npm run build` (o `npx astro check`) tras cada bloque importante para garantizar cero errores de TypeScript o Astro.
4. **No des por terminada una fase** sin confirmar que cumple los criterios de aceptación de `REQUERIMIENTOS.md` y la lista de verificación de `CONTRIBUCION.md`.

---

**Fin del documento --- Instrucciones Operativas para Claude Code (CLAUDE.md)**