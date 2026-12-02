---
title: 'JSON, WebP, PNG y JPG: guía técnica de formatos de datos e imágenes'
description: 'Cómo funcionan por dentro JSON, JPG, PNG y WebP, cuándo conviene usar cada uno y cómo optimizarlos para que tus aplicaciones y webs sean más rápidas.'
category: software
pubDate: 2026-12-01
tags: ['formatos', 'json', 'imágenes', 'webp', 'optimización web']
featured: false
draft: false
---

Cada vez que una web carga, viajan por la red dos tipos de archivos que dominan el tráfico: **datos** (muy a menudo en JSON) e **imágenes** (JPG, PNG, WebP…). Elegir bien el formato y optimizarlo es una de las formas más sencillas de conseguir aplicaciones más rápidas y webs que cargan en un instante.

En esta guía verás cómo funciona cada formato por dentro, sus ventajas y limitaciones, y qué elegir en cada situación. Es útil tanto si programas como si simplemente quieres entender por qué una imagen pesa 5 MB y otra, aparentemente igual, 200 KB.

## JSON: el idioma común de los datos

**JSON** (*JavaScript Object Notation*) es un formato de texto para representar datos estructurados. Aunque nació de JavaScript, hoy es independiente del lenguaje: lo usan las APIs web, los archivos de configuración, las bases de datos documentales y casi cualquier sistema que intercambie información.

### Sintaxis y tipos de datos

JSON solo admite seis tipos de valores:

| Tipo | Ejemplo |
| :--- | :--- |
| Cadena de texto | `"Hola"` (siempre con comillas dobles) |
| Número | `42`, `-3.14`, `1.5e10` |
| Booleano | `true`, `false` |
| Nulo | `null` |
| Objeto | `{ "clave": "valor" }` |
| Array | `[1, 2, 3]` |

Un ejemplo realista:

```json
{
  "id": 1024,
  "nombre": "Ana García",
  "activo": true,
  "etiquetas": ["admin", "editor"],
  "direccion": {
    "ciudad": "Bogotá",
    "codigoPostal": null
  }
}
```

### Las reglas que más errores provocan

JSON es estricto. Estos detalles, que otros formatos permiten, en JSON provocan errores:

- **Las claves siempre van entre comillas dobles:** `{ nombre: "Ana" }` no es JSON válido.
- **No se permiten comillas simples:** `'texto'` no es válido.
- **No se permiten comas finales:** `[1, 2, 3,]` falla.
- **No hay comentarios:** ni `//` ni `/* */`.
- **No existen** `undefined`, `NaN` ni `Infinity`.

### Un detalle avanzado: números grandes

El estándar JSON no limita el tamaño de los números, pero muchos lenguajes sí. En JavaScript, `JSON.parse` convierte los números a coma flotante de 64 bits, que solo representa con exactitud enteros hasta 2⁵³ − 1 (9 007 199 254 740 991). Un identificador mayor puede cambiar silenciosamente:

```js
JSON.parse('{"id": 9007199254740993}').id; // 9007199254740992
```

Por eso muchas APIs envían los identificadores grandes como cadenas de texto.

### Formatear y minificar

El mismo JSON puede escribirse **formateado** (con saltos de línea e indentación, fácil de leer) o **minificado** (todo en una línea, sin espacios, más ligero para transmitir). Los datos son idénticos; solo cambia el tamaño y la legibilidad.

> Con nuestro [Formateador y Validador JSON](/herramientas/formateador-json/) puedes pasar de un formato a otro, ver cuánto ahorras al minificar y localizar la línea y la columna exactas de cualquier error de sintaxis. Todo ocurre en tu navegador, así que tus datos no salen de tu equipo.

## Cómo se representa una imagen digital

Antes de ver los formatos de imagen, conviene entender qué guardan. Una imagen de mapa de bits es una cuadrícula de **píxeles**, y cada píxel tiene normalmente tres canales de color (rojo, verde y azul) y, a veces, un cuarto canal de **transparencia** (alfa).

Una foto de 4000 × 3000 píxeles tiene 12 millones de píxeles. Sin comprimir, con 3 bytes por píxel, ocuparía unos **36 MB**. La compresión es lo que permite reducir ese tamaño drásticamente, y hay dos grandes estrategias:

- **Compresión sin pérdida:** reduce el tamaño sin cambiar ni un solo píxel. Al descomprimir obtienes exactamente la imagen original.
- **Compresión con pérdida:** descarta información que el ojo humano apenas percibe. Consigue archivos mucho más pequeños a cambio de una pérdida de calidad, controlable con un parámetro de **calidad**.

## JPG (JPEG): el estándar de la fotografía

**JPEG** existe desde principios de los años noventa y sigue siendo el formato más extendido para fotos.

**Cómo funciona:** divide la imagen en bloques de 8 × 8 píxeles, los transforma matemáticamente (con la transformada discreta del coseno) y descarta los detalles finos que el ojo apenas percibe. Además, suele guardar el color con menos resolución que el brillo, porque somos más sensibles a la luminosidad que al color.

- ✅ Excelente para **fotografías** y degradados naturales.
- ✅ Compatibilidad universal.
- ❌ **Sin transparencia.**
- ❌ Genera artefactos visibles (bloques, halos) en textos, líneas nítidas y calidades bajas.
- ❌ Cada vez que se edita y se vuelve a guardar, pierde algo más de calidad.

## PNG: precisión sin pérdida

**PNG** se creó en los años noventa como alternativa libre a GIF.

