# CodeSplash --- Especificación de Diseño UX/UI y Flujos de Pantalla

**Nombre del proyecto:** CodeSplash
**Versión del documento:** 1.0
**Estado:** Planificación y documentación (Fase 3)
**Basado en:** `REQUIREMENTS.md` (v1.0), `ARCHITECTURE.md` (v1.1), `DESIGN_SYSTEM.md` (v1.0) y `EDITORIAL_PLAN.md` (v1.0)

---

## 1. Propósito del documento

Este documento traduce los requisitos funcionales y el sistema de diseño en **flujos de navegación, arquitectura de información, wireframes estructurales y estados de interfaz** para todas las pantallas del MVP de **CodeSplash**.

Sirve como plano directo para que Claude Code implemente cada vista con fidelidad visual, usabilidad intuitiva y rendimiento óptimo tanto en móvil (`360px+`) como en escritorio (`1280px+`).

---

## 2. Mapa del Sitio y Arquitectura de Navegación

```text
CodeSplash (/)
├── /herramientas                        # Directorio general de herramientas por familia
│   ├── /herramientas/formateador-json   # Herramienta 1 (MVP Activa)
│   ├── /herramientas/compresor-imagenes # Herramienta 2 (MVP Activa)
│   └── /herramientas/generador-contrasenas # Herramienta 3 (MVP Activa)
├── /blog                                # Índice general del Centro de Aprendizaje / Tech Blog
│   ├── /blog/programacion               # Categoría: Programación y Cursos
│   ├── /blog/informatica                # Categoría: Informática y Hardware
│   ├── /blog/software                   # Categoría: Software y Productividad
│   ├── /blog/moviles                    # Categoría: Móviles
│   └── /blog/[slug]                     # Vista individual de artículo / lección
├── /buscar                              # Buscador estático unificado (Artículos + Herramientas)
├── /sobre-nosotros                      # Propósito, enfoque educativo y compromiso de privacidad
├── /contacto                            # Canal de contacto (Netlify Forms / Correo)
├── /privacidad                          # Política de privacidad y aviso legal
└── /404                                 # Página de error personalizada