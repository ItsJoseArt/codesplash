---
title: 'Problemas comunes al armar o usar un PC y cómo solucionarlos'
description: 'Diagnóstico práctico de fallos de hardware: PC que no enciende o no da imagen, pitidos y luces de la placa, temperaturas altas, reinicios y discos que fallan.'
category: informatica
pubDate: 2026-12-01
tags: ['hardware', 'pc', 'diagnóstico', 'solución de problemas']
featured: false
draft: false
series: 'Ruta Hardware Desde Cero'
seriesOrder: 3
---

Que un PC falle no significa que haya que cambiar piezas. La mayoría de las averías tienen causas sencillas: un cable mal conectado, un módulo de RAM que no hizo clic o un ventilador lleno de polvo. La clave es **diagnosticar con método**, descartando primero lo más probable y lo más fácil de comprobar.

En esta tercera lección de la **Ruta Hardware Desde Cero** aprenderás a interpretar los síntomas más habituales y a resolverlos paso a paso, tanto si acabas de montar el equipo como si llevaba años funcionando.

> Seguridad primero: antes de tocar el interior del PC, **apágalo, desconecta el cable de corriente** y pulsa el botón de encendido unos segundos para descargar la energía residual. Nunca abras la fuente de alimentación: almacena tensión peligrosa incluso desconectada.

## El método: de lo simple a lo complejo

Ante cualquier fallo, sigue este orden:

1. **Observa el síntoma exacto:** ¿enciende algún LED? ¿giran los ventiladores? ¿hay pitidos? ¿cuándo empezó?
2. **Revisa lo externo:** enchufe, regleta, interruptor de la fuente, cable del monitor y entrada seleccionada en el monitor.
3. **Revisa conexiones internas:** cables de alimentación, RAM y gráfica bien insertadas.
4. **Aísla el problema:** prueba con el mínimo de componentes posible.
5. **Sustituye para confirmar:** prueba la pieza sospechosa en otro equipo, o una pieza que funcione en el tuyo.

Cambiar varias cosas a la vez te impide saber qué solucionó el problema. Haz **un cambio cada vez**.

## El PC no enciende en absoluto

**Síntoma:** pulsas el botón y no pasa nada: sin luces, sin ventiladores.

Comprueba en este orden:

- El cable de corriente y la regleta (prueba otro enchufe).
- El **interruptor trasero** de la fuente está en la posición "I".
- El cable de **24 pines** está bien insertado en la placa.
- Los cables del **panel frontal** (POWER SW) están en los pines correctos según el manual.

Para descartar el botón de la caja, puedes desconectar el cable POWER SW y puentear brevemente esos dos pines con la punta de un destornillador. Si arranca, el problema está en el botón o su cable.

Si nada de esto funciona, la sospechosa principal es la **fuente de alimentación**. Lo más seguro es probar con otra fuente que sepas que funciona.

## Enciende pero no da imagen

Es el problema más frecuente, sobre todo tras un montaje. Los ventiladores giran pero el monitor sigue negro.

### Revisa primero lo obvio

1. El monitor está encendido y en la **entrada correcta** (HDMI 1, DisplayPort…).
2. Si tienes gráfica dedicada, el cable va **a la gráfica**, no a la placa base.
3. Prueba otro cable de vídeo y, si puedes, otro monitor.
4. Espera unos minutos: tras montar el equipo, cambiar la RAM o actualizar la BIOS, el primer arranque puede tardar porque la placa calibra la memoria.

### Usa las ayudas de diagnóstico de la placa

Muchas placas modernas tienen **luces de diagnóstico** (EZ Debug LED, Q-LED o similares) con las etiquetas **CPU, DRAM, VGA y BOOT**. La luz que se queda encendida indica dónde se detuvo el arranque:

| Luz encendida | Qué revisar |
| :--- | :--- |
| CPU | Cable de 8 pines del procesador, procesador bien asentado, compatibilidad de BIOS |
| DRAM | Módulos de RAM: reinsértalos, prueba uno solo, cambia de ranura |
| VGA | Tarjeta gráfica: reinsértala, revisa sus cables de alimentación |
| BOOT | No encuentra un disco con sistema operativo arrancable |

### Prueba con la configuración mínima

Si no hay luces o no está claro, desmonta hasta dejar solo: placa, procesador con disipador, **un módulo de RAM** y fuente. Si tu procesador tiene gráficos integrados, conecta el monitor a la placa y retira la gráfica dedicada. Si así arranca, ve añadiendo piezas una a una hasta encontrar la que causa el fallo.

### Restablece la BIOS (clear CMOS)

Una configuración incorrecta de la BIOS (por ejemplo, un perfil de RAM inestable) puede impedir el arranque. Para restablecerla, usa el botón **Clear CMOS** de la placa si lo tiene, puentea los pines indicados en el manual o retira la pila de botón durante unos minutos con el equipo desconectado.

