// Writes sitemap.xml, for search engines, from the built pages. A page is listed
// if it names its own address as the canonical one, so an untranslated page or
// an interactive in a frame, which name another page, are left out.

import { readFile, writeFile } from "node:fs/promises";
import type { AstroIntegration } from "astro";

/** The page's address, if it's one for search engines to list. */
export function listedAddress(html: string, pathname: string): string | undefined {
  const [canonical, another] = Array.from(
    html.matchAll(/<link rel="canonical" href="([^"]+)"/g),
    (match) => match[1],
  );
  if (another) throw new Error(`${pathname} has two canonical addresses`);
  if (!canonical || /<meta name="robots" content="[^"]*noindex/.test(html)) return undefined;
  return new URL(canonical).pathname === encodeURI(decodeURI(`/${pathname}`))
    ? canonical
    : undefined;
}

export const sitemapXml = (addresses: string[]): string =>
  [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    // the only character in our addresses that XML gives a meaning to
    ...addresses.map((address) => `<url><loc>${address.replaceAll("&", "&amp;")}</loc></url>`),
    "</urlset>\n",
  ].join("\n");

export const sitemap: AstroIntegration = {
  name: "sitemap",
  hooks: {
    "astro:build:done": async ({ dir, pages }) => {
      const found = await Promise.all(
        // an error page isn't at the address it was built for
        pages
          .filter(({ pathname }) => pathname.endsWith("/") && !pathname.endsWith("404/"))
          .map(async ({ pathname }) =>
            listedAddress(
              await readFile(new URL(`${encodeURI(decodeURI(pathname))}index.html`, dir), "utf8"),
              pathname,
            ),
          ),
      );
      const addresses = found.filter((address) => address !== undefined).toSorted();
      if (addresses.length === 0) throw new Error("no pages to put in the sitemap");
      await writeFile(new URL("sitemap.xml", dir), sitemapXml(addresses));
    },
  },
};
