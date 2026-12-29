// Content files under src/content/, read through Vite so that pages and tests
// share them.

import type { z } from "astro/zod";
import { parse } from "yaml";

const yamlFiles = import.meta.glob<string>("../content/**/*.yaml", {
  query: "?raw",
  import: "default",
  eager: true,
});

/** A YAML file (path under src/content/), checked against its schema. */
export function readYaml<T>(file: string, schema: z.ZodType<T>): T {
  const text = yamlFiles[`../content/${file}`];
  if (text === undefined) throw new Error(`missing content file: ${file}`);
  const result = schema.safeParse(parse(text, { uniqueKeys: true }));
  if (!result.success) throw new Error(`${file}: ${result.error.message}`);
  return result.data;
}
