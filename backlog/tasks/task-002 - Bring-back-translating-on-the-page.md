---
id: TASK-002
title: Bring back translating on the page
status: To Do
assignee: []
created_date: '2026-12-29 14:50'
labels:
  - translations
dependencies:
  - TASK-001
priority: low
ordinal: 2000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
On a development copy of the Django site, the setting INCLUDE_INCONTEXT_L10N added two made-up languages, xx-lr and yy-rl, for Crowdin's in-context translation. The static site drops it on purpose: see decision-008. If translators miss it, it could be built again as a separate preview site.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Translators have been asked whether they want it
- [ ] #2 If they do, a preview site offers Crowdin's in-context translation, and the live site doesn't
<!-- AC:END -->
