// Writes the English gettext catalogues in src/locale/en/LC_MESSAGES/, which
// Crowdin translates, from the strings the code uses:
//
//   django.po    `_("…")`, `t(locale, "…")` and `msg("…")` in .astro and .ts files
//   djangojs.po  `gettext("…")` and `ngettext("…", "…", n)` in the interactives' scripts
//
//   pnpm run i18n:extract           rewrite them
//   pnpm run i18n:extract --check   fail if one is out of date (pnpm run check)

import fs from "node:fs";
import path from "node:path";
import { formatPo, type Message } from "../src/lib/po.ts";

const FOLDER = "src/locale/en/LC_MESSAGES";

// a string literal: double or single quoted, or a template with no ${}
const LITERAL = String.raw`(?:"(?:[^"\\\n]|\\[^])*"|'(?:[^'\\\n]|\\[^])*'|\`(?:[^\`$\\]|\\[^])*\`)`;
// or several, added together
const TEXT = String.raw`(${LITERAL}(?:\s*\+\s*${LITERAL})*)`;
const END = String.raw`\s*[,)]`;

interface Source {
  file: string;
  /** Which files under src/ to read. */
  reads: (file: string) => boolean;
  /** The start of a call, up to its first text. */
  calls: string[];
  plurals?: string;
}

const CATALOGUES: Source[] = [
  {
    file: "django.po",
    reads: (file) => /\.(astro|ts)$/.test(file),
    calls: [
      String.raw`(?<![\w.])(?:_|msg)\(\s*`,
      String.raw`(?<![\w.])t\(\s*[\w.]+(?:\([\w.]+\))?\s*,\s*`,
    ],
  },
  {
    file: "djangojs.po",
    reads: (file) => /^src\/interactives\/.*\.js$/.test(file) && !file.includes("/third-party/"),
    calls: [String.raw`(?<![\w.])(?:gettext|msg)\(\s*`],
    plurals: String.raw`(?<![\w.])ngettext\(\s*`,
  },
];

const files = fs
  .readdirSync("src", { recursive: true, encoding: "utf8" })
  .map((file) => path.posix.join("src", file.replaceAll(path.sep, "/")))
  .filter((file) => !file.startsWith("src/content/"))
  .toSorted();

/** What a literal, or several added together, comes to. */
const valueOf = (text: string): string =>
  Array.from(text.matchAll(new RegExp(LITERAL, "g")), ([literal]) =>
    literal
      .slice(1, -1)
      .replaceAll(/\\(?:u([\da-f]{4})|\r?\n|(.))/gi, (_, code?: string, character?: string) =>
        code
          ? String.fromCodePoint(Number.parseInt(code, 16))
          : ({ n: "\n", t: "\t" }[character ?? ""] ?? character ?? ""),
      ),
  ).join("");

function extract({ reads, calls, plurals }: Source): string {
  const found = new Map<string, Message>();
  const add = (file: string, text: string, plural?: string) => {
    const id = valueOf(text);
    const message = found.get(id) ?? { id, files: [] };
    if (plural) message.plural = valueOf(plural);
    if (!message.files.includes(file)) message.files.push(file);
    found.set(id, message);
  };
  for (const file of files.filter(reads)) {
    const code = fs.readFileSync(file, "utf8");
    for (const call of calls) {
      for (const [, text] of code.matchAll(new RegExp(call + TEXT + END, "g"))) add(file, text);
    }
    if (!plurals) continue;
    const pattern = new RegExp(String.raw`${plurals}${TEXT}\s*,\s*${TEXT}${END}`, "g");
    for (const [, text, plural] of code.matchAll(pattern)) add(file, text, plural);
  }
  return formatPo("en", [...found.values()]);
}

let outOfDate = false;
for (const catalogue of CATALOGUES) {
  const file = path.join(FOLDER, catalogue.file);
  const text = extract(catalogue);
  if (!process.argv.includes("--check")) {
    fs.writeFileSync(file, text);
    console.log(`wrote ${text.split("\nmsgid ").length - 1} strings to ${file}`);
  } else if (fs.readFileSync(file, "utf8") !== text) {
    console.error(`${file} is out of date: run pnpm run i18n:extract`);
    outOfDate = true;
  }
}
if (outOfDate) process.exit(1);
