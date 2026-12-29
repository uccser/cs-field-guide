// What every ported interactive must do. Each may have tests of its own too.
import fs from "node:fs";
import { expect, type Page, test } from "@playwright/test";
import { parse } from "yaml";

const ported = fs
  .readdirSync("src/interactives", { withFileTypes: true })
  .filter((entry) => entry.isDirectory() && entry.name !== "support")
  .map(({ name }) => name);
const all: Record<string, { languages: Record<string, string> }> = parse(
  fs.readFileSync("src/content/structure/interactives.yaml", "utf8"),
);

/** Makes what's random the same each time, so two visits can be compared. */
const withoutChance = (page: Page) =>
  page.addInitScript(() => {
    let seed = 1;
    Math.random = () => {
      seed = (seed * 16807) % 2147483647;
      return seed / 2147483647;
    };
  });

/** The look of each element, leaving out what depends on the space it has. */
const look = (page: Page) =>
  page.evaluate(() =>
    Array.from(
      document.querySelectorAll("[data-interactive] *:not(svg *, .tooltip, .tooltip *)"),
      (element) => {
        const style = getComputedStyle(element);
        const properties = [
          "font-family",
          "font-size",
          "font-weight",
          "line-height",
          "color",
          "background-color",
          "background-image",
          "text-align",
          "padding",
          "border",
          "border-radius",
          "list-style-type",
        ];
        const name = `${element.tagName.toLowerCase()}#${element.id}.${element.getAttribute("class")}`;
        return `${name} ${properties.map((key) => `${key}: ${style.getPropertyValue(key)}`).join("; ")}`;
      },
    ),
  );

for (const slug of ported) {
  test(`${slug} is a known interactive`, () => {
    expect(all).toHaveProperty(slug);
  });

  for (const locale of Object.keys(all[slug]?.languages ?? {})) {
    const address = (mode: string) => `/${locale}/interactives/${mode}${slug}/`;

    for (const mode of ["", "iframe/", "centered/"]) {
      test(`${address(mode)} loads cleanly and fits the screen`, async ({ page }) => {
        const problems: string[] = [];
        page.on("pageerror", (error) => problems.push(error.message));
        page.on("response", (response) => {
          if (response.status() >= 400) problems.push(`${response.status()} ${response.url()}`);
        });
        await page.goto(address(mode), { waitUntil: "networkidle" });
        await expect(page.locator("[data-interactive]")).toBeVisible();
        const sideways = await page.evaluate(
          () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
        );
        expect(sideways).toBe(0);
        expect(problems).toEqual([]);
      });
    }

    test(`${address("")} looks the same with and without the site around it`, async ({ page }) => {
      await withoutChance(page);
      await page.goto(address("centered/"), { waitUntil: "networkidle" });
      const alone = await look(page);
      await page.goto(address(""), { waitUntil: "networkidle" });
      expect(await look(page)).toEqual(alone);
    });
  }
}
