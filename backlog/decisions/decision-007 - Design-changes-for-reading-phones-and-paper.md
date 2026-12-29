---
id: decision-007
title: Design changes for reading, phones and paper
date: '2026-12-29'
status: accepted
---
## Context

The new design keeps the old one's fonts, blues, panels and icons. Some things were hard to read, or didn't print well.

## Decision

- readability comes before an exact match. Colours too faint to read are darker, including the red bar and home page banner in teacher mode
- lines are at most 80 characters long
- panels print open. They printed closed on the old site, showing only their titles
- closing a panel pauses its videos
- the side list highlights the heading being read
- the fade between pages lasts 80 ms, from the browser's usual 250
- search also finds curriculum guides. Its results can be filtered by type
- visitors are counted by Plausible, as before, and only on csfieldguide.org.nz

## Consequences

- pages use less paper than before, even with panels open
- where text starts, line lengths and print are worth a look whenever the design changes
