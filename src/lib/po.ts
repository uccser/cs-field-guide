// A gettext .po file's translations, keyed by msgid (prefixed by its
// msgctxt and \u0004 when it has one). No Vite imports, so the port scripts
// can share it.

export type Catalogue = Map<string, string>;

const unquote = (lines: string) =>
  Array.from(lines.matchAll(/"((?:[^"\\]|\\.)*)"/g), (m) => m[1])
    .join("")
    .replaceAll(/\\(.)/g, (_, c: string) => ({ n: "\n", t: "\t" })[c] ?? c);

/**
 * Each translated entry of a .po file, with every form of a plural one. Fuzzy
 * entries are left out, as gettext does.
 */
export function parsePoForms(text: string): Map<string, string[]> {
  const catalogue = new Map<string, string[]>();
  for (const entry of text.split(/\n\s*\n/)) {
    if (/^#,.*\bfuzzy\b/m.test(entry)) continue;
    const field = (name: string) => new RegExp(`^${name} ((?:".*"\\s*)+)`, "m").exec(entry)?.[1];
    const id = field("msgid");
    const forms = ["msgstr", String.raw`msgstr\[0\]`, String.raw`msgstr\[1\]`]
      .map((name) => unquote(field(name) ?? ""))
      .filter(Boolean);
    if (!id) continue;
    const context = field("msgctxt");
    const key = (context ? `${unquote(context)}\u0004` : "") + unquote(id);
    if (key && forms.length > 0) catalogue.set(key, forms);
  }
  return catalogue;
}

/** The translated entries of a .po file, with the first form of a plural one. */
export const parsePo = (text: string): Catalogue =>
  new Map(Array.from(parsePoForms(text), ([key, [first]]) => [key, first]));

/** A string to translate, and the files that use it. */
export interface Message {
  id: string;
  plural?: string;
  files: string[];
}

const quote = (text: string) =>
  `"${text
    .replaceAll("\\", "\\\\")
    .replaceAll('"', String.raw`\"`)
    .replaceAll("\n", String.raw`\n`)
    .replaceAll("\t", String.raw`\t`)}"`;

/** A .po file of strings that aren't translated yet, for translators to start from. */
export function formatPo(language: string, messages: Message[]): string {
  const header = [
    'msgid ""',
    'msgstr ""',
    ...[
      "Project-Id-Version: cs-field-guide",
      `Language: ${language}`,
      "MIME-Version: 1.0",
      "Content-Type: text/plain; charset=UTF-8",
      "Content-Transfer-Encoding: 8bit",
      "Plural-Forms: nplurals=2; plural=(n != 1);",
    ].map((line) => quote(`${line}\n`)),
  ];
  const entries = messages.map(({ id, plural, files }) => [
    ...files.map((file) => `#: ${file}`),
    ...(/%(\(\w+\))?s/.test(id) ? ["#, python-format"] : []),
    `msgid ${quote(id)}`,
    ...(plural === undefined
      ? ['msgstr ""']
      : [`msgid_plural ${quote(plural)}`, 'msgstr[0] ""', 'msgstr[1] ""']),
  ]);
  return `${[header, ...entries].map((lines) => lines.join("\n")).join("\n\n")}\n`;
}
