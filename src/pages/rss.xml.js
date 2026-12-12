import rss from '@astrojs/rss';
import site from '../data/site.json';
import { getArticles } from '../lib/articles';

export async function GET(context) {
  const articles = await getArticles();
  return rss({
    title: site.titre,
    description: site.introduction,
    site: context.site,
    items: articles.map((a) => ({
      title: a.data.title,
      description: a.data.description,
      pubDate: a.data.date,
      link: `/articles/${a.id}/`,
    })),
    customData: '<language>fr-be</language>',
  });
}
