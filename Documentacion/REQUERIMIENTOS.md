# CodeSplash --- Especificación de Requisitos (SRS)

**Nombre del proyecto:** CodeSplash
**Versión del documento:** 1.0
**Estado:** Planificación y documentación
**Basado en:** `PROJECT.md` (v2.0)

---

## 1. Propósito y alcance del documento

Este documento define los requisitos funcionales, requisitos no funcionales, comportamiento de las secciones, especificaciones de las herramientas iniciales, historias de usuario y criterios de aceptación para **CodeSplash**.

Establece la línea base obligatoria para el **MVP (Producto Mínimo Viable)** y define las bases estructurales para la escalabilidad futura de la plataforma como portal editorial y suite de herramientas digitales.

---

## 2. Definición de alcance: MVP vs. Fases futuras

### 2.1 Incluido en el MVP (Versión 1.0)
- **Página de Inicio híbrida:** Acceso directo a herramientas destacadas y últimas publicaciones del blog.
- **Tech Blog (Sistema Editorial):** 4 categorías principales (*Informática, Móviles, Software, Programación*) con 15 artículos iniciales en Markdown/MDX.
- **Suite de Herramientas (Catálogo inicial):** Directorio general de herramientas y 3 utilidades funcionales ejecutadas 100 % en el navegador:
  1. Formateador y Validador JSON (*Developer Tools*).
  2. Compresor y Redimensionador de Imágenes (*Image Tools*).
  3. Generador de Contraseñas Seguras (*Security Tools*).
- **Buscador unificado:** Búsqueda estática instantánea en cliente sobre artículos y herramientas.
- **Páginas institucionales y legales:** *Sobre CodeSplash*, *Contacto*, *Política de Privacidad / Aviso Legal* y página de error *404*.
- **SEO técnico y analítica:** Metadatos dinámicos, sitemap, `robots.txt`, datos estructurados, analítica web y compatibilidad con Google Search Console.
- **Preparación comercial no invasiva:** Espacios estructurales previstos para publicidad/afiliados sin activar anuncios invasivos en el lanzamiento.

### 2.2 Excluido del MVP (Reservado para fases posteriores)
- Herramientas secundarias de navegador (Generador QR, Calculadora de subredes IP, Conversor de colores, Base64, Regex, UUID).
- Herramientas con procesamiento en servidor (PDF Tools avanzados y File Converter con motores tipo LibreOffice).
- Sistema de registro/inicio de sesión de usuarios, paneles de control y planes Freemium de pago.
- Comentarios nativos en artículos.

---

## 3. Requisitos Funcionales (RF)

### 3.1 Navegación y Estructura General
- **RF-01 (Navegación principal):** El sitio contará con un encabezado persistente y responsive con enlaces claros a: *Inicio*, *Herramientas*, *Blog* (con acceso a sus 4 categorías) y el *Buscador*.
- **RF-02 (Pie de página):** Incluirá enlaces rápidos a las categorías del blog, familias de herramientas, *Sobre CodeSplash*, *Contacto* y *Política de Privacidad / Aviso Legal*.
- **RF-03 (Página de inicio):** Mostrará una sección principal (Hero) orientada a la propuesta de valor dual, tarjetas de acceso directo a las 3 herramientas del MVP, artículos destacados/recientes y bloques exploratorios por categoría.
- **RF-04 (Página 404):** Ante cualquier ruta inexistente, mostrará una página personalizada en español con enlaces de retorno a Herramientas, Blog e Inicio.

