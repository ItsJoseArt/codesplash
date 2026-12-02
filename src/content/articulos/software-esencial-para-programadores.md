---
title: 'El software esencial de todo programador: editores, terminal, Git y utilidades'
description: 'El entorno de trabajo de un desarrollador: editor de código, terminal, Git y GitHub, gestores de paquetes, navegador, Docker y utilidades.'
category: software
pubDate: 2026-12-01
tags: ['herramientas', 'vs code', 'git', 'terminal', 'productividad']
featured: false
draft: false
---

Un buen entorno de trabajo no te convierte en mejor programador, pero sí elimina fricciones: menos tiempo peleando con la configuración y más tiempo resolviendo problemas. La mayoría del software que usan los profesionales es **gratuito**, y muchas veces de código abierto.

En esta guía recorrerás las categorías de herramientas que forman el entorno de cualquier desarrollador, qué opciones son las más usadas y qué configuración mínima te conviene tener desde el principio. Está pensada tanto para quien empieza como para quien quiere revisar su caja de herramientas.

## 1. Editor de código

Es la herramienta en la que pasarás más horas. Un editor moderno resalta la sintaxis, autocompleta, detecta errores mientras escribes e integra la terminal y Git.

| Editor | Tipo | Para quién |
| :--- | :--- | :--- |
| **Visual Studio Code** | Editor gratuito y extensible | La opción por defecto para casi cualquier lenguaje |
| **IDEs de JetBrains** (IntelliJ IDEA, PyCharm, WebStorm…) | Entornos completos | Proyectos grandes; tienen ediciones gratuitas o licencias para estudiantes |
| **Neovim** | Editor de terminal muy configurable | Quien prioriza el teclado y la personalización |
| **Zed, Sublime Text** | Editores ligeros y rápidos | Quien busca velocidad y sencillez |

Si no sabes cuál elegir, empieza con **VS Code**. Tiene una comunidad enorme, extensiones para cualquier lenguaje y funciona en Windows, macOS y Linux.

### Extensiones recomendadas para VS Code

- **Soporte del lenguaje** que uses (Python, ESLint para JavaScript, etc.).
- **Prettier** o el formateador oficial de tu lenguaje: da formato automático al código.
- **Error Lens:** muestra los errores en la misma línea.
- **GitLens:** información detallada del historial de Git.
- **EditorConfig:** respeta las convenciones de formato de cada proyecto.

### Configuración mínima que merece la pena

Activa **formatear al guardar** (`editor.formatOnSave`) y el **guardado automático**. Aprende también tres atajos que te ahorrarán horas:

| Acción | Windows/Linux | macOS |
| :--- | :--- | :--- |
| Paleta de comandos | `Ctrl + Mayús + P` | `Cmd + Mayús + P` |
| Abrir archivo por nombre | `Ctrl + P` | `Cmd + P` |
| Mostrar/ocultar terminal | `` Ctrl + ` `` | `` Ctrl + ` `` |

## 2. Terminal

La terminal (o línea de comandos) parece intimidante, pero es imprescindible: instalar paquetes, ejecutar servidores, usar Git o conectarte a servidores remotos son tareas que se hacen desde ella.

- **Windows:** usa **Windows Terminal** con PowerShell. Para un entorno Linux real, activa **WSL** (Subsistema de Windows para Linux).
- **macOS:** la Terminal incluida funciona bien; iTerm2 o Warp son alternativas populares.
- **Linux:** cualquier terminal de tu distribución.

Comandos básicos que conviene dominar:

```bash
pwd             # muestra en qué carpeta estás
ls              # lista los archivos (dir en el cmd clásico de Windows)
cd proyectos    # entra en una carpeta
cd ..           # sube un nivel
mkdir mi-app    # crea una carpeta
code .          # abre la carpeta actual en VS Code
```

## 3. Control de versiones: Git y GitHub

**Git** guarda el historial completo de tu código: puedes volver atrás, probar ideas en ramas separadas y colaborar con otras personas sin pisaros el trabajo. Es un estándar absoluto de la industria.

**GitHub** (o alternativas como GitLab y Codeberg) aloja tus repositorios en la nube, sirve de copia de seguridad y funciona como portafolio público.

El flujo básico de trabajo:

```bash
git init                         # inicia un repositorio en la carpeta actual
git add .                        # prepara todos los cambios
git commit -m "Primera versión"  # guarda una instantánea con un mensaje
git switch -c nueva-funcion      # crea una rama y cambia a ella
git push origin nueva-funcion    # sube la rama al repositorio remoto
```

Antes del primer commit, configura tu identidad con `git config --global user.name` y `git config --global user.email`. Añade también un archivo **`.gitignore`** para que Git no guarde dependencias, archivos temporales ni **secretos** como contraseñas o claves de API.

## 4. Gestores de entornos y paquetes

