---
id: decision-004
title: Keep old addresses, and choose the language in the browser
date: '2026-12-29'
status: accepted
---
## Context

Teachers have printed, bookmarked and linked to addresses going back to the first version of the guide. The Django site also sent an address with no language, such as `/chapters/`, to the visitor's own language, which static files can't do.

## Decision

- pages keep the addresses they had, and `public/_redirects` handles the rest, including addresses from the first version
- an address with no language goes to the English page with `#lang=auto`, and a script there moves on to the browser's language. This was chosen over a Cloudflare Worker, to keep the site to files only. It's after a `#` because a `?` would replace an interactive's settings
- old addresses for images, icons and downloads work. Those for the old site's CSS, scripts, `/healthcheck/` and `/status/` don't
- an untranslated page names the English one as its original, so search engines list one of them
- there is a `sitemap.xml` and a `robots.txt`, which the old site didn't have
- `/chapters/human-computer-interaction/maataapono-maaori/`, which never worked, now goes to "Mātāpono Māori"

## Consequences

- without JavaScript, an address with no language gives English
- a page that moves needs a line in `public/_redirects`
