---
title: 'Partes de un PC: qué es cada componente y para qué sirve realmente'
description: 'Los componentes de un ordenador explicados desde cero: procesador, RAM, tarjeta gráfica, placa base, almacenamiento, fuente y refrigeración.'
category: informatica
pubDate: 2026-12-01
tags: ['hardware', 'pc', 'componentes', 'principiantes']
featured: true
draft: false
series: 'Ruta Hardware Desde Cero'
seriesOrder: 1
---

Un ordenador parece una caja misteriosa hasta que entiendes que está formado por unas pocas piezas, cada una con una tarea muy concreta. Cuando sabes qué hace cada componente, puedes elegir mejor al comprar, detectar qué falla cuando algo va mal y hablar con criterio con cualquier técnico.

En esta primera lección de la **Ruta Hardware Desde Cero** vas a conocer las siete piezas fundamentales de un PC de sobremesa. No necesitas conocimientos previos: usaremos comparaciones sencillas y, al final, tendrás una visión completa de cómo trabajan juntas.

## La idea general: una cocina bien organizada

Una analogía útil es imaginar el PC como una cocina:

- El **procesador (CPU)** es el cocinero que ejecuta las recetas.
- La **memoria RAM** es la encimera: el espacio de trabajo donde se colocan los ingredientes que se están usando ahora.
- El **almacenamiento (SSD o disco duro)** es la despensa: guarda todo, incluso con la cocina apagada.
- La **placa base** es la propia cocina: conecta a todos entre sí.
- La **fuente de alimentación** es la instalación eléctrica.
- La **tarjeta gráfica (GPU)** es un ayudante especializado en emplatar: se encarga de todo lo visual.
- La **refrigeración** es la campana extractora que evita que todo se sobrecaliente.

Ahora veamos cada pieza con más detalle.

## Procesador (CPU)

La **CPU** (*Central Processing Unit*) ejecuta las instrucciones de los programas: cálculos, decisiones lógicas y coordinación del resto del sistema. Todo lo que haces en el ordenador pasa, de una forma u otra, por ella.

Las características que más importan son:

- **Núcleos e hilos:** cada núcleo puede trabajar en una tarea a la vez. Más núcleos ayudan cuando haces muchas cosas en paralelo (editar vídeo, compilar código, tener muchas aplicaciones abiertas).
- **Frecuencia (GHz):** la velocidad a la que trabaja cada núcleo. Solo sirve para comparar procesadores de la misma generación y familia.
- **Generación y arquitectura:** un procesador moderno de gama media suele superar a uno antiguo de gama alta, aunque tenga menos GHz.
- **Gráficos integrados:** algunos procesadores incluyen una GPU básica, suficiente para ofimática, navegación y vídeo.

> Consejo: no compares procesadores solo por los GHz. Busca pruebas de rendimiento (*benchmarks*) del uso que te interesa: juegos, edición o programación.

Los dos grandes fabricantes para PC son **Intel** y **AMD**. Cada uno usa su propio tipo de zócalo (*socket*), así que el procesador determina qué placas base puedes usar.

## Memoria RAM

La **RAM** guarda temporalmente los datos que el procesador está usando en este momento: las pestañas del navegador abiertas, el documento que editas o el juego en marcha. Es muchísimo más rápida que cualquier disco, pero **se borra al apagar el equipo**.

Si te quedas sin RAM, el sistema empieza a usar el disco como memoria de apoyo y todo se vuelve lento. Como referencia orientativa:

| Uso | Cantidad recomendada |
| :--- | :--- |
| Ofimática, navegación y estudio | 8 GB (mínimo razonable) |
| Uso general cómodo y programación | 16 GB |
| Juegos actuales, edición de foto y vídeo | 16 a 32 GB |
| Máquinas virtuales, edición profesional | 32 GB o más |

Hay dos datos técnicos clave: el **tipo** (DDR4 o DDR5, que no son intercambiables y dependen de la placa base) y el **doble canal** (*dual channel*): dos módulos iguales rinden mejor que uno solo de la misma capacidad total.

## Tarjeta gráfica (GPU)

La **GPU** genera la imagen que ves en el monitor. Está diseñada para hacer miles de cálculos sencillos en paralelo, lo que la hace ideal para videojuegos, renderizado 3D, edición de vídeo e inteligencia artificial.

Existen dos tipos:

- **Integrada:** viene dentro del procesador y comparte la RAM del sistema. Suficiente para tareas cotidianas.
- **Dedicada:** es una tarjeta independiente con su propia memoria (**VRAM**). Imprescindible para jugar con buena calidad o para trabajo gráfico exigente.

Si tu uso es estudiar, programar webs o hacer ofimática, una gráfica dedicada no es obligatoria.

## Placa base

