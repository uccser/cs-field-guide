# Interactives

Each folder is one interactive, named after its slug in
`src/content/structure/interactives.yaml`:

- `index.astro` is its markup. It gets `locale`, and `Heading` and `Subheading`,
  the elements its headings need: inside another page they aren't headings of
  that page. Its last element is a `<script>` that imports its code.
- `<slug>.js` is its code. It imports what it uses: `jquery`, translations from
  `../support/i18n`, and settings in the address from `../support/parameters`.
  There are no globals.
- `<slug>.scss` is its styles, all inside
  `:where(.interactive[data-interactive="<slug>"])` so they can't change the page around
  it.
- `README.md` describes it, and the settings it takes in its address.
- `third-party/` holds other people's code that isn't on npm. It isn't formatted
  or linted.

Its images and data are in `public/static/interactives/<slug>/`, at the addresses
they've always had.

What more than one needs is in `support/`:

| File               | For                                                |
| ------------------ | -------------------------------------------------- |
| `bootstrap.js`     | Bootstrap's scripts: dialogs, menus, tips          |
| `math.ts`          | formulas made while it runs                        |
| `data-tables.js`   | tables of results that can be sorted and saved     |
| `svg.ts`           | drawings from `src/assets/svg/`, as markup         |
| `node.js`          | libraries that expect Node.js                      |
| `global-jquery.js` | libraries that expect jQuery to be global          |
| `colourful-box.js` | the 3D box in `box-rotation` and `box-translation` |

A script that adds an element to the end of the page puts it where the
interactive's styles don't reach. Add it to the interactive if you can.

`src/components/InteractiveBody.astro` puts it on a page with Bootstrap 4, and
with nothing else of the site's styles. A page loads only the interactives it
shows. The four ways one is shown are:

| Shown      | Address                           | From                                  |
| ---------- | --------------------------------- | ------------------------------------- |
| Whole page | `/<lang>/interactives/<slug>/`    | `Page.astro`                          |
| In a frame | `…/interactives/iframe/<slug>/`   | `InteractivePage.astro`               |
| Centred    | `…/interactives/centered/<slug>/` | `InteractivePage.astro`               |
| In a page  |                                   | `<Interactive type="in-page">` in MDX |

`test/browser/interactives.spec.ts` checks every folder here in each mode and
language. Add tests of what an interactive does in `test/browser/<slug>.spec.ts`.

## Making a new one

1. Add it to `src/content/structure/interactives.yaml`, with the languages it's in.
   The path after each language isn't used any more, but something has to be there.

   ```yaml
   number-memory:
     languages:
       en: interactives/number-memory.html
     is_interactive: true
   ```

   `is_interactive: false` leaves it out of the list of interactives. Use it for
   something nobody would want by itself, such as a diagram with text to translate.
   `use_large_thumbnail: true` takes its picture from a window twice the size.

2. Add its name to `src/content/en/interactives.yaml`.
3. Make its folder, as above. `binary-cards` is a good one to copy from.
4. With the site running (`pnpm run dev`), take its picture:
   `mise exec -- pnpm run thumbnail <slug>`.
5. Use it in a chapter with
   [`<Interactive>`](../../docs/writing.md#interactives).

Before it's finished:

- It works on a phone 320 px wide, or says that it needs a larger screen.
- It works with a keyboard, and its fields, buttons and pictures have names for
  screen readers.
- Its text can be translated. See
  [Translations](../../docs/translations.md#for-developers).
- It works in browsers from the last year.
- Libraries come from npm. Each is listed in `LICENCE-THIRD-PARTY`, with its
  licence in `third-party-licences/`, and is one we're allowed to use.
