# How the site works

The site is built ahead of time with [Astro](https://astro.build), and served as
plain files by Cloudflare. There is no server code and no database.

## Where things are

| Folder                  | What's in it                                                      |
| ----------------------- | ----------------------------------------------------------------- |
| `src/content/`          | The text in each language, and `structure/`, which orders it      |
| `src/locale/`           | Translations of the interface, in gettext files                   |
| `src/pages/`            | One file for each kind of page. `[locale]` is the language        |
| `src/components/`       | Parts of pages. `verto/` has those that authors use in the text   |
| `src/interactives/`     | The interactives, one folder each. See [its README][interactives] |
| `src/lib/`              | Code that runs when the site is built                             |
| `src/scripts/`          | Code that runs in the browser                                     |
| `src/styles/`           | `brand.css` sets fonts and colours; `site.css` does the rest      |
| `src/assets/`           | Pictures, resized by the build                                    |
| `public/`               | Files served as they are, and `_headers` and `_redirects`         |
| `test/`                 | Unit tests, and `browser/`                                        |
| `third-party-licences/` | Licences of other people's code                                   |
| `backlog/`              | `decisions/` says what was decided and why; `tasks/` is for later |

[interactives]: ../src/interactives/README.md

The look comes from the theme
[astro-theme-university](https://github.com/ANUcybernetics/astro-theme-university).
Don't edit or copy it: add to `src/styles/site.css`.

`verto/` is named after the tags the Django site used. `src/lib/content.ts` joins
the text to its structure, and is the best place to start reading.

## Things to know

- **Addresses** are the ones the Django site had. `src/lib/urls.ts` writes them, and
  `public/_redirects` keeps older ones working.
- **Languages.** Every page is built in every language. Text without a translation
  shows a notice, and names the English page as the original.
- **An address with no language**, such as `/chapters/`, goes to English with
  `#lang=auto`, and a script there moves on to the browser's language.
- **Teacher mode** is a setting kept in the browser. Teacher notes are in every
  page, and hidden without it.
- **Maths** is drawn by the build. Only interactives that make formulas while they
  run load MathJax.
- **Search** is [Pagefind](https://pagefind.app), an index made by the build. It
  leaves out teacher notes.
- **Visitor numbers** come from Plausible, and only on csfieldguide.org.nz.
- **`sitemap.xml`** lists the pages that name themselves as the original
  (`src/lib/sitemap.ts`).

## Checks

| What                                    | When                  | Command        |
| --------------------------------------- | --------------------- | -------------- |
| Types, style, spelling, unit tests      | Every push            | `check`        |
| Accessibility and links inside the site | Every push            | `build`        |
| Pages and interactives in browsers      | Every push            | `test:browser` |
| Layout and printing of every page       | Sundays               | `EVERY_PAGE=1` |
| Links to other sites                    | Sundays, in one issue | `test:links`   |

The browser tests need browsers, once:
`mise exec -- pnpm exec playwright install chromium firefox webkit`.

## If something goes wrong

- **A change doesn't show.** `preview` serves the last build, so run `build` again.
  `dev` picks up changes by itself.
- **A page is slow the first time in `dev`.** It's built when you open it.
- **`check` fails on `.po` files.** Text in the code has changed: run
  `i18n:extract`.
- **`check` fails on formatting.** Run `format`.
- **"no title in …"** means a file listed in a `structure` file is missing, or
  doesn't start with a title.

## Workflows

Actions are pinned to exact commits in `.github/workflows/actions.lock`. After
changing a `uses:` line, run `gh actions-lock`, from
[github/gh-actions-lock](https://github.com/github/gh-actions-lock).
