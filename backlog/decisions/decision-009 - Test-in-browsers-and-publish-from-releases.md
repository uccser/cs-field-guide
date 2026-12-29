---
id: decision-009
title: Test in browsers, and publish from releases
date: '2026-12-30'
status: accepted
---
## Context

The old site was tested on Django's side only. Its development copy was updated from `develop`, and the live site from a GitHub release.

## Decision

- every push is checked, built and tested. The build checks accessibility and links inside the site. Browser tests run at 8 widths, and in Chromium, Firefox and WebKit
- once a week, every page is tested, and links to other sites are checked. Broken ones go in one issue
- a push to `develop` updates a staging copy, and a release updates the live site, as before
- the files that are published are the ones that were tested, not a second build
- search engines are asked not to list the staging copy
- the comparison with the old site was done once, before launch. Its data isn't kept in this repository

## Consequences

- publishing is off until someone adds the details of the Cloudflare account that has the domain. The University of Canterbury manages it. `docs/deploying.md` has the steps
- the repository moves to the `unplugged-fellowship` organisation later. Its address in `src/lib/site.ts`, `public/_redirects` and the documents changes then
