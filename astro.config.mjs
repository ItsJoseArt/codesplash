// @ts-check
import { defineConfig, envField } from 'astro/config';
import react from '@astrojs/react';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { tools } from './src/data/tools';

/**
 * URL pública del sitio (canonicals, sitemap, robots.txt, Open Graph y RSS).
 * Prioridad: SITE_URL explícita → URL de Netlify en producción (dominio propio
 * o *.netlify.app) → URL del deploy preview → dominio previsto por defecto.
 */
const SITE = (
  process.env.SITE_URL ||
  (process.env.CONTEXT === 'production' ? process.env.URL : process.env.DEPLOY_PRIME_URL) ||
  'https://codesplash.dev'
).replace(/\/+$/, '');

/** Páginas con noindex que no deben aparecer en el sitemap. */
const excludedFromSitemap = new Set([
  `${SITE}/contacto/gracias/`,
  ...tools.filter((tool) => tool.status !== 'available').map((tool) => `${SITE}/herramientas/${tool.slug}/`),
]);

export default defineConfig({
  site: SITE,
  // Una sola forma de URL (con barra final), igual que el sitemap y las canonicals:
  // evita redirecciones 301 en Netlify al seguir enlaces internos.
  trailingSlash: 'always',
  integrations: [
    react(),
    mdx(),
    sitemap({
      filter: (page) => !excludedFromSitemap.has(page),
    }),
  ],
  env: {
    schema: {
      /** Proveedor de analítica sin cookies. Vacío = sin analítica (ver .env.example). */
      PUBLIC_ANALYTICS_PROVIDER: envField.enum({
        context: 'client',
        access: 'public',
        values: ['cloudflare', 'plausible', 'umami', 'goatcounter'],
        optional: true,
      }),
      /** Token (Cloudflare), dominio (Plausible), website ID (Umami) o código (GoatCounter). */
      PUBLIC_ANALYTICS_ID: envField.string({ context: 'client', access: 'public', optional: true }),
      /** URL del script, solo para Plausible o Umami autoalojados. */
      PUBLIC_ANALYTICS_SRC: envField.string({ context: 'client', access: 'public', optional: true }),
      /** Código de verificación de Google Search Console (método de etiqueta HTML). */
      PUBLIC_GOOGLE_SITE_VERIFICATION: envField.string({ context: 'client', access: 'public', optional: true }),
    },
  },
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
