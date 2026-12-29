import { describe, expect, it } from "vitest";
import { slugify, uniqueSlugger } from "../src/lib/slug";

describe("slugify", () => {
  // ids from the Django site
  it.each([
    [
      "Aren't computers getting exponentially faster?",
      "aren-t-computers-getting-exponentially-faster",
    ],
    ["Using sign bits vs using Two's Complement", "using-sign-bits-vs-using-two-s-complement"],
    ["What’s the big picture?", "whats-the-big-picture"],
    ["¡La historia completa!", "la-historia-completa"],
    ["Über 1,000 Größen", "uber-1000-grossen"],
  ])("%s", (heading, id) => {
    expect(slugify(heading)).toBe(id);
  });

  it("numbers a repeated heading", () => {
    const slug = uniqueSlugger();
    expect([slug("A"), slug("a"), slug("A!")]).toEqual(["a", "a-2", "a-3"]);
  });
});
