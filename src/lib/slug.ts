// Heading ids, as the Django site's python-slugify made them, so that links to
// a heading keep working.

/** Letters that don't decompose into an ASCII letter and an accent. */
const LETTERS: Record<string, string> = { ß: "ss", æ: "ae", ø: "o", œ: "oe", ł: "l", đ: "d" };

export function slugify(text: string): string {
  return text
    .replaceAll(/'+/g, "-") // a straight quote separates words…
    .normalize("NFKD")
    .toLowerCase()
    .replaceAll(/[ßæøœłđ]/g, (letter) => LETTERS[letter])
    .replaceAll(/[\u0300-\u036F‘’]/g, "") // …and a curly one doesn't
    .replaceAll(/(?<=\d),(?=\d)/g, "")
    .replaceAll(/[^a-z0-9]+/g, "-")
    .replaceAll(/^-|-$/g, "");
}

/** Makes slugs that are unique within one document. */
export function uniqueSlugger(): (text: string) => string {
  const used = new Set<string>();
  return (text) => {
    const base = slugify(text);
    let slug = base;
    for (let count = 2; used.has(slug); count += 1) slug = `${base}-${count}`;
    used.add(slug);
    return slug;
  };
}
