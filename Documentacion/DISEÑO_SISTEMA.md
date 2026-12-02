# CodeSplash --- Sistema de Diseño y Lenguaje Visual

**Nombre del proyecto:** CodeSplash
**Versión del documento:** 1.0
**Estado:** Planificación y documentación
**Basado en:** `PROJECT.md` (v2.0), `REQUERIMIENTOS.md` (v1.0) y `ARQUITECTURA.md` (v1.0)

---

## 1. Filosofía visual y concepto de marca

CodeSplash adopta una dirección estética **"Cyber-Aqua Tech"**: un diseño oscuro profundo, moderno y dinámico que huye de las plantillas planas tradicionales mediante capas translúcidas (*glassmorphism* sutil), iluminación perimetral reactiva y micro-interacciones inspiradas en la fluidez del agua y la precisión del código.

### Pilares del lenguaje visual
1. **Profundidad atmosférica:** Fondos oscuros azulados (nunca negro puro `#000000` para evitar fatiga visual) con gradientes radiales ambientales muy sutiles.
2. **Azul Piscina como energía visual:** El azul piscina actúa como guía de atención para acciones principales, estados activos, focos y detalles luminosos.
3. **Dinamismo con propósito:** Movimiento fluido, rápido y elástico (ondulaciones, elevación de tarjetas, brillo en bordes) acelerado por hardware (GPU) para no penalizar el rendimiento.
4. **Claridad funcional en herramientas:** En las herramientas digitales, la estética potencia la usabilidad: zonas de arrastre (dropzones) reactivas, retroalimentación inmediata y jerarquía visual impecable.

---

## 2. Paleta de colores (Tokens)

### 2.1 Fondos y Superficies (Dark Mode Nativo)
| Token | Valor HEX | Uso principal |
| :--- | :--- | :--- |
| `--bg-base` | `#060B14` | Fondo principal del sitio (azul abismo profundo). |
| `--bg-surface` | `#0D1524` | Tarjetas de artículos, paneles de herramientas y contenedores base. |
| `--bg-surface-elevated` | `#131F35` | Estados hover en tarjetas, modales, desplegables y áreas interactivas. |
| `--bg-glass` | `rgba(13, 21, 36, 0.72)` | Encabezado fijo (header) y paneles flotantes con `backdrop-filter: blur(12px)`. |

### 2.2 Color de Marca: Azul Piscina (Pool Blue / Aqua)
| Token | Valor HEX | Uso principal |
| :--- | :--- | :--- |
| `--brand-primary` | `#00D4FF` | Azul piscina vibrante: botones primarios, enlaces activos, iconos clave e indicadores. |
| `--brand-primary-hover` | `#38E1FF` | Estado hover de botones y elementos interactivos principales. |
| `--brand-primary-muted` | `rgba(0, 212, 255, 0.14)` | Fondos de badges, etiquetas de categoría activa y resaltados suaves. |
| `--brand-secondary` | `#0284C7` | Azul oceánico profundo para degradados de acento y estados presionados. |
| `--brand-glow` | `rgba(0, 212, 255, 0.35)` | Sombras luminosas (*box-shadow*) en focos y elementos destacados. |

### 2.3 Texto y Bordes
| Token | Valor HEX | Contraste y uso |
| :--- | :--- | :--- |
| `--text-primary` | `#F1F5F9` | Títulos y texto principal (contraste > 14:1 sobre `--bg-base`, cumple WCAG AAA). |
| `--text-secondary` | `#94A3B8` | Extractos, descripciones, metadatos y etiquetas secundarias (cumple WCAG AA). |
| `--text-muted` | `#8190A5` | Placeholders, pies de foto y texto deshabilitado. Ajustado en la Fase 8 (antes `#64748B`, 3,8:1) para cumplir WCAG AA (≥ 4,5:1) sobre todas las superficies. |
| `--text-on-brand` | `#04101D` | Texto oscuro sobre botones `--brand-primary` para garantizar máxima legibilidad. |
| `--border-subtle` | `rgba(148, 163, 184, 0.14)` | Separadores y bordes en reposo. |
| `--border-active` | `rgba(0, 212, 255, 0.45)` | Bordes al pasar el cursor (hover) o enfocar (focus) una tarjeta o herramienta. |

### 2.4 Colores Semánticos (Estados de Herramientas)
- **Éxito (`--status-success`):** `#10B981` (JSON válido, imagen optimizada, contraseña copiada).
- **Advertencia (`--status-warning`):** `#F59E0B` (Contraseña de fortaleza media, archivo grande).
- **Error (`--status-error`):** `#EF4444` (Error de sintaxis JSON, formato no soportado).
- **Info (`--status-info`):** `#00D4FF` (Avisos de procesamiento local 100 % en navegador).

---

## 3. Tipografía y jerarquía

Se utilizarán fuentes modernas optimizadas para lectura técnica y pantallas digitales, cargadas localmente o mediante `@fontsource` para evitar saltos visuales (CLS = 0):

1. **Títulos y Display (`--font-display`):** **Space Grotesk** o **Plus Jakarta Sans** (pesos `600`, `700`). Aporta un carácter geométrico, moderno y tecnológico.
2. **Cuerpo de texto e Interfaz (`--font-sans`):** **Inter** (pesos `400`, `500`, `600`). Excelente legibilidad en artículos largos y controles de herramientas.
3. **Código y Herramientas (`--font-mono`):** **JetBrains Mono** (pesos `400`, `500`). Obligatoria para bloques de código en el blog, el Formateador JSON y la visualización de contraseñas generadas.

