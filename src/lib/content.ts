/**
 * Consultas del contenido editorial. Une las colecciones `articulos` y `guias`
 * en una sola lista de publicaciones del blog.
 */
import { getCollection, type CollectionEntry } from 'astro:content';
import { categorySlugs, type CategorySlug } from '../data/categories';

export type Post = CollectionEntry<'articulos'> | CollectionEntry<'guias'>;

export const POSTS_PER_PAGE = 9;

/** Los borradores solo se ven en `pnpm run dev`, nunca en producción. */
const isVisible = ({ data }: Post): boolean => import.meta.env.DEV || !data.draft;

const byNewest = (a: Post, b: Post): number => b.data.pubDate.valueOf() - a.data.pubDate.valueOf();

let cache: Post[] | undefined;

/** Todas las publicaciones visibles, de la más reciente a la más antigua. */
export async function getPosts(): Promise<Post[]> {
  if (cache) return cache;

  const [articulos, guias] = await Promise.all([getCollection('articulos', isVisible), getCollection('guias', isVisible)]);
  const posts = [...articulos, ...guias].sort(byNewest);

  assertUniqueSlugs(posts);
  cache = posts;
  return posts;
}

export async function getPostsByCategory(category: CategorySlug): Promise<Post[]> {
  return (await getPosts()).filter((post) => post.data.category === category);
}

export function getPostUrl(post: Post): string {
  return `/blog/${post.id}/`;
}

/** Lecciones de la misma serie ordenadas por seriesOrder. */
export async function getSeriesPosts(series: string): Promise<Post[]> {
  return (await getPosts())
    .filter((post) => post.data.series === series)
    .sort((a, b) => (a.data.seriesOrder ?? 0) - (b.data.seriesOrder ?? 0));
}

/** Relacionados: misma categoría, priorizando etiquetas compartidas. */
export async function getRelatedPosts(post: Post, limit = 3): Promise<Post[]> {
  const tags = new Set(post.data.tags);
  return (await getPosts())
    .filter((other) => other.id !== post.id && other.data.category === post.data.category)
    .map((other) => ({ other, shared: other.data.tags.filter((tag) => tags.has(tag)).length }))
    .sort((a, b) => b.shared - a.shared)
    .slice(0, limit)
    .map(({ other }) => other);
}

/**
 * /blog/<slug> y /blog/<categoria> comparten nivel de ruta: un slug repetido
 * o igual al de una categoría rompería la navegación, así que falla la compilación.
 */
function assertUniqueSlugs(posts: Post[]): void {
  const seen = new Set<string>(categorySlugs);
  for (const post of posts) {
    if (seen.has(post.id)) {
      throw new Error(
        `[content] El slug "${post.id}" (${post.collection}) está repetido o coincide con una categoría. Renombra el archivo.`,
      );
    }
    seen.add(post.id);
  }
}
