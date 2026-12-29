---
id: TASK-001
title: Switch the Crowdin sync on
status: To Do
assignee: []
created_date: '2026-12-29 14:50'
labels:
  - translations
dependencies: []
priority: high
ordinal: 1000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
The setup is in crowdin.yml and .github/workflows/crowdin.yml, but it does nothing until the repository variable CROWDIN_SYNC is "on". A manager of the Crowdin project needs to do the switch when the static site replaces the Django one. The steps are in docs/translations.md, under "Switching the sync on".
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Crowdin has this repository's English files, with the German and Spanish translations attached
- [ ] #2 Unapproved work in Crowdin, such as te reo Māori, has been carried over to the new files
- [ ] #3 The Django site's workflow no longer runs
- [ ] #4 A run of the crowdin workflow opens a pull request that passes the checks
<!-- AC:END -->
