import { cp, rename, rmdir } from "node:fs/promises";
import type { AstroIntegration } from "astro";
import { defineConfig, fontProviders } from "astro/config";
import universityTheme from "astro-theme-university";
import rehypeMathjax from "rehype-mathjax/svg";
import remarkMath from "remark-math";
import { DEFAULT_LOCALE, LOCALES } from "./src/lib/locales";
import { nodeInBrowser } from "./src/lib/node-in-browser";
import { rehypeMathLabels, rehypeTidy } from "./src/lib/rehype-accessibility";
import { remarkHeadings } from "./src/lib/remark-headings";
import { sitemap } from "./src/lib/sitemap";

// Cloudflare answers a missing URL with the nearest 404.html above it, but
// Astro writes that file only for the root 404 page; a language's is built as
// <locale>/404/index.html and moved here.
const localised404s: AstroIntegration = {
  name: "localised-404s",
  hooks: {
    "astro:build:done": async ({ dir, pages }) => {
      const localised = pages.filter(({ pathname }) => /^[\w-]+\/404\/$/.test(pathname));
      await Promise.all(
        localised.map(async ({ pathname }) => {
          await rename(
            new URL(`${pathname}index.html`, dir),
            new URL(`${pathname.slice(0, -1)}.html`, dir),
          );
          await rmdir(new URL(pathname, dir));
        }),
      );
    },
  },
};

// Other sites link to the Django site's images, so each keeps its old address
// beside the resized copies the pages use.
const oldImageAddresses: AstroIntegration = {
  name: "old-image-addresses",
  hooks: {
    "astro:build:done": async ({ dir }) => {
      await Promise.all(
        ["img", "svg"].map((folder) =>
          cp(
            new URL(`./src/assets/${folder}/`, import.meta.url),
            new URL(`static/${folder}/`, dir),
            {
              recursive: true,
            },
          ),
        ),
      );
    },
  },
};

export default defineConfig({
  site: process.env.SITE_URL ?? "https://www.csfieldguide.org.nz",
  // Every route keeps the URL it had on the Django site, trailing slash
  // included.
  trailingSlash: "always",
  compressHTML: true,
  // The same redirect as public/_redirects (which Cloudflare applies first);
  // declared here so the build's link check resolves a link to "/".
  redirects: { "/": { status: 302, destination: `/${DEFAULT_LOCALE}/` } },
  i18n: {
    locales: [...LOCALES],
    defaultLocale: DEFAULT_LOCALE,
    routing: { prefixDefaultLocale: true, redirectToDefaultLocale: false },
  },
  // downloaded when the site is built, and served from it
  fonts: [
    {
      name: "Noto Sans",
      cssVariable: "--font-noto-sans",
      provider: fontProviders.google(),
      weights: ["100 900"],
      styles: ["normal", "italic"],
      subsets: ["latin", "latin-ext"],
      fallbacks: ["sans-serif"],
    },
    {
      name: "Roboto",
      cssVariable: "--font-roboto",
      provider: fontProviders.google(),
      weights: ["100 900"],
      styles: ["normal"],
      subsets: ["latin", "latin-ext"],
      fallbacks: ["sans-serif"],
    },
  ],
  vite: {
    plugins: [nodeInBrowser()],
    // MathJax reads its version from a file unless it's given one
    define: {
      PACKAGE_VERSION: JSON.stringify("3.2.1"),
      // dragula expects Node's name for it
      global: "globalThis",
    },
    css: {
      preprocessorOptions: {
        scss: {
          loadPaths: ["node_modules"],
          quietDeps: true,
          // Bootstrap 4 is written for @import
          silenceDeprecations: ["import", "global-builtin", "color-functions", "if-function"],
        },
      },
    },
  },
  integrations: [
    sitemap,
    localised404s,
    oldImageAddresses,
    universityTheme({
      name: "Computer Science Field Guide",
      brandCss: "/src/styles/brand.css",
      fonts: false,
      preloadFonts: ["--font-noto-sans", "--font-roboto"],
      extraRemarkPlugins: [remarkMath, remarkHeadings],
      extraRehypePlugins: [rehypeMathLabels, rehypeMathjax, rehypeTidy],
    }),
  ],
});
