# CodeSplash --- Guía maestra del proyecto

**Documento maestro de referencia y coordinación**
**Versión del documento:** 2.0
**Estado actual:** Fase 1 — Documentación del proyecto (en progreso)
**Regla inmediata:** NO instalar Astro ni otras dependencias y NO crear código hasta completar y aprobar toda la documentación del proyecto.

---

## 1. Contexto y visión estratégica

**CodeSplash** es una plataforma web tecnológica integral en español, dirigida inicialmente a la comunidad hispanohablante. Combina dos pilares fundamentales:
1. **Tech Blog (Portal Editorial):** Noticias, tutoriales, guías prácticas y análisis organizados en 4 categorías principales (*Informática, Móviles, Software y Programación*), con la tecnología como eje transversal.
2. **Suite de Herramientas Digitales:** Catálogo modular y escalable de utilidades gratuitas inspiradas en la simplicidad y utilidad de plataformas como iLovePDF o Smallpdf, pero con identidad propia enfocada en tecnología, desarrollo, archivos y productividad.

Tendrá una identidad visual oscura (Dark Mode nativo), futurista y tecnológica, con el **azul piscina** como color representativo de la marca.

### Alcance del MVP (Versión 1.0)
- Página de inicio híbrida (acceso directo a herramientas destacadas y últimas publicaciones).
- Navegación principal clara entre Herramientas y Tech Blog (4 categorías).
- Artículos individuales escritos en Markdown/MDX (referencia inicial: 15 artículos: 5 informática, 3 móviles, 3 software, 4 programación).
- Directorio de herramientas y **3 herramientas digitales gratuitas ejecutadas 100 % en el navegador**:
  1. **Formateador y Validador JSON** (*Developer Tools*).
  2. **Compresor y Redimensionador de Imágenes** (*Image Tools*).
  3. **Generador de Contraseñas Seguras** (*Security Tools*).
- Buscador estático unificado (artículos + herramientas).
- Páginas institucionales y legales básicas (*Sobre CodeSplash*, *Contacto*, *Política de Privacidad / Aviso Legal* y *404*).
- Diseño responsive, SEO técnico inicial, analítica web y preparación para Google Search Console.
- Arquitectura modular preparada para escalar hacia nuevas herramientas (cliente y servidor) y monetización futura (Google AdSense, afiliados, patrocinios y modelo freemium) sin publicidad invasiva en el MVP.

---

## 2. Forma de trabajo y responsabilidades

El proyecto se desarrollará con apoyo de asistentes de IA, pero las decisiones y aprobaciones finales pertenecen siempre al propietario del proyecto.

### Gemini (asistente principal de planificación y revisión)
- Mantener esta guía y los documentos aprobados como contexto permanente de trabajo.
- Guiar paso a paso, sin saltarse etapas.
- Ayudar a definir requisitos, arquitectura, diseño, contenido y prioridades.
- Revisar documentos y detectar contradicciones, vacíos o decisiones prematuras.
- Explicar cada acción con instrucciones concretas.
- No asumir que una tarea está terminada sin confirmación del usuario.
- No instalar herramientas ni generar código antes de recibir autorización explícita.

### Claude Code dentro de Visual Studio Code (agente de implementación futura)
Se utilizará únicamente cuando comience la etapa de implementación (Fase 4 en adelante) para:
- Crear y modificar archivos, layouts y componentes siguiendo exactamente `ARCHITECTURE.md` y `DESIGN_SYSTEM.md`.
- Implementar páginas, estilos y funcionalidades definidas en `REQUIREMENTS.md`.
- Ejecutar pruebas, compilaciones y corregir errores.
- Refactorizar y mantener la consistencia del código.

Claude Code no debe decidir unilateralmente cambios de producto o arquitectura. Debe seguir los documentos aprobados y pedir aclaración si encuentra contradicciones.

### GitHub
- Repositorio y control de versiones.
- Historial de cambios organizado mediante ramas y commits claros.
- Respaldo remoto del código y la documentación.

### Netlify
- Despliegue y alojamiento del frontend estático/híbrido.
- Gestión segura de variables de entorno.
- Despliegues automáticos vinculados al repositorio de GitHub.

### Regla de colaboración
Gemini guía, planifica, estructura y revisa. Claude Code implementa el código en VS Code. GitHub conserva las versiones y Netlify publica el sitio. El usuario valida las decisiones y autoriza cada paso.

---

## 3. Hoja de ruta completa

Las etapas son secuenciales. No avanzar a la siguiente sin revisar y aprobar el resultado de la anterior.

### Fase 0 --- Organización inicial y alcance (COMPLETADA)
**Objetivo:** Dejar claro qué se va a construir y cómo se trabajará.
- Confirmación de carpeta raíz `CodeSplash` abierta en Visual Studio Code.
- Creación de la carpeta `documentation`.
- Definición del alcance inicial del MVP y responsabilidades.

### Fase 1 --- Documentación del proyecto (EN PROGRESO)
**Objetivo:** Convertir la idea en especificaciones técnicas, funcionales y visuales claras antes de programar.

