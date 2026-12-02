// Field Notes (trips) and Writing (essays) are Markdown files, one per entry.
// The filename becomes the URL: src/content/writing/hello.md -> /writing/hello.html
import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const fieldNotes = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/field-notes" }),
  schema: z.object({
    title: z.string(),
    place: z.string(),
    date: z.coerce.date(),
    dek: z.string().optional(),
    /** paths under public/images/; the first photo leads the entry */
    photos: z.array(
      z.object({
        src: z.string(),
        alt: z.string(),
        caption: z.string().optional(),
        /** span the full page width */
        wide: z.boolean().default(false),
      }),
    ),
    /** drafts show in `npm run dev` and are left out of the built site */
    draft: z.boolean().default(false),
  }),
});

const writing = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/writing" }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    dek: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { "field-notes": fieldNotes, writing };
