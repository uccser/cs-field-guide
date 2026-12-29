import { describe, expect, it } from "vitest";
import { localPath } from "../src/scripts/teacher-mode";

describe("localPath", () => {
  it("keeps a path on this site", () => {
    expect(localPath("/en/chapters/?a=1#b")).toBe("/en/chapters/?a=1#b");
  });

  it.each([null, "", "https://example.com/", "//example.com/", "/\\example.com", "javascript:x"])(
    "refuses %s",
    (next) => {
      expect(localPath(next)).toBeUndefined();
    },
  );
});
