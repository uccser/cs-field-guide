// Old addresses still lead somewhere: one of each kind in public/_redirects.

import { expect, test } from "@playwright/test";

const PIXELMANIA = "colour-code=hex&hide-colour-code-picker&hide-config-selector&pixelmania";

/** An old address, and where it ends. */
const ADDRESSES: [string, string][] = [
  // no language
  ["/", "/en/"],
  ["/index.html", "/en/"],
  ["/chapters/algorithms/", "/en/chapters/algorithms/"],
  ["/curriculum-guides/", "/en/curriculum-guides/"],
  ["/appendices/about/", "/en/appendices/about/"],
  ["/interactives/binary-cards/?cards=5", "/en/interactives/binary-cards/?cards=5"],
  ["/search/?q=binary", "/en/search/?q=binary"],
  // the first version of the guide
  ["/en/chapters/index.html", "/en/chapters/"],
  ["/de/chapters/algorithms.html", "/de/chapters/algorithms/"],
  ["/en/further-information/glossary.html", "/en/chapters/glossary/"],
  ["/en/further-information/interactives.html", "/en/interactives/"],
  ["/further-information/contributors.html", "/en/appendices/contributors/"],
  ["/en/interactives/binary-cards/index.html", "/en/interactives/binary-cards/"],
  ["/en/interactives/binary-cards/index.php", "/en/interactives/binary-cards/"],
  // pages that moved
  ["/en/appendices/curriculum-guides/apcsp/", "/en/curriculum-guides/apcsp/"],
  ["/en/interactives/cfg-equation-builder/", "/en/interactives/cfg-parsing-challenge/"],
  ["/en/interactives/trainsylvania-blank/", "/en/interactives/trainsylvania-map/"],
  ["/en/interactives/trainsylvania-complete/", "/en/interactives/trainsylvania-map/?complete"],
  [
    "/es/chapters/human-computer-interaction/maataapono-maaori/",
    "/es/chapters/human-computer-interaction/mātāpono-māori/",
  ],
  ["/pixelmania-1", `/en/interactives/pixel-viewer/?${PIXELMANIA}&image=lake.png`],
  ["/en/chapters/glossary/json/", "/en/chapters/glossary/"],
];

for (const [old, now] of ADDRESSES) {
  test(`${old} goes to ${now}`, async ({ request, baseURL }) => {
    const response = await request.get(old);
    expect(response.status()).toBe(200);
    expect(decodeURI(response.url().replace(/#.*/, ""))).toBe(`${baseURL}${now}`);
  });
}

test("the changelog's old address goes to the repository", async ({ request }) => {
  const response = await request.get("/en/further-information/releases.html", { maxRedirects: 0 });
  expect(response.headers().location).toMatch(/\/CHANGELOG\.md$/);
});

test("a page that never existed is not found", async ({ request }) => {
  expect((await request.get("/en/no-such-page/")).status()).toBe(404);
});