**Cómo funciona:** aplica un filtro a cada fila de píxeles para hacerla más predecible y después la comprime con el algoritmo **DEFLATE** (el mismo que usan los archivos ZIP). No descarta ninguna información.

- ✅ **Sin pérdida:** perfecto para capturas de pantalla, logotipos, iconos, gráficos y textos.
- ✅ **Transparencia completa** con canal alfa.
- ❌ Las **fotografías** en PNG pesan muchísimo más que en JPG o WebP.

## WebP: el formato moderno para la web

**WebP** fue desarrollado por Google y hoy es compatible con todos los navegadores modernos.

**Cómo funciona:** ofrece dos modos. El modo **con pérdida** se basa en la tecnología del códec de vídeo VP8 y predice cada bloque a partir de sus vecinos, guardando solo las diferencias. El modo **sin pérdida** usa técnicas propias más avanzadas que las de PNG.

- ✅ Archivos **más ligeros** que JPG y PNG con una calidad visual equivalente. Según los estudios de Google, alrededor de un 25–35 % menos que JPG en modo con pérdida.
- ✅ **Transparencia** también en el modo con pérdida (algo imposible en JPG).
- ✅ Admite **animación**, como alternativa mucho más ligera que GIF.
- ❌ Algunos programas de edición antiguos no lo abren.

## ¿Y AVIF?

**AVIF** es un formato todavía más reciente, basado en el códec de vídeo AV1. Suele comprimir aún mejor que WebP y admite alto rango dinámico (HDR), pero su codificación es más lenta y su soporte en herramientas es algo menor. Es una excelente opción para webs que pueden servir varios formatos.

## Comparativa rápida

| Formato | Compresión | Transparencia | Animación | Ideal para |
| :--- | :--- | :--- | :--- | :--- |
| JPG | Con pérdida | No | No | Fotografías con máxima compatibilidad |
| PNG | Sin pérdida | Sí | No* | Capturas, logotipos, gráficos, texto |
| WebP | Ambas | Sí | Sí | Casi todo en la web |
| AVIF | Ambas | Sí | Sí | Webs que priorizan el peso mínimo |

\* Existe una variante animada (APNG), aunque se usa poco.

## Qué formato elegir en cada caso

1. **Foto para una web:** WebP con calidad entre 75 y 85 (o AVIF si tu flujo lo permite). JPG como alternativa universal.
2. **Captura de pantalla o diagrama:** PNG, o WebP sin pérdida para reducir peso.
3. **Logotipo o icono:** SVG si es un gráfico vectorial; si no, PNG o WebP con transparencia.
4. **Imagen con transparencia y fotográfica** (por ejemplo, un producto recortado): WebP con pérdida.
5. **Foto para imprimir o archivar:** el original en máxima calidad; optimiza solo las copias para la web.

## Cómo optimizar imágenes para la web

El formato es solo una parte. Para que una imagen pese lo mínimo:

- **Redimensiona a su tamaño real de visualización.** Subir una foto de 4000 px de ancho para mostrarla a 800 px desperdicia la mayor parte de los datos. Es, con diferencia, la optimización más eficaz.
- **Ajusta la calidad:** entre 75 y 85 suele ser indistinguible del original a simple vista y reduce mucho el peso.
- **Elimina los metadatos:** las fotos de móvil incluyen datos EXIF como el modelo de cámara y, a menudo, la **ubicación GPS** exacta. Además de pesar, pueden comprometer tu privacidad.
- **Usa atributos de carga diferida** (`loading="lazy"`) y define siempre `width` y `height` en HTML para evitar saltos en el diseño.
- **Sirve versiones según la pantalla** con el atributo `srcset`.

> Nuestro [Compresor y Redimensionador de Imágenes](/herramientas/compresor-imagenes/) aplica todo esto desde el navegador: convierte entre JPG, PNG y WebP, ajusta la calidad y las dimensiones, elimina los metadatos EXIF y GPS, y te muestra una comparativa antes/después. Tus imágenes no se suben a ningún servidor.

## Errores comunes

| Error | Consecuencia | Solución |
| :--- | :--- | :--- |
| Guardar fotos en PNG | Archivos enormes | Usa WebP o JPG para fotografías |
| Guardar logotipos o texto en JPG | Bordes borrosos y artefactos | Usa SVG, PNG o WebP sin pérdida |
| Subir imágenes sin redimensionar | Webs lentas y consumo de datos | Redimensiona al tamaño de visualización |
| Recomprimir varias veces un JPG | Pérdida de calidad acumulada | Edita siempre desde el original |
| Comas finales o comillas simples en JSON | Errores de sintaxis | Valida el JSON antes de usarlo |
| Enviar IDs enormes como números en JSON | Pérdida de precisión en JavaScript | Envíalos como cadenas de texto |

## Resumen y siguiente paso

**JSON** es el formato universal para intercambiar datos: sencillo, legible y estricto con su sintaxis. En imágenes, **JPG** sigue siendo útil para fotos con máxima compatibilidad, **PNG** brilla en gráficos y capturas sin pérdida, y **WebP** (junto con AVIF) es la mejor opción general para la web moderna. Pero la mayor optimización siempre es **redimensionar** al tamaño real.

Revisa las imágenes de tu próximo proyecto o de tu web actual: es muy probable que puedas reducir su peso a la mitad sin que nadie note la diferencia. Y si buscas más utilidades de este tipo, descubre nuestra selección de [herramientas gratuitas online para estudiantes y desarrolladores](/blog/herramientas-gratuitas-online/).
