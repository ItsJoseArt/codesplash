---
title: 'Cómo ensamblar un PC paso a paso: guía práctica y tips para evitar errores'
description: 'Aprende a montar tu propio ordenador: compatibilidad de piezas, herramientas, orden de montaje, pasta térmica, cableado y primer arranque seguro.'
category: informatica
pubDate: 2026-12-01
tags: ['hardware', 'pc', 'ensamblaje', 'montaje']
featured: false
draft: false
series: 'Ruta Hardware Desde Cero'
seriesOrder: 2
---

Montar tu propio PC es más sencillo de lo que parece. No hace falta soldar nada ni tener formación técnica: las piezas están diseñadas para encajar de una sola manera y la mayoría de los conectores no admiten posiciones incorrectas. Lo importante es **seguir un orden lógico, no forzar nada y revisar antes de encender**.

En esta segunda lección de la **Ruta Hardware Desde Cero** vas a recorrer el proceso completo: desde comprobar la compatibilidad hasta el primer arranque. Si todavía no tienes claro qué hace cada componente, repasa antes la lección anterior sobre las partes de un PC.

## Antes de empezar: comprueba la compatibilidad

La mayoría de los problemas de un primer montaje se deciden antes de abrir las cajas. Revisa esta lista:

1. **Procesador y placa base** comparten el mismo socket, y la placa admite esa generación de procesador (a veces requiere una actualización de BIOS).
2. **RAM** del tipo que admite la placa (DDR4 o DDR5).
3. **Formato de la placa** (ATX, Micro-ATX, Mini-ITX) compatible con la caja.
4. **Longitud de la tarjeta gráfica** y **altura del disipador** dentro de los límites de la caja.
5. **Fuente** con potencia suficiente y con los conectores que pide la gráfica.
6. **SSD M.2**: comprueba si la ranura de tu placa admite NVMe, SATA o ambos.

> Consejo: los configuradores de PC online que comprueban compatibilidad automáticamente son un buen punto de partida, pero confirma siempre los datos en la página oficial del fabricante de la placa base.

## Herramientas y preparación del espacio

Necesitas muy poco:

- Un **destornillador de estrella** (Phillips n.º 2), mejor si es magnético.
- **Bridas** o velcros para ordenar cables.
- **Pasta térmica**, si tu disipador no la trae aplicada.
- Una **superficie amplia, plana y bien iluminada**, sin alfombras.
- Una linterna o la del móvil.

Sobre la electricidad estática: antes de tocar componentes, toca una superficie metálica sin pintar para descargarte y evita trabajar con ropa de lana. Una pulsera antiestática es un extra útil, pero no imprescindible si tienes cuidado.

**Ten a mano el manual de la placa base.** Es tu mejor guía: indica qué ranuras de RAM usar primero, dónde va cada conector y qué significan sus luces de diagnóstico.

## Orden de montaje recomendado

Montar parte de los componentes en la placa **fuera de la caja** es más cómodo y reduce errores. Este es un orden que funciona en la mayoría de los casos.

### 1. Instala el procesador en la placa base

1. Coloca la placa sobre su caja de cartón (nunca sobre la bolsa antiestática conectada a nada).
2. Levanta la palanca del socket.
3. Alinea el **triángulo dorado** de la esquina del procesador con la marca del socket.
4. Apoya el procesador **sin presionar ni deslizar**: debe caer en su sitio por su propio peso.
5. Baja la palanca. En algunos sockets hará falta algo de fuerza y la tapa protectora de plástico saltará sola; es normal.

> Atención: los pines (del procesador o del socket, según el fabricante) son muy frágiles. Si algo no encaja, no aprietes: revisa la orientación.

### 2. Instala la memoria RAM

Abre las pestañas de las ranuras, alinea la muesca del módulo con la de la ranura y presiona firmemente por ambos extremos hasta oír el clic. Si usas dos módulos, el manual te dirá qué ranuras usar para el doble canal (suelen ser la segunda y la cuarta contando desde el procesador).

### 3. Instala el SSD M.2

Retira el disipador o el tornillo de la ranura M.2, inserta el SSD en ángulo de unos 30 grados, bájalo y fíjalo. Si la placa trae disipador para el M.2, retira el plástico protector de su almohadilla térmica antes de colocarlo.

### 4. Aplica la pasta térmica y monta el disipador

Si el disipador ya trae pasta aplicada, no añadas más. Si no:

- Pon una cantidad del tamaño de un **guisante** en el centro del procesador.
- No hace falta extenderla: la presión del disipador la repartirá.
- Atornilla el disipador **en cruz**, poco a poco y alternando esquinas, para que la presión sea uniforme.

Conecta el cable del ventilador del disipador al conector **CPU_FAN** de la placa. Si lo olvidas, muchas placas mostrarán un error al arrancar.

### 5. Prepara la caja

