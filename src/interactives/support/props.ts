import type { Locale } from "../../lib/locales";

/** What each interactive's index.astro is given. */
export interface InteractiveProps {
  locale: Locale;
  /**
   * What to make its title, and any headings below that. Give each the Bootstrap
   * class for its size, such as `h3`. Within a chapter they aren't headings, as
   * they'd be out of place in the page's outline.
   */
  Heading: "h2" | "div";
  Subheading: "h3" | "div";
}
