// The content model: the language-neutral structure files joined with the text
// beside them. Everything here is synchronous, so pages and tests share it.

import { z } from "astro/zod";
import { DEFAULT_LOCALE, type Locale, LOCALES } from "./locales";
import { readYaml } from "./yaml";

const mdxFiles = import.meta.glob<string>("../content/**/*.mdx", {
  query: "?raw",
  import: "default",
  eager: true,
});

/** A page's text: its path under a language's directory, without ".mdx". */
interface Text {
  file: string;
  /** In the page's language, or in English where it has no translation. */
  title: string;
  /** The languages this has been translated into. */
  languages: Locale[];
}

export interface Section extends Text {
  slug: string;
  number: number;
}

export interface Guide extends Text {
  slug: string;
  number: number;
  sections: Section[];
}

export interface Chapter extends Guide {
  /** Path of the icon under src/assets/. */
  icon: string;
  video?: string;
  /** Slugs of the interactives its text uses. */
  interactives: string[];
}

export interface GlossaryTerm extends Text {
  slug: string;
}

export interface Interactive {
  slug: string;
  name: string;
  languages: Locale[];
  /** False for one that only supports a chapter, and is left out of lists. */
  listed: boolean;
  /** Its thumbnail is taken from a wider window. */
  largeThumbnail: boolean;
}

const source = (locale: Locale, file: string): string | undefined =>
  mdxFiles[`../content/${locale}/${file}.mdx`];

function titleOf(locale: Locale, file: string): string {
  const text = source(locale, file) ?? source(DEFAULT_LOCALE, file);
  const title = text && /^---\ntitle: (".*")\n/.exec(text)?.[1];
  if (!title) throw new Error(`no title in ${file}.mdx`);
  return z.string().parse(JSON.parse(title));
}

const textAt = (locale: Locale, file: string): Text => ({
  file,
  title: titleOf(locale, file),
  languages: LOCALES.filter((other) => source(other, file) !== undefined),
});

const byNumber = (a: { number: number }, b: { number: number }) => a.number - b.number;

const sectionsSchema = z.record(
  z.string(),
  z.object({ "section-number": z.number(), slug: z.string().optional() }),
);

function sections(locale: Locale, dir: string, listing: string): Section[] {
  return Object.entries(readYaml(`structure/${dir}/${listing}`, sectionsSchema))
    .map(([name, section]) => ({
      ...textAt(locale, `${dir}/sections/${name}`),
      slug: section.slug ?? name,
      number: section["section-number"],
    }))
    .toSorted(byNumber);
}

const chapterSchema = z.object({
  icon: z.string(),
  sections: z.string().optional(),
  video: z.string().optional(),
});

const chapterList = readYaml(
  "structure/chapters/structure.yaml",
  z.object({
    chapters: z.record(z.string(), z.object({ "chapter-number": z.number() })),
    "glossary-folder": z.string(),
  }),
);

/** Every chapter, in order. */
export function chapters(locale: Locale): Chapter[] {
  return Object.entries(chapterList.chapters)
    .map(([slug, { "chapter-number": number }]) => {
      const dir = `chapters/${slug}`;
      const data = readYaml(`structure/${dir}/${slug}.yaml`, chapterSchema);
      const chapter = {
        ...textAt(locale, `${dir}/${slug}`),
        slug,
        number,
        icon: data.icon,
        video: data.video,
        sections: data.sections ? sections(locale, dir, data.sections) : [],
      };
      return { ...chapter, interactives: interactivesUsed(chapter) };
    })
    .toSorted(byNumber);
}

function interactivesUsed(chapter: Guide): string[] {
  const text = [chapter, ...chapter.sections]
    .flatMap(({ file, languages }) => languages.map((locale) => source(locale, file)))
    .join("\n");
  const slugs = Array.from(text.matchAll(/<Interactive slug="([^"]+)"/g), (match) => match[1]);
  return [...new Set(slugs)].toSorted();
}

const guideList = readYaml(
  "structure/curriculum-guides/structure.yaml",
  z.object({
    curriculum_guides: z.record(z.string(), z.object({ "curriculum-guide-number": z.number() })),
  }),
);

/** Every curriculum guide, in order. */
export function curriculumGuides(locale: Locale): Guide[] {
  return Object.entries(guideList.curriculum_guides)
    .map(([slug, { "curriculum-guide-number": number }]) => {
      const dir = `curriculum-guides/${slug}`;
      const data = readYaml(
        `structure/${dir}/${slug}.yaml`,
        z.object({ sections: z.string().optional() }),
      );
      return {
        ...textAt(locale, `${dir}/${slug}`),
        slug,
        number,
        sections: data.sections ? sections(locale, dir, data.sections) : [],
      };
    })
    .toSorted(byNumber);
}

/** Every glossary term, ordered by its English name. */
export function glossary(locale: Locale): GlossaryTerm[] {
  const dir = `chapters/${chapterList["glossary-folder"]}`;
  const prefix = `../content/${DEFAULT_LOCALE}/${dir}/`;
  return Object.keys(mdxFiles)
    .filter((path) => path.startsWith(prefix))
    .map((path) => path.slice(prefix.length, -".mdx".length))
    .map((slug) => ({ ...textAt(locale, `${dir}/${slug}`), slug }))
    .toSorted((a, b) =>
      titleOf(DEFAULT_LOCALE, a.file).localeCompare(titleOf(DEFAULT_LOCALE, b.file), "en"),
    );
}

const interactiveList = readYaml(
  "structure/interactives.yaml",
  z.record(
    z.string(),
    z.object({
      languages: z.record(z.string(), z.string()),
      is_interactive: z.boolean(),
      use_large_thumbnail: z.boolean().default(false),
    }),
  ),
);
const namesSchema = z.record(z.string(), z.object({ name: z.string() }));
const interactiveNames = Object.fromEntries(
  LOCALES.map((locale) => [locale, readYaml(`${locale}/interactives.yaml`, namesSchema)]),
);

/** Every interactive, ordered by name. */
export function interactives(locale: Locale): Interactive[] {
  return Object.entries(interactiveList)
    .map(([slug, { languages, ...data }]) => ({
      slug,
      name: (interactiveNames[locale][slug] ?? interactiveNames[DEFAULT_LOCALE][slug]).name,
      languages: LOCALES.filter(
        (other) => languages[other] !== undefined && interactiveNames[other][slug] !== undefined,
      ),
      listed: data.is_interactive,
      largeThumbnail: data.use_large_thumbnail,
    }))
    .toSorted((a, b) => a.name.localeCompare(b.name, locale));
}

export function interactive(locale: Locale, slug: string): Interactive {
  const found = interactives(locale).find((each) => each.slug === slug);
  if (!found) throw new Error(`no interactive called ${slug}`);
  return found;
}
