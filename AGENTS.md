<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Project commands

Use the Node version in `.nvmrc` (24.22.1); the default system Node 18 cannot run this project. `npm run dev` starts development. `npm run build` creates the production build. `npm start -- -p 4400` serves it for QA. With that production server running, `npm test` runs the browser and accessibility regression suite. If Playwright reports a missing browser executable, run `npx playwright install chromium` before testing. `npm run lint` checks source and scripts.

Core editorial content is in `src/data/site.ts`. `src/data/archive.json` preserves original English and Spanish pages. `scripts/import-content.mjs` is the repeatable pre-cutover migration tool; it sanitizes markup, localizes images and converts them to static WebP. Do not run it against the new deployment after the old site has been replaced. No production request depends on the original site.

The original Google Analytics property is `G-7HZJ3L2M6V`; its scripts live in the shared `SiteLayout` for both languages. `next.config.ts` permanently redirects only the known Hugo tag/category listing paths to each language's scrapbook; do not replace these with a catch-all that masks unknown URLs.

Visual direction and QA decisions are in `DESIGN.md`. Use GSAP’s ticker for continuous motion, respect reduced motion, and do not invent credentials, clients or results. Preserve the real 404 behavior: both dynamic content routes use `dynamicParams = false` and static parameters. Cache Components is intentionally not enabled, since its streamed fallback returned HTTP 200 for unknown archived URLs.

English routes live in `src/app/(en)` and Spanish routes under `/es-co` use `src/app/es-co/[[...path]]`, also with `dynamicParams = false`. Shared page compositions are in `src/components/pages`; translate them rather than forking layouts. `src/data/site-es.ts` holds Spanish editorial content; `src/data/archive-es.ts` and its companion files translate the five long-form notes while reusing original images, reference links and code samples. Keep `archive.json` unchanged as the original source archive. Both languages use their own root layout for server-rendered `html lang`; language switches intentionally cross root layouts and bypass the transition curtain. `src/lib/i18n.ts` owns locale paths and reciprocal metadata. The sitemap includes both languages. The global 404 uses Next.js `experimental.globalNotFound` because the app has multiple root layouts; preserve its genuine 404 status.