### 3.2 Módulo Editorial (Tech Blog)
- **RF-05 (Categorías editoriales):** Cada artículo pertenecerá a una de las 4 categorías oficiales: `informatica`, `moviles`, `software` o `programacion`.
- **RF-06 (Listado por categoría):** Cada categoría tendrá su propia vista con descripción temática y listado de artículos ordenados cronológicamente (más recientes primero), con paginación cuando supere los 9 artículos.
- **RF-07 (Vista de artículo individual):** Mostrará título, categoría, fecha de publicación, fecha de última actualización (si aplica), tiempo estimado de lectura, imagen destacada con texto alternativo, tabla de contenidos (en artículos extensos), cuerpo formateado en Markdown/MDX y artículos relacionados.
- **RF-08 (Soporte técnico en artículos):** Permitirá bloques de código con resaltado de sintaxis y botón para copiar código con un clic.

### 3.3 Módulo de Herramientas Digitales (General)
- **RF-09 (Directorio de herramientas):** Existirá una página `/herramientas` que agrupe las utilidades por familia (*Developer Tools*, *Image Tools*, *Security Tools*, y etiquetas de *"Próximamente"* para *PDF Tools*, *File Converter* y *Productivity Tools* si se decide mostrar la hoja de ruta).
- **RF-10 (Aviso de privacidad local):** Toda herramienta del MVP mostrará de forma clara y visible un aviso indicando que **el procesamiento se realiza 100 % localmente en el navegador del usuario y ningún dato o archivo se envía a servidores externos**.
- **RF-11 (Arquitectura extensible):** Cada herramienta existirá como un módulo independiente con su propia ruta SEO (`/herramientas/<slug>`), metadatos, interfaz interactiva y breve guía de uso debajo de la herramienta.

### 3.4 Especificación de las 3 Herramientas del MVP

#### Herramienta 1: Formateador y Validador JSON (`Developer Tools`)
- **RF-12 (Entrada de datos):** Área de texto para pegar código JSON y opción de cargar un archivo `.json` local o probar con un JSON de ejemplo.
- **RF-13 (Validación y errores):** Detectar automáticamente si el JSON es válido o inválido. En caso de error de sintaxis, mostrar un mensaje claro indicando la naturaleza del error y, en lo posible, la línea o posición aproximada.
- **RF-14 (Formateo y minificación):** Permitir embellecer (prettify) el JSON con indentación configurable (2 o 4 espacios) y minificarlo (compactar en una sola línea).
- **RF-15 (Visualización y salida):** Mostrar el resultado organizado con resaltado de sintaxis y permitir copiarlo al portapapeles con confirmación visual o descargarlo como `.json`.
- **RF-16 (Limpieza):** Botón para limpiar entrada y salida rápidamente.

#### Herramienta 2: Compresor y Redimensionador de Imágenes (`Image Tools`)
- **RF-17 (Carga de imágenes):** Permitir arrastrar y soltar (drag & drop) o seleccionar desde el dispositivo imágenes en formato **JPG/JPEG, PNG y WebP** (con límite recomendado de tamaño para evitar bloqueo de memoria del navegador, ej. hasta 20 MB por imagen).
- **RF-18 (Controles de optimización):** Permitir ajustar el nivel de calidad/compresión (ej. deslizador del 10 % al 100 %) y cambiar dimensiones (ancho y alto en píxeles) con opción de mantener la relación de aspecto bloqueada por defecto.
- **RF-19 (Conversión opcional de formato de salida):** Permitir exportar el resultado en el formato original o convertirlo a **WebP, JPG o PNG**.
- **RF-20 (Comparativa y descarga):** Mostrar en tiempo real o tras procesar: peso original, peso final, porcentaje de ahorro obtenido y vista previa. Permitir descargar la imagen optimizada con un clic.
- **RF-21 (Manejo de errores):** Informar claramente si el usuario intenta subir un formato no soportado o un archivo dañado.

