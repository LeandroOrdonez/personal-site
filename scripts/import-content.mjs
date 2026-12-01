import { chromium } from "playwright";
import { mkdir, writeFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import path from "node:path";
import sharp from "sharp";

const origin = "https://leandro.ordonez.tech";
const slugs = [
  "my-finance",
  "interactive-querying-kafka-streams",
  "mocking-sensor-data-generator",
  "common-procedures-and-troubleshooting",
  "continuous-aggregation-kafka-streams",
];
const routes = [
  ...slugs.map((s) => `/ideas/${s}/`),
  "/es-co/",
  "/es-co/about/",
  "/es-co/publications/",
  "/es-co/phd/",
  "/es-co/ideas/",
  ...slugs.map((s) => `/es-co/ideas/${s}/`),
];
const browser = await chromium.launch();
const page = await browser.newPage();
await page.route("**/*", (route) => route.abort());
const records = {};
const assets = new Map();
await mkdir("public/archive-assets", { recursive: true });

try {
  for (const route of routes) {
    const response = await fetch(origin + route);
    if (!response.ok)
      throw new Error(`Cannot import ${route}: ${response.status}`);
    await page.setContent(await response.text());
    const record = await page.evaluate(
      ({ origin, route }) => {
        const root = document.querySelector(
          ".post-content, .content article, .about, .container.list",
        );
        if (!root) throw new Error(`Missing article content at ${route}`);
        const title =
          document.querySelector("h1")?.textContent?.trim() ||
          "Leandro Ordóñez Ante";
        root
          .querySelectorAll("header, footer, .heading-link")
          .forEach((el) => el.remove());
        root.querySelectorAll("h1").forEach((el) => el.remove());
        if (!root.querySelector("h2"))
          root.querySelectorAll("h3, h4").forEach((el) => {
            const heading = document.createElement(
              el.tagName === "H3" ? "h2" : "h3",
            );
            heading.innerHTML = el.innerHTML;
            if (el.id) heading.id = el.id;
            el.replaceWith(heading);
          });
        const permitted = new Set([
          "P",
          "A",
          "H2",
          "H3",
          "H4",
          "UL",
          "OL",
          "LI",
          "PRE",
          "CODE",
          "BLOCKQUOTE",
          "STRONG",
          "EM",
          "B",
          "I",
          "FIGURE",
          "FIGCAPTION",
          "IMG",
          "BR",
          "HR",
          "TABLE",
          "THEAD",
          "TBODY",
          "TR",
          "TH",
          "TD",
          "SUP",
          "SUB",
          "SPAN",
          "DIV",
        ]);
        const clean = (node) => {
          if (node.nodeType === Node.TEXT_NODE)
            return document.createTextNode(
              node.textContent.replace(/[—–]/g, ","),
            );
          if (!(node instanceof Element)) return document.createTextNode("");
          if (
            node.tagName === "SCRIPT" &&
            node.getAttribute("src")?.startsWith("https://gist.github.com/")
          ) {
            const link = document.createElement("a");
            link.href = node.getAttribute("src").replace(/\.js(?:\?.*)?$/, "");
            link.textContent =
              "View the accompanying source code on GitHub Gist";
            const paragraph = document.createElement("p");
            paragraph.append(link);
            return paragraph;
          }
          if (
            [
              "SCRIPT",
              "STYLE",
              "IFRAME",
              "FORM",
              "SVG",
              "BUTTON",
              "INPUT",
            ].includes(node.tagName)
          )
            return document.createTextNode("");
          const el = document.createElement(
            permitted.has(node.tagName) ? node.tagName.toLowerCase() : "div",
          );
          for (const attr of [
            "href",
            "src",
            "id",
            "title",
            "alt",
            "width",
            "height",
            "colspan",
            "rowspan",
          ]) {
            let value = node.getAttribute(attr);
            if (!value) continue;
            if (attr === "href" || attr === "src") {
              const url = new URL(value, origin + route);
              if (!["https:", "http:", "mailto:"].includes(url.protocol))
                continue;
              value =
                url.origin === origin
                  ? url.pathname + url.search + url.hash
                  : url.href;
              if (value.startsWith("/phd/dissertation"))
                value =
                  "https://cloud.ilabt.imec.be/index.php/s/83jpXHMdsQ4Cem9";
            }
            if (
              ["width", "height", "colspan", "rowspan"].includes(attr) &&
              !/^\d+$/.test(value)
            )
              continue;
            el.setAttribute(attr, value);
          }
          if (el.tagName === "PRE") {
            el.setAttribute("tabindex", "0");
            el.setAttribute("role", "region");
            el.setAttribute("aria-label", "Code listing");
          }
          if (el.tagName === "IMG") {
            el.setAttribute("loading", "lazy");
            el.setAttribute("decoding", "async");
            if (!el.hasAttribute("alt")) el.setAttribute("alt", "");
          }
          node.childNodes.forEach((child) => el.append(clean(child)));
          return el;
        };
        const wrapper = document.createElement("div");
        root.childNodes.forEach((child) => wrapper.append(clean(child)));
        wrapper.querySelectorAll("a").forEach((link, index) => {
          if (!link.textContent.trim() && !link.querySelector("img"))
            link.textContent = new URL(link.href).hostname.replace("www.", "");
          if (
            link.textContent ===
            "View the accompanying source code on GitHub Gist"
          )
            link.textContent = `Source listing ${index + 1} on GitHub Gist`;
        });
        const description =
          [...root.querySelectorAll("p")]
            .map((p) => p.textContent.trim())
            .find((text) => text.length > 70) ||
          "Leandro Ordóñez Ante, ingeniero de datos y doctor en Ingeniería de Ciencias de la Computación. Investigación, publicaciones y notas de trabajo.";
        return {
          title,
          html: wrapper.innerHTML,
          description: description.slice(0, 155),
          images: [...wrapper.querySelectorAll("img")].map((img) =>
            img.getAttribute("src"),
          ),
        };
      },
      { origin, route },
    );
    for (const src of record.images) {
      if (!src || assets.has(src)) continue;
      const url = new URL(src, origin);
      if (![origin, "https://imgs.xkcd.com"].includes(url.origin)) continue;
      const image = await fetch(url);
      if (!image.ok) throw new Error(`Missing archive image: ${url}`);
      const ext = path.extname(url.pathname).toLowerCase();
      if (![".png", ".jpg", ".jpeg", ".gif", ".webp", ".svg"].includes(ext))
        throw new Error(`Unsupported image format: ${ext}`);
      const target = `/archive-assets/${createHash("sha256").update(src).digest("hex").slice(0, 16)}.webp`;
      await sharp(Buffer.from(await image.arrayBuffer()))
        .resize({ width: 1400, withoutEnlargement: true })
        .webp({ quality: 85 })
        .toFile(`public${target}`);
      assets.set(src, target);
    }
    let html = record.html;
    for (const [src, target] of assets) {
      const info = await sharp(`public${target}`).metadata();
      html = html.replaceAll(
        `src="${src}"`,
        `src="${target}" width="${info.width}" height="${info.height}"`,
      );
    }
    records[route.replace(/^\//, "").replace(/\/$/, "")] = {
      title: record.title,
      description: record.description,
      html,
    };
    console.log(`Imported ${route}`);
  }
  await writeFile(
    "src/data/archive.json",
    JSON.stringify(records, null, 2) + "\n",
  );
  console.log(
    `Preserved ${Object.keys(records).length} pages and ${assets.size} assets.`,
  );
} finally {
  await browser.close();
}
