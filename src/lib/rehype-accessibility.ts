// Makes what the Markdown plugins write readable to a screen reader.

interface Node {
  type: string;
  tagName?: string;
  value?: string;
  properties?: Record<string, unknown>;
  children?: Node[];
}

const textOf = (node: Node): string => node.value ?? (node.children ?? []).map(textOf).join("");

const isMath = (node: Node | undefined, kind: "inline" | "display") => {
  const names = node?.properties?.className;
  return Array.isArray(names) && names.includes(`math-${kind}`);
};

/**
 * Wraps each formula in an element labelled with its TeX, since MathJax draws
 * it as a picture. Runs before rehype-mathjax.
 */
export function rehypeMathLabels() {
  return (tree: Node) => {
    const visit = (node: Node) => {
      node.children = node.children?.map((child) => {
        const display = child.tagName === "pre" && isMath(child.children?.[0], "display");
        if (!display && !isMath(child, "inline")) {
          visit(child);
          return child;
        }
        return {
          type: "element",
          tagName: display ? "div" : "span",
          properties: {
            className: display ? ["math", "math--display"] : ["math"],
            role: "math",
            ariaLabel: textOf(child).trim(),
          },
          children: [child],
        };
      });
    };
    visit(tree);
  };
}

/** The widest formula, in MathJax's units, that fits the narrowest phone. */
const PHONE_WIDTH = 30;

/** Whether a formula on a line of its own is too wide for a phone, and scrolls. */
function isWide(node: Node): boolean {
  const names = node.properties?.className;
  if (!Array.isArray(names) || !names.includes("math--display")) return false;
  const picture = node.children?.[0]?.children?.find(({ tagName }) => tagName === "svg");
  return Number.parseFloat(String(picture?.properties?.width)) > PHONE_WIDTH;
}

/**
 * Hides MathJax's pictures, which rehypeMathLabels has labelled, and lets a
 * keyboard scroll the wide ones. Turns an empty table heading, such as a table's
 * top left corner, into a plain cell.
 * Runs after rehype-mathjax.
 */
export function rehypeTidy() {
  return (tree: Node) => {
    const visit = (node: Node) => {
      if (isWide(node)) node.properties = { ...node.properties, tabIndex: 0 };
      if (node.tagName === "mjx-container") {
        node.properties = { ...node.properties, ariaHidden: "true" };
        for (const child of node.children ?? []) delete child.properties?.role;
      } else if (node.tagName === "th" && textOf(node).trim() === "" && !node.children?.length) {
        node.tagName = "td";
      }
      node.children?.forEach(visit);
    };
    visit(tree);
  };
}
