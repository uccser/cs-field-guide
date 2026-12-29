---
id: decision-005
title: Teacher mode is a setting in the browser
date: '2026-12-28'
status: accepted
---
## Context

Teacher notes were left out of a page by the server unless the visitor had switched teacher mode on. It was never a login: anyone could.

## Decision

- teacher notes are in every page, hidden unless teacher mode is on. The setting is kept in the browser's local storage
- the old addresses for switching it on and off still work
- search leaves teacher notes out

## Consequences

- anyone who looks at a page's source can read its teacher notes, so nothing in one can be secret
- the setting stays on one browser, and doesn't follow a teacher to another