- Instala la **fuente** en su hueco, normalmente abajo, con el ventilador hacia la rejilla de ventilación.
- Coloca la **chapa trasera de puertos** (I/O shield) si la placa no la trae integrada.
- Comprueba que los **separadores** (*standoffs*) de la caja coinciden con los agujeros de tu placa. Un separador sobrante puede provocar un cortocircuito.

### 6. Coloca la placa base en la caja

Introduce la placa alineando los puertos con la chapa trasera y atorníllala sin apretar en exceso. Los tornillos deben quedar firmes, no forzados.

### 7. Instala la tarjeta gráfica

1. Retira las tapas metálicas de la parte trasera de la caja que correspondan a la ranura PCIe superior.
2. Abre la pestaña de la ranura.
3. Inserta la gráfica hasta oír el clic y atorníllala a la caja.
4. Conecta los cables de alimentación PCIe que necesite desde la fuente.

## Cableado: la parte que más asusta

Estos son los conectores que debes enchufar:

| Cable | Dónde va | Para qué sirve |
| :--- | :--- | :--- |
| ATX 24 pines | Lateral de la placa | Alimentación principal de la placa |
| EPS 8 pines (CPU) | Esquina superior de la placa | Alimentación del procesador |
| PCIe 6+2 pines o 12V-2x6 | Tarjeta gráfica | Alimentación de la GPU |
| SATA de alimentación | SSD/HDD de 2,5" o 3,5" | Alimentación de discos |
| Panel frontal | Pines inferiores de la placa | Botón de encendido, reinicio y LED |
| USB y audio frontal | Conectores internos de la placa | Puertos de la parte delantera |
| Ventiladores | Conectores SYS_FAN o CHA_FAN | Control de velocidad |

Los **cables del panel frontal** (POWER SW, RESET SW, HDD LED, POWER LED) son pequeños y fáciles de confundir. Sigue el esquema del manual: los LED tienen polaridad (+ y −), los interruptores no.

> Consejo: si el conector de alimentación de tu gráfica es del tipo 12V-2x6 (o el antiguo 12VHPWR), asegúrate de que entra **hasta el fondo** y sin doblar el cable justo a la salida del conector.

## Primer arranque seguro

Antes de pulsar el botón, revisa:

- [ ] El cable de 24 pines y el de 8 pines del procesador están bien conectados.
- [ ] La gráfica tiene sus cables de alimentación.
- [ ] El monitor está conectado **a la tarjeta gráfica**, no a la placa base (si tienes gráfica dedicada).
- [ ] El ventilador del disipador está en CPU_FAN.
- [ ] No hay tornillos sueltos dentro de la caja.
- [ ] El interruptor trasero de la fuente está en posición de encendido.

Enciende el equipo. El **primer arranque puede tardar varios minutos** sin mostrar imagen, sobre todo con memoria DDR5, porque la placa está "entrenando" la RAM. Es normal: espera antes de dar por hecho que algo falla.

Si todo va bien, entrarás en la **BIOS/UEFI**. Allí comprueba que:

1. Se detectan el procesador, toda la RAM y el SSD.
2. La temperatura del procesador en reposo es razonable.
3. Puedes activar el perfil de memoria (**XMP** en Intel, **EXPO** en AMD) para que la RAM funcione a su velocidad anunciada.

Después, instala el sistema operativo desde un USB de arranque y, por último, los **controladores** (*drivers*) más recientes de la placa y de la gráfica desde las webs oficiales.

## Errores típicos del primer montaje

| Error | Consecuencia | Cómo evitarlo |
| :--- | :--- | :--- |
| Olvidar el cable de 8 pines del CPU | El equipo no arranca o no da imagen | Revísalo siempre antes de encender |
| Monitor en la placa en vez de en la gráfica | Pantalla negra aunque todo funcione | Conecta a los puertos de la GPU |
| RAM mal insertada | Pitidos o falta de imagen | Presiona hasta el clic por ambos lados |
| Dejar el plástico del disipador | Temperaturas altísimas | Retira siempre la película protectora |
| Separador sobrante bajo la placa | Cortocircuito o apagados | Revisa que coincidan con los agujeros |
| No activar XMP/EXPO | La RAM rinde menos de lo anunciado | Actívalo en la BIOS tras el primer arranque |

## Resumen y siguiente paso

Montar un PC consiste en comprobar compatibilidades, instalar las piezas en un orden lógico (procesador, RAM, SSD y disipador fuera de la caja; luego fuente, placa y gráfica), conectar bien los cables y revisar todo antes del primer arranque. Paciencia y el manual de la placa a mano son tus mejores aliados.

Aunque sigas todos los pasos, a veces algo no funciona a la primera. En la siguiente lección verás cómo **diagnosticar y solucionar los problemas más comunes**: un PC que no da imagen, pitidos al arrancar, temperaturas altas y fallos de disco.
