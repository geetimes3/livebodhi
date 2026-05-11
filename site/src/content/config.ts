import { defineCollection, z } from 'astro:content';

const posts = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    excerpt: z.string(),
    date: z.coerce.date(),
    author: z.string().default('Live Bodhi'),
    draft: z.boolean().default(false),
  }),
});

export const collections = { posts };
