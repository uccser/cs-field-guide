// Content images, looked up by the `img/…` or `svg/…` path the text uses.

import type { ImageMetadata } from "astro";

const files = import.meta.glob<{ default: ImageMetadata }>(
  "../assets/{img,svg}/**/*.{png,jpg,jpeg,gif,svg}",
  { eager: true },
);

export const findImage = (path: string): ImageMetadata | undefined =>
  files[`../assets/${path}`]?.default;

export function image(path: string): ImageMetadata {
  const found = findImage(path);
  if (!found) throw new Error(`no image at src/assets/${path}`);
  return found;
}

/** The `srcset` widths and `sizes` of an image shown at most `maxWidth` CSS
 *  pixels wide, up to double density. */
export function sizing({ width, format }: ImageMetadata, maxWidth: number) {
  if (format === "svg" || format === "gif") return {};
  // a small picture is shown at its own size, not stretched
  const shown = Math.min(width, maxWidth);
  const widths = [maxWidth / 2, maxWidth, maxWidth * 1.5, maxWidth * 2].filter((w) => w < width);
  return {
    widths: [...widths, Math.min(width, maxWidth * 2)],
    sizes: `(width >= ${shown + 48}px) ${shown}px, 100vw`,
  };
}
