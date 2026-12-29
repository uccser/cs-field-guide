import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

// Every piece of translated text, keyed by its path under src/content/
// ("en/chapters/algorithms/sections/searching"). src/lib/content.ts joins the
// pieces into chapters and guides.
const docs = defineCollection({
  loader: glob({
    pattern: "**/*.mdx",
    base: "./src/content",
    generateId: ({ entry }) => entry.replace(/\.mdx$/, ""),
  }),
  schema: z.object({ title: z.string() }),
});

export const collections = { docs };
