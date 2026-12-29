---
id: decision-001
title: Rebuild the site as static files
date: '2026-12-28'
status: accepted
---
## Context

Until version 3.17.0 the CS Field Guide was a Django site, with a Postgres database, running in Docker at the University of Canterbury. The content was already files in this repository. The database held only copies of them, and nothing a visitor did was saved.

## Decision

- the site is built ahead of time with Astro, and Cloudflare serves the files. There is no server code and no database
- it uses the theme astro-theme-university, with the Field Guide's own fonts, colours, panels and icons on top
- it was moved from commit `7e323930c`, the last one on `develop`, which has everything in 3.17.0
- content is changed only through git, as before, so pull requests and Crowdin keep working
- the new version is 4.0.0, since the changelog's own rule makes a new backend a major version
- the documentation is Markdown in this repository, in place of Sphinx on Read the Docs, which redirects here

## Consequences

- there is no server to keep running, patch or back up
- a change is live only after a build, so there is a staging copy to look at first
- anything that needs a server, such as accounts or saved work, would need a new decision
