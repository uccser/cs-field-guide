// Takes the picture of an interactive that lists show, in each language it's in.
// Start the site with `pnpm run dev` first, then:
//
//   pnpm run thumbnail <slug>
//
// SITE_URL says where the site is, if not at Astro's usual address.

import fs from "node:fs";
import { chromium } from "@playwright/test";
import { parse } from "yaml";

const site = process.env.SITE_URL ?? "http://localhost:4321";
const [, , slug] = process.argv;
const interactives: Record<
  string,
  { languages: Record<string, string>; use_large_thumbnail?: boolean }
> = parse(fs.readFileSync("src/content/structure/interactives.yaml", "utf8"));
const interactive = interactives[slug];
if (!interactive) throw new Error(`"${slug}" isn't in src/content/structure/interactives.yaml`);

const scale = interactive.use_large_thumbnail ? 2 : 1;
const browser = await chromium.launch();
try {
  const page = await browser.newPage({ viewport: { width: 480 * scale, height: 320 * scale } });
  for (const locale of Object.keys(interactive.languages)) {
    const file = `src/assets/img/interactives/thumbnails/${locale}/${slug}.png`;
    // oxlint-disable no-await-in-loop -- they share a page
    const response = await page.goto(`${site}/${locale}/interactives/iframe/${slug}/`, {
      waitUntil: "networkidle",
    });
    if (!response?.ok()) throw new Error(`${response?.status()} for ${page.url()}`);
    // not Astro's developer toolbar
    await page.addStyleTag({ content: "astro-dev-toolbar { display: none }" });
    await page.screenshot({ path: file });
    // oxlint-enable no-await-in-loop
    console.log(file);
  }
} finally {
  await browser.close();
}