Cada lenguaje tiene un ecosistema de bibliotecas que se instalan con un **gestor de paquetes**:

| Lenguaje | Gestores habituales |
| :--- | :--- |
| JavaScript / TypeScript | npm, pnpm, Yarn |
| Python | pip con entornos virtuales (`venv`), uv |
| Java | Maven, Gradle |
| Rust | Cargo |

Dos buenas prácticas:

- **Aísla las dependencias de cada proyecto** (entornos virtuales en Python, carpeta `node_modules` por proyecto en JavaScript).
- **Usa un gestor de versiones del lenguaje** cuando trabajes en varios proyectos: herramientas como nvm o fnm (Node.js) y pyenv (Python) permiten tener varias versiones instaladas a la vez.

## 5. Navegador y herramientas de desarrollo

Para desarrollo web, el navegador es tan importante como el editor. Chrome, Edge y Firefox incluyen **herramientas de desarrollo** (`F12`) con las que puedes:

- Inspeccionar y modificar el HTML y el CSS en vivo.
- Ver errores y ejecutar código en la **consola**.
- Analizar las peticiones de red y los tiempos de carga.
- Simular dispositivos móviles.
- Auditar rendimiento y accesibilidad con **Lighthouse**.

## 6. Clientes de API y bases de datos

Si trabajas con backend o consumes APIs, necesitarás:

- **Clientes HTTP** para probar APIs: Postman, Insomnia, Bruno o la extensión REST Client de VS Code. Desde la terminal, `curl` es universal.
- **Clientes de bases de datos:** DBeaver (gratuito, compatible con muchos motores) o las herramientas oficiales de cada base de datos.

Las APIs suelen responder en **JSON**. Para leer respuestas largas o encontrar un error de sintaxis, un formateador te ahorra mucho tiempo.

> Puedes pegar cualquier JSON en nuestro [Formateador y Validador JSON](/herramientas/formateador-json/): lo indenta, lo minifica y te señala la línea y la columna exactas de cualquier error, sin enviar tus datos a ningún servidor.

## 7. Contenedores y entornos reproducibles

**Docker** empaqueta una aplicación con todo lo que necesita (sistema, dependencias, configuración) en un contenedor que funciona igual en cualquier equipo. Evita el clásico "en mi máquina funciona" y facilita levantar bases de datos y servicios con un solo comando.

No es imprescindible al empezar, pero conviene aprenderlo cuando trabajes en proyectos con varios servicios o en equipo.

## 8. Utilidades de productividad

Pequeñas herramientas que marcan la diferencia en el día a día:

- **Gestor de contraseñas** para guardar credenciales de servicios y claves de forma segura.
- **Lanzadores de aplicaciones** como PowerToys Run (Windows), Raycast o Alfred (macOS).
- **Herramientas de diagramas** como Excalidraw o diagrams.net para planificar arquitecturas.
- **Gestor de notas** (Obsidian, Notion o simples archivos Markdown) para documentar lo que aprendes.
- **Captura de pantalla y grabación** para documentar errores o crear tutoriales.

## Un entorno para empezar hoy

Si estás empezando, no necesitas todo lo anterior. Este es un punto de partida suficiente:

1. **VS Code** con la extensión de tu lenguaje y un formateador.
2. **La terminal** de tu sistema (con WSL si usas Windows y quieres un entorno Linux).
3. **Git** y una cuenta en **GitHub**.
4. **Tu lenguaje** instalado (Python o Node.js) con su gestor de paquetes.
5. **Un navegador** con sus herramientas de desarrollo.

Ve añadiendo el resto cuando un problema real te lo pida.

## Errores comunes al montar el entorno

| Error | Consecuencia | Solución |
| :--- | :--- | :--- |
| Instalar decenas de extensiones | El editor se vuelve lento y confuso | Instala solo las que uses de verdad |
| Subir secretos a GitHub | Tus claves quedan expuestas | Usa `.gitignore` y variables de entorno |
| Instalar paquetes de forma global | Conflictos de versiones entre proyectos | Usa entornos virtuales o dependencias locales |
| Evitar la terminal | Dependencia de interfaces gráficas limitadas | Aprende los comandos básicos poco a poco |
| No hacer commits frecuentes | Pierdes trabajo o no puedes volver atrás | Haz commits pequeños y con mensajes claros |

## Resumen y siguiente paso

El entorno esencial de un programador se apoya en un **editor de código**, la **terminal**, **Git**, el **gestor de paquetes** de su lenguaje y las **herramientas de desarrollo del navegador**. Lo demás (clientes de API, Docker, utilidades) se incorpora a medida que lo necesitas.

Elige hoy tu editor, configura Git y haz tu primer commit. Y si trabajas con datos o con webs, te será útil entender bien los formatos con los que te cruzarás a diario: continúa con nuestra [guía técnica de JSON, WebP, PNG y JPG](/blog/formatos-json-webp-png-jpg/).
