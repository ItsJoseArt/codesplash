---
title: 'Proyecto práctico: cómo programar una calculadora paso a paso para practicar'
description: 'Construye una calculadora desde cero en Python y JavaScript: funciones, validación de datos, división entre cero y una versión web con HTML.'
category: programacion
pubDate: 2026-12-01
tags: ['aprender a programar', 'proyecto práctico', 'python', 'javascript', 'principiantes']
featured: false
draft: false
series: 'Aprende a Programar'
seriesOrder: 3
---

Ha llegado el momento de construir tu primer proyecto completo. Una calculadora parece sencilla, pero obliga a combinar todo lo aprendido: variables, condicionales, bucles, **funciones** y algo nuevo y fundamental: **manejar los errores** cuando el usuario escribe algo inesperado.

En esta tercera lección de **Aprende a Programar** construirás la calculadora en tres versiones: una de consola en **Python**, la misma lógica en **JavaScript** y una pequeña **versión web** con HTML. Avanzaremos por pasos, mejorando el programa en cada uno, igual que se hace en proyectos reales.

## Paso 0: Piensa antes de programar

Antes de escribir código, describe qué debe hacer el programa:

1. Pedir un primer número.
2. Pedir una operación: suma, resta, multiplicación o división.
3. Pedir un segundo número.
4. Calcular y mostrar el resultado.
5. Preguntar si se quiere hacer otra operación.

Y piensa en lo que puede salir mal:

- El usuario escribe texto en lugar de un número.
- Elige una operación que no existe.
- Intenta dividir entre cero.

Esta lista de casos problemáticos es tan importante como la funcionalidad principal.

## Paso 1: Una función para cada operación

Las **funciones** agrupan código reutilizable bajo un nombre. Reciben datos (**parámetros**) y devuelven un resultado con `return`.

```python
def sumar(a, b):
    return a + b

def restar(a, b):
    return a - b

def multiplicar(a, b):
    return a * b

def dividir(a, b):
    return a / b

print(sumar(8, 2))        # 10
print(dividir(8, 2))      # 4.0
```

Dividir las operaciones en funciones pequeñas hace que el código sea fácil de leer, de probar y de ampliar.

## Paso 2: Una función que elija la operación

Ahora creamos una función central que recibe dos números y un símbolo, y decide qué hacer. Aquí gestionamos ya la **división entre cero**:

```python
def calcular(a, operador, b):
    """Devuelve el resultado de aplicar el operador a dos números."""
    if operador == "+":
        return sumar(a, b)
    elif operador == "-":
        return restar(a, b)
    elif operador == "*":
        return multiplicar(a, b)
    elif operador == "/":
        if b == 0:
            raise ValueError("No se puede dividir entre cero")
        return dividir(a, b)
    else:
        raise ValueError(f"Operación no válida: {operador}")
```

`raise` **lanza un error** con un mensaje claro. Así, quien llame a `calcular` sabrá exactamente qué falló, en lugar de recibir un resultado incorrecto.

## Paso 3: Pedir números de forma segura

La función `input()` siempre devuelve **texto**. Para operar hay que convertirlo con `float()`, pero si el usuario escribe "hola", el programa fallaría. Lo resolvemos con `try/except`, que **captura el error** y nos deja reaccionar:

```python
def pedir_numero(mensaje):
    """Pide un número hasta que el usuario escriba uno válido."""
    while True:
        texto = input(mensaje).replace(",", ".")
        try:
            return float(texto)
        except ValueError:
            print("Eso no es un número. Inténtalo de nuevo.")
```

Fíjate en dos detalles:

- El bucle `while True` repite la pregunta hasta obtener un número válido; el `return` sale de la función en cuanto lo consigue.
- `.replace(",", ".")` permite escribir decimales con coma, como es habitual en español (`3,5`).

## Paso 4: El programa completo en Python

Unimos todas las piezas con un bucle principal que permite hacer varias operaciones seguidas:

