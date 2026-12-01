/**
 * Las 4 categorías oficiales del blog (RF-05).
 * Fronteras temáticas: Documentacion/PLAN_EDITORIAL.md §2.
 */

import type { IconName } from '../lib/icons';

export const categorySlugs = ['programacion', 'informatica', 'software', 'moviles'] as const;

export type CategorySlug = (typeof categorySlugs)[number];

export interface Category {
  slug: CategorySlug;
  name: string;
  description: string;
  icon: IconName;
}

export const categories: Record<CategorySlug, Category> = {
  programacion: {
    slug: 'programacion',
    icon: 'code',
    name: 'Programación',
    description:
      'Rutas para aprender desde cero, cursos por lenguaje, lógica, ejercicios prácticos, APIs, Git y consejos reales para programadores.',
  },
  informatica: {
    slug: 'informatica',
    icon: 'cpu',
    name: 'Informática',
    description:
      'Partes de un PC, ensamblaje paso a paso, diagnóstico de hardware, redes, sistemas operativos y ciberseguridad práctica.',
  },
  software: {
    slug: 'software',
    icon: 'layers',
    name: 'Software',
    description:
      'Editores de código, terminal, herramientas de productividad, formatos de archivo y flujos de trabajo profesionales.',
  },
  moviles: {
    slug: 'moviles',
    icon: 'smartphone',
    name: 'Móviles',
    description:
      'Cómo funcionan por dentro los smartphones, optimización de Android e iOS, seguridad móvil y fichas técnicas explicadas.',
  },
};

export const categoryList: Category[] = categorySlugs.map((slug) => categories[slug]);
