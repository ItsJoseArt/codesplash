/** Feed RSS del blog: permite seguir CodeSplash desde lectores de noticias. */
import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { categories } from '../data/categories';
import { site } from '../data/site';
import { getPostUrl, getPosts } from '../lib/content';

export const GET: APIRoute = async ({ site: siteUrl }) => {
  const posts = await getPosts();

  return rss({
    title: `${site.name} — Blog`,
    description: site.description,
    site: siteUrl!,
    customData: `<language>${site.lang}</language>`,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.pubDate,
      link: getPostUrl(post),
      categories: [categories[post.data.category].name, ...post.data.tags],
    })),
  });
};
