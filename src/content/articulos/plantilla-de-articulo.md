---
# Plantilla de referencia (PLAN_EDITORIAL §4). Es un borrador: solo se ve con `pnpm run dev`.
# Copia este archivo, renómbralo con el slug SEO del artículo y cambia draft a false para publicarlo.
title: 'Plantilla de artículo: estructura estándar de CodeSplash'
description: 'Ejemplo de referencia con la estructura, el frontmatter y los elementos de formato que debe seguir todo artículo del blog.'
category: programacion
pubDate: 2026-12-01
tags: ['plantilla', 'guía editorial']
featured: false
draft: true
# heroImage: ../../assets/blog/nombre-imagen.webp
# heroImageAlt: 'Descripción precisa de la imagen'
# series: 'Aprende a Programar'
# seriesOrder: 1
---

Esta introducción plantea en dos o tres párrafos **qué aprenderá el lector**, qué problema resuelve y qué nivel previo necesita. Debe ser cercana y directa.

Si el artículo forma parte de una ruta, la navegación de la serie aparece automáticamente encima de este texto.

## Primer bloque del desarrollo

Párrafos claros y fáciles de escanear. Usa listas con viñetas para conceptos clave:

- Un concepto importante.
- Otro concepto relacionado.
- Un tercer punto con `código en línea`.

### Pasos secuenciales

1. Primer paso.
2. Segundo paso.
3. Tercer paso.

## Ejemplo de código

Los bloques de código van comentados en español:

```js
// Suma dos números y devuelve el resultado
function sumar(a, b) {
  return a + b;
}

console.log(sumar(2, 3)); // 5
```

## Errores comunes y cómo solucionarlos

> Consejo: los bloques de cita sirven para destacar advertencias o tips prácticos.

| Error | Solución |
| :--- | :--- |
| Olvidar el `return` | Revisa que la función devuelva un valor. |
| Mezclar tipos | Convierte los valores antes de operar. |

## Resumen y siguiente paso

Cierra con un resumen práctico e invita al lector a aplicar lo aprendido o a continuar con la siguiente lección. Si encaja de forma natural, recomienda una herramienta, por ejemplo el [Formateador JSON](/herramientas/formateador-json/).
