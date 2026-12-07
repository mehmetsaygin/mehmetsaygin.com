import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    date_label: z.string().optional().nullable(),
    category: z.enum(['cizgi', 'animasyon', 'oyun', 'kitap', 'foto', 'yazi']),
    milestone: z.boolean().default(false),
    summary: z.string().optional().nullable(),
    cover: z.string().optional().nullable(),
    gallery: z.array(z.string()).optional().nullable(),
    links: z.array(z.object({ label: z.string(), url: z.string() })).optional().nullable(),
    draft: z.boolean().default(false),
  }),
});

const anlar = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/anlar' }),
  schema: z.object({
    date: z.coerce.date(),
    date_label: z.string().optional().nullable(),
    photo: z.string().optional().nullable(),
    caption: z.string(),
    draft: z.boolean().default(false),
  }),
});

const notlar = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/notlar' }),
  schema: z.object({
    date: z.coerce.date(),
    text: z.string(),
    color: z.enum(['kum','pembe','mavi','yesil','lila']).optional().nullable(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { posts, anlar, notlar };
