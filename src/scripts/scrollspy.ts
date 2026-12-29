// Marks, in the list beside the text, the heading that is being read.

export function highlightHeadingBeingRead() {
  const links = [...document.querySelectorAll<HTMLAnchorElement>(".side-nav__headings a")];
  if (links.length === 0) return;
  const headings = links.map((link) =>
    document.getElementById(decodeURIComponent(link.hash.slice(1))),
  );

  const update = () => {
    // the last heading to have passed the top part of the window
    const current = headings.findLastIndex(
      (heading) => heading !== null && heading.getBoundingClientRect().top < 140,
    );
    for (const [index, link] of links.entries()) {
      if (index === current) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    }
  };
  addEventListener("scroll", update, { passive: true });
  update();
}
