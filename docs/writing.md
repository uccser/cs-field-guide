# Writing content

The guide is written in English, then [translated](translations.md). The text is
in `src/content/en/`, in Markdown files that can also hold a few components, such
as panels and pictures. (That mix is called MDX.) To see your changes as you
work, run the site as [the README](../README.md) describes.

Think of the reader first, and then of the next author: keep files simple enough
that someone new can edit them.

## Where things are

| What                     | Text, in `src/content/en/`               | Order and settings, in `src/content/structure/` |
| ------------------------ | ---------------------------------------- | ----------------------------------------------- |
| List of chapters         |                                          | `chapters/structure.yaml`                       |
| A chapter's introduction | `chapters/<chapter>/<chapter>.mdx`       | `chapters/<chapter>/<chapter>.yaml`             |
| A chapter's sections     | `chapters/<chapter>/sections/<name>.mdx` | `chapters/<chapter>/sections/sections.yaml`     |
| Curriculum guides        | `curriculum-guides/…`, laid out the same | `curriculum-guides/…`, laid out the same        |
| Glossary                 | `chapters/glossary/<term>.mdx`           |                                                 |
| Interactives' names      | `interactives.yaml`                      | `interactives.yaml`                             |

Pictures are in `src/assets/img/`, and files to download in `public/static/files/`.

The `structure` files hold no text for readers, because every language shares
them. Names in them are lowercase, with hyphens between words. They become part of
the page's address, so don't change one once it's published. If you must, add a
redirect to `public/_redirects`.

## A page

Each file starts with its title. The headings in the text start at `##`.

```text
---
title: "Searching"
---

Start each sentence on a new line.
Changes are then easier to compare, and the page shows one paragraph.

A blank line starts a new paragraph.

## A heading

Text with *emphasis*, **strong emphasis** and `code`.
```

In this project:

- Use asterisks for emphasis (`*like this*`), not underscores.
- Use hyphens for lists.
- Don't write HTML. If you need something Markdown can't do, use a component.
- Write a comment as `{/* like this */}`. Readers don't see it.
- Because of the components, `{` and `<` have a meaning. To show one, write `\{`
  or `\<`, or put it in `code`.

Lists, tables, quotes and blocks of code work as in
[GitHub's guide to Markdown](https://docs.github.com/en/get-started/writing-on-github/getting-started-with-writing-and-formatting-on-github/basic-writing-and-formatting-syntax).
Name the language of a block of code to colour it.

## Links

Link to a page of the guide by its English address, starting at `/en/`. On a
translated page, the link goes to that language's copy.

```text
The chapter on [algorithms](/en/chapters/algorithms/) has more.
Try the [searcher](/en/interactives/regular-expression-search/?regex=dog).
[Google](https://www.google.com) is another website.
```

The build fails if a link inside the site goes nowhere. Links to other sites are
checked each week.

## Maths

Write LaTeX between dollar signs. Two on their own lines make a separate formula.

```text
Selection sort takes $\frac{n(n-1)}{2}$ comparisons.

$$
\begin{bmatrix} s & 0 \\ 0 & s \end{bmatrix}
$$
```

## Panels

```text
<Panel type="curiosity" title="Who was Alan Turing?">

Any text, including pictures and lists. Leave a blank line after the opening tag
and before the closing one.

</Panel>
```

The types are `additional-information`, `caution`, `challenge`, `curiosity`,
`exercise`, `jargon-buster`, `project`, `spoiler` and `teacher-note`.

A panel starts closed. Add `expanded="true"` to start it open, or
`expanded="always"` so it can't be closed. Panels are always open in print.

**Teacher notes** show only in teacher mode, but anyone can turn that on, and the
text is in the page for everyone. Don't put anything in one that must be secret.

## Pictures

```text
<Figure src="img/chapters/social-network-graph.png" alt="Five circles with names in them, joined by lines." />

<Figure src="img/chapters/social-network-graph.png" alt="Five circles with names in them, joined by lines.">

A caption, if it needs one.

</Figure>
```

- `alt` describes the picture for people who can't see it. Always write one.
- `align` can be `left`, `center` or `right`.
- `source` is the address the picture came from.
- `title` shows when the pointer is over the picture.

Only use pictures the licence allows, and add them to `LICENCE-CONTENT` if they
aren't under the guide's own. Don't use AI to make or change pictures.

## Interactives

```text
<Interactive slug="binary-cards" type="in-page" />
<Interactive slug="pixel-grid" type="iframe" />
<Interactive slug="binary-cards" type="whole-page" text="Binary cards with 5 bits" parameters="cards=5" />
```

- `whole-page` is a link to the interactive's own page, with a picture. Use it for
  anything large.
- `in-page` puts it in the page. Use each interactive this way once per page.
- `iframe` puts it in the page in a frame, so it can be used more than once.

`parameters` are settings, listed in the `README.md` in each interactive's folder
in `src/interactives/`. [How to make an interactive](../src/interactives/README.md)
is a page of its own.

## Other components

```text
<Video url="https://www.youtube.com/watch?v=VsjpPs146d8" />

<ButtonLink href="/static/files/linear-binary-search-python3.py" text="Download the example" />

<Quote source="https://en.wikipedia.org/wiki/Ada_Lovelace">

The words of the quote.

<Fragment slot="footer">Ada Lovelace</Fragment>

</Quote>
```

Videos can be on YouTube or Vimeo. A quote's `source` is the address it came from.

## The glossary

Give a term an entry if it's jargon from computing, programming, maths or
education, or is only used in one country's curriculum. The file is
`src/content/en/chapters/glossary/<term>.mdx`:

```text
---
title: "Unicode"
---

Unicode is an extension of ASCII; it supports characters from multiple languages.
```

Then link to it where the word is used, by the file's name:

```text
Text is stored with <GlossaryLink term="unicode">Unicode</GlossaryLink>.
```

## Adding a chapter

A chapter has an introduction, sections on its main ideas, then two last sections:
"The whole story!", on what it left out, and "Further reading". To add one called
`new-chapter`:

1. Add it to the end of `src/content/structure/chapters/structure.yaml`, with the
   next number:

   ```yaml
   new-chapter:
     chapter-number: 19
   ```

2. Make `src/content/structure/chapters/new-chapter/new-chapter.yaml`. The icon is
   an SVG in `src/assets/svg/`. The video, shown at the start, is optional.

   ```yaml
   icon: svg/csfg-icon.svg
   sections: sections/sections.yaml
   video: "https://player.vimeo.com/video/69609500"
   ```

3. Make `src/content/structure/chapters/new-chapter/sections/sections.yaml`, with
   the sections in order:

   ```yaml
   first-section:
     section-number: 1

   further-reading:
     section-number: 2
   ```

   A section's name can't have macrons in it. To have them in its address, add
   `slug`, as `maataapono-maaori` does in the human-computer interaction chapter.

4. Write the text, in `src/content/en/chapters/new-chapter/new-chapter.mdx` and
   `src/content/en/chapters/new-chapter/sections/first-section.mdx` and so on.

A curriculum guide is the same, in `curriculum-guides/`, but has no icon or video.
Its number is called `curriculum-guide-number`.
