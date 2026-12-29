import fs from "node:fs";

/** One page of each type, in every language it matters for. */
const SAMPLES = [
  "/",
  "/chapters/",
  "/chapters/introduction/",
  "/chapters/introduction/how-to-use-this-guide/",
  "/chapters/algorithms/searching/",
  "/chapters/computer-graphics/graphics-transformations/",
  "/chapters/human-computer-interaction/usability-heuristics/",
  "/chapters/glossary/",
  "/interactives/",
  "/interactives/binary-cards/",
  "/curriculum-guides/",
  "/curriculum-guides/apcsp/",
  "/curriculum-guides/apcsp/creativity/",
  "/appendices/",
  "/appendices/about/",
  "/appendices/contributors/",
  "/appendices/sitemap/",
  "/search/",
  "/no-such-page/",
].flatMap((path) => ["en", "de", "es"].map((language) => `/${language}${path}`));

/** Every page the sitemap lists. Not interactives, which have their own tests. */
const every = () =>
  Array.from(
    fs.readFileSync("dist/sitemap.xml", "utf8").matchAll(/<loc>(.+?)<\/loc>/g),
    ([, address]) => decodeURI(new URL(address).pathname),
  ).filter((address) => !/^\/\w+\/interactives\/./.test(address));

/** Set EVERY_PAGE=1 to test them all, as the weekly workflow does. */
export const PAGES = process.env.EVERY_PAGE ? [...new Set([...SAMPLES, ...every()])] : SAMPLES;
