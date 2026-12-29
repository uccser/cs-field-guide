// Translations for the interactives' scripts, with the functions and English
// keys Django gave them. InteractiveBody.astro puts the strings in the page.
// English pages have none, and use the keys.

export type Strings = Record<string, string | string[]>;

const strings: Strings =
  typeof document === "undefined"
    ? {}
    : JSON.parse(document.querySelector("[data-interactive-strings]")?.textContent ?? "{}");

export function gettext(msgid: string): string {
  const found = strings[msgid];
  return (Array.isArray(found) ? found[0] : found) ?? msgid;
}

/** English, German and Spanish all have one form for 1 and another for the rest. */
export function ngettext(singular: string, plural: string, count: number): string {
  const found = strings[singular];
  const form = count === 1 ? 0 : 1;
  return (Array.isArray(found) ? found[form] : undefined) ?? [singular, plural][form];
}

/** Fills `%(name)s` from an object, or `%s` from a list in order. */
export function interpolate(format: string, values: unknown[] | Record<string, unknown>): string {
  if (!Array.isArray(values)) {
    return format.replaceAll(/%\((\w+)\)s/g, (_, name: string) => String(values[name]));
  }
  let next = 0;
  return format.replaceAll("%s", () => String(values[next++]));
}
