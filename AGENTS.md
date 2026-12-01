<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Project commands

Use the Node version in `.nvmrc` (24.22.1); the default system Node 18 cannot run this project. `npm run dev` starts development. `npm run build` creates the production build. `npm start -- -p 4400` serves it for QA. With that production server running, `npm test` runs the browser and accessibility regression suite. `npm run lint` checks source and scripts.

Core editorial content is in `src/data/site.ts`. `src/data/archive.json` preserves original English and Spanish pages. `scripts/import-content.mjs` is the repeatable pre-cutover migration tool; it sanitizes markup, localizes images and converts them to static WebP. Do not run it against the new deployment after the old site has been replaced. No production request depends on the original site.

Visual direction and QA decisions are in `DESIGN.md`. Use GSAP’s ticker for continuous motion, respect reduced motion, and do not invent credentials, clients or results. Preserve the real 404 behavior: both dynamic content routes use `dynamicParams = false` and static parameters. Cache Components is intentionally not enabled, since its streamed fallback returned HTTP 200 for unknown archived URLs.

