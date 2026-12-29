import { expect, test } from "@playwright/test";

test("search finds pages, and keeps the old site's addresses working", async ({ page }) => {
  await page.goto("/en/search/?q=huffman");
  await expect(page.locator("#search-status")).toHaveText(/^\d+ results?$/);
  await expect(page.locator("#search-results > li").first()).toContainText(/huffman/i);

  await page.goto("/en/search/?q=binary&models=interactives.interactive");
  await expect(page.getByLabel("Interactive")).toBeChecked();
  await expect(page.getByRole("link", { name: "Binary Cards" })).toBeVisible();
  for (const kind of await page.locator(".search-results__kind").allTextContents()) {
    expect(kind).toBe("Interactive");
  }
});

test("search finds glossary terms", async ({ page }) => {
  await page.goto("/en/search/?q=heuristic&models=chapters.glossaryterm");
  await page.getByRole("link", { name: "Heuristic", exact: true }).first().click();
  await expect(page).toHaveURL(/\/en\/chapters\/glossary\/#heuristic$/);
});

test("a blank search lists everything, a page at a time", async ({ page }) => {
  await page.goto("/en/search/");
  await page.getByRole("button", { name: "Search", exact: true }).last().click();
  const results = page.locator("#search-results > li");
  await expect(results).toHaveCount(25);
  await page.getByRole("button", { name: "Show more" }).click();
  await expect(results).toHaveCount(50);
});

test("a search with no matches says so", async ({ page }) => {
  await page.goto("/en/search/?q=xqjxqj");
  await expect(page.locator("#search-status")).toHaveText("No results found.");
});

test("each language searches its own pages", async ({ page }) => {
  await page.goto("/de/search/?q=Informatik");
  const link = page.locator(".search-results__title a").first();
  await expect(link).toHaveAttribute("href", /^\/de\//);
});

test("teacher notes stay out of the search", async ({ page }) => {
  await page.goto('/en/search/?q="split into two parts, the first corresponds"');
  await expect(page.locator("#search-status")).toHaveText("No results found.");
});

test("the search button opens the search box", async ({ page }) => {
  await page.goto("/en/");
  await page.locator(".at-search-trigger").click();
  await page.locator("[data-at-search-input]").fill("huffman");
  await expect(page.locator(".at-search-result").first()).toBeVisible();
});

test("the side list marks the heading being read", async ({ page }) => {
  await page.goto("/en/chapters/algorithms/searching/#binary-search");
  await expect(page.locator('.side-nav__headings [aria-current="true"]')).toHaveText(
    "Binary search",
  );
});

test("teacher mode shows the teacher notes, and is remembered", async ({ page }) => {
  await page.goto("/en/chapters/algorithms/searching/");
  const note = page.getByText("Presenting searching in the classroom");
  await expect(note).toBeHidden();
  await page.getByRole("link", { name: "Switch to teacher mode" }).click();
  // it goes by way of /teacher/login/ and back
  await expect(page.locator("html")).toHaveAttribute("data-teacher-mode");
  await page.goto("/en/chapters/algorithms/searching/");
  await expect(note).toBeVisible();
});

test("an address without a language follows the browser's", async ({ browser, baseURL }) => {
  const context = await browser.newContext({ baseURL, locale: "de-DE" });
  const page = await context.newPage();
  await page.goto("/chapters/");
  await expect(page).toHaveURL(/\/de\/chapters\/$/);
  await context.close();
});

for (const [host, address, command] of [
  [
    "www.youtube-nocookie.com",
    "/en/chapters/coding-compression/run-length-encoding/",
    "pauseVideo",
  ],
  ["player.vimeo.com", "/en/chapters/formal-languages/grammars-and-parsing/", "pause"],
]) {
  test(`closing a panel pauses the video in it, from ${host}`, async ({ page }) => {
    // a stand-in for the player, which shows what it's sent
    await page.route(`https://${host}/**`, (route) =>
      route.fulfill({
        contentType: "text/html",
        body: "<p></p><script>onmessage = (e) => document.querySelector('p').append(e.data)</script>",
      }),
    );
    await page.goto(address);
    const panel = page.locator("details:has(.video)").first();
    const summary = panel.locator("summary").first();
    await summary.click();
    const player = panel.frameLocator(".video").first().locator("p");
    await expect(player).toBeAttached();
    await expect(player).toHaveText("");
    await summary.click();
    await expect(player).toContainText(`"${command}"`);
  });
}

test("only the interactives made for frames can be framed by other sites", async ({ request }) => {
  const headers = async (address: string) => (await request.get(address)).headers();
  const page = await headers("/en/interactives/binary-cards/");
  expect(page).toMatchObject({
    "x-frame-options": "SAMEORIGIN",
    "x-content-type-options": "nosniff",
    "referrer-policy": "strict-origin-when-cross-origin",
    "cross-origin-opener-policy": "same-origin",
  });
  const framed = await headers("/en/interactives/iframe/binary-cards/");
  expect(framed).not.toHaveProperty("x-frame-options");
  expect(framed).toHaveProperty("x-content-type-options", "nosniff");
});
