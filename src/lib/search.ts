// The kinds of page the search can be filtered by. Each keeps the value the
// Django site used in addresses such as /en/search/?models=chapters.chapter.

export const SEARCH_KINDS = {
  chapter: { value: "chapters.chapter", name: "Chapter" },
  "chapter section": { value: "chapters.chaptersection", name: "Chapter section" },
  glossary: { value: "chapters.glossaryterm", name: "Glossary term" },
  interactive: { value: "interactives.interactive", name: "Interactive" },
  "curriculum guide": { value: "curriculum_guides.curriculumguide", name: "Curriculum guide" },
  appendix: { value: "appendices.appendix", name: "Appendix" },
} as const;

export type SearchKind = keyof typeof SEARCH_KINDS;
