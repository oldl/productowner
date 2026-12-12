import { getCollection, type CollectionEntry } from 'astro:content';
import themes from '../data/themes.json';

export type Article = CollectionEntry<'articles'>;

const themeRank = (id: string) => themes.findIndex((t) => t.id === id);

/** Les brouillons sont visibles en local, jamais dans le site publié. */
export async function getArticles(): Promise<Article[]> {
  const all = await getCollection('articles', ({ data }) => import.meta.env.DEV || !data.draft);
  return all.sort(
    (a, b) =>
      b.data.date.valueOf() - a.data.date.valueOf() ||
      Number(b.data.une) - Number(a.data.une) ||
      themeRank(a.data.theme) - themeRank(b.data.theme) ||
      a.data.title.localeCompare(b.data.title, 'fr'),
  );
}

export const themeById = (id: string) => themes.find((t) => t.id === id)!;

export const formatDate = (d: Date) =>
  d.toLocaleDateString('fr-BE', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

export const readingTime = (body = '') => Math.max(1, Math.round(body.split(/\s+/).length / 220));
