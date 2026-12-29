// Typesets maths that an interactive makes as it runs. Maths in the content is
// typeset when the site is built, and needs none of this.

import { browserAdaptor } from "mathjax-full/js/adaptors/browserAdaptor.js";
import { RegisterHTMLHandler } from "mathjax-full/js/handlers/html.js";
import { TeX } from "mathjax-full/js/input/tex.js";
import "mathjax-full/js/input/tex/ams/AmsConfiguration.js";
import { mathjax } from "mathjax-full/js/mathjax.js";
import { SVG } from "mathjax-full/js/output/svg.js";

RegisterHTMLHandler(browserAdaptor());

// Only these packages, since people type into some of these formulas: the others
// include commands that make links and set styles.
const input = new TeX({ packages: ["base", "ams"] });
const output = new SVG({ fontCache: "local" });
const page = mathjax.document(document, { InputJax: input, OutputJax: output });

let styled = false;

function addStyles() {
  if (styled) return;
  styled = true;
  const styles = output.styleSheet(page);
  if (styles instanceof HTMLElement) document.head.append(styles);
}

/** Typesets the TeX in an element's text: `$$…$$`, `\[…\]`, `\(…\)` or `\begin{…}`. */
export function typeset(element: HTMLElement): void {
  addStyles();
  page
    .findMath({ elements: [element] })
    .compile()
    .getMetrics()
    .typeset()
    .updateDocument();
  page.clear();
}

/** Replaces what's in an element with a formula on a line of its own. */
export function showFormula(element: HTMLElement, tex: string): void {
  element.textContent = String.raw`\[${tex}\]`;
  typeset(element);
}
