import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const notes = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/notes" }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    /** One or two lines shown on the homepage "now exploring" card. */
    teaser: z.string(),
    tags: z.array(z.string()).default([]),
    /** Drafts show up in `npm run dev` but never in the production build. */
    draft: z.boolean().default(false),
  }),
});

export const collections = { notes };
