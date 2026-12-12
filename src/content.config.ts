import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Every project is one Markdown file in src/content/projects/.
// The fields below are the "front matter" at the top of each file.
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(),
      // featured = large card on the home page; standard = normal card; brief = compact card
      tier: z.enum(['featured', 'standard', 'brief']).default('standard'),
      // Lower numbers appear first.
      order: z.number().default(100),
      date: z.string().optional(), // free text, e.g. "2025" or "Fall 2025"
      status: z.enum(['complete', 'in-progress', 'planned']).default('complete'),
      tags: z.array(z.string()).default([]),
      // Optional cover image, path relative to the Markdown file.
      cover: image().optional(),
      coverAlt: z.string().optional(),
      // "cover" crops the image to fill the card; "contain" shows the whole image
      // (best for CAD renders and drawings on a plain background).
      coverFit: z.enum(['cover', 'contain']).default('cover'),
      // Background behind a "contain" image, e.g. "#e4e4e4" to match a SolidWorks render.
      coverBg: z.string().optional(),
      links: z
        .object({
          github: z.string().url().optional(),
          report: z.string().optional(),
          video: z.string().optional(),
        })
        .default({}),
      draft: z.boolean().default(false),
    }),
});

export const collections = { projects };
