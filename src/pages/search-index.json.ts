/** Índice estático del buscador, generado en compilación (RF-26). */
import type { APIRoute } from 'astro';
import { categories } from '../data/categories';
import { getToolUrl, toolFamilies, tools } from '../data/tools';
import { getPostUrl, getPosts } from '../lib/content';
import type { SearchItem } from '../lib/search';

export const GET: APIRoute = async () => {
  const toolItems: SearchItem[] = tools.map((tool) => ({
    type: 'tool',
    title: tool.name,
    description: tool.description,
    url: getToolUrl(tool),
    group: toolFamilies[tool.family].name,
    keywords: tool.keywords,
  }));

  const postItems: SearchItem[] = (await getPosts()).map((post) => ({
    type: 'article',
    title: post.data.title,
    description: post.data.description,
    url: getPostUrl(post),
    group: categories[post.data.category].name,
    keywords: [...post.data.tags, ...(post.data.series ? [post.data.series] : [])],
  }));

  return new Response(JSON.stringify([...toolItems, ...postItems]), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
