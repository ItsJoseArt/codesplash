---
title: 'Primeros pasos para programar: variables, condicionales y bucles explicados fácil'
description: 'Lección para principiantes: variables, tipos de datos, condicionales y bucles explicados con ejemplos comentados en Python y JavaScript.'
category: programacion
pubDate: 2026-12-01
tags: ['aprender a programar', 'principiantes', 'python', 'javascript', 'lógica']
featured: false
draft: false
series: 'Aprende a Programar'
seriesOrder: 2
---

Variables, condicionales y bucles son los tres ladrillos con los que se construye casi cualquier programa. Una calculadora, un videojuego o una red social usan, en el fondo, estas mismas ideas combinadas de mil maneras. Si las entiendes bien, aprender cualquier lenguaje será mucho más fácil.

En esta segunda lección de **Aprende a Programar** verás cada concepto con ejemplos en **Python** y **JavaScript**, los dos lenguajes recomendados en la lección anterior. Elige el que prefieras: la lógica es idéntica y verás que solo cambia la forma de escribirla.

## Prepara tu entorno en dos minutos

No necesitas instalar nada para empezar:

- **JavaScript:** abre tu navegador, pulsa `F12` (o `Ctrl + Mayús + J`) y ve a la pestaña **Consola**. Puedes escribir código ahí y ver el resultado al instante.
- **Python:** instala Python desde python.org y ejecuta tus archivos con `python mi_archivo.py`, o pruébalo sin instalar nada en un intérprete de Python online.

Para mostrar resultados usaremos `print()` en Python y `console.log()` en JavaScript.

## Variables: cajas con nombre

Una **variable** es un espacio en la memoria con un nombre, donde guardas un dato para usarlo después. Imagina una caja con una etiqueta.

```python
# Python: se asigna un valor con el signo =
nombre = "Ana"
edad = 25
altura = 1.68
es_estudiante = True

print(nombre)  # Ana
print(edad)    # 25
```

```js
// JavaScript: usa let para variables que cambian y const para las que no
const nombre = 'Ana';
let edad = 25;
const altura = 1.68;
const esEstudiante = true;

console.log(nombre); // Ana
console.log(edad);   // 25
```

El valor de una variable puede cambiar a lo largo del programa:

```python
puntos = 0
puntos = puntos + 10  # ahora vale 10
puntos += 5           # forma abreviada: ahora vale 15
print(puntos)         # 15
```

### Buenas prácticas para nombrar variables

- Usa **nombres descriptivos**: `precio_total` es mejor que `pt` o `x`.
- En Python se usa `snake_case` (`precio_total`); en JavaScript, `camelCase` (`precioTotal`).
- No empieces con números ni uses espacios.
- Distingue mayúsculas: `edad` y `Edad` son variables distintas.

## Tipos de datos básicos

Cada dato tiene un **tipo**, que determina qué puedes hacer con él:

| Tipo | Python | JavaScript | Ejemplo |
| :--- | :--- | :--- | :--- |
| Número entero | `int` | `number` | `42` |
| Número decimal | `float` | `number` | `3.14` |
| Texto | `str` | `string` | `"Hola"` |
| Booleano | `bool` (`True`/`False`) | `boolean` (`true`/`false`) | Verdadero o falso |

El tipo importa. Fíjate en lo que pasa al "sumar" textos:

```python
print(2 + 3)      # 5
print("2" + "3")  # 23  (une los textos)
```

Para combinar textos y variables de forma cómoda, usa las cadenas con formato:

```python
nombre = "Ana"
edad = 25
print(f"{nombre} tiene {edad} años")  # Ana tiene 25 años
```

```js
const nombre = 'Ana';
const edad = 25;
console.log(`${nombre} tiene ${edad} años`); // Ana tiene 25 años
```

## Operadores: comparar y combinar

Para tomar decisiones necesitas **comparar** valores. El resultado de una comparación siempre es un booleano:

| Operador | Significado | Ejemplo | Resultado |
| :--- | :--- | :--- | :--- |
| `==` (Python) / `===` (JS) | Igual a | `5 == 5` | `True` |
| `!=` (Python) / `!==` (JS) | Distinto de | `5 != 3` | `True` |
| `>` / `<` | Mayor / menor que | `7 > 10` | `False` |
| `>=` / `<=` | Mayor o igual / menor o igual | `18 >= 18` | `True` |

Y para **combinar condiciones**:

- Python: `and`, `or`, `not`
- JavaScript: `&&` (y), `||` (o), `!` (no)

> En JavaScript usa siempre `===` en lugar de `==`. El doble igual convierte tipos de forma automática y produce resultados sorprendentes como `'5' == 5` → `true`.

## Condicionales: tomar decisiones

Un **condicional** ejecuta un bloque de código solo si se cumple una condición.

```python
edad = 17

if edad >= 18:
    print("Puedes votar")
elif edad >= 16:
    print("Casi: en unos años podrás votar")
else:
    print("Todavía no puedes votar")
```

```js
const edad = 17;

if (edad >= 18) {
  console.log('Puedes votar');
} else if (edad >= 16) {
  console.log('Casi: en unos años podrás votar');
} else {
  console.log('Todavía no puedes votar');
}
```

