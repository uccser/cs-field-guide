# CS Field Guide (static site)

A static Astro site, moved from the Django site at csfieldguide.org.nz. Read
`README.md` for the commands, `docs/how-it-works.md` for the layout, and
`backlog/decisions/` for what was decided and why.

## The rules

Agreed by the Fellowship of Unplugged in December 2026. See decision-002 in
`backlog/decisions/`:

1. **No AI-generated images.** Don't generate, redraw, recolour or "improve" an
   image. Resizing and re-encoding by the build is fine. New artwork needs a
   person's approval, noted in the pull request.
2. **No missing content.** Every page, translation and download stays, and every
   old address keeps working. Never invent content to fill a gap.
3. **Mobile support** is kept, from 320 px up.
4. **Printing** is kept, with no more pages than the old site used.
5. **Readable:** content starts no lower on the page than on the old site.
6. **Sponsor logos** stay, with their links.
7. **The site's own character** stays: its fonts, colours, panels and icons.

## Conventions

- Prefix commands with `mise exec --`.
- `pnpm run check` and `pnpm run build` must pass before a commit.
- Record a decision that others will need to know about in `backlog/decisions/`.
- Don't push, deploy, or change GitHub, Crowdin or Cloudflare settings without a
  person's approval.
- `getStaticPaths` is hoisted out of a page's front matter, so it can't see
  constants declared there. Put path helpers in `src/lib/`.
- Don't reword content in passing. Spelling fixes are separate commits, since translators work from the English text.
