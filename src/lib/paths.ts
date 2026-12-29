// getStaticPaths for the content's pages. Astro hoists that function out of a
// page's front matter, so it can't use anything declared there.

import {
  type Chapter,
  chapters,
  curriculumGuides,
  glossary,
  type Guide,
  interactives,
  type Section,
} from "./content";
import { type Locale, LOCALES } from "./locales";

const everyLocale = <T>(paths: (locale: Locale) => T[]) => LOCALES.flatMap(paths);

export const chapterPaths = () =>
  everyLocale((locale) => {
    const all = chapters(locale);
    return all.map((chapter) => ({
      params: { locale, chapter: chapter.slug },
      props: { chapter },
    }));
  });

/** Each section, with those either side of it and the chapter after its own. */
export const sectionPaths = () =>
  everyLocale((locale) => {
    const all = chapters(locale);
    return all.flatMap((chapter, index) =>
      withNeighbours(chapter).map(({ section, previous, next }) => ({
        params: { locale, chapter: chapter.slug, section: section.slug },
        props: { chapter, section, previous, next, nextChapter: all.at(index + 1) },
      })),
    );
  });

export const guidePaths = () =>
  everyLocale((locale) =>
    curriculumGuides(locale).map((guide) => ({
      params: { locale, guide: guide.slug },
      props: { guide },
    })),
  );

export const guideSectionPaths = () =>
  everyLocale((locale) =>
    curriculumGuides(locale).flatMap((guide) =>
      withNeighbours(guide).map((neighbours) => ({
        params: { locale, guide: guide.slug, section: neighbours.section.slug },
        props: { guide, ...neighbours },
      })),
    ),
  );

export const glossaryPaths = () =>
  everyLocale((locale) =>
    glossary(locale).map((term) => ({ params: { locale, term: term.slug }, props: { term } })),
  );

export const interactivePaths = () =>
  everyLocale((locale) =>
    interactives(locale).map((interactive) => ({
      params: { locale, interactive: interactive.slug },
      props: { interactive },
    })),
  );

function withNeighbours({ sections }: Guide | Chapter): {
  section: Section;
  previous?: Section;
  next?: Section;
}[] {
  return sections.map((section, index) => ({
    section,
    previous: index > 0 ? sections[index - 1] : undefined,
    next: sections.at(index + 1),
  }));
}
