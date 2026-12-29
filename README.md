# Computer Science Field Guide

The Computer Science Field Guide is an online interactive resource for high
school students learning about computer science, developed at the University of
Canterbury in New Zealand. It's live at
[www.csfieldguide.org.nz](https://www.csfieldguide.org.nz/).

It's a static site, built with [Astro](https://astro.build). To help with it, read
[`CONTRIBUTING.md`](CONTRIBUTING.md). Guides for writers, translators and
developers are in [`docs/`](docs/README.md).

## Setup

Install [mise](https://mise.jdx.dev), then:

```sh
mise install
mise exec -- pnpm install
mise exec -- pnpm run dev
```

Then open <http://localhost:4321/en/>. Changes show as you save them. On Windows,
use [WSL](https://learn.microsoft.com/windows/wsl/install).

## Commands

Run each one with `mise exec -- pnpm run <command>`.

| Command        | What it does                                                  |
| -------------- | ------------------------------------------------------------- |
| `dev`          | Serves the site while you work on it                          |
| `check`        | Types, linters, formatting, spelling and unit tests           |
| `build`        | Builds the site, then checks accessibility and internal links |
| `preview`      | Serves the built site as Cloudflare would                     |
| `test:browser` | Tests the built site in browsers. `EVERY_PAGE=1` tests it all |
| `test:links`   | Checks the built site's links to other sites                  |
| `verify`       | `check`, `build` and `test:browser`                           |
| `i18n:extract` | Collects the text to translate from the code                  |
| `format`       | Formats the code                                              |
| `thumbnail`    | Takes the picture of an interactive, given its name           |

## Publishing

A push to `develop` updates a staging copy, and a release on GitHub updates the
live site. See [`docs/deploying.md`](docs/deploying.md).

## Translations

People translate the site on
[Crowdin](https://crowdin.com/project/cs-field-guide).
[`docs/translations.md`](docs/translations.md) explains how, for translators and
for developers.

## History

Until version 3.17.0 this was a [Django](https://www.djangoproject.com) site. It
was moved here from commit `7e323930c`, which has the tag `django-legacy`. What was
decided, and why, is in [`backlog/decisions/`](backlog/decisions/).

## Licences

The content is under the
[Creative Commons Attribution-ShareAlike 4.0 licence](https://creativecommons.org/licenses/by-sa/4.0/),
with the exceptions listed in [`LICENCE-CONTENT`](LICENCE-CONTENT). The code is
under the [MIT licence](LICENCE). Third-party code is listed in
[`LICENCE-THIRD-PARTY`](LICENCE-THIRD-PARTY), with full copies in
`third-party-licences/`.

## Contact

<csse-education-research@canterbury.ac.nz>
