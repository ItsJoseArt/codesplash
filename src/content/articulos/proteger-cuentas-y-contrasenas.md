---
title: 'Cómo proteger tus cuentas y contraseñas: buenas prácticas y entropía'
description: 'Qué hace que una contraseña sea segura, cómo se mide su entropía, por qué usar un gestor de contraseñas y cómo activar la verificación en dos pasos.'
category: informatica
pubDate: 2026-12-01
tags: ['ciberseguridad', 'contraseñas', 'seguridad', 'entropía']
featured: true
draft: false
---

La mayoría de las cuentas que se pierden no caen por ataques sofisticados, sino por contraseñas débiles, repetidas o filtradas. La buena noticia es que protegerte bien no exige ser experto: basta con entender **qué hace fuerte a una contraseña** y adoptar tres o cuatro hábitos.

En esta guía aprenderás cómo atacan los ciberdelincuentes las contraseñas, qué es la **entropía** y cómo calcularla, y qué medidas tienen más impacto real: gestor de contraseñas, verificación en dos pasos y llaves de acceso (*passkeys*). No necesitas conocimientos previos.

## Cómo se roban o adivinan las contraseñas

Conocer los ataques ayuda a entender las defensas:

- **Filtraciones de datos:** un servicio sufre un robo y las contraseñas de sus usuarios acaban publicadas. Si usas la misma contraseña en otros sitios, todos quedan expuestos.
- **Relleno de credenciales** (*credential stuffing*): los atacantes prueban automáticamente las parejas usuario/contraseña filtradas en cientos de servicios distintos.
- **Ataques de diccionario:** prueban palabras comunes, nombres, fechas y variaciones típicas como `Verano2024!` o `p4ssw0rd`.
- **Fuerza bruta:** prueban todas las combinaciones posibles. Solo es viable contra contraseñas cortas.
- **Phishing:** te engañan para que escribas tu contraseña en una web falsa que imita a la real.

Fíjate en algo importante: frente a una filtración combinada con contraseñas repetidas o frente al phishing, **da igual lo compleja que sea tu contraseña**. Por eso la seguridad depende de varios hábitos, no solo de una buena contraseña.

## Qué es la entropía de una contraseña

La **entropía** mide lo impredecible que es una contraseña, en **bits**. Cada bit adicional **duplica** el número de intentos que necesitaría un atacante para probar todas las combinaciones.

Para una contraseña **generada al azar**, se calcula así:

```text
entropía (bits) = longitud × log2(tamaño del conjunto de caracteres)
```

Algunos tamaños de conjunto habituales:

| Conjunto de caracteres | Tamaño | Bits por carácter |
| :--- | :--- | :--- |
| Solo dígitos (0-9) | 10 | ~3,32 |
| Minúsculas (a-z) | 26 | ~4,70 |
| Minúsculas + mayúsculas + dígitos | 62 | ~5,95 |
| Todo el ASCII imprimible | 94 | ~6,55 |

### Ejemplos con números reales

Supongamos un atacante con equipo potente capaz de probar **diez mil millones de contraseñas por segundo** contra una base de datos robada mal protegida:

| Contraseña aleatoria | Entropía | Tiempo para probar todas las combinaciones |
| :--- | :--- | :--- |
| 8 minúsculas | ~38 bits | Segundos |
| 12 caracteres (letras y dígitos) | ~71 bits | Miles de años |
| 16 caracteres (con símbolos) | ~105 bits | Muchísimo más que la edad del universo |

La conclusión es clara: **la longitud es el factor que más pesa**. Añadir caracteres aumenta la entropía mucho más que sustituir letras por símbolos.

> Clave: la fórmula solo vale para contraseñas **realmente aleatorias**. `Barcelona1992!` tiene 14 caracteres, pero es predecible: un ataque de diccionario la encuentra mucho antes de lo que diría el cálculo. Las contraseñas que inventamos los humanos tienen bastante menos entropía de la que aparentan.

## Contraseñas generadas vs. frases de contraseña

Hay dos estrategias sólidas:

1. **Contraseñas aleatorias largas** (16 caracteres o más) generadas por un programa. Perfectas para guardarlas en un gestor de contraseñas.
2. **Frases de contraseña** (*passphrases*): varias palabras elegidas **al azar** de una lista grande, como `pinza-faro-trueno-melón-escala`. Con el método Diceware (lista de 7776 palabras), cada palabra aporta unos 12,9 bits: cinco palabras dan unos 65 bits y seis, unos 78. Son ideales para las pocas contraseñas que debes memorizar, como la del gestor o la del ordenador.

