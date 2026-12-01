// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { tools } from './src/data/tools';

const SITE = 'https://codesplash.dev';

/** Páginas con noindex que no deben aparecer en el sitemap. */
const excludedFromSitemap = new Set([
  `${SITE}/contacto/gracias/`,
  ...tools.filter((tool) => tool.status !== 'available').map((tool) => `${SITE}/herramientas/${tool.slug}/`),
]);

export default defineConfig({
  site: SITE,
  integrations: [
    react(),
    mdx(),
    sitemap({
      filter: (page) => !excludedFromSitemap.has(page),
    }),
  ],
  markdown: {
    shikiConfig: {
      theme: 'github-dark-dimmed',
      wrap: false,
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
