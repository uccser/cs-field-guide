// What the most-visited interactives, and those with the most to go wrong, are
// for: each is used once, the way a student would.
import { expect, type Page, test } from "@playwright/test";

const open = async (page: Page, address: string) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto(`/en/interactives/${address}`);
  return errors;
};

test("rgb-mixer shows the colour that's typed", async ({ page }) => {
  await open(page, "rgb-mixer/");
  const type = async (name: string, value: string) => {
    const box = page.getByRole("textbox", { name, exact: true });
    await box.fill(value);
    await box.press("Enter");
  };
  await type("Red", "10");
  await type("Green", "200");
  await type("Blue", "30");
  await expect(page.locator("[data-interactive]")).toContainText(/rgb\(10,\s*200,\s*30\)/);
});

test("huffman-tree draws a tree", async ({ page }) => {
  const errors = await open(page, "huffman-tree/");
  await page.locator("[data-interactive] textarea").fill("hello there");
  await page.getByRole("button", { name: "Generate tree" }).click();
  await expect(page.locator("[data-interactive] svg").first()).toBeVisible();
  expect(errors).toEqual([]);
});

test("tree-diagram draws the tree its address names", async ({ page }) => {
  await open(page, "tree-diagram/?config=mathematical-expression");
  await expect(page.locator("#tree-diagram svg")).toBeVisible();
  await expect(page.locator("#tree-diagram .node-name").getByText("E")).not.toHaveCount(0);
});

test("python-interpreter runs a program", async ({ page }) => {
  await open(page, "python-interpreter/");
  await page.locator("[data-interactive] textarea").first().fill("print(6 * 7)");
  await page.getByRole("button", { name: "Run program" }).click();
  await expect(page.locator("#interactive-python-interpreter-output")).toContainText("42");
});

test("mips-assembler's example keeps its line breaks, and assembles", async ({ page }) => {
  await open(page, "mips-assembler/");
  await expect(page.locator("#mips-input")).toHaveValue(/^\.data\nstr: {2}\.asciiz/);
  await page.locator("#submit-mips").click();
  await expect(page.locator("#assembler-output")).toContainText("03e00008");
});

test("matrix-simplifier typesets its matrices, and those that are added", async ({ page }) => {
  await open(page, "matrix-simplifier/");
  await expect(page.locator(".matrix mjx-container")).toHaveCount(2);
  await expect(page.locator(".vector mjx-container")).toHaveCount(1);
  await page.locator("#add-matrix-btn").click();
  await expect(page.locator("#matrix-modal")).toBeVisible();
  await expect(page.locator(".modal-backdrop")).toHaveCSS("position", "fixed");
  await page.locator("#add-matrix-from-input").click();
  await expect(page.locator(".matrix mjx-container")).toHaveCount(3);
});

test("the RSA interactives encrypt a message and get it back", async ({ page }) => {
  await open(page, "rsa-key-generator/");
  await page.locator("[data-interactive] select").nth(1).selectOption("pkcs8");
  await page.getByRole("button", { name: "Generate" }).click();
  const publicKey = page.locator("#interactive-rsa-key-generator-public-key");
  await expect(publicKey).toHaveValue(/BEGIN PUBLIC KEY/);
  const keys = {
    public: await publicKey.inputValue(),
    private: await page.locator("#interactive-rsa-key-generator-private-key").inputValue(),
  };

  await open(page, "rsa-encryption/");
  await page.locator("#rsa-encryption-key").fill(keys.public);
  await page.locator("#rsa-encryption-plaintext").fill("Kia ora");
  await page.locator("#rsa-encryption-button").click();
  const secret = page.locator("#rsa-encryption-ciphertext");
  await expect(secret).not.toHaveValue("");
  const message = await secret.inputValue();

  await open(page, "rsa-decryption/");
  await page.locator("#rsa-decryption-key").fill(keys.private);
  await page.locator("#rsa-decryption-ciphertext").fill(message);
  await page.locator("#rsa-decryption-button").click();
  await expect(page.locator("#rsa-decryption-plaintext")).toHaveValue("Kia ora");
});

test("compression-comparer lines its two pictures up", async ({ page }) => {
  await open(page, "compression-comparer/");
  const widths = () =>
    page
      .locator(".interactive-compression-comparer-high img")
      .evaluateAll((images) =>
        images.map((image) => Math.round(image.getBoundingClientRect().width)),
      );
  await expect.poll(async () => new Set(await widths()).size).toBe(1);
});

test("regular-expression-search highlights what matches", async ({ page }) => {
  await open(page, "regular-expression-search/?regex=cat&text=The cat sat");
  await expect(page.locator(".CodeMirror").last()).toContainText("The cat sat");
});
