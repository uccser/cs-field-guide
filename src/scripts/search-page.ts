// The search page. It searches the index Pagefind makes when the site is built,
// one for each language, from ?q= and ?models= as the Django site did.

import { SEARCH_KINDS, type SearchKind } from "../lib/search";

interface Result {
  url: string;
  excerpt: string;
  meta: { title?: string; parent?: string; image?: string };
  filters: { type?: SearchKind[] };
  sub_results: { title: string; url: string; excerpt: string }[];
}

interface Pagefind {
  options(options: object): Promise<void>;
  search(
    query: string | null,
    options: { filters: object },
  ): Promise<{ results: { words: number[]; data(): Promise<Result> }[] }>;
}

const PAGE_SIZE = 25;
const PAGEFIND = "/pagefind/pagefind.js";

/** An element the page always has. */
function required<E>(element: E | null): E {
  if (!element) throw new Error("the search page is missing an element");
  return element;
}

function link(href: string, text: string) {
  const element = document.createElement("a");
  element.href = href;
  element.textContent = text;
  return element;
}

function paragraph(className: string, ...children: (Node | string)[]) {
  const element = document.createElement("p");
  element.className = className;
  element.append(...children);
  return element;
}

function show({ url, excerpt, meta, filters, sub_results: parts }: Result): HTMLElement {
  const item = document.createElement("li");
  const kind = filters.type?.[0];
  if (kind) item.append(paragraph("search-results__kind", SEARCH_KINDS[kind].name));
  const body = document.createElement("div");
  item.append(body);
  if (kind === "interactive" && meta.image) {
    const picture = document.createElement("img");
    picture.src = meta.image;
    picture.alt = "";
    body.append(picture);
  }
  body.append(paragraph("search-results__title", link(url, meta.title ?? url)));
  if (meta.parent) body.append(paragraph("search-results__parent", meta.parent));

  if (kind === "glossary") {
    // one page holds every term, so list the terms that match
    const terms = document.createElement("ul");
    for (const part of parts) {
      const term = document.createElement("li");
      term.append(link(part.url, part.title));
      terms.append(term);
    }
    body.append(terms);
  } else if (kind !== "interactive") {
    const text = paragraph("search-results__excerpt");
    // Pagefind's own markup, made from this site's pages
    text.innerHTML = excerpt;
    body.append(text);
  }
  return item;
}

export function startSearchPage() {
  const form = required(document.querySelector<HTMLFormElement>("#search-form"));
  const text = required(document.querySelector<HTMLInputElement>("#search-form [name=q]"));
  const kinds = [...form.querySelectorAll<HTMLInputElement>("[name=models]")];
  const status = required(document.querySelector("#search-status"));
  const list = required(document.querySelector("#search-results"));
  const more = required(document.querySelector<HTMLButtonElement>("#search-more"));

  required(document.querySelector("#clear-form")).addEventListener("click", () => {
    text.value = "";
    for (const kind of kinds) kind.checked = false;
  });

  const settings = new URLSearchParams(location.search);
  if (settings.size === 0) return;
  text.value = settings.get("q") ?? "";
  for (const kind of kinds) kind.checked = settings.getAll("models").includes(kind.value);

  const run = async () => {
    const pagefind: Pagefind = await import(/* @vite-ignore */ PAGEFIND);
    // a match in the title counts for more, as it did
    await pagefind.options({ ranking: { metaWeights: { title: 10 } } });
    const wanted = kinds.filter((kind) => kind.checked).map((kind) => kind.dataset.kind);
    const query = text.value.trim();
    const found = await pagefind.search(query || null, {
      filters: wanted.length > 0 ? { type: { any: wanted } } : {},
    });
    // for a word that is on no page, Pagefind can give one that matches nothing
    const results = found.results.filter(({ words }) => !query || words.length > 0);
    status.textContent =
      results.length === 0
        ? "No results found."
        : `${results.length} result${results.length === 1 ? "" : "s"}`;

    let shown = 0;
    const showMore = async () => {
      const next = results.slice(shown, shown + PAGE_SIZE);
      shown += next.length;
      more.hidden = shown >= results.length;
      const pages = await Promise.all(next.map((result) => result.data()));
      list.append(...pages.map((page) => show(page)));
    };
    more.addEventListener("click", () => void showMore());
    await showMore();
  };
  run().catch(() => {
    status.textContent = "The search isn't working. Please try again later.";
  });
}