## Pitidos al arrancar

Algunas placas emiten **pitidos** a través de un pequeño altavoz interno cuando detectan un error. El significado **depende del fabricante de la BIOS** (AMI, Award/Phoenix u otros) e incluso del modelo, así que **la referencia fiable es el manual de tu placa**.

Como orientación general:

- **Un pitido corto** suele indicar que la prueba de arranque (POST) fue correcta.
- **Pitidos largos repetidos** apuntan con frecuencia a problemas de **memoria RAM**.
- **Un pitido largo y varios cortos** suelen relacionarse con la **tarjeta gráfica**.

Ten en cuenta que muchas placas actuales no traen altavoz; en ese caso, guíate por las luces de diagnóstico.

## Temperaturas altas, ruido y apagados

**Síntomas:** ventiladores muy ruidosos, el rendimiento cae tras unos minutos de uso intenso o el equipo se apaga solo.

Mide primero las temperaturas con herramientas como HWiNFO, HWMonitor o la propia BIOS. Como referencia orientativa, un procesador en reposo suele estar muy por debajo de los 50 °C; bajo carga, cada fabricante define su temperatura máxima, y si te acercas a ella de forma constante, algo falla.

Soluciones habituales:

1. **Limpia el polvo** de ventiladores, filtros y disipadores con aire comprimido, sujetando las aspas para que no giren en exceso.
2. Comprueba que el **disipador está bien fijado** y que retiraste el plástico protector de su base.
3. **Renueva la pasta térmica** si el equipo tiene varios años.
4. Revisa el **flujo de aire**: entrada por delante o abajo, salida por detrás o arriba.
5. Verifica en la BIOS que los ventiladores tienen un perfil de velocidad adecuado.

> Recuerda: si el equipo se apaga de golpe sin aviso, además de la temperatura puede estar implicada la **fuente de alimentación**, especialmente bajo carga (por ejemplo, al jugar).

## Reinicios, pantallazos azules y bloqueos

Cuando el sistema se cuelga o se reinicia de forma aleatoria, las causas más comunes son:

- **RAM defectuosa o inestable:** desactiva temporalmente el perfil XMP/EXPO y prueba la memoria con MemTest86 o con el Diagnóstico de memoria de Windows.
- **Controladores:** actualiza los de la gráfica y del chipset desde las webs oficiales. Si el problema empezó tras una actualización, prueba la versión anterior.
- **Temperatura:** revisa el apartado anterior.
- **Fuente insuficiente o envejecida.**

En Windows, el **código de detención** del pantallazo azul (por ejemplo, `MEMORY_MANAGEMENT`) y el **Visor de eventos** dan pistas valiosas sobre el origen.

## Fallos de disco y lentitud extrema

**Síntomas:** el sistema tarda muchísimo en arrancar, los archivos se corrompen, se oyen chasquidos (en discos duros) o el disco desaparece de vez en cuando.

1. **Haz una copia de seguridad de inmediato.** Un disco que empieza a fallar puede empeorar en cualquier momento.
2. Revisa el estado **S.M.A.R.T.** del disco con CrystalDiskInfo (Windows) o `smartctl` (Linux). Un estado de "precaución" o "malo" es motivo para reemplazarlo.
3. Cambia el cable SATA y el puerto, si es un disco SATA.
4. Comprueba que el disco no esté prácticamente lleno: un SSD casi lleno rinde peor.

## Resumen rápido de síntomas

| Síntoma | Causa más probable | Primera comprobación |
| :--- | :--- | :--- |
| No enciende nada | Alimentación | Enchufe, interruptor de la fuente, cable de 24 pines |
| Enciende sin imagen | RAM, gráfica o cable de vídeo | Luces de diagnóstico y entrada del monitor |
| Pitidos | Error detectado en el POST | Manual de la placa |
| Se apaga bajo carga | Temperatura o fuente | Medir temperaturas y limpiar polvo |
| Reinicios aleatorios | RAM, controladores o fuente | Desactivar XMP/EXPO y probar la RAM |
| Lentitud y archivos dañados | Disco | Copia de seguridad y estado S.M.A.R.T. |

## Resumen y siguiente paso

Diagnosticar un PC es cuestión de método: observa el síntoma, revisa lo externo, comprueba las conexiones internas, aísla con la configuración mínima y cambia una sola cosa cada vez. Las luces de diagnóstico, el manual de la placa y las herramientas de monitorización te dirán casi siempre dónde mirar.

En la última lección de la ruta aprenderás a **elegir bien el almacenamiento y la memoria RAM**: cuándo merece la pena un SSD NVMe, cuánta RAM necesitas de verdad y cómo equilibrar el presupuesto.
