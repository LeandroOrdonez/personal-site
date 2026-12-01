---
name: add-content
description: Add new content to this personal website — a work project page (/work/<slug>), a scrapbook note (/ideas/<slug>), a publication entry, or updates to site copy. Use when the user asks to add, publish, or update content on the site.
---

# Add content to leandro.ordonez.tech

All editorial content lives in `src/data/site.ts` and `src/data/archive.json`. Routes, metadata, sitemap and tests pick new entries up automatically — do not create new page files for content.

## Editorial rules (non-negotiable)

- Never invent credentials, clients, employers, metrics, results or links. Only write what the user provided or what already exists in `src/data/` or `DESIGN.md`. If facts are missing, ask.
- Voice: first person, plain declarative sentences, no hype. Read existing entries in `site.ts` and match their register. See `DESIGN.md` for direction.
- English first. The `es-co/*` keys in `archive.json` are a preserved Spanish archive — do not add new content there unless explicitly asked.
- Both dynamic routes use `dynamicParams = false`: a slug missing from the data files must 404. Never loosen this to make a page resolve.

## Content types

### 1. Work project → `/work/<slug>`

Add an entry to `projects` in `src/data/site.ts` (order = display order on the homepage and the "Next project" cycle):

```ts
{
  slug: "my-project",          // kebab-case, becomes /work/my-project
  title: "My Project",
  category: "Personal project · Full-stack engineering",
  year: "2026",
  artwork: "finance",          // see Artwork below
  summary: "One-line hook shown under the title.",
  description: "One sentence for metadata and cards.",
  stack: ["Python", "FastAPI"],
  link: "https://github.com/LeandroOrdonez/my-project",
  linkLabel: "View the source",
  sections: [
    { title: "Section heading", text: "A short paragraph." },
  ],
}
```

**Artwork:** `artwork` is a key into `src/components/Artwork.tsx`. Only `"explora"` (default/fallback) and `"finance"` exist. For a new project either reuse a fitting existing kind, or add a new `kind` branch in `Artwork.tsx` plus its CSS — follow the existing composition (`.art-top`, `.art-bottom`, `role="img"` with `aria-label`) and the palette in `DESIGN.md`. A kind with no branch silently renders the EXPLORA artwork, so always check.

### 2. Scrapbook note → `/ideas/<slug>`

Two edits:

1. Add an entry to `notes` in `src/data/site.ts`, newest first (`notes[0]` is featured on the homepage):

```ts
{
  title: "Note title",
  date: "December 1, 2026",    // "Month D, YYYY"
  href: "/ideas/my-note/",     // trailing slash matches existing entries
  tag: "Data engineering",     // short topic label
}
```

2. Add the body to `src/data/archive.json` under key `ideas/my-note`:

```json
"ideas/my-note": {
  "title": "Note title",
  "description": "Plain-text summary, ~160 chars, used as meta description.",
  "html": "<div><p>...</p><h2 id=\"section\">Section\n</h2><p>...</p></div>"
}
```

HTML conventions (match existing entries): wrap in `<div>`; `<h2 id="slug">Title\n</h2>` for sections; figures as `<figure><img src="/archive-assets/<16-hex>.webp" width height alt loading="lazy" decoding="async"><figcaption><p>Caption</p></figcaption></figure>`; code in `<pre tabindex="0" role="region" aria-label="Code listing"><code>`; only inline `<a>`, `<em>`, `<strong>`, `<code>`, `<ul>/<ol>/<li>`, `<blockquote>` — the content is injected via `dangerouslySetInnerHTML`, so no scripts, iframes or event handlers.

Images: put WebP files in `public/archive-assets/` named `<16 hex chars>.webp` (existing convention derives the name from a sha256 of the source URL). Reference as `/archive-assets/<name>.webp` with explicit `width`/`height`.

Optional: to show a shorter browser-tab title, add a `"my-note": "Short title"` entry to the `titles` map in `src/app/[...archive]/page.tsx`.

### 3. Publication → `/publications` + homepage index

Add to `publications` in `src/data/site.ts`, sorted newest first (first 3 also render on the homepage):

```ts
{
  year: "2026",
  title: "Paper title",
  journal: "Venue or journal name",
  href: "https://doi.org/...",   // real link only
}
```

### 4. Site copy / bio

Edit the `site` object in `src/data/site.ts`. Role, employer and location appear in biographies, JSON-LD and meta descriptions on `/`, `/about` and `/es-co/about` — the test "the current role is consistent across biographies and search metadata" asserts they stay in sync, so update all three places (including the `es-co/about` HTML in `archive.json`) when these change.

## Verification

Use the Node version in `.nvmrc` (24.x; system Node 18 fails).

```bash
npm run lint
npm run build
npm start -- -p 4400   # in a background shell
npm test               # Playwright + axe suite, needs the server above
```

Notes on tests: archive routes are enumerated from `archive.json` automatically, but `/work/*` routes are hardcoded in `tests/site.test.mjs` — add the new project route there to keep coverage. Kill any existing server on port 4400 before starting a new one.
