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

test("legacy taxonomy listings redirect permanently to the localized scrapbook", async () => {
  for (const prefix of ["", "/es-co"]) {
    for (const path of ["/tags", "/tags/kafka", "/categories", "/categories/data-management"]) {
      const response = await fetch(base + prefix + path, { redirect: "manual" });
      assert.equal(response.status, 308, prefix + path);
      assert.equal(new URL(response.headers.get("location"), base).pathname, prefix + "/ideas");
      assert.equal((await fetch(base + prefix + path)).status, 200);
    }
    assert.equal((await fetch(base + prefix + "/tags/not-a-real-tag")).status, 404);
  }
});

test("the original analytics property initializes once in both root layouts", async () => {
  const context = await browser.newContext();
  await context.route(/https:\/\/.*(googletagmanager\.com|google-analytics\.com)\//, (route) => route.fulfill({ body: "", contentType: "application/javascript" }));
  const page = await context.newPage();
  for (const path of ["/", "/es-co"]) {
    await page.goto(base + path);
    await page.waitForFunction(() => window.dataLayer?.some((entry) => entry[0] === "config"));
    assert.deepEqual(await page.evaluate(() => window.dataLayer.filter((entry) => entry[0] === "config").map((entry) => entry[1])), ["G-7HZJ3L2M6V"]);
    assert.equal(await page.locator('script[src="https://www.googletagmanager.com/gtag/js?id=G-7HZJ3L2M6V"]').count(), 1);
  }
  await context.close();
});

test("saved themes and smooth scrolling hydrate without root attribute warnings", async () => {
  for (const theme of ["light", "midnight"]) {
    const page = await browser.newPage({ reducedMotion: "no-preference" });
    const errors = [];
    page.on("console", (message) => {
      if (message.type() === "error") errors.push(message.text());
    });
    page.on("pageerror", (error) => errors.push(error.message));
    await page.addInitScript((value) => {
      if (value === "midnight") localStorage.setItem("theme", value);
      else localStorage.removeItem("theme");
    }, theme);
    for (const route of ["/", "/es-co"]) {
      await page.goto(base + route);
      await page.waitForFunction(() => document.documentElement.classList.contains("lenis"));
      const toggle = page.locator(".theme-toggle");
      assert.equal(await toggle.getAttribute("aria-pressed"), String(theme === "midnight"));
      assert.equal(await page.locator("html").getAttribute("data-theme"), theme === "midnight" ? "midnight" : null);
      await toggle.click();
      assert.equal(await toggle.getAttribute("aria-pressed"), String(theme !== "midnight"));
      await toggle.click();
      assert.equal(await toggle.getAttribute("aria-pressed"), String(theme === "midnight"));
    }
    assert.deepEqual(errors, [], theme);
    await page.close();
  }
});

for (const route of [
  "/",
  "/about",
  "/publications",
  "/ideas",
  "/phd",
  "/work/explora",
  "/work/myfinance",
  "/work/plotlines",
  "/es-co/work/explora",
  "/es-co/work/myfinance",
  "/es-co/work/plotlines",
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

test("publications feature doctoral research before the papers in both languages", async () => {
  const page = await browser.newPage({ javaScriptEnabled: false });
  for (const [prefix, heading, papers, explore, pdf] of [
    ["", "Doctoral research", "Journal & conference papers", "Explore the research", "Read the dissertation (PDF)"],
    ["/es-co", "Investigación doctoral", "Artículos de revistas y congresos", "Explora la investigación", "Leer la tesis (PDF en inglés)"],
  ]) {
    assert.equal((await page.goto(`${base}${prefix}/publications`)).status(), 200);
    const feature = page.getByRole("region", { name: heading, exact: true });
    assert.equal(await feature.getByRole("heading", { level: 2, name: heading, exact: true }).count(), 1);
    assert.equal(await feature.getByRole("heading", { level: 3 }).count(), 1);
    assert.match(await feature.innerText(), /IDLab/);
    assert.equal(await feature.getByRole("link", { name: explore, exact: true }).getAttribute("href"), `${prefix}/phd`);
    assert.equal(await feature.getByRole("link", { name: pdf, exact: true }).getAttribute("href"), "https://cloud.ilabt.imec.be/index.php/s/83jpXHMdsQ4Cem9");
    assert.equal(await page.getByRole("region", { name: papers, exact: true }).count(), 1);
    assert.equal(await page.locator(".doctoral-feature").evaluate((el) => el.nextElementSibling.classList.contains("archive")), true);
    assert.ok(await page.locator(".publication-row h3").count() > 0);
    for (const width of [320, 768, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
      assert.equal(await feature.getByRole("link", { name: explore, exact: true }).isVisible(), true);
    }
    await feature.getByRole("link", { name: explore, exact: true }).click();
    await page.waitForURL(`${base}${prefix}/phd`);
  }
  await page.close();
});

test("aggregation gist listings render locally in both languages without JavaScript", async () => {
  const listings = JSON.parse(readFileSync(new URL("../src/data/aggregation-listings.json", import.meta.url), "utf8"));
  const page = await browser.newPage({ javaScriptEnabled: false, viewport: { width: 320, height: 844 } });
  const githubRequests = [];
  await page.route(/https:\/\/(gist\.github\.com|gist\.githubusercontent\.com|api\.github\.com)\//, (route) => {
    githubRequests.push(route.request().url());
    return route.abort();
  });
  for (const locale of ["", "/es-co"]) {
    assert.equal((await page.goto(`${base}${locale}/ideas/continuous-aggregation-kafka-streams`)).status(), 200);
    assert.deepEqual(await page.locator(".source-listing code").allTextContents(), listings.files.map((file) => file.code));
    for (const [index, file] of listings.files.entries()) {
      const listing = page.locator(".source-listing").nth(index);
      assert.equal(await listing.locator("pre").getAttribute("tabindex"), "0");
      assert.equal(await listing.getByRole("region", { name: file.name, exact: true }).count(), 1);
      assert.equal(await listing.locator("figcaption span").textContent(), file.name);
      assert.equal(await listing.getByRole("link", { name: locale ? "Ver en GitHub Gist" : "View on GitHub Gist" }).getAttribute("href"), `${listings.gist}#file-${file.name.toLowerCase().replaceAll(".", "-")}`);
    }
    assert.equal(await page.locator(".source-listing code > *").count(), 0);
    assert.equal(await page.locator('.archive-prose a[href$="#file-jsonpojoserializer-java"]').count(), 1);
    assert.equal(await page.locator('.archive-prose a[href$="#file-jsonpojodeserializer-java"]').count(), 1);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
  }
  assert.deepEqual(githubRequests, []);
  await page.close();
});

test("About pages show the original portrait and link the employer in research-to-practice copy", async () => {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  for (const [route, heading, alt] of [
    ["/about", "From research to practice", "Portrait of Leandro Ordóñez Ante"],
    ["/es-co/about", "De la investigación a la práctica", "Retrato de Leandro Ordóñez Ante"],
  ]) {
    await page.goto(base + route);
    const link = page.getByRole("link", { name: "Realo (Immoweb)", exact: true });
    assert.equal(await link.getAttribute("href"), "https://www.immoweb.be/en");
    assert.equal(await link.evaluate((el) => el.parentElement.previousElementSibling.textContent), heading);
    const portrait = page.getByRole("img", { name: alt, exact: true });
    await portrait.scrollIntoViewIfNeeded();
    await portrait.evaluate((image) => image.decode());
    assert.match(await portrait.getAttribute("src"), /f3e8a6b6d849b5c7/);
    assert.equal(await portrait.getAttribute("width"), "713");
    assert.equal(await portrait.getAttribute("height"), "713");
    assert.equal(await portrait.evaluate((image) => image.naturalWidth > 0), true);
  }
  await page.close();
});

test("Spanish mirrors the current pages with translated chrome and equivalent language links", async () => {
  const page = await browser.newPage({ reducedMotion: "reduce" });
  const pairs = [
    ["", "Haciendo que los datos cobren sentido."],
    ["/about", "La curiosidad es el hilo conductor."],
    ["/ideas", "Un cuaderno de trabajo."],
    ["/publications", "Investigar es conversar."],
    ["/phd", "Menos espera. Más comprensión."],
    ["/work/explora", "EXPLORA"],
    ["/work/myfinance", "MyFinance"],
    ["/work/plotlines", "Plotlines"],
    ["/ideas/my-finance", "MyFinance: un panel de finanzas personales autoalojado"],
    ["/ideas/interactive-querying-kafka-streams", "Consultas interactivas de datos espaciotemporales con Kafka Streams"],
    ["/ideas/mocking-sensor-data-generator", "Generador de datos de sensores simulados"],
    ["/ideas/common-procedures-and-troubleshooting", "Procedimientos habituales y resolución de problemas"],
    ["/ideas/continuous-aggregation-kafka-streams", "Agregación continua en Kafka Streams"],
  ];
  for (const [path, heading] of pairs) {
    const spanish = `/es-co${path}`;
    const english = path || "/";
    await page.goto(base + spanish);
    assert.equal(await page.locator("html").getAttribute("lang"), "es-CO");
    assert.equal((await page.locator("h1").innerText()).replace(/\s+/g, " "), heading);
    assert.equal(await page.locator(".archive-language-nav").count(), 0);
    assert.equal(await page.locator(".header nav").getAttribute("aria-label"), "Navegación principal");
    assert.equal(await page.locator(".brand").getAttribute("href"), "/es-co");
    assert.equal(await page.locator('link[rel="canonical"]').getAttribute("href"), `https://leandro.ordonez.tech${spanish}`);
    assert.equal(await page.locator('link[hreflang="en"]').getAttribute("href"), `https://leandro.ordonez.tech${english === "/" ? "" : english}`);
    assert.equal(await page.locator('meta[property="og:locale"]').getAttribute("content"), "es_CO");
    assert.equal(await page.locator(".footer").getByRole("link", { name: "English", exact: true }).getAttribute("href"), english);
    const englishLinks = await page.locator('.header a[href^="/"], main a[href^="/"]').evaluateAll((links) => links.map((link) => link.getAttribute("href")).filter((href) => !href.startsWith("/es-co") && !href.startsWith("/archive-assets/") && !href.startsWith("/plotlines-launch.") && href !== "/myfinance-launch-desktop.mp4"));
    assert.deepEqual(englishLinks, [], spanish);
    await page.goto(base + english);
    assert.equal(await page.locator(".footer").getByRole("link", { name: "Español", exact: true }).getAttribute("href"), spanish);
  }
  await page.goto(base + "/es-co/work/myfinance");
  await page.getByRole("link", { name: "English", exact: true }).click();
  await page.waitForURL(base + "/work/myfinance");
  assert.equal(await page.locator("html").getAttribute("lang"), "en");
  await page.getByRole("link", { name: "Español", exact: true }).click();
  await page.waitForURL(base + "/es-co/work/myfinance");
  assert.equal(await page.locator("html").getAttribute("lang"), "es-CO");
  await page.getByRole("link", { name: "Leer el artículo original completo de MyFinance" }).click();
  await page.waitForURL(base + "/es-co/ideas/my-finance");
  assert.match(await page.locator(".archive-prose").innerText(), /Quería una herramienta de finanzas personales/);
  await page.close();
});

test("Spanish navigation, project flow and signature stay in the selected language", async () => {
  const page = await browser.newPage({ reducedMotion: "reduce" });
  await page.goto(base + "/es-co");
  await page.keyboard.press("Tab");
  assert.equal(await page.evaluate(() => document.activeElement.textContent), "Saltar al contenido");
  await page.getByRole("button", { name: "Ordenar", exact: true }).click();
  assert.equal(await page.getByRole("button", { name: "Dispersar", exact: true }).isVisible(), true);
  await page.getByRole("link", { name: "Sobre mí", exact: true }).click();
  await page.waitForURL(base + "/es-co/about");
  assert.equal(await page.getByRole("link", { name: "Sobre mí", exact: true }).getAttribute("aria-current"), "page");
  await page.getByRole("link", { name: "Proyectos", exact: true }).click();
  await page.waitForURL(base + "/es-co#work");
  assert.ok(await page.locator("#curtain").evaluate((el) => getComputedStyle(el).visibility === "hidden"));
  await page.locator('a.project-link[href="/es-co/work/myfinance"]').click();
  await page.waitForURL(base + "/es-co/work/myfinance");
  assert.equal(await page.getByRole("link", { name: "Ver el código fuente", exact: true }).getAttribute("href"), "https://github.com/LeandroOrdonez/myfinance");
  await page.locator(".next-project").click();
  await page.waitForURL(base + "/es-co/work/plotlines");
  assert.equal(await page.getByRole("link", { name: "Visitar plotlines.art", exact: true }).getAttribute("href"), "https://plotlines.art");
  await page.locator(".next-project").click();
  await page.waitForURL(base + "/es-co/work/explora");
  await page.close();
});

test("Spanish archives preserve code samples, image assets and reference links", async () => {
  const page = await browser.newPage();
  for (const key of Object.keys(archive).filter((key) => !key.startsWith("es-co"))) {
    await page.goto(`${base}/${key}`);
    const code = await page.locator("pre").allTextContents();
    const images = await page.locator(".archive-prose img").evaluateAll((images) => images.map((img) => img.getAttribute("src")));
    const references = await page.locator('.archive-prose a[href^="http"]').evaluateAll((links) => links.map((a) => a.getAttribute("href")).sort());
    await page.goto(`${base}/es-co/${key}`);
    assert.deepEqual(await page.locator("pre").allTextContents(), code, key);
    assert.deepEqual(await page.locator(".archive-prose img").evaluateAll((images) => images.map((img) => img.getAttribute("src"))), images, key);
    assert.deepEqual(await page.locator('.archive-prose a[href^="http"]').evaluateAll((links) => links.map((a) => a.getAttribute("href")).sort()), references, key);
  }
  await page.close();
});

test("project launch videos render in both languages with responsive dimensions", async () => {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  for (const [route, caption, mediaPath, poster, width] of [
    ["/work/plotlines", "Plotlines in action", "/plotlines-launch.mp4", "/plotlines-launch-poster.webp", "1080"],
    ["/es-co/work/plotlines", "Plotlines en acción", "/plotlines-launch.mp4", "/plotlines-launch-poster.webp", "1080"],
    ["/work/myfinance", "From scattered transactions to a clearer picture of your money", "/myfinance-launch-desktop.mp4", "/myfinance-launch-poster.webp", "1920"],
    ["/es-co/work/myfinance", "De transacciones dispersas a una visión clara de tu dinero", "/myfinance-launch-desktop.mp4", "/myfinance-launch-poster.webp", "1920"],
  ]) {
    assert.equal((await page.goto(base + route)).status(), 200);
    const video = page.locator(".work-demo video");
    assert.equal(await video.getAttribute("preload"), "none");
    assert.equal(await video.getAttribute("poster"), poster);
    assert.equal(await video.getAttribute("autoplay"), null);
    assert.equal(await video.evaluate((el) => el.controls), true);
    assert.equal(await video.locator("source").getAttribute("src"), mediaPath);
    assert.equal(await video.getAttribute("width"), width);
    assert.equal(await video.evaluate((el) => getComputedStyle(el).aspectRatio), `${width} / 1080`);
    assert.equal(await video.getAttribute("height"), "1080");
    assert.match(await page.locator(".work-demo figcaption").innerText(), new RegExp(caption));
    assert.equal(
      await video.evaluate((el) => el.getBoundingClientRect().width <= document.documentElement.clientWidth),
      true,
    );
    const posterResponse = await page.request.get(base + poster);
    assert.equal(posterResponse.status(), 200);
    const media = await page.goto(base + mediaPath);
    assert.equal(media.status(), 200);
    assert.equal(media.headers()["content-type"], "video/mp4");
  }
  assert.equal((await page.goto(base + "/work/explora")).status(), 200);
  assert.equal(await page.locator(".work-demo video").count(), 0);
  await page.close();
});

test("the original MyFinance write-up is linked from its project, not a scrapbook closing note", async () => {
  const page = await browser.newPage({ reducedMotion: "reduce" });
  await page.goto(base + "/work/myfinance");
  const link = page.getByRole("link", {
    name: "Read the full original MyFinance write-up",
    exact: true,
  });
  assert.equal(await link.getAttribute("href"), "/ideas/my-finance");
  await link.click();
  await page.waitForURL("**/ideas/my-finance");
  assert.match(await page.locator("h1").innerText(), /MyFinance/);
  await page.goto(base + "/ideas");
  assert.doesNotMatch(
    await page.locator("main").innerText(),
    /Original notes, preserved in full|alongside the new project overview/,
  );
  assert.equal(await page.locator(".archive-note").count(), 0);
  await page.goto(base + "/work/explora");
  assert.equal(await page.getByRole("link", {
    name: "Read the full original MyFinance write-up",
    exact: true,
  }).count(), 0);
  await page.close();
});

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
  const button = page.getByRole("button", { name: "Resolve" });
  const initial = await page.locator(".flux-canvas").evaluate((c) => c.toDataURL());
  await button.focus();
  await page.keyboard.press("Enter");
  assert.equal(await page.getByRole("button", { name: "Disperse" }).isVisible(), true);
  const resolved = await page
    .locator(".flux-canvas")
    .evaluate((c) => c.toDataURL());
  assert.notEqual(resolved, initial);
  await page.keyboard.press("Enter");
  assert.equal(await button.isVisible(), true);
  assert.notEqual(
    await page.locator(".flux-canvas").evaluate((c) => c.toDataURL()),
    resolved,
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
    await page.getByRole("button", { name: "Resolve" }).isVisible(),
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

test("Spanish content and navigation render without JavaScript and unknown routes stay 404", async () => {
  const page = await browser.newPage({ javaScriptEnabled: false });
  await page.goto(base + "/es-co");
  assert.equal(await page.locator("html").getAttribute("lang"), "es-CO");
  assert.match(await page.locator("h1").innerText(), /Haciendo que/);
  assert.equal(await page.locator(".skip-link").innerText(), "Saltar al contenido");
  await page.getByRole("link", { name: "Sobre mí", exact: true }).click();
  assert.match(await page.locator("h1").innerText(), /La curiosidad/);
  for (const path of ["/es-co/not-a-page", "/es-co/work/missing", "/es-co/ideas/missing", "/ideas/missing", "/work/missing"]) {
    assert.equal((await page.goto(base + path)).status(), 404, path);
  }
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
  const before = await page.locator(".flux-canvas").evaluate((c) => c.toDataURL());
  await page.waitForTimeout(300);
  assert.equal(
    await page.locator(".flux-canvas").evaluate((c) => c.toDataURL()),
    before,
  );
  await page.close();
});

test("compositions fit small phones, tablets and wide desktop screens", async () => {
  const page = await browser.newPage();
  for (const width of [320, 768, 1024, 1920]) {
    await page.setViewportSize({ width, height: 1000 });
    for (const route of ["/", "/about", "/work/myfinance", "/not-a-page", "/es-co", "/es-co/about", "/es-co/work/myfinance", "/es-co/phd", "/es-co/publications", "/es-co/ideas"]) {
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
