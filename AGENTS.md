# AGENTS.md

Guidance for coding agents working in this repository.

## What this is

The landing page for [readyourcode.app](https://readyourcode.app), a desktop Git diff review app. It is a single-page TanStack Start (React 19) site served by Nitro, styled with Tailwind v4 plus a large hand-written `src/styles.css`, animated with `motion`. It embeds a prebuilt browser build of the desktop app as a live demo.

## Commands

Node 22.13+ and pnpm 10.6.3.

```sh
pnpm install --frozen-lockfile
pnpm dev          # http://localhost:3000
pnpm check        # Biome format + lint + import order (what CI runs)
pnpm typecheck    # tsc --noEmit
pnpm build        # vite build → .output/ (also regenerates src/routeTree.gen.ts)
pnpm start        # serve the built Nitro server
```

There are no tests. CI (`.github/workflows/railway.yml`) runs `check`, `typecheck` and `build` on every PR and push; pushes to `main` then deploy to Railway with `railway up`.

## Architecture

- **One route.** `src/routes/__root.tsx` holds the HTML shell and all SEO/OpenGraph meta; `src/routes/index.tsx` composes the whole page (header, hero, demo iframe, intro video, shortcuts, author, footer) from section components in `src/` (`Branches`, `Story`, `Modules` for Features/FAQ, `Download`).
- **`src/routeTree.gen.ts` is generated** by the TanStack router plugin. Don't edit it; it's excluded from Biome and read-only in VS Code.
- **Import alias:** `#/*` maps to `./src/*` (package.json `imports`).
- **Styling:** almost all styling is semantic class names in `src/styles.css` (excluded from Biome), not Tailwind utilities in JSX. Look there when changing a section's look.
- **Motion:** `src/usePageMotion.ts` runs entrance and scroll-reveal animations against CSS selectors inside the `<main>` scope. Changing class names or section structure in the page can silently break these selectors. Content is rendered visible server-side, so animations are progressive enhancement; reduced motion is respected both here and via `<MotionConfig reducedMotion="user">`.
- **Download dialog:** `src/Download.tsx` fetches the latest GitHub release of `readyourcode/readyourcode` client-side when the dialog opens and matches assets by platform (macOS Apple silicon DMG, Windows x64 EXE, Debian x64 DEB). Update its platform labels, source ZIP version and build prerequisites when the app's builds change.

## The embedded demo and synced assets

`public/demo/`, `public/readyourcode.zip`, `public/license.txt`, `public/notices.txt` and `public/icon.png` are **build output copied from the desktop app**, not hand-edited source. Biome ignores `public/demo`.

They are refreshed by `node scripts/sync-app.mjs`, which expects the desktop app checked out at `../readyourcode` with dependencies installed. The script:

1. Copies the app to a temp dir and patches `src/useReview.ts` so the browser build opens the sample workspace (it throws if the expected source string is no longer found — update the patch when the app changes).
2. Injects `scripts/demo-scroll-guard.js` into the demo's `<head>`; it overrides `scrollIntoView` inside the iframe so the embedded demo never scrolls the landing page.
3. Appends fake macOS window controls to the demo CSS, builds with `--base /demo/`, and copies the result to `public/demo/`.
4. Zips the original (unpatched) app source into `public/readyourcode.zip` and copies the license, third-party notices and icon.

To change demo behaviour, edit the patches in `sync-app.mjs` or the guard script and re-run the sync, rather than editing the minified files in `public/demo/`. Review the ZIP before publishing.

## Conventions

Biome: tabs, double quotes, recommended lint rules, organized imports. Run `pnpm check` before finishing.

## Git

Commits, pushes, pull requests, tags and any other git or GitHub output must carry no AI coding agent attribution. Don't add `Co-Authored-By` trailers for an agent, "Generated with …" lines, agent names or links in messages, PR descriptions or code comments, and don't change the git author or committer. Everything is authored as the repository owner.
