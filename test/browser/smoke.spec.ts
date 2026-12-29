// A page of each type loads without errors. Run in Firefox and in WebKit,
// Safari's engine, where the other tests don't go.

import { expect, test } from "@playwright/test";

for (const address of [
  "/en/",
  "/en/chapters/",
  "/de/chapters/introduction/",
  "/en/chapters/algorithms/searching/",
  "/en/chapters/computer-graphics/graphics-transformations/",
  "/en/chapters/glossary/",
  "/en/interactives/",
  "/en/interactives/rgb-mixer/",
  "/en/interactives/binary-cards/",
  "/en/interactives/huffman-tree/",
  "/en/interactives/python-interpreter/",
  "/en/curriculum-guides/apcsp/creativity/",
  "/en/appendices/about/",
  "/en/search/?q=binary",
]) {
  test(`${address} works`, async ({ page }) => {
    const problems: string[] = [];
    page.on("pageerror", (error) => problems.push(error.message));
    page.on("response", (response) => {
      if (response.status() >= 400) problems.push(`${response.status()} ${response.url()}`);
    });
    await page.route(/youtube|vimeo|ytimg/, (route) => route.abort());
    await page.goto(address);
    await expect(page.locator("main")).toBeVisible();
    await expect(page.locator("h1").first()).toBeVisible();
    if (address.includes("?q=")) {
      await expect(page.locator("#search-status")).toHaveText(/^\d+ results$/);
    }
    const sideways = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(sideways).toBe(0);
    expect(problems).toEqual([]);
  });
}