Lo importante en ambos casos es que **el azar lo ponga una máquina o un dado, no tu cabeza**.

> Si necesitas una contraseña segura ahora mismo, prueba nuestro [Generador de Contraseñas](/herramientas/generador-contrasenas/). Usa el generador criptográfico del navegador, calcula la entropía en tiempo real y no envía nada a ningún servidor.

## Usa un gestor de contraseñas

Nadie puede recordar decenas de contraseñas únicas de 16 caracteres. Un **gestor de contraseñas** resuelve el problema:

- Genera contraseñas aleatorias y únicas para cada sitio.
- Las guarda **cifradas** bajo una contraseña maestra que solo conoces tú.
- Las rellena automáticamente, y **solo en el dominio correcto**, lo que te protege contra el phishing.
- Avisa de contraseñas repetidas, débiles o filtradas.

Hay opciones gratuitas y de código abierto (como Bitwarden o KeePassXC) y los gestores integrados en los navegadores y en los sistemas operativos también son una mejora enorme frente a no usar ninguno.

Tu **contraseña maestra** debe ser larga, única y memorable: una frase de contraseña de cinco o seis palabras aleatorias es perfecta.

## Activa la verificación en dos pasos (2FA)

La **verificación en dos pasos** añade un segundo factor además de la contraseña. Aunque alguien la robe, no podrá entrar sin ese segundo factor. De menos a más seguro:

| Método | Seguridad | Comentario |
| :--- | :--- | :--- |
| Código por SMS | Básica | Mejor que nada, pero vulnerable al duplicado de SIM |
| App de autenticación (TOTP) | Buena | Códigos de 6 dígitos que cambian cada 30 segundos |
| Notificación de la app del servicio | Buena | Revisa siempre los datos antes de aprobar |
| Llave de seguridad física (FIDO2) | Excelente | Resistente al phishing |

Actívala al menos en tus cuentas críticas: **correo electrónico** (con él se pueden restablecer todas las demás), banca, redes sociales y gestor de contraseñas. Guarda los **códigos de recuperación** en un lugar seguro.

## Llaves de acceso (passkeys): el futuro sin contraseñas

Las **passkeys** sustituyen la contraseña por un par de claves criptográficas guardadas en tu dispositivo. Para entrar, lo desbloqueas con tu huella, tu cara o tu PIN. Sus ventajas:

- No hay nada que memorizar ni que se pueda filtrar desde el servidor.
- Están vinculadas al dominio real, así que **no funcionan en webs falsas**.
- Se sincronizan entre tus dispositivos a través de tu gestor o del sistema operativo.

Cada vez más servicios las admiten. Si un sitio importante te ofrece crear una, aprovéchalo.

## Buenas prácticas en resumen

1. **Una contraseña distinta para cada cuenta**, siempre.
2. **Longitud ante todo:** 16 caracteres o más si es generada; 5–6 palabras si es una frase.
3. Usa un **gestor de contraseñas**.
4. Activa la **verificación en dos pasos**, empezando por el correo.
5. Prefiere **passkeys** cuando estén disponibles.
6. Comprueba si tu correo aparece en filtraciones con servicios como *Have I Been Pwned* y cambia las contraseñas afectadas.
7. **Desconfía de los enlaces** que piden iniciar sesión: entra escribiendo la dirección o desde tus marcadores.

## Errores comunes

| Error | Mejor alternativa |
| :--- | :--- |
| Reutilizar la misma contraseña "fuerte" | Una contraseña única por servicio con un gestor |
| Cambiar solo un número al final (`Clave1`, `Clave2`) | Generar una nueva totalmente distinta |
| Usar datos personales (nombres, fechas, mascotas) | Contraseñas o frases aleatorias |
| Guardar contraseñas en una nota sin cifrar | Gestor de contraseñas cifrado |
| Confiar solo en la contraseña | Activar 2FA o passkeys |

## Resumen y siguiente paso

La seguridad de tus cuentas se apoya en tres pilares: **contraseñas largas, aleatorias y únicas**, un **gestor** que las recuerde por ti y un **segundo factor** que te proteja incluso si una contraseña se filtra. La entropía te ayuda a entender por qué la longitud y el azar importan más que los trucos con símbolos.

Dedica hoy diez minutos a activar la verificación en dos pasos en tu correo principal: es la acción con mayor impacto que puedes tomar. Y si quieres llevar esta protección también a tu teléfono, continúa con nuestra guía de [seguridad en smartphones](/blog/seguridad-en-smartphones/).
