// Teacher mode shows the teacher notes. It is a setting in the reader's own
// browser; layouts/Page.astro applies it before each page is drawn.

const KEY = "teacher-mode";

export function setTeacherMode(on: boolean) {
  try {
    if (on) localStorage.setItem(KEY, "true");
    else localStorage.removeItem(KEY);
  } catch {
    // storage is blocked, so the page stays in student mode
  }
}

/** A path on this site, or undefined for anything that would leave it. */
export function localPath(next: string | null): string | undefined {
  if (!next?.startsWith("/")) return undefined;
  const base = "https://site.invalid";
  const target = URL.canParse(next, base) ? new URL(next, base) : undefined;
  return target?.origin === base ? target.pathname + target.search + target.hash : undefined;
}

/** Makes the switches bring the reader back to this page. */
export function returnHereAfterSwitch() {
  for (const link of document.querySelectorAll<HTMLAnchorElement>("a[data-teacher-switch]")) {
    link.search = new URLSearchParams({ next: location.pathname + location.search }).toString();
  }
}
