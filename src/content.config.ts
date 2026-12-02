import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Each service is one Markdown file in src/content/services/
const services = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/services' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    order: z.number().default(99),
  }),
});

// Each case study is a folder in src/content/case-studies/ containing index.md and its images
const caseStudies = defineCollection({
  loader: glob({
    pattern: '*/index.md',
    base: './src/content/case-studies',
    generateId: ({ entry }) => entry.split('/')[0],
  }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      client: z.string(),
      summary: z.string(),
      year: z.string().optional(),
      services: z.array(z.string()).default([]),
      cover: image().optional(),
      coverAlt: z.string().optional(),
      featured: z.boolean().default(false),
      order: z.number().default(99),
      draft: z.boolean().default(false),
    }),
});

// Each testimonial is one Markdown file in src/content/testimonials/. The quote is the body text.
const testimonials = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/testimonials' }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      role: z.string().optional(),
      organisation: z.string().optional(),
      photo: image().optional(),
      featured: z.boolean().default(false),
      order: z.number().default(99),
      // Placeholders show on previews but are hidden on the live site
      placeholder: z.boolean().default(false),
    }),
});

// Free-text pages such as About
const pages = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/pages' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      intro: z.string().optional(),
      photo: image().optional(),
      photoAlt: z.string().optional(),
    }),
});

export const collections = { services, caseStudies, testimonials, pages };
