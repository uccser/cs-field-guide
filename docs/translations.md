# Translations

The site is in English, German and Spanish. People translate it on Crowdin, at
[crowdin.com/project/cs-field-guide](https://crowdin.com/project/cs-field-guide),
where anyone can make an account and join in.

## For translators

1. Read Crowdin's
   [introduction](https://support.crowdin.com/crowdin-intro/) and its guide to
   the [online editor](https://support.crowdin.com/online-editor/).
2. Choose your language in the project, and start translating.
3. A proofreader for the language approves your work. To become one,
   [ask a project manager](https://support.crowdin.com/joining-translation-project/#contacting-a-project-manager).
   Proofreaders shouldn't approve their own translations.
4. Approved translations come to the site in a pull request, where someone checks
   their markup.

Translate one sentence at a time. Don't move words into the box for another
sentence, or leave one blank, since that upsets Crowdin's checks and its memory of
past translations.

Tags such as `<Panel type="curiosity" title="Did you know?">` hold the page
together. Translate only the words people read: a `title`, an `alt`, a `caption`,
and the text between the tags. Leave the tags, and the other settings, as they are.
In a sentence like `%(count)s dots are visible`, keep `%(count)s` and put it where
it belongs in your language.

If you aren't sure how to translate something, leave it for someone else.

## Where the text is

| Text                                       | English                                 | Another language                     |
| ------------------------------------------ | --------------------------------------- | ------------------------------------ |
| Chapters, guides and the glossary          | `src/content/en/**/*.mdx`               | `src/content/<language>/`            |
| Names of the interactives                  | `src/content/en/interactives.yaml`      | `src/content/<language>/`            |
| Menus, buttons and the interactives' pages | `src/locale/en/LC_MESSAGES/django.po`   | `src/locale/<language>/LC_MESSAGES/` |
| Messages from the interactives' scripts    | `src/locale/en/LC_MESSAGES/djangojs.po` | `src/locale/<language>/LC_MESSAGES/` |
| Subtitles for the videos                   | `subtitles/en/*.vtt`                    | `subtitles/<language>/`              |

Without a translation, a page says it isn't available in that language, and other
text stays in English. The languages an interactive is offered in are listed in
`src/content/structure/interactives.yaml`.

## For developers

- Write interface text as `_("Some text")`, where `_` is `translator(locale)` from
  `src/lib/i18n.ts`. In an interactive's script use `gettext("Some text")`, from
  `../support/i18n`. If the text is in a variable when it's translated, mark it
  with `msg("Some text")` where it's written.
- Then run `mise exec -- pnpm run i18n:extract`. It writes the two English `.po`
  files from the code. Don't edit them by hand. The checks fail if they're out of
  date.
- Changing English text, even its spelling, unlinks its translations until
  someone looks at them again. Do it in its own pull request.
- Don't edit another language's files here. The next sync would undo it.

### Adding a language

Files for a language the site doesn't know are ignored. Once there's enough to
show and a person has agreed, add it to `LOCALES` and `LANGUAGE_NAMES` in
`src/lib/locales.ts`.

## The sync with Crowdin

`crowdin.yml` says which files go where. `.github/workflows/crowdin.yml` sends the
English files every night, and opens a pull request with any newly approved
translations.

GitHub doesn't run the checks on a pull request that a workflow opened. Close it
and reopen it to run them.

### Switching the sync on

**It's off.** A manager of the Crowdin project needs to do this once, when the
static site replaces the Django one. Take a backup first: download all
translations from Crowdin, unapproved ones too.

1. Turn off the Django site's workflow, `crowdin-actions.yaml`, so that two sites
   don't send files to the same project.
2. Check that the repository has the secrets `CROWDIN_PROJECT_ID` and
   `CROWDIN_PERSONAL_TOKEN`, which that workflow used, and that GitHub Actions may
   open pull requests.
3. Send the English files and the translations we have. With both secrets in the
   environment, use the [Crowdin CLI](https://crowdin.github.io/crowdin-cli/):

   ```sh
   crowdin upload sources
   crowdin upload translations --auto-approve-imported
   ```

   The files have new names and their tags are written differently, so Crowdin
   sees them as new. This step keeps the German and Spanish text attached.

4. Look at a few chapters in Crowdin's editor. Tags should show as tags, not as
   text to translate.
5. Look for work that was never approved, such as the start on te reo Māori. It
   isn't in this repository, so only Crowdin's translation memory will have it.
   Pre-translate from the memory before the next step.
6. Remove the Django site's files from the project. **This can't be undone.**
7. Set the repository variable `CROWDIN_SYNC` to `on`, run the workflow by hand,
   and check the pull request it opens.
