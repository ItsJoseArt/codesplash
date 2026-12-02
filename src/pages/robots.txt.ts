/**
 * robots.txt generado en la compilación con la URL real del sitio.
 * Los deploy previews y branch deploys de Netlify se bloquean para que
 * Google no indexe copias duplicadas del sitio.
 */
import type { APIRoute } from 'astro';

const isPreviewDeploy = ['deploy-preview', 'branch-deploy'].includes(process.env.CONTEXT ?? '');

export const GET: APIRoute = ({ site }) => {
  const sitemapUrl = new URL('/sitemap-index.xml', site).href;

  const body = isPreviewDeploy
    ? ['# Despliegue de vista previa: no indexar.', 'User-agent: *', 'Disallow: /', ''].join('\n')
    : ['User-agent: *', 'Allow: /', '', `Sitemap: ${sitemapUrl}`, ''].join('\n');

  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
