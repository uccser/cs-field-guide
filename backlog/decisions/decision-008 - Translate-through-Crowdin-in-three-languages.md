---
id: decision-008
title: Translate through Crowdin, in three languages
date: '2026-12-29'
status: accepted
---
## Context

Translations are made on Crowdin. The Django site had German and Spanish, partly translated, and work had begun on te reo Māori.

## Decision

- the languages are English, German and Spanish. Files for a language the site doesn't list are ignored
- no translation was lost
- text in the code stays in gettext files. `pnpm run i18n:extract` collects it, and the checks fail if the files are out of date
- one pull request brings every language's translations, where there was one for each
- the sync is written but off, until someone who manages the Crowdin project switches it on (TASK-001)
- translating on the page, which only development copies had, is dropped (TASK-002)

## Consequences

- Crowdin sees every file as new, since Markdown became MDX. `docs/translations.md` has the steps that keep the translations
- te reo Māori can be added when there's enough of it
