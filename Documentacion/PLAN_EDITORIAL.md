# CodeSplash --- Plan Editorial y Estrategia de Aprendizaje

**Nombre del proyecto:** CodeSplash
**Versión del documento:** 1.0
**Estado:** Planificación y documentación (Fase 2)
**Basado en:** `PROJECT.md` (v2.0), `REQUIREMENTS.md` (v1.0), `ARCHITECTURE.md` (v1.0) y `ROADMAP.md` (v1.0)

---

## 1. Visión editorial: De blog informativo a Centro de Aprendizaje

El contenido editorial de **CodeSplash** no se limitará a noticias aisladas o publicaciones enfocadas únicamente en promocionar las herramientas del portal. Evolucionará como un **centro de aprendizaje técnico estructurado, práctico y progresivo** dirigido a principiantes, estudiantes y desarrolladores de habla hispana.

### Pilares de la estrategia editorial
1. **Aprendizaje progresivo mediante Rutas y Cursos:** Además de artículos independientes, los contenidos pueden agruparse en series secuenciales (*Lección 1 → Lección 2 → Proyecto práctico*), permitiendo añadir cursos completos por lenguaje de programación o rutas de hardware sin límites.
2. **Enfoque práctico orientado a resolver problemas reales:** Cada guía debe explicar el *porqué* técnico de forma comprensible, incluir ejemplos reales, buenas prácticas, errores frecuentes y proyectos prácticos (ej. programar una calculadora, ensamblar un PC, diagnosticar fallos).
3. **Independencia y rigor:** El contenido editorial tiene valor propio completo para el lector, enlazando hacia las herramientas digitales de CodeSplash únicamente cuando aporten una solución natural y útil al tema tratado.

---

## 2. Fronteras temáticas de las 4 categorías

Para evitar duplicidades y mantener una navegación clara, todo artículo o lección pertenecerá a una de estas cuatro categorías oficiales:

| Categoría (`slug`) | Alcance y temáticas permitidas | Ejemplos de contenido |
| :--- | :--- | :--- |
| **Programación** (`programacion`) | Rutas de aprendizaje desde cero, cursos modulares por lenguaje (Python, JavaScript, HTML/CSS, etc.), lógica de programación, ejercicios prácticos, arquitectura de código, APIs, JSON, Git y tips reales para programadores. | *Ruta para aprender a programar*, *Curso de Python (Lección 1)*, *Cómo programar una calculadora*, *Mejores sitios para practicar código*. |
| **Informática** (`informatica`) | Arquitectura de computadores, partes de un PC y su función, guías de ensamblaje paso a paso, diagnóstico y solución de problemas de hardware, redes, sistemas operativos y ciberseguridad práctica. | *Partes de un PC desde cero*, *Guía de ensamblaje*, *Soluciones cuando un PC no da imagen*, *Subredes IP*. |
| **Software** (`software`) | Ecosistema completo de herramientas para programadores y usuarios: IDEs, editores de código, terminal, suites de productividad, formatos de archivo (JSON, WebP, PNG) y flujos de trabajo profesionales. | *Software esencial de todo programador*, *Configuración de VS Code*, *Guía técnica de formatos de imagen*. |
| **Móviles** (`moviles`) | Funcionamiento interno de smartphones (RAM, almacenamiento, pantallas, procesadores), optimización de Android/iOS, seguridad en dispositivos portátiles y comparativas técnicas. | *Cómo funciona la RAM en Android e iOS*, *Pantallas OLED vs. AMOLED*, *Seguridad en redes Wi-Fi públicas*. |

---

## 3. Sistema de Cursos y Rutas de Aprendizaje (Escalabilidad)

Para permitir que CodeSplash incorpore cursos completos por lenguaje o guías extensas por etapas sin modificar la estructura del sitio:
- Cada lección se almacena como un archivo Markdown/MDX normal dentro de su categoría, manteniendo su propia URL SEO individual.
- Mediante los metadatos opcionales `series` (nombre de la ruta o curso) y `seriesOrder` (número de lección), la plantilla de artículo mostrará automáticamente:
  - Un indicador de progreso (*Parte X de Y*).
  - Un índice desplegable o lateral con todas las lecciones de esa ruta/curso.
  - Botones de navegación secuencial (*← Lección anterior* / *Siguiente lección →*).
- Este sistema queda abierto para agregar nuevas rutas en el futuro (ej. *Curso de JavaScript Moderno*, *HTML y CSS desde Cero*, *Redes y Linux Básico*).

---

## 4. Plantilla estándar de artículo / lección

Todo artículo publicado en CodeSplash deberá seguir esta estructura base:

1. **Frontmatter YAML completo:** `title`, `description`, `category`, `pubDate`, `updatedDate` (si aplica), `heroImage`, `heroImageAlt`, `tags`, `featured`, `draft`, y opcionalmente `series` y `seriesOrder`.
2. **Introducción orientada al lector (2-3 párrafos):** Plantea qué aprenderá el usuario, qué problema resuelve y qué nivel previo necesita.
3. **Desarrollo estructurado (`##` y `###`):**
   - Párrafos claros y escaneables.
   - Listas con viñetas para conceptos clave y listas numeradas para pasos secuenciales.
   - Bloques de código limpios y comentados en español (cuando aplique).
   - Secciones de *"Errores comunes y cómo solucionarlos"* o *"Tips prácticos"*.
