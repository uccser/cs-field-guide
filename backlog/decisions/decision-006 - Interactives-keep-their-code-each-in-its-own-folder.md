---
id: decision-006
title: Interactives keep their code, each in its own folder
date: '2026-12-29'
status: accepted
---
## Context

There are 111 interactives, written over many years with jQuery and Bootstrap 4. Rewriting them would risk changing how they teach.

## Decision

- each has a folder in `src/interactives/`, with its page, script, styles and README. They were moved, not rewritten
- jQuery and Bootstrap 4 stay, for interactives only. Bootstrap's styles apply inside an interactive and nowhere else
- libraries come from npm and are served by this site, not from other companies' servers
- `iframe-resizer` is version 4.4.5, under the MIT licence. Version 5 is under the GPL, which doesn't fit this project, and stops without a licence key. That had cut the old site's framed interactives off at 150 px
- other sites can put interactives in a frame, but not ordinary pages

## Consequences

- each was compared with the old one: its text, its height, a picture of it, and what its buttons do
- some faults were fixed on the way. Unicode Binary fills in its binary box when a mode is set, and several interactives no longer make phones scroll sideways
- about 300 fields, buttons and pictures have names for screen readers. The new names still need translating
- accessibility tests skip the interactives, because some are hard to use on purpose
- sites that frame our interactives may still load version 5, so one needs checking after launch
