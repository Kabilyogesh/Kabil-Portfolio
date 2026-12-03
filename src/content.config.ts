import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Portfolio projects (case studies and pet projects).
 * One Markdown file per project in src/content/works/. The file name is the URL slug.
 */
const works = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/works' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      category: z.enum(['case-study', 'pet-project']),
      /** One-line summary used on cards and in meta descriptions. */
      summary: z.string(),
      /** Portrait image used on the project card. */
      card: image(),
      cardAlt: z.string(),
      /** Wide image shown at the top of the project page (falls back to the card image). */
      hero: image().optional(),
      heroAlt: z.string().optional(),
      /** Short outcome bullets shown on the card. */
      highlights: z
        .object({
          label: z.string().optional(),
          items: z.array(z.string()),
        })
        .optional(),
      /** Key/value facts shown at the top of the project page (Role, Industry, Duration...). */
      facts: z.array(
        z.object({ label: z.string(), value: z.union([z.string(), z.array(z.string())]) }),
      ),
      disclaimer: z.string().optional(),
      featured: z.boolean().default(false),
      /** Sort order: lower comes first. */
      order: z.number(),
    }),
});

/** Blog posts. Currently all hosted externally (Medium), so `url` is required. */
const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      excerpt: z.string(),
      url: z.url(),
      source: z.string(),
      cover: image(),
      coverAlt: z.string(),
      featured: z.boolean().default(false),
    }),
});

export const collections = { works, posts };
