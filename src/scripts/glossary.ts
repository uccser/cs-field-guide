// Shows a glossary term's definition in a dialog. If that fails, the link goes
// to the term in the glossary, as it does without JavaScript.

interface Definition {
  term: string;
  definition: string;
  translated: boolean;
}

const isDefinition = (value: unknown): value is Definition =>
  typeof value === "object" && value !== null && "term" in value && "definition" in value;

async function fetchDefinition(address: string): Promise<Definition> {
  const response = await fetch(address);
  const data: unknown = await response.json();
  if (!isDefinition(data)) throw new Error(`no definition at ${address}`);
  return data;
}

export function openDefinitions(dialog: HTMLDialogElement) {
  const show = ({ term, definition, translated }: Definition) => {
    dialog.querySelector("h2")!.textContent = term;
    dialog.querySelector<HTMLElement>("[data-untranslated]")!.hidden = translated;
    // our own page content, built from src/content/
    dialog.querySelector("[data-definition]")!.innerHTML = definition;
    if (!dialog.open) dialog.showModal();
  };

  document.addEventListener("click", (event) => {
    const link =
      event.target instanceof Element && event.target.closest<HTMLAnchorElement>("a.glossary-term");
    // leave opening in a new tab to the browser
    if (!link || event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    fetchDefinition(`${dialog.dataset.definitions}${link.dataset.glossaryTerm}.json`)
      .then(show)
      .catch(() => location.assign(link.href));
  });
  // a click on the backdrop lands on the dialog itself
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
}
