/**
 * Lógica pura del buscador estático unificado (RF-26 a RF-28).
 * Compartida por el endpoint /search-index.json y la isla React de /buscar.
 */

export type SearchItemType = 'tool' | 'article';

export interface SearchItem {
  type: SearchItemType;
  title: string;
  description: string;
  url: string;
  /** Categoría del artículo o familia de la herramienta, ya legible. */
  group: string;
  keywords: string[];
}

/** Minúsculas y sin tildes: "Programación" → "programacion". */
export function normalize(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .trim();
}

interface ScoredItem {
  item: SearchItem;
  score: number;
}

/**
 * Cada término de la consulta debe aparecer en el elemento.
 * Puntúa más las coincidencias en título y palabras clave que en la descripción.
 */
export function searchItems(items: SearchItem[], query: string, limit = 20): SearchItem[] {
  const terms = normalize(query).split(/\s+/).filter(Boolean);
  if (terms.length === 0) return [];

  const scored: ScoredItem[] = [];

  for (const item of items) {
    const title = normalize(item.title);
    const keywords = normalize(item.keywords.join(' '));
    const rest = normalize(`${item.description} ${item.group}`);

    let score = 0;
    let matchesAll = true;

    for (const term of terms) {
      let termScore = 0;
      if (title.startsWith(term)) termScore += 6;
      else if (title.includes(term)) termScore += 4;
      if (keywords.includes(term)) termScore += 3;
      if (rest.includes(term)) termScore += 1;

      if (termScore === 0) {
        matchesAll = false;
        break;
      }
      score += termScore;
    }

    if (matchesAll) {
      // Leve prioridad a herramientas: suelen ser la intención más directa.
      if (item.type === 'tool') score += 0.5;
      scored.push({ item, score });
    }
  }

  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ item }) => item);
}