### Escala tipográfica base
- **H1 (Hero / Título principal):** `2.25rem` (móvil) a `3.25rem` (escritorio), `line-height: 1.15`, `letter-spacing: -0.02em`.
- **H2 (Secciones):** `1.75rem` a `2.25rem`, `line-height: 1.25`.
- **H3 (Tarjetas / Subsecciones):** `1.25rem` a `1.5rem`, `line-height: 1.35`.
- **Cuerpo de artículo:** `1.0625rem` (`17px`), `line-height: 1.75`, ancho máximo de lectura `68ch` para comodidad visual.
- **Código / Monospace:** `0.9rem` (`14.5px`), `line-height: 1.6`.

---

## 4. Dinamismo, movimiento y micro-interacciones

Para lograr una interfaz viva y superior a los diseños estáticos convencionales, sin comprometer la velocidad de carga:

1. **Principio de rendimiento (GPU-Only):** Todas las animaciones utilizarán exclusivamente propiedades compuestas (`transform`, `opacity`, `clip-path`) y transiciones CSS/Framer Motion ligeras dentro de islas React.
2. **Efecto "Splash & Glow" en tarjetas:**
   - Al pasar el cursor sobre tarjetas de herramientas o artículos, el borde transiciona suavemente hacia `--border-active` (`250ms cubic-bezier(0.16, 1, 0.3, 1)`), con una ligera elevación (`translateY(-3px)`) y un resplandor sutil radial.
3. **Micro-interacciones de acción:**
   - Botón principal con efecto de onda (*ripple*) o destello horizontal sutil al hacer hover.
   - Botones de "Copiar" con transición animada de icono (`Copiar` → `✓ Copiado` en verde esmeralda durante 2 segundos).
   - Zonas de carga de archivos (Dropzones) con animación de pulso magnético en el borde azul piscina cuando se arrastra un archivo sobre ellas.
4. **Transiciones de entrada:** Aparición escalonada (*stagger fade-up*) suave en las cuadrículas de inicio y resultados de búsqueda.
5. **Accesibilidad de movimiento:** Respeto estricto a la media query `@media (prefers-reduced-motion: reduce)`, desactivando desplazamientos y pulsos automáticos para usuarios sensibles al movimiento.

---

## 5. Mascota / Avatar de Marca: "Gota Digital" (Fase futura)

CodeSplash incorporará en una etapa posterior un **personaje/avatar propio**: una mascota estilizada con forma de **gota de agua digital / cibernética** en tonos azul piscina con rasgos visuales de código (por ejemplo, visor luminoso con símbolos `</>` o `{ }` y expresiones dinámicas).

### Lineamientos previstos para su integración futura
- **Formato técnico:** SVG vectorial animado por CSS/JS o animación ligera Lottie/Rive (< 30 KB) para garantizar nitidez infinita en pantallas Retina y cero impacto en el rendimiento.
- **Ubicaciones reservadas en la arquitectura visual:**
  1. **Hero de la página de inicio:** Acompañando el mensaje principal con animación sutil de flotación/respiración y parpadeo interactivo.
  2. **Estados de herramientas:** Reaccionando visualmente según el estado (ej. celebrando al comprimir una imagen con éxito, o mostrando gesto de alerta amistosa ante un error de sintaxis JSON).
  3. **Estados vacíos y Página 404:** Ilustrando búsquedas sin resultados o rutas no encontradas de forma cercana.
- **Alcance en el MVP:** En la primera versión, estos espacios funcionarán limpiamente con iconografía vectorial moderna (`Lucide Icons`), dejando los contenedores listos (`MascotSlot`) para insertar el personaje animado en una actualización posterior sin alterar la maquetación.

---

## 6. Componentes base del Sistema de Diseño

- **Navbar (Barra superior):** Fija (`sticky top-0`), fondo `--bg-glass` con desenfoque, logo CodeSplash (con icono de gota/código), enlaces principales, botón de acceso rápido al buscador (`Ctrl + K` / `Cmd + K`) y menú hamburguesa animado en móvil.
- **Botones:**
  - *Primario:* Fondo `--brand-primary`, texto `--text-on-brand`, bordes redondeados (`rounded-xl`), brillo sutil en hover.
  - *Secundario:* Fondo `--bg-surface-elevated`, borde `--border-subtle`, texto `--text-primary`.
  - *Ghost:* Transparente con hover en `--brand-primary-muted`.
- **Tarjetas de Herramientas (`ToolCard`):** Contenedor con borde luminoso reactivo, badge de familia (*Developer*, *Image*, *Security*), icono en contenedor azul piscina translúcido, título, descripción breve y etiqueta de *"100 % Local"*.
- **Tarjetas de Artículos (`ArticleCard`):** Imagen panorámica (`16:9`) con zoom suave en hover, badge de categoría, título, extracto de 2 líneas, fecha y tiempo estimado de lectura.
- **Contenedor de Herramienta (`ToolWorkspace`):** Área de trabajo amplia y centrada (`max-w-5xl`), dividida claramente en panel de entrada/configuración y panel de salida/previsualización, con barra de privacidad visible.

---

## 7. Espaciado, cuadrícula y puntos de ruptura (Responsive)

- **Sistema de espaciado:** Escala base de `4px` (`0.25rem`). Espaciado generoso entre secciones (`py-12` en móvil, `py-20` en escritorio) para mantener estética limpia y futurista.
- **Contenedor máximo:** `max-w-7xl` (`1280px`) para grillas generales; `max-w-5xl` (`1024px`) para herramientas; `max-w-3xl` (`768px`) para lectura de artículos.
- **Breakpoints (Tailwind estándar):**
  - `sm`: `640px` (móviles grandes)
  - `md`: `768px` (tablets)
  - `lg`: `1024px` (portátiles)
  - `xl`: `1280px` (escritorio amplio)

---

**Fin del documento --- Sistema de Diseño y Lenguaje Visual (DESIGN_SYSTEM.md)**