import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { chromium } from "playwright";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const axe = readFileSync(require.resolve("axe-core/axe.min.js"), "utf8");
const base = process.env.TEST_URL || "http://127.0.0.1:4400";
const archive = JSON.parse(
  readFileSync(new URL("../src/data/archive.json", import.meta.url), "utf8"),
);
let browser;
before(async () => {
  browser = await chromium.launch();
});
after(async () => {
  await browser?.close();
});

for (const route of [
  "/",
  "/about",
  "/publications",
  "/ideas",
  "/phd",
  "/work/explora",
  "/work/myfinance",
  ...Object.keys(archive).map((key) => `/${key}`),
]) {
  test(`${route} has semantic content, metadata and accessible mobile layout`, async () => {
    const page = await browser.newPage({
      viewport: { width: 390, height: 844 },
    });
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    assert.equal((await page.goto(base + route)).status(), 200);
    await page.waitForLoadState("networkidle");
    assert.equal(await page.locator("h1").count(), 1);
    assert.ok((await page.title()).includes("Leandro"));
    assert.ok(
      await page.locator('meta[name="description"]').getAttribute("content"),
    );
    assert.equal(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      true,
    );
    await page.addScriptTag({ content: axe });
    const violations = await page.evaluate(async () =>
      (await window.axe.run()).violations.filter((v) =>
        ["serious", "critical"].includes(v.impact),
      ),
    );
    assert.deepEqual(
      violations.map((v) => `${v.id}: ${v.description}`),
      [],
    );
    assert.deepEqual(errors, []);
    await page.close();
  });
}

test("the current role is consistent across biographies and search metadata", async () => {
  const page = await browser.newPage();
  for (const route of ["/", "/about", "/es-co/about"]) {
    await page.goto(base + route);
    const content = await page.locator("main").innerText();
    assert.match(content, /Full Stack Data Scientist/);
    assert.match(content, /Realo \(Immoweb\)/);
    assert.match(content, /Gent, B[eé]lg/);
    assert.doesNotMatch(content, /Yazzoom/);
    const person = JSON.parse(await page.locator('script[type="application/ld+json"]').textContent());
    assert.equal(person.jobTitle, "Full Stack Data Scientist");
    assert.equal(person.worksFor.name, "Realo (Immoweb)");
  }
  await page.goto(base);
  assert.match(await page.title(), /Full Stack Data Scientist/);
  assert.match(await page.locator('meta[name="description"]').getAttribute("content"), /Realo \(Immoweb\)/);
  await page.close();
});

test("the signature supports keyboard, changes state and restores its initial form", async () => {
  const page = await browser.newPage({ reducedMotion: "reduce" });
  await page.goto(base);
  const button = page.getByRole("button", { name: "Disperse" });
  const initial = await page
    .locator(".point-sculpture circle")
    .first()
    .getAttribute("cx");
  await button.focus();
  await page.keyboard.press("Enter");
  assert.equal(
    await page
      .getByRole("button", { name: "Resolve" })
      .getAttribute("aria-pressed"),
    "true",
  );
  assert.notEqual(
    await page.locator(".point-sculpture circle").first().getAttribute("cx"),
    initial,
  );
  await page.keyboard.press("Enter");
  assert.equal(
    await page
      .getByRole("button", { name: "Disperse" })
      .getAttribute("aria-pressed"),
    "false",
  );
  assert.equal(
    await page.locator(".point-sculpture circle").first().getAttribute("cx"),
    initial,
  );
  await page.close();
});

test("navigation uncovers the page and back navigation remains usable", async () => {
  const page = await browser.newPage();
  await page.goto(base);
  await page.getByRole("link", { name: "About", exact: true }).click();
  await page.waitForURL("**/about");
  await page.waitForTimeout(750);
  assert.match(await page.locator("h1:visible").innerText(), /Curiosity/);
  assert.equal(
    await page
      .getByRole("link", { name: "About", exact: true })
      .getAttribute("aria-current"),
    "page",
  );
  assert.equal(
    await page
      .locator("#curtain")
      .evaluate(
        (el) =>
          getComputedStyle(el).transform === "none" ||
          new DOMMatrixReadOnly(getComputedStyle(el).transform).a < 0.01,
      ),
    true,
  );
  await page.goBack();
  await page.waitForURL(base + "/");
  assert.equal(
    await page.getByRole("button", { name: "Disperse" }).isVisible(),
    true,
  );
  await page.close();
});

test("missing pages return a genuine 404 with a route home", async () => {
  const page = await browser.newPage();
  assert.equal((await page.goto(base + "/not-a-real-page")).status(), 404);
  assert.equal(
    await page.locator("h1").innerText(),
    "This query came up empty.",
  );
  assert.equal(
    await page
      .getByRole("link", { name: "Back to a known point" })
      .getAttribute("href"),
    "/",
  );
  await page.close();
});

test("reduced motion remains still and starts with a skip link", async () => {
  const page = await browser.newPage({ reducedMotion: "reduce" });
  await page.goto(base);
  await page.keyboard.press("Tab");
  assert.equal(
    await page.evaluate(() => document.activeElement.textContent),
    "Skip to content",
  );
  const before = await page.locator(".point-sculpture").innerHTML();
  await page.waitForTimeout(300);
  assert.equal(await page.locator(".point-sculpture").innerHTML(), before);
  await page.close();
});

test("compositions fit small phones, tablets and wide desktop screens", async () => {
  const page = await browser.newPage();
  for (const width of [320, 768, 1024, 1920]) {
    await page.setViewportSize({ width, height: 1000 });
    for (const route of ["/", "/about", "/work/myfinance", "/not-a-page"]) {
      await page.goto(base + route);
      assert.equal(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        true,
        `${route} at ${width}px`,
      );
    }
  }
  await page.close();
});
