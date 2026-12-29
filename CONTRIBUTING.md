# Contributing

Thanks for helping with the Computer Science Field Guide. You don't need to be a
programmer: fixing a sentence or reporting a broken page is just as useful.
Everyone taking part follows the [Code of Conduct](CODE_OF_CONDUCT.md).

## Report a problem or suggest something

[Look for it in the issues](https://github.com/uccser/cs-field-guide/issues?q=is%3Aissue)
first, closed ones too, and add a comment if it's there. If not,
[open an issue](https://github.com/uccser/cs-field-guide/issues/new). Say:

- which page it's on
- what you did, what you expected, and what happened
- your browser and device, and whether it happens every time
- for a suggestion, who it would help

A screenshot often helps.

## Translate

Translations are done on Crowdin, not here. See
[Translations](docs/translations.md).

## Change some text

For a small fix, open the file in `src/content/en/` on GitHub and press the pencil.
GitHub makes the copy and the pull request for you, and checks run on it.
[Writing content](docs/writing.md) explains panels, pictures and the rest.

Changing English text unlinks its translations until a translator looks again. Fix
real mistakes, but don't reword for taste, and keep it apart from other changes.

## Change the code or add a page

1. Set up a copy, as [the README](README.md) describes.
2. Make a branch from `develop`. Name it for what it does, such as `issue/234` or
   `topic/algorithms`.
3. Make the change. [How the site works](docs/how-it-works.md) shows where things
   are, and [Interactives](src/interactives/README.md) covers those.
4. Run `mise exec -- pnpm run format`, then `mise exec -- pnpm run verify`, which
   runs the same checks as GitHub.
5. Open a pull request into `develop`. Explain what it does and why, link the
   issue, and add screenshots if it changes how something looks.

One person needs to approve it. For content, ask someone who knows the content as
well as someone who knows the code. Whoever opened the pull request merges it.

## What we ask of a change

- **Follow the code around it.** The linters and the formatter settle the rest.
- **It works for everyone:** on a phone, on paper, with a keyboard and with a
  screen reader.
- **Old addresses keep working.** If a page moves, add a redirect to
  `public/_redirects`.
- **No pictures made or changed by AI.**
- **Credit other people's work.** List code in `LICENCE-THIRD-PARTY`, with its
  licence in `third-party-licences/`, and content in `LICENCE-CONTENT`.
- **Short commit messages** that say what changed, in 72 characters or fewer for the
  first line.

Add yourself to the community contributors in
`src/pages/[locale]/appendices/contributors.astro`.

## For the team

Assign yourself to an issue when you start on it, not when you plan to, so others
can see what's free.
