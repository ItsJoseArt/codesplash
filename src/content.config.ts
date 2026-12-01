/**
 * Colecciones de contenido editorial (RNF-08).
 * Frontmatter según Documentacion/PLAN_EDITORIAL.md §4.
 *
 * - articulos: artículos independientes (análisis, comparativas, consejos).
 * - guias: lecciones que forman parte de una ruta o curso (usan series/seriesOrder).
 *
 * Ambas se publican en /blog/<slug>. El slug es el nombre del archivo,
 * así que debe ser único entre las dos colecciones.
 */
import { defineCollection, type SchemaContext } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { categorySlugs } from './data/categories';

const fileNameAsId = ({ entry }: { entry: string }): string =>
  entry
    .replace(/\.(md|mdx)$/, '')
    .split('/')
    .pop() ?? entry;

const postSchema = ({ image }: SchemaContext) =>
  z
    .object({
      title: z.string().min(10).max(110),
      description: z.string().min(50).max(180),
      category: z.enum(categorySlugs),
      pubDate: z.coerce.date(),
      updatedDate: z.coerce.date().optional(),
      heroImage: image().optional(),
      heroImageAlt: z.string().min(10).optional(),
      tags: z.array(z.string()).default([]),
      featured: z.boolean().default(false),
      draft: z.boolean().default(false),
      series: z.string().optional(),
      seriesOrder: z.number().int().positive().optional(),
    })
    .superRefine((data, ctx) => {
      if (data.heroImage && !data.heroImageAlt) {
        ctx.addIssue({
          code: 'custom',
          path: ['heroImageAlt'],
          message: 'heroImageAlt es obligatorio cuando hay heroImage (accesibilidad y SEO).',
        });
      }
      if ((data.series === undefined) !== (data.seriesOrder === undefined)) {
        ctx.addIssue({
          code: 'custom',
          path: ['seriesOrder'],
          message: 'series y seriesOrder deben definirse juntos.',
        });
      }
      if (data.updatedDate && data.updatedDate < data.pubDate) {
        ctx.addIssue({
          code: 'custom',
          path: ['updatedDate'],
          message: 'updatedDate no puede ser anterior a pubDate.',
        });
      }
    });

const articulos = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/articulos', generateId: fileNameAsId }),
  schema: postSchema,
});

const guias = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/guias', generateId: fileNameAsId }),
  schema: postSchema,
});

export const collections = { articulos, guias };
