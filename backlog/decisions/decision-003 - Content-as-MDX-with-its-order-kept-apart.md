---
id: decision-003
title: Content as MDX, with its order kept apart
date: '2026-12-28'
status: accepted
---
## Context

The Django site wrote content in Markdown with tags of its own, called Verto. Chapters were ordered by YAML files, and glossary definitions came from the server.

## Decision

- content is MDX, in `src/content/<language>/`. Each Verto tag became a component with the same name and settings, in `src/components/verto/`
- the files that order chapters stay as YAML in `src/content/structure/`, shared by every language
- each glossary term is a file of its own
- maths is drawn by the build. Only interactives that make formulas while they run load MathJax, from this site
- text was moved without rewording it. Spelling fixes are separate, because translators work from the English

## Consequences

- the build fails if a picture, a link inside the site or a title is missing, so mistakes show before they're published
- in MDX, `{` and `<` have a meaning. `docs/writing.md` covers this
