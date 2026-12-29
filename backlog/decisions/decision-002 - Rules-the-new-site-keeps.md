---
id: decision-002
title: Rules the new site keeps
date: '2026-12-28'
status: accepted
---
## Context

A rebuild can lose things nobody notices until a teacher needs them. The Fellowship of Unplugged agreed seven rules before the work began.

## Decision

1. no AI-generated images: none made, redrawn, recoloured or "improved". New artwork needs a person's approval
2. no missing content: every page, translation, download and old address stays
3. it works on phones, from 320 px wide
4. it prints, on no more pages than before
5. it's readable, and content starts no lower on the page than before
6. sponsors' logos stay, with their links
7. the site keeps its own character

The new site was compared with a copy of the old one, run from the Django code. These were accepted as exceptions:

- "Drawing lines and circles" prints on 8 sheets, from 6. Its eight interactives had been cut off, and now show in full
- text starts slightly lower on 8 pages on a desktop, mostly curriculum guides, because their opening lists wrap onto more lines
- six small pictures that weren't files of their own on the old site: a language icon by Geremy Good, and five sort arrows by SpryMedia Limited. `LICENCE-THIRD-PARTY` credits them

## Consequences

- all 5,798 addresses the old site answered were followed, and end where they should, apart from those dropped on purpose (decision-004)
- the 205 pages measured print on 462 sheets, from 576. None scrolls sideways on a phone, from 26, and none has lines over 80 characters, from 140
- the rules still hold, and are in `AGENTS.md`. The browser tests check the parts that a test can