La **placa base** (*motherboard*) es la pieza que conecta todo: tiene el zócalo del procesador, las ranuras de RAM, las ranuras PCIe para la tarjeta gráfica, los conectores para el almacenamiento y los puertos USB, de audio y de red.

Al elegirla, fíjate en:

1. **Socket compatible** con tu procesador.
2. **Chipset**, que define funciones como el número de puertos o la posibilidad de hacer *overclock*.
3. **Tipo de RAM** soportada (DDR4 o DDR5).
4. **Formato:** ATX (grande), Micro-ATX (mediano) o Mini-ITX (compacto). Debe caber en tu caja.
5. **Ranuras M.2** para SSD rápidos.

## Almacenamiento: SSD y disco duro

El almacenamiento guarda de forma permanente el sistema operativo, los programas y tus archivos. Hay tres tecnologías habituales:

- **Disco duro (HDD):** usa platos magnéticos que giran. Es barato por cada gigabyte, pero lento. Hoy tiene sentido para guardar muchos datos (copias de seguridad, fotos, vídeos).
- **SSD SATA:** sin piezas móviles y varias veces más rápido que un HDD. Se conecta con cable o en formato M.2 SATA.
- **SSD NVMe:** se conecta directamente a la placa por PCIe en una ranura M.2. Es el más rápido de todos.

Instalar el sistema operativo en un SSD es probablemente la mejora que más se nota en el uso diario: el equipo arranca en segundos y los programas abren casi al instante. En la cuarta lección de esta ruta veremos en detalle cómo elegir entre NVMe y SATA.

## Fuente de alimentación (PSU)

La **fuente** convierte la corriente de la toma de pared en las tensiones que necesitan los componentes. Es la pieza en la que más gente intenta ahorrar y, a la vez, una de las más importantes: una fuente de mala calidad puede provocar reinicios, inestabilidad o incluso dañar otros componentes.

Fíjate en tres cosas:

- **Potencia (W):** suficiente para tus componentes, con margen. Las calculadoras de potencia de los fabricantes te ayudan a estimarla.
- **Certificación de eficiencia (80 Plus Bronze, Gold…):** indica cuánta energía se desperdicia en forma de calor.
- **Marca y modelo con buenas reseñas técnicas:** dos fuentes con los mismos vatios pueden tener calidades muy distintas.

## Refrigeración y caja

Todos los componentes generan calor, sobre todo la CPU y la GPU. Si la temperatura sube demasiado, el equipo **reduce su rendimiento** para protegerse (*thermal throttling*) o se apaga.

- **Disipador por aire:** un bloque metálico con ventilador sobre la CPU. Sencillo, fiable y suficiente para la mayoría.
- **Refrigeración líquida (AIO):** bombea líquido hasta un radiador. Útil para procesadores muy potentes o equipos con poco espacio sobre la CPU.
- **Ventiladores de la caja:** generan un flujo de aire que entra por delante y sale por detrás o por arriba.

La **caja** no es solo estética: determina qué tamaño de placa, gráfica y disipador caben, y cómo circula el aire.

## Cómo trabajan juntas las piezas

Veamos qué pasa cuando abres un programa:

1. Haces doble clic y la **CPU** recibe la orden.
2. La CPU pide al **SSD** los archivos del programa.
3. Esos datos se copian a la **RAM**, donde se puede trabajar con ellos rápidamente.
4. La CPU ejecuta las instrucciones y pide a la **GPU** que dibuje la ventana.
5. La **placa base** transporta todos esos datos y la **fuente** mantiene todo alimentado.
6. La **refrigeración** retira el calor generado durante el proceso.

Si una sola pieza se queda corta, se convierte en un **cuello de botella**: por ejemplo, un procesador potente con poca RAM seguirá sintiéndose lento.

## Errores comunes al entender los componentes

| Creencia errónea | Realidad |
| :--- | :--- |
| "Más GHz siempre es mejor" | Solo es comparable dentro de la misma generación y familia. |
| "La RAM y el almacenamiento son lo mismo" | La RAM es temporal y rápida; el almacenamiento es permanente. |
| "Cualquier fuente sirve si tiene los vatios" | La calidad interna importa tanto como la potencia. |
| "Necesito una gráfica dedicada para todo" | Para estudiar y programar suele bastar la integrada. |

## Resumen y siguiente paso

Un PC funciona gracias a siete piezas que colaboran: la CPU ejecuta, la RAM guarda lo inmediato, el almacenamiento lo guarda todo, la GPU dibuja, la placa base conecta, la fuente alimenta y la refrigeración protege. Entender este equilibrio es la base para elegir bien y diagnosticar fallos.

En la siguiente lección pasarás a la práctica: aprenderás a **montar un PC paso a paso**, en qué orden instalar cada pieza y cómo evitar los errores más típicos del primer montaje.
