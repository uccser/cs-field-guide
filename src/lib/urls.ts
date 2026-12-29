// Route builders. Paths match the Django site's, so no page moves.

import type { Locale } from "./locales";

/** A locale-prefixed path, with the trailing slash every route carries. */
export const url = (locale: Locale, ...segments: string[]): string =>
  `/${[locale, ...segments].join("/")}/`;

export const chapterUrl = (locale: Locale, chapter: string, section?: string) =>
  url(locale, "chapters", chapter, ...(section ? [section] : []));

export const guideUrl = (locale: Locale, guide: string, section?: string) =>
  url(locale, "curriculum-guides", guide, ...(section ? [section] : []));

export const glossaryUrl = (locale: Locale, term?: string) =>
  url(locale, "chapters", "glossary") + (term ? `#${term}` : "");

/** An interactive's page; `parameters` is a query string without its "?". */
export const interactiveUrl = (
  locale: Locale,
  slug: string,
  { mode, parameters }: { mode?: "iframe" | "centered"; parameters?: string } = {},
) =>
  url(locale, "interactives", ...(mode ? [mode] : []), slug) + (parameters ? `?${parameters}` : "");
