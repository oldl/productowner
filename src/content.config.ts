import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import themes from './data/themes.json';

const themeIds = themes.map((t) => t.id) as [string, ...string[]];

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    theme: z.enum(themeIds),
    date: z.coerce.date(),
    avant: z.string(),
    apres: z.string(),
    une: z.boolean().default(false),
    draft: z.boolean().default(false),
    sources: z.array(z.object({ titre: z.string(), url: z.url() })).default([]),
  }),
});

const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  schema: z.object({ title: z.string(), description: z.string() }),
});

export const collections = { articles, pages };