Documentos dentro de `CodeSplash/documentation/`:
1. `GUIA_MAESTRA_CODESPLASH.md` --- Plan general, fases, responsabilidades y metodología (**Actualizada v2.0**).
2. `PROJECT.md` --- Visión general, propósito, público, pilares editoriales/herramientas y alcance (**Aprobado v2.0**).
3. `REQUIREMENTS.md` --- Requisitos funcionales y no funcionales, especificaciones de herramientas, historias de usuario y criterios de aceptación (**Aprobado v1.0**).
4. `ARCHITECTURE.md` --- Estructura lógica, carpetas, modelos de datos, procesamiento local/servidor, buscador y SEO técnico (**Aprobado v1.0**).
5. `DESIGN_SYSTEM.md` --- Identidad visual, paleta (dark mode + azul piscina), tipografía, espaciado, componentes, estados y accesibilidad (**Siguiente**).
6. `ROADMAP.md` --- Fases detalladas, prioridades, hitos y criterios de cierre (**Pendiente**).
7. `CONTRIBUTING.md` --- Convenciones de trabajo, Git, ramas, commits, revisión y calidad (**Pendiente**).
8. `CLAUDE.md` --- Instrucciones operativas estrictas para Claude Code (**Pendiente**).

**Criterio de salida:** Todos los documentos están redactados, revisados, sincronizados y aprobados por el usuario.

### Fase 2 --- Definición de contenido y estrategia editorial
**Objetivo:** Preparar el contenido editorial que dará autoridad y tráfico al portal.
- Definir límites exactos de las 4 categorías (*Informática, Móviles, Software, Programación*).
- Diseñar la plantilla editorial de los artículos y criterios de calidad.
- Definir la lista priorizada de los 15 artículos iniciales (5 informática, 3 móviles, 3 software, 4 programación) con título provisional, intención de búsqueda y esquema.
- Establecer tono de marca y reglas de uso de imágenes/atribución.

**Criterio de salida:** Plan editorial aprobado y esquemas de los 15 artículos listos.

### Fase 3 --- Diseño UX/UI
**Objetivo:** Definir la experiencia de usuario y estructura visual antes de codificar.
- Mapa del sitio y flujos de navegación entre Blog y Herramientas.
- Wireframes conceptuales de Inicio, Categoría, Artículo, Directorio de Herramientas, Herramienta individual y Buscador.
- Definición de estados vacíos, carga, éxito, error y sin coincidencias.
- Validación de contraste WCAG, legibilidad y rendimiento visual.

**Criterio de salida:** Especificación UX/UI validada para implementar sin improvisar.

### Fase 4 --- Preparación del entorno de desarrollo
**Importante:** Comienza únicamente tras aprobar las Fases 1, 2 y 3.
- Verificar Node.js y pnpm en el entorno local.
- Inicializar proyecto Astro + TypeScript + React + Tailwind CSS.
- Configurar estructura de carpetas según `ARCHITECTURE.md`.
- Inicializar Git y vincular repositorio en GitHub.
- Verificar primera compilación limpia (`pnpm run build`).

### Fase 5 --- Implementación de la estructura base
- Layout global (`BaseLayout`), tema oscuro, tipografía y tokens de `DESIGN_SYSTEM.md`.
- Encabezado, navegación responsive y pie de página.
- Página de inicio híbrida, plantillas de categoría y plantilla de artículo (Markdown/MDX).
- Buscador estático unificado (`search-index.json`) y páginas institucionales/legales + 404.

### Fase 6 --- Implementación de las 3 Herramientas Digitales del MVP
- Implementar de forma modular y 100 % en navegador:
  1. Formateador y Validador JSON.
  2. Compresor y Redimensionador de Imágenes.
  3. Generador de Contraseñas Seguras.
- Verificar privacidad local, manejo de errores, casos límite y accesibilidad.

### Fase 7 --- Carga de contenido inicial
- Redactar, revisar y cargar los 15 artículos iniciales del plan editorial con metadatos SEO e imágenes optimizadas.

### Fase 8 --- SEO técnico, analítica y rendimiento
- Configurar sitemap automático, `robots.txt`, canonicals, Open Graph y JSON-LD (`TechArticle` y `WebApplication`).
- Auditar métricas Lighthouse (> 90 en todas las categorías).
- Integrar analítica web y preparar verificación en Google Search Console.

### Fase 9 --- Pruebas y control de calidad (QA)
- Pruebas integrales de navegación, responsive, buscador, las 3 herramientas (entradas válidas, inválidas y límites), accesibilidad, consola y enlaces.

### Fase 10 --- Publicación en Netlify
- Conectar repositorio definitivo de GitHub con Netlify.
- Configurar build, variables de entorno, dominio (cuando aplique) y HTTPS.
- Verificar funcionamiento en producción y Search Console.

### Fase 11 --- Escalabilidad de herramientas y monetización gradual
- Incorporar progresivamente nuevas herramientas de navegador (QR, Subredes IP, Conversor de Colores, Base64, Regex, UUID) y evaluar arquitectura backend desacoplada para *PDF Tools* y *File Converter*.
- Evaluar e integrar monetización no invasiva (AdSense, afiliados, patrocinios y eventuales funciones freemium previa validación de demanda).

### Fase 12 --- Mantenimiento y evolución continua
- Actualización periódica de artículos y herramientas, mantenimiento de dependencias, monitoreo de métricas y respaldos.

---

## 4. Reglas de trabajo para el asistente

1. Guiar al usuario en español, paso a paso y sin saltarse etapas.
2. Dar una acción concreta cada vez cuando haya que operar en Windows o VS Code.
3. No asumir que el usuario ejecutó un paso; esperar confirmación explícita.
4. No instalar dependencias ni generar código durante las fases de documentación y planificación.
5. Antes de una decisión técnica relevante, explicar alternativas y recomendar una con fundamentos.
6. No inventar resultados de pruebas, despliegues o integraciones.
7. Mantener todos los documentos sincronizados ante cualquier cambio de alcance o visión.
8. Priorizar soluciones gratuitas y procesamiento local en el navegador siempre que sea viable.
9. Proteger claves, tokens y variables de entorno.

---

**Fin del documento --- Guía maestra del proyecto (GUIA_MAESTRA_CODESPLASH.md)**