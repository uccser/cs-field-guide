// Measures of a page, for the layout tests.

import type { Page } from "@playwright/test";

/** Resolves once fonts and pictures have loaded. */
export const settle = (page: Page) =>
  page.evaluate(async () => {
    await document.fonts.ready;
    // pictures further down load when they are scrolled to
    for (const picture of document.images) picture.loading = "eager";
    await Promise.allSettled(Array.from(document.images, (picture) => picture.decode()));
  });

/** The longest average line of any long paragraph, in characters, or 0 with none. */
export const longestLine = (page: Page) =>
  page.evaluate(() => {
    const paragraphs = [
      ...document.querySelectorAll<HTMLElement>("p, .interactive-card strong"),
    ].filter(
      (p) =>
        p.checkVisibility() &&
        (p.textContent ?? "").trim().length > 300 &&
        !p.closest("details") &&
        !p.closest("footer, nav, .page-header, dialog, #side-navbar, .modal, .white-footer"),
    );
    const lengths = paragraphs.map((p) => {
      const lines = Math.round(
        p.getBoundingClientRect().height / Number.parseFloat(getComputedStyle(p).lineHeight),
      );
      return Math.round((p.textContent ?? "").trim().length / lines);
    });
    return Math.max(0, ...lengths);
  });
