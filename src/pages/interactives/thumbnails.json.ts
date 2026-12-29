// Every interactive in every language, for the script that takes their
// thumbnails. A list of lists, as on the Django site.

import type { APIRoute } from "astro";
import { interactives } from "../../lib/content";
import { LOCALES } from "../../lib/locales";
import { interactiveUrl } from "../../lib/urls";

export const GET: APIRoute = () =>
  Response.json(
    LOCALES.toSorted().flatMap((locale) =>
      interactives(locale)
        .toSorted((a, b) => (a.slug < b.slug ? -1 : 1))
        .map(({ slug, listed, largeThumbnail }) => [
          slug,
          locale,
          interactiveUrl(locale, slug, { mode: "centered" }),
          `build/img/interactives/thumbnails/${locale}/${slug}.png`,
          listed,
          largeThumbnail,
        ]),
    ),
  );
