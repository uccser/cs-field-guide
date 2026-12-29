import { expect, test } from "vitest";
import { listedAddress, sitemapXml } from "../src/lib/sitemap";

const page = (canonical: string, extra = "") =>
  `<head><link rel="canonical" href="https://www.csfieldguide.org.nz${canonical}">${extra}</head>`;

test("a page at its canonical address is listed", () => {
  expect(listedAddress(page("/en/chapters/"), "en/chapters/")).toBe(
    "https://www.csfieldguide.org.nz/en/chapters/",
  );
});

test("an address with macrons is listed, however it is written", () => {
  const address = "/en/m%C4%81ori/";
  expect(listedAddress(page(address), "en/māori/")).toContain(address);
  expect(listedAddress(page(address), "en/m%C4%81ori/")).toContain(address);
});

test("an untranslated page, and one hidden from search engines, are not", () => {
  expect(listedAddress(page("/en/chapters/"), "de/chapters/")).toBeUndefined();
  const hidden = page("/en/a/", '<meta name="robots" content="noindex">');
  expect(listedAddress(hidden, "en/a/")).toBeUndefined();
  expect(listedAddress("<head></head>", "en/a/")).toBeUndefined();
});

test("an ampersand is escaped", () => {
  expect(sitemapXml(["https://example.org/?a&b"])).toContain("?a&amp;b</loc>");
});

test("two canonical addresses are a mistake", () => {
  expect(() => listedAddress(page("/en/a/") + page("/en/b/"), "en/a/")).toThrow("two canonical");
});