```python
def sumar(a, b):
    return a + b

def restar(a, b):
    return a - b

def multiplicar(a, b):
    return a * b

def dividir(a, b):
    return a / b

def calcular(a, operador, b):
    """Devuelve el resultado de aplicar el operador a dos números."""
    if operador == "+":
        return sumar(a, b)
    elif operador == "-":
        return restar(a, b)
    elif operador == "*":
        return multiplicar(a, b)
    elif operador == "/":
        if b == 0:
            raise ValueError("No se puede dividir entre cero")
        return dividir(a, b)
    else:
        raise ValueError(f"Operación no válida: {operador}")

def pedir_numero(mensaje):
    """Pide un número hasta que el usuario escriba uno válido."""
    while True:
        texto = input(mensaje).replace(",", ".")
        try:
            return float(texto)
        except ValueError:
            print("Eso no es un número. Inténtalo de nuevo.")

def main():
    print("=== Calculadora CodeSplash ===")
    while True:
        a = pedir_numero("Primer número: ")
        operador = input("Operación (+, -, *, /): ").strip()
        b = pedir_numero("Segundo número: ")

        try:
            resultado = calcular(a, operador, b)
            print(f"Resultado: {a:g} {operador} {b:g} = {resultado:g}")
        except ValueError as error:
            print(f"Error: {error}")

        otra = input("¿Otra operación? (s/n): ").strip().lower()
        if otra != "s":
            print("¡Hasta pronto!")
            break

if __name__ == "__main__":
    main()
```

Guárdalo como `calculadora.py` y ejecútalo con `python calculadora.py`. Una sesión de ejemplo:

```text
=== Calculadora CodeSplash ===
Primer número: 7,5
Operación (+, -, *, /): *
Segundo número: 2
Resultado: 7.5 * 2 = 15
¿Otra operación? (s/n): s
Primer número: 10
Operación (+, -, *, /): /
Segundo número: 0
Error: No se puede dividir entre cero
¿Otra operación? (s/n): n
¡Hasta pronto!
```

Dos detalles más del código:

- El formato `:g` muestra los números sin decimales innecesarios (`15` en lugar de `15.0`).
- `if __name__ == "__main__":` hace que `main()` solo se ejecute al lanzar el archivo directamente, no si lo importas desde otro archivo. Es una convención muy habitual en Python.

## Paso 5: Mejora con un diccionario

Cuando una cadena de `if/elif` crece, un **diccionario** que asocie cada símbolo con su función suele ser más limpio y fácil de ampliar:

```python
OPERACIONES = {
    "+": sumar,
    "-": restar,
    "*": multiplicar,
    "/": dividir,
}

def calcular(a, operador, b):
    if operador not in OPERACIONES:
        raise ValueError(f"Operación no válida: {operador}")
    if operador == "/" and b == 0:
        raise ValueError("No se puede dividir entre cero")
    return OPERACIONES[operador](a, b)
```

Añadir una operación nueva, como la potencia, ahora solo requiere una línea: `"**": lambda a, b: a ** b`.

## La misma lógica en JavaScript

La lógica se traduce casi línea a línea. En JavaScript, la división entre cero no produce un error sino `Infinity`, así que la comprobamos igualmente:

```js
const OPERACIONES = {
  '+': (a, b) => a + b,
  '-': (a, b) => a - b,
  '*': (a, b) => a * b,
  '/': (a, b) => a / b,
};

function calcular(a, operador, b) {
  if (!(operador in OPERACIONES)) {
    throw new Error(`Operación no válida: ${operador}`);
  }
  if (operador === '/' && b === 0) {
    throw new Error('No se puede dividir entre cero');
  }
  return OPERACIONES[operador](a, b);
}

// Convierte un texto en número aceptando coma decimal
function leerNumero(texto) {
  const numero = Number(String(texto).trim().replace(',', '.'));
  if (texto.trim() === '' || Number.isNaN(numero)) {
    throw new Error(`"${texto}" no es un número válido`);
  }
  return numero;
}

console.log(calcular(leerNumero('7,5'), '*', leerNumero('2'))); // 15

try {
  calcular(10, '/', 0);
} catch (error) {
  console.log(`Error: ${error.message}`); // Error: No se puede dividir entre cero
}
```