Observa la diferencia de estilo: Python usa **dos puntos e indentación** para delimitar los bloques, mientras que JavaScript usa **llaves** `{ }`. En Python, la indentación no es opcional: forma parte de la sintaxis.

### Combinar condiciones

```python
temperatura = 24
esta_lloviendo = False

if temperatura > 20 and not esta_lloviendo:
    print("Buen día para salir a correr")
```

```js
const temperatura = 24;
const estaLloviendo = false;

if (temperatura > 20 && !estaLloviendo) {
  console.log('Buen día para salir a correr');
}
```

## Bucles: repetir sin repetir código

Un **bucle** ejecuta un bloque varias veces. Hay dos tipos principales.

### Bucle for: cuando sabes cuántas veces repetir

```python
# Muestra los números del 1 al 5
for numero in range(1, 6):
    print(numero)
```

```js
// Muestra los números del 1 al 5
for (let numero = 1; numero <= 5; numero++) {
  console.log(numero);
}
```

En Python, `range(1, 6)` genera los números del 1 al 5: **el último valor no se incluye**.

El `for` también sirve para recorrer colecciones:

```python
frutas = ["manzana", "pera", "uva"]
for fruta in frutas:
    print(f"Me gusta la {fruta}")
```

```js
const frutas = ['manzana', 'pera', 'uva'];
for (const fruta of frutas) {
  console.log(`Me gusta la ${fruta}`);
}
```

### Bucle while: mientras se cumpla una condición

```python
saldo = 100
mes = 0

# Gasta 30 al mes mientras quede saldo suficiente
while saldo >= 30:
    saldo -= 30
    mes += 1

print(f"Meses: {mes}, saldo restante: {saldo}")  # Meses: 3, saldo restante: 10
```

```js
let saldo = 100;
let mes = 0;

// Gasta 30 al mes mientras quede saldo suficiente
while (saldo >= 30) {
  saldo -= 30;
  mes++;
}

console.log(`Meses: ${mes}, saldo restante: ${saldo}`); // Meses: 3, saldo restante: 10
```

> Cuidado con los **bucles infinitos**: si la condición nunca deja de cumplirse (por ejemplo, porque olvidaste modificar `saldo`), el programa se quedará atascado. Si te pasa, detén la ejecución con `Ctrl + C` en la terminal o cierra la pestaña del navegador.

## Todo junto: un ejemplo completo

Combinemos variables, condicionales y bucles en un pequeño programa que clasifica notas:

```python
notas = [8.5, 4.0, 6.75, 9.5, 3.0]
aprobados = 0

for nota in notas:
    if nota >= 9:
        resultado = "Sobresaliente"
    elif nota >= 5:
        resultado = "Aprobado"
    else:
        resultado = "Suspenso"

    if nota >= 5:
        aprobados += 1

    print(f"{nota}: {resultado}")

print(f"Aprobados: {aprobados} de {len(notas)}")
```

```js
const notas = [8.5, 4.0, 6.75, 9.5, 3.0];
let aprobados = 0;

for (const nota of notas) {
  let resultado;
  if (nota >= 9) {
    resultado = 'Sobresaliente';
  } else if (nota >= 5) {
    resultado = 'Aprobado';
  } else {
    resultado = 'Suspenso';
  }

  if (nota >= 5) {
    aprobados++;
  }

  console.log(`${nota}: ${resultado}`);
}

console.log(`Aprobados: ${aprobados} de ${notas.length}`);
```

Ambos programas muestran que hay 3 aprobados de 5. Ejecútalos y prueba a cambiar las notas para ver cómo cambia el resultado.

## Errores comunes y cómo solucionarlos

| Error | Ejemplo | Solución |
| :--- | :--- | :--- |
| Confundir `=` con `==` | `if edad = 18:` | `=` asigna; `==` (o `===` en JS) compara |
| Indentación incorrecta en Python | `IndentationError` | Usa 4 espacios de forma consistente |
| Mezclar texto y número en Python | `"Edad: " + 25` da `TypeError` | Usa f-strings o `str(25)` |
| Bucle que no termina | `while` sin actualizar la variable | Asegúrate de que la condición pueda volverse falsa |
| Error de "uno de más o de menos" | `range(1, 5)` no incluye el 5 | Revisa los límites del bucle |
| Reasignar una `const` en JS | `TypeError: Assignment to constant variable` | Usa `let` si el valor debe cambiar |

## Ejercicios para practicar

1. Crea variables con tu nombre, edad y ciudad, y muéstralas en una frase.
2. Escribe un programa que diga si un número es **par o impar** (pista: el operador `%` da el resto de una división).
3. Muestra la **tabla de multiplicar** del 7 con un bucle `for`.
4. Suma todos los números del 1 al 100 con un bucle (el resultado debe ser 5050).
5. Haz un juego de **adivina el número**: el programa guarda un número y el usuario intenta adivinarlo hasta acertar, recibiendo pistas de "mayor" o "menor".

## Resumen y siguiente paso

Las **variables** guardan datos, los **condicionales** toman decisiones según esos datos y los **bucles** repiten acciones. Con solo estas tres herramientas ya puedes resolver una cantidad sorprendente de problemas.

En la siguiente lección pondrás todo en práctica con tu primer proyecto completo: **programar una calculadora paso a paso**, añadiendo funciones y manejo de errores.
