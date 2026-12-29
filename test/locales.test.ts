import fs from "node:fs";
import { expect, test } from "vitest";
import { DEFAULT_LOCALE, LOCALES } from "../src/lib/locales";

test("the site root redirects to the default language", () => {
  const rules = fs.readFileSync("public/_redirects", "utf8");
  expect(LOCALES).toContain(DEFAULT_LOCALE);
  expect(rules).toMatch(new RegExp(String.raw`^/ /${DEFAULT_LOCALE}/#lang=auto 302$`, "m"));
});
