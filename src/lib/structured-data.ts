/**
 * Constructores de datos estructurados Schema.org (RNF-13) en formato JSON-LD.
 * Funciones puras: reciben la URL base del sitio y devuelven objetos serializables.
 */
import { site } from '../data/site';

export type JsonLd = Record<string, unknown>;

export interface Crumb {
  name: string;
  /** Ruta relativa al sitio, por ejemplo `/blog/`. */
  path: string;
}

const absolute = (path: string, base: URL | string): string => new URL(path, base).href;

/** Identificadores estables para enlazar entidades entre páginas. */
const organizationId = (base: URL | string) => absolute('/#organizacion', base);
const websiteId = (base: URL | string) => absolute('/#sitio', base);

export function organizationSchema(base: URL | string): JsonLd {
  return {
    '@type': 'Organization',
    '@id': organizationId(base),
    name: site.name,
    url: absolute('/', base),
    logo: absolute('/images/og-default.png', base),
    founder: { '@type': 'Person', name: site.author },
  };
}

/** WebSite con SearchAction: permite a Google mostrar un cuadro de búsqueda del sitio. */
export function websiteSchema(base: URL | string): JsonLd {
  return {
    '@type': 'WebSite',
    '@id': websiteId(base),
    name: site.name,
    description: site.description,
    url: absolute('/', base),
    inLanguage: site.lang,
    publisher: { '@id': organizationId(base) },
    potentialAction: {
      '@type': 'SearchAction',
      target: { '@type': 'EntryPoint', urlTemplate: `${absolute('/buscar/', base)}?q={search_term_string}` },
      'query-input': 'required name=search_term_string',
    },
  };
}

export function breadcrumbSchema(crumbs: Crumb[], base: URL | string): JsonLd {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: absolute(crumb.path, base),
    })),
  };
}

export interface ArticleInput {
  title: string;
  description: string;
  path: string;
  section: string;
  tags: string[];
  published: Date;
  modified?: Date;
  image?: string;
}

export function techArticleSchema(article: ArticleInput, base: URL | string): JsonLd {
  const url = absolute(article.path, base);
  return {
    '@type': 'TechArticle',
    headline: article.title,
    description: article.description,
    url,
    mainEntityOfPage: url,
    inLanguage: site.lang,
    datePublished: article.published.toISOString(),
    dateModified: (article.modified ?? article.published).toISOString(),
    articleSection: article.section,
    keywords: article.tags.length ? article.tags.join(', ') : undefined,
    image: absolute(article.image ?? '/images/og-default.png', base),
    author: { '@type': 'Person', name: site.author, url: absolute('/sobre-nosotros/', base) },
    publisher: { '@id': organizationId(base) },
    isPartOf: { '@id': websiteId(base) },
  };
}

export interface ToolInput {
  name: string;
  description: string;
  path: string;
}

export function webApplicationSchema(tool: ToolInput, base: URL | string): JsonLd {
  return {
    '@type': 'WebApplication',
    name: tool.name,
    description: tool.description,
    url: absolute(tool.path, base),
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Cualquiera (navegador web)',
    browserRequirements: 'Requiere JavaScript y un navegador moderno.',
    inLanguage: site.lang,
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    publisher: { '@id': organizationId(base) },
  };
}

/** Agrupa varias entidades en un único bloque JSON-LD con @graph. */
export function graph(...nodes: JsonLd[]): JsonLd {
  return { '@context': 'https://schema.org', '@graph': nodes };
}
