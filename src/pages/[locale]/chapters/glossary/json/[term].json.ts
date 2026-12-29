// A glossary term's definition, for the pop-up on pages that mention it
// (src/scripts/glossary.ts).

import { getEntry, render } from "astro:content";
import mdxRenderer from "@astrojs/mdx/server.js";
import type { APIRoute, InferGetStaticPropsType } from "astro";
import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { components } from "../../../../../components/verto";
import { DEFAULT_LOCALE } from "../../../../../lib/locales";
import { glossaryPaths } from "../../../../../lib/paths";

export const getStaticPaths = glossaryPaths;

export const GET: APIRoute<InferGetStaticPropsType<typeof getStaticPaths>> = async ({
  params: { locale },
  props: { term },
  url,
}) => {
  const { slug, title, file, languages } = term;
  const translated = languages.some((language) => language === locale);
  // in English where there's no translation, which the pop-up points out
  const entry = await getEntry("docs", `${translated ? locale : DEFAULT_LOCALE}/${file}`);
  if (!entry) throw new Error(`no definition of ${slug}`);
  const container = await AstroContainer.create();
  container.addServerRenderer({ name: "mdx", renderer: mdxRenderer });
  const definition = await container.renderToString((await render(entry)).Content, {
    props: { components },
    request: new Request(url),
  });
  return Response.json({ slug, term: title, translated, definition });
};
