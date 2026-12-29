// Interface strings. The catalogues are the Django site's gettext files, so
// the key is the English text exactly as its templates wrote it. A string with
// no translation stays English.

import { DEFAULT_LOCALE, type Locale } from "./locales";
import { type Catalogue, parsePo, parsePoForms } from "./po";

const files = import.meta.glob<string>("../locale/*/LC_MESSAGES/django.po", {
  query: "?raw",
  import: "default",
  eager: true,
});

// the strings in the interactives' scripts have catalogues of their own
const scriptFiles = import.meta.glob<string>("../locale/*/LC_MESSAGES/djangojs.po", {
  query: "?raw",
  import: "default",
  eager: true,
});

/** Every translated string the interactives' scripts use, for the browser. */
export const interactiveStrings = (locale: Locale): Record<string, string | string[]> =>
  Object.fromEntries(
    Array.from(
      parsePoForms(scriptFiles[`../locale/${locale}/LC_MESSAGES/djangojs.po`] ?? ""),
      ([msgid, forms]) => [msgid, forms.length > 1 ? forms : forms[0]],
    ),
  );

const catalogues = new Map<Locale, Catalogue>();

function catalogue(locale: Locale): Catalogue {
  let found = catalogues.get(locale);
  if (!found) {
    found = parsePo(files[`../locale/${locale}/LC_MESSAGES/django.po`] ?? "");
    catalogues.set(locale, found);
  }
  return found;
}

/**
 * The locale's translation of an interface string. `values` fill gettext's
 * `%(name)s` placeholders, which a translation may reorder.
 */
export function t(
  locale: Locale,
  msgid: string,
  values: Record<string, string | number> = {},
): string {
  const text = (locale !== DEFAULT_LOCALE && catalogue(locale).get(msgid)) || msgid;
  return text.replaceAll(/%\((\w+)\)s/g, (whole, name: string) =>
    name in values ? String(values[name]) : whole,
  );
}

/** `t` bound to one locale: `const _ = translator(locale)`. */
export const translator =
  (locale: Locale) => (msgid: string, values?: Record<string, string | number>) =>
    t(locale, msgid, values);
