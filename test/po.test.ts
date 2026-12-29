import { describe, expect, it } from "vitest";
import { formatPo, parsePo, parsePoForms } from "../src/lib/po";

describe("gettext catalogues", () => {
  const awkward = 'Say "hi"\n\tto \\ them';

  it("are read back as they were written", () => {
    const text = formatPo("en", [
      { id: awkward, files: ["a.astro"] },
      { id: "One dot", plural: "%(count)s dots", files: ["b.js", "c.js"] },
    ]).replaceAll('msgstr ""\n', 'msgstr "translated"\n');
    expect(parsePo(text).get(awkward)).toBe("translated");
    expect(text).toContain("#: b.js\n#: c.js\n");
  });

  it("give every form of a plural, and leave out fuzzy entries", () => {
    const text = [
      'msgid "One"\nmsgid_plural "Many"\nmsgstr[0] "Eins"\nmsgstr[1] "Viele"',
      '#, fuzzy\nmsgid "Guess"\nmsgstr "Vermutung"',
    ].join("\n\n");
    expect(parsePoForms(text)).toEqual(new Map([["One", ["Eins", "Viele"]]]));
  });
});
