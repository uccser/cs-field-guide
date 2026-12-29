/** The languages with content, by the URL prefix the Django site gave them. */
export const DEFAULT_LOCALE = "en";
export const LOCALES = [DEFAULT_LOCALE, "de", "es"] as const;
export type Locale = (typeof LOCALES)[number];

/** Each language's name for itself, as written in the middle of a sentence. */
export const LANGUAGE_NAMES: Record<Locale, string> = {
  en: "English",
  de: "Deutsch",
  es: "español",
};

/** The language of the page being built, from `Astro.url`. */
export function localeOf({ pathname }: URL): Locale {
  const prefix = pathname.split("/")[1];
  const locale = LOCALES.find((known) => known === prefix);
  if (!locale) throw new Error(`not a page in a known language: ${pathname}`);
  return locale;
}
