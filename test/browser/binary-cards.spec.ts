import { expect, test } from "@playwright/test";

const PAGE = "/en/interactives/binary-cards/";

test("cards flip, one at a time and all together", async ({ page }) => {
  await page.goto(PAGE);
  const count = page.locator("#dot-decimal-count");
  await page.locator(".binary-card").first().click();
  await expect(count).toHaveText("127 dots are visible");
  await page.getByRole("button", { name: "Black" }).click();
  await expect(count).toHaveText("0 dots are visible");
  await page.locator(".binary-card").last().click();
  await expect(count).toHaveText("1 dot is visible");
  await page.getByRole("button", { name: "White" }).click();
  await expect(count).toHaveText("255 dots are visible");
});

test("the number of cards and the total can be changed", async ({ page }) => {
  await page.goto(PAGE);
  await page.getByLabel("Cards to show:").fill("4");
  await expect(page.locator(".binary-card")).toHaveCount(4);
  await expect(page.locator("#dot-decimal-count")).toHaveText("15 dots are visible");
  await page.getByLabel("Show total number of dots:").uncheck();
  await expect(page.locator("#dot-decimal-count")).toBeHidden();
  await page.getByLabel("Cards to show:").fill("999");
  await expect(page.getByText("Valid numbers are 1 to 333")).toBeVisible();
});

test("settings in the address work", async ({ page }) => {
  // the link in the data representation chapter
  await page.goto(`${PAGE}?cards=5&start=BBBBB&input=false`);
  await expect(page.locator(".binary-card.flipped")).toHaveCount(5);
  await expect(page.getByLabel("Cards to show:")).toBeHidden();

  await page.goto(`${PAGE}?base=16&cards=4&hide-ui=true&total=false`);
  await expect(page.locator(".binary-card-number")).toHaveText(["4,096", "256", "16", "1"]);
  await expect(page.locator("#interactive-options")).toBeHidden();
  await expect(page.locator("#dot-decimal-count")).toBeHidden();

  await page.goto(`${PAGE}?cards=4&offset=-2`);
  await expect(page.locator(".fraction")).toHaveCount(2);
});

test("a language without it says so, and links to one that has it", async ({ page }) => {
  await page.goto("/de/interactives/binary-cards/");
  await expect(page.locator(".binary-card")).toHaveCount(0);
  await expect(page.locator('main a[href="/en/interactives/binary-cards/"]').first()).toBeVisible();
});

test("a frame around it grows to fit, as on other sites", async ({ page }) => {
  await page.goto("/en/chapters/algorithms/");
  await page.evaluate(() => {
    const frame = document.createElement("iframe");
    frame.src = "/en/interactives/iframe/binary-cards/";
    frame.style.height = "50px";
    frame.style.width = "100%";
    document.querySelector("main")?.append(frame);
  });
  await page.addScriptTag({ path: "node_modules/iframe-resizer/js/iframeResizer.min.js" });
  await page.evaluate("iFrameResize({}, 'main iframe')");
  await expect
    .poll(() => page.evaluate(() => document.querySelector("main iframe:last-child")?.clientHeight))
    .toBeGreaterThan(300);
});
