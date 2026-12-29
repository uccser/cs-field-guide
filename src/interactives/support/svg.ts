const files = import.meta.glob<string>("../../assets/svg/*/*.svg", {
  query: "?raw",
  import: "default",
  eager: true,
});

/** The markup of a drawing in a folder of src/assets/svg/, such as "picture-memory/duck". */
export function svg(name: string): string {
  const found = files[`../../assets/svg/${name}.svg`];
  if (!found) throw new Error(`no SVG called ${name}`);
  return found.slice(found.indexOf("<svg"));
}
