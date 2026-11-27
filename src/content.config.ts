import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '*.{md,mdx}', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    originalDate: z.coerce.date().optional(),
    topics: z.array(z.string()).optional(),
    draft: z.boolean().default(false),
    placeholder: z.boolean().default(false),
    // Ids of the posts this one led to, chosen by hand. Shown at the end as a trail.
    trail: z.array(z.string()).optional(),
  }),
});

export const collections = { blog };