#### Herramienta 3: Generador de Contraseñas Seguras (`Security Tools`)
- **RF-22 (Configuración de parámetros):** Permitir definir la longitud mediante control deslizante y campo numérico (rango de 8 a 64 caracteres, valor por defecto recomendado: 16).
- **RF-23 (Conjuntos de caracteres):** Casillas de selección independientes para: Mayúsculas (`A-Z`), Minúsculas (`a-z`), Números (`0-9`) y Símbolos (`!@#$%^&*...`), más opción de excluir caracteres ambiguos (`0`, `O`, `l`, `1`, `I`). Debe impedir desmarcar todas las opciones a la vez.
- **RF-24 (Generación criptográfica):** Utilizar la API nativa del navegador (`crypto.getRandomValues()`) para garantizar aleatoriedad criptográficamente segura en local.
- **RF-25 (Indicador de fortaleza y copiado):** Calcular y mostrar visualmente el nivel de fortaleza/entropía (Débil, Media, Fuerte, Muy Fuerte) y ofrecer botón de generación instantánea y botón de copiado rápido al portapapeles.

### 3.5 Buscador del Sitio
- **RF-26 (Búsqueda estática unificada):** El buscador permitirá consultar simultáneamente artículos del Tech Blog y herramientas disponibles mediante índice estático generado en tiempo de compilación (cero latencia de red externa).
- **RF-27 (Filtros y resultados):** Mostrará resultados diferenciando visualmente si cada coincidencia es una *Herramienta* o un *Artículo* (con su categoría y extracto).
- **RF-28 (Estado sin resultados):** Si no existen coincidencias, mostrará un mensaje útil sugiriendo términos alternativos o enlaces directos a las herramientas y categorías principales.

### 3.6 Páginas Institucionales y Legales
- **RF-29 (Sobre CodeSplash):** Explicará el propósito del proyecto, el enfoque editorial y el compromiso de privacidad en las herramientas.
- **RF-30 (Contacto):** Proporcionará un canal claro de comunicación (correo electrónico visible y/o formulario estático compatible con Netlify Forms sin backend propio).
- **RF-31 (Política de Privacidad y Aviso Legal):** Detallará el uso de analítica, cookies (si aplican), ausencia de almacenamiento de datos procesados en herramientas locales y condiciones de uso.

---

## 4. Requisitos No Funcionales (RNF)

### 4.1 Rendimiento y Optimización
- **RNF-01 (Velocidad de carga):** El sitio debe generar HTML estático por defecto (arquitectura de islas de Astro), cargando JavaScript interactivo únicamente en las herramientas y el buscador.
- **RNF-02 (Métricas objetivo):** Alcanzar puntuaciones superiores a 90/100 en Lighthouse para Rendimiento, Accesibilidad, Buenas Prácticas y SEO en móvil y escritorio.
- **RNF-03 (Optimización de activos):** Las imágenes editoriales se servirán en formatos modernos (WebP/AVIF) con dimensiones definidas y carga diferida (`lazy loading`) fuera del primer pantallazo.

### 4.2 Privacidad y Seguridad
- **RNF-04 (Procesamiento local estricto en MVP):** Ninguna herramienta del MVP enviará archivos, contraseñas o fragmentos JSON a servidores externos ni los guardará en `localStorage` sin consentimiento explícito.
- **RNF-05 (Preparación para backend futuro):** Cuando se incorporen herramientas de servidor en fases futuras (ej. LibreOffice para PDF), deberán operar bajo conexiones HTTPS, límites estrictos de tamaño/tiempo y borrado automático inmediato de archivos temporales tras la descarga.
- **RNF-06 (Protección de credenciales):** Ninguna clave de API o identificador sensible se expondrá en el código fuente público; se gestionará mediante variables de entorno en Netlify.

### 4.3 Escalabilidad y Mantenibilidad
- **RNF-07 (Modularidad de herramientas):** Añadir una nueva herramienta en el futuro no debe requerir modificar el núcleo del blog ni reconstruir la navegación; bastará con registrar su definición y componente en el catálogo modular.
- **RNF-08 (Contenido desacoplado):** Los artículos estarán gestionados mediante colecciones tipadas de Astro (Content Collections) con validación de esquema (título, fecha, categoría, descripción, etc.).

