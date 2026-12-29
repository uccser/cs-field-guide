// Every page fits every width, can be used by everyone, and reads and prints well.

import { AxeBuilder } from "@axe-core/playwright";
import { expect, type Page, test } from "@playwright/test";
import { longestLine, settle } from "./measure";
import { PAGES } from "./pages";

const PHONE = { width: 390, height: 844 };
const DESKTOP = { width: 1280, height: 800 };
const WIDTHS = [320, 360, 390, 768, 820, 1024, 1280, 1920];

async function open(page: Page, address: string): Promise<void> {
  // videos and statistics: slow, and their boxes keep their size without them
  await page.route(/youtube|vimeo|ytimg|plausible/, (route) => route.abort());
  await page.goto(address);
  // so nothing is measured while the phone's menu closes
  await page.addStyleTag({ content: "* { transition: none !important; }" });
  await settle(page);
}

const openPanels = (page: Page) =>
  page.evaluate(() => {
    for (const panel of document.querySelectorAll<HTMLDetailsElement>("main details")) {
      panel.open = true;
    }
  });

for (const address of PAGES) {
  test(`${address} fits every width`, async ({ page }) => {
    await open(page, address);
    await openPanels(page);
    const sideways: string[] = [];
    for (const width of WIDTHS) {
      // oxlint-disable-next-line no-await-in-loop -- one window
      await page.setViewportSize({ width, height: 800 });
      // oxlint-disable-next-line no-await-in-loop
      const over = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      if (over > 0) sideways.push(`${over}px too wide at ${width}px`);
    }
    expect(sideways).toEqual([]);
  });

  test(`${address} has no serious accessibility problems`, async ({ page }) => {
    await open(page, address);
    await openPanels(page);
    for (const size of [PHONE, DESKTOP]) {
      // oxlint-disable-next-line no-await-in-loop -- one window
      await page.setViewportSize(size);
      // oxlint-disable-next-line no-await-in-loop
      const { violations } = await new AxeBuilder({ page })
        // the design of the interactives is the old site's, and some are bad on purpose
        .exclude("[data-interactive], iframe")
        .options({ rules: { "target-size": { enabled: true } } })
        .analyze();
      const serious = violations
        .filter(({ impact }) => impact === "serious" || impact === "critical")
        .flatMap(({ id, nodes }) =>
          nodes.map(({ target }) => `${id} at ${size.width}px: ${target.join(" ")}`),
        );
      expect(serious).toEqual([]);
    }
  });

  test(`${address} reads and prints well`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.setViewportSize(DESKTOP);
    await open(page, address);
    expect(await longestLine(page)).toBeLessThanOrEqual(80);
    await page.emulateMedia({ media: "print" });
    // what a browser sends before it prints
    await page.evaluate(() => dispatchEvent(new Event("beforeprint")));
    const printed = await page.evaluate(() => ({
      navigation: [...document.querySelectorAll("nav, .at-search-trigger, .site-footer")].filter(
        (element) => element.checkVisibility(),
      ).length,
      closed: [
        ...document.querySelectorAll("main details:not([data-teacher]) > :not(summary)"),
      ].filter(
        (element) =>
          !element.checkVisibility() &&
          !element.closest("[data-interactive], [data-teacher]") &&
          getComputedStyle(element).display !== "none",
      ).length,
    }));
    expect(printed).toEqual({ navigation: 0, closed: 0 });
  });
}

for (const language of ["en", "de", "es"]) {
  test(`the menu can be reached at every width, in ${language}`, async ({ page }) => {
    await page.goto(`/${language}/`);
    const links = page.locator("#at-nav-menu a");
    const button = page.locator(".at-nav-toggle");
    await expect(links).toHaveCount(3);
    for (const width of WIDTHS) {
      // oxlint-disable no-await-in-loop -- one window
      await page.setViewportSize({ width, height: 800 });
      if (await button.isVisible()) await button.click();
      for (const link of await links.all()) await expect(link).toBeInViewport({ ratio: 1 });
      for (const other of [".at-search-trigger", ".language-menu summary", ".at-nav-brand"])
        await expect(page.locator(other)).toBeInViewport({ ratio: 1 });
      if (await button.isVisible()) await button.click();
      // oxlint-enable no-await-in-loop
    }
  });
}