4. **Conexión contextual (Opcional):** Si existe una herramienta en CodeSplash relevante para el tema, incluir un bloque discreto recomendando probarla.
5. **Resumen y siguiente paso:** Cierre práctico invitando al lector a aplicar lo aprendido o avanzar a la siguiente lección de la serie.

---

## 5. Criterios de calidad e imágenes

- **Tono de marca:** Didáctico, cercano, claro y técnicamente riguroso. Evitar relleno innecesario o lenguaje excesivamente académico sin ejemplos.
- **Originalidad y verificación:** Todo código y procedimiento técnico debe verificarse antes de publicarse.
- **Imágenes y multimedia:**
  - Formato WebP o AVIF, peso máximo recomendado de **200 KB** por imagen.
  - Uso exclusivo de recursos libres de derechos, diagramas propios o capturas propias.
  - Atributo `heroImageAlt` obligatorio y descriptivo para accesibilidad y SEO.

---

## 6. Plan de los 15 artículos iniciales del MVP

| # | Categoría | Serie / Ruta | Título provisional (SEO) | Objetivo formativo |
| :--- | :--- | :--- | :--- | :--- |
| **1** | `informatica` | *Ruta Hardware Desde Cero (1/4)* | **Partes de un PC: qué es cada componente y para qué sirve realmente** | Explicar CPU, RAM, GPU, placa base, almacenamiento, fuente y refrigeración desde cero. |
| **2** | `informatica` | *Ruta Hardware Desde Cero (2/4)* | **Cómo ensamblar un PC paso a paso: guía práctica y tips para evitar errores** | Orden de montaje, compatibilidad, pasta térmica, cableado y primer arranque seguro. |
| **3** | `informatica` | *Ruta Hardware Desde Cero (3/4)* | **Problemas comunes al armar o usar un PC y cómo solucionarlos** | Diagnóstico práctico: PC no da imagen, pitidos de BIOS, temperaturas altas y fallos de disco. |
| **4** | `informatica` | *Ruta Hardware Desde Cero (4/4)* | **SSD NVMe vs. SATA y memoria RAM: cómo elegir bien sin gastar de más** | Criterios reales de rendimiento y equilibrio de componentes. |
| **5** | `informatica` | *Seguridad Práctica* | **Cómo proteger tus cuentas y contraseñas: buenas prácticas y entropía** | Seguridad digital esencial (enlazando naturalmente al Generador de Contraseñas). |
| **6** | `programacion` | *Aprende a Programar (1/4)* | **Ruta para aprender a programar desde cero: qué estudiar primero y en qué orden** | Lógica → Primer lenguaje → Estructuras → Proyectos reales sin saltar etapas. |
| **7** | `programacion` | *Aprende a Programar (2/4)* | **Primeros pasos para programar: variables, condicionales y bucles explicados fácil** | Lección base práctica de lógica y sintaxis aplicable a cualquier lenguaje. |
| **8** | `programacion` | *Aprende a Programar (3/4)* | **Proyecto práctico: cómo programar una calculadora paso a paso para practicar** | Ejercicio guiado con ejemplos en distintos lenguajes para consolidar fundamentos. |
| **9** | `programacion` | *Aprende a Programar (4/4)* | **Tips reales para programadores principiantes y mejores plataformas para practicar** | Hábitos de estudio, depuración y plataformas recomendadas (Exercism, freeCodeCamp, LeetCode). |
| **10** | `software` | *Entorno Dev* | **El software esencial de todo programador: editores, terminal, Git y utilidades** | Panorama completo de VS Code, terminal, control de versiones y herramientas de productividad. |
| **11** | `software` | *Formatos y Web* | **JSON, WebP, PNG y JPG: guía técnica de formatos de datos e imágenes** | Funcionamiento técnico y optimización (conectando con JSON Formatter e Image Compressor). |
| **12** | `software` | *Productividad* | **Mejores herramientas gratuitas online para estudiantes y desarrolladores** | Curaduría de utilidades web prácticas sin instalación, incluyendo la suite de CodeSplash. |
| **13** | `moviles` | *Optimización Móvil* | **Cómo funciona realmente la RAM y el almacenamiento en Android e iOS** | Gestión técnica de memoria, caché y optimización de espacio multimedia. |
| **14** | `moviles` | *Hardware Móvil* | **Procesadores móviles, pantallas OLED/AMOLED y baterías: guía de especificaciones** | Cómo interpretar fichas técnicas de smartphones con criterio real. |
| **15** | `moviles` | *Seguridad Móvil* | **Seguridad en smartphones: permisos, redes Wi-Fi públicas y protección de datos** | Medidas prácticas para blindar dispositivos móviles en el día a día. |

---

**Fin del documento --- Plan Editorial y Estrategia de Aprendizaje (EDITORIAL_PLAN.md)**