### 4.4 Usabilidad, Diseño y Accesibilidad
- **RNF-09 (Diseño responsive):** Totalmente funcional desde pantallas móviles pequeñas (`360px`) hasta monitores de escritorio (`1440px+`).
- **RNF-10 (Identidad visual):** Tema oscuro nativo con azul piscina como color de acento principal, garantizando contraste suficiente según pautas WCAG AA.
- **RNF-11 (Accesibilidad básica):** Navegación completa por teclado, etiquetas `aria-label` en botones de iconos, estados de foco visibles y textos alternativos obligatorios en imágenes.

### 4.5 SEO y Analítica
- **RNF-12 (SEO técnico):** URLs limpias y semánticas en español, etiquetas `<title>` y `<meta name="description">` únicas por página, etiquetas Open Graph, `canonical`, `sitemap.xml` automático y `robots.txt`.
- **RNF-13 (Datos estructurados):** Implementación de Schema.org (`Article`/`TechArticle` para publicaciones y `WebApplication` para herramientas).
- **RNF-14 (Medición):** Preparación para integrar analítica web ligera/respetuosa con la privacidad y verificación en Google Search Console.

---

## 5. Historias de Usuario y Criterios de Aceptación (MVP)

| ID | Historia de Usuario | Criterios de Aceptación |
| :--- | :--- | :--- |
| **HU-01** | **Como desarrollador**, quiero pegar un JSON desordenado para formatearlo y detectar si tiene errores de sintaxis. | - Al pegar JSON válido y pulsar "Formatear", se muestra indentado y legible.<br>- Si falta una coma o llave, se muestra un mensaje de error claro sin bloquear la página.<br>- Puedo copiar el resultado con un clic. |
| **HU-02** | **Como usuario web**, quiero comprimir y redimensionar una imagen sin subirla a servidores desconocidos. | - Puedo cargar una imagen JPG, PNG o WebP y ajustar su calidad o ancho.<br>- Veo el peso original frente al peso reducido antes de descargar.<br>- La herramienta funciona incluso si desconecto internet tras cargar la página. |
| **HU-03** | **Como usuario preocupado por su seguridad**, quiero generar contraseñas aleatorias fuertes directamente en mi navegador. | - Puedo elegir longitud y tipos de caracteres.<br>- Veo un indicador visual de fortaleza.<br>- La generación ocurre instantáneamente en local y puedo copiarla con un clic. |
| **HU-04** | **Como lector de tecnología**, quiero explorar artículos por categoría y leer tutoriales cómodamente en mi móvil o PC. | - Puedo filtrar por Informática, Móviles, Software o Programación.<br>- Los bloques de código se leen bien en móvil sin desbordar la pantalla y tienen botón de copiar. |
| **HU-05** | **Como visitante**, quiero buscar rápidamente un tema o herramienta desde cualquier página. | - Al escribir en el buscador obtengo sugerencias relevantes de artículos y herramientas.<br>- Si no hay resultados, recibo alternativas útiles. |
| **HU-06** | **Como propietario del proyecto**, quiero agregar nuevas herramientas o artículos en el futuro sin reescribir la plataforma. | - Agregar un archivo `.md`/`.mdx` con los metadatos correctos publica automáticamente el artículo en su categoría y en el buscador.<br>- La estructura de carpetas permite registrar nuevas herramientas como módulos independientes. |

---

## 6. Reglas de negocio y restricciones

1. **Idioma:** Todo el contenido editorial, interfaz de usuario, mensajes de error y metadatos del MVP estarán en **español**.
2. **Cero costos operativos en el MVP:** Todas las herramientas y servicios del MVP deben operar dentro de los planes gratuitos de GitHub y Netlify, sin requerir servidores backend de pago ni bases de datos externas.
3. **Publicidad responsable:** En el MVP no se mostrarán anuncios intrusivos ni ventanas emergentes (pop-ups) que interrumpan el uso de las herramientas o la lectura.

