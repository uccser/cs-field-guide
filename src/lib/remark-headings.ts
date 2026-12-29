// Gives each heading the id it had on the Django site (see slug.ts), and closes
// gaps in the levels, which read as a missing heading to a screen reader. The
// theme leaves a heading that already has an id alone.

import { uniqueSlugger } from "./slug";

interface Node {
  type: string;
  value?: string;
  depth?: number;
  children?: Node[];
  position?: { start: { offset?: number }; end: { offset?: number } };
  data?: { hProperties?: Record<string, unknown> };
}

/** The text as the author typed it, before quotes are made typographic. */
const textOf = (node: Node, source: string): string =>
  node.children
    ? node.children.map((child) => textOf(child, source)).join("")
    : node.value && node.position
      ? source.slice(node.position.start.offset, node.position.end.offset)
      : (node.value ?? "");

export function remarkHeadings() {
  return (tree: Node, file: { toString: () => string }) => {
    const source = String(file);
    const slug = uniqueSlugger();
    // every document sits under its page's <h1>
    let previous = 1;
    const visit = (node: Node) => {
      if (node.type === "heading" && node.depth !== undefined) {
        node.depth = Math.min(node.depth, previous + 1);
        previous = node.depth;
        node.data = {
          ...node.data,
          hProperties: { ...node.data?.hProperties, id: slug(textOf(node, source)) },
        };
      }
      node.children?.forEach(visit);
    };
    visit(tree);
  };
}