Equivalencias a tener en cuenta:

| Python | JavaScript |
| :--- | :--- |
| `def nombre():` | `function nombre() {}` o funciones flecha `() => {}` |
| `raise ValueError(...)` | `throw new Error(...)` |
| `try / except` | `try / catch` |
| `float(texto)` | `Number(texto)` (devuelve `NaN` si no es válido) |
| Diccionario `{}` | Objeto `{}` |

## Bonus: versión web con HTML

Con un poco de HTML, tu calculadora funciona en el navegador. Crea un archivo `calculadora.html`, pega este código y ábrelo con doble clic:

```html
<!doctype html>
<html lang="es">
  <head>
    <meta charset="utf-8" />
    <title>Mi calculadora</title>
  </head>
  <body>
    <h1>Calculadora</h1>
    <form id="calculadora">
      <input id="a" inputmode="decimal" placeholder="Primer número" required />
      <select id="operador">
        <option value="+">+</option>
        <option value="-">−</option>
        <option value="*">×</option>
        <option value="/">÷</option>
      </select>
      <input id="b" inputmode="decimal" placeholder="Segundo número" required />
      <button type="submit">Calcular</button>
    </form>
    <p id="resultado" aria-live="polite"></p>

    <script>
      const OPERACIONES = {
        '+': (a, b) => a + b,
        '-': (a, b) => a - b,
        '*': (a, b) => a * b,
        '/': (a, b) => a / b,
      };

      function leerNumero(texto) {
        const numero = Number(texto.trim().replace(',', '.'));
        if (texto.trim() === '' || Number.isNaN(numero)) {
          throw new Error(`"${texto}" no es un número válido`);
        }
        return numero;
      }

      const formulario = document.getElementById('calculadora');
      const salida = document.getElementById('resultado');

      formulario.addEventListener('submit', (evento) => {
        evento.preventDefault(); // evita que la página se recargue
        try {
          const a = leerNumero(document.getElementById('a').value);
          const b = leerNumero(document.getElementById('b').value);
          const operador = document.getElementById('operador').value;

          if (operador === '/' && b === 0) {
            throw new Error('No se puede dividir entre cero');
          }
          salida.textContent = `Resultado: ${OPERACIONES[operador](a, b)}`;
        } catch (error) {
          salida.textContent = `Error: ${error.message}`;
        }
      });
    </script>
  </body>
</html>
```

Usamos `textContent` en lugar de `innerHTML` para mostrar el resultado: es más seguro, porque nunca interpreta como HTML lo que escribe el usuario.

## Errores comunes en este proyecto

| Error | Causa | Solución |
| :--- | :--- | :--- |
| `"2" + "3"` da `"23"` | `input()` y los campos HTML devuelven texto | Convierte con `float()` o `Number()` |
| El programa se cierra al escribir letras | No se captura el `ValueError` | Usa `try/except` al convertir |
| `ZeroDivisionError` en Python | Se divide entre cero sin comprobar | Valida `b == 0` antes de dividir |
| `0.1 + 0.2` da `0.30000000000000004` | Los decimales en binario no son exactos | Es normal; redondea al mostrar con `round()` o `toFixed()` |
| La página web se recarga al calcular | El formulario se envía | Llama a `evento.preventDefault()` |

## Retos para seguir practicando

1. Añade **potencia** (`**`) y **resto** (`%`).
2. Guarda un **historial** de operaciones en una lista y muéstralo al salir.
3. Permite escribir la operación completa en una línea, como `8 * 3`.
4. Añade una opción para usar el **último resultado** como primer número.
5. En la versión web, añade botones numéricos como en una calculadora real.

## Resumen y siguiente paso

Has construido un programa completo aplicando **funciones**, **validación de datos**, **manejo de errores** y un **bucle principal**, y has visto cómo la misma lógica se traslada de Python a JavaScript y a la web. Esa forma de trabajar (definir el problema, prever errores y mejorar por pasos) es la que usarás en cualquier proyecto.

En la última lección de la serie verás **tips reales para seguir progresando** y las **mejores plataformas para practicar** programación cada día.
