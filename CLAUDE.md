# CLAUDE.md — axoneo.dev (organization site)

## Project
Public site + one-page overview for **Axoneo**, a small developer group.
Served at `axoneo.dev`. Sibling project of `../zinukim` (zinu.kim); this
folder is independent and self-contained.

- Domains: `axoneo.dev`, `axoneo.net` (both on the owner's Cloudflare account)
- Stack: **Astro** (static) + **Cloudflare** (GitHub auto-deploy). No backend.
- GitHub org: `github.com/Axoneo` (owner: soysaucecrab, full access incl. private repos)

## Non-negotiable: public information only
The Axoneo org also has private repos. This repo is public, so never name
them here either. **Do NOT put any non-public repo's content on the site or
CV (or in this file)** — not the product name, description, stack,
or team. Only these PUBLIC repos may appear:
- `snowflake-id-rs` — Rust (public)
- `snowflake-id-node` — Node.js/TypeScript, on npm (public)
- `snowflake-id-go` — Go (public)
If the owner later makes a repo public, it can be added then. When unsure
whether something is public, ask — never guess.

## Design direction
Mirror the zinu.kim design system exactly (one family, two sites):
- Palette: porcelain ground `#F5F5F2`, ink `#1A1B1D`, one green accent
  `#1A7F37` (dark mode `#3FB950`) — taken from the Axoneo logo, so this is
  the one deliberate difference from zinu.kim. Light + dark via
  `prefers-color-scheme`.
- Type: Newsreader (name/display) + Inter + Noto Sans KR (body). Line < 80ch.
- Layout: single column, max-width 720px, "spec-sheet" sections — a label in
  the left margin, a thin rule and air between each. No masonry, no galleries.
- Motion: one orchestrated rise on load only. No per-card hover-everywhere.
- Logo: from the owner's Figma file "AXONEO Logo — Drafts v0.1" (picks:
  `pick/avatar/light`, `pick/github/dome/light`, exported as SVG to
  `public/logo/`). Hero = DOME wordmark inlined (decorative; ink = `--fg`,
  leaf = `--accent`), then `<h1>Axoneo</h1>` in Newsreader, then the
  description — no border/tile; footer =
  small AXO/NEO avatar glyphs; favicon = avatar with its own light/dark
  colours; `public/og.png` = DOME wordmark on porcelain.

## Structure
```
axoneo/
├── src/pages/index.astro   single standalone page (inline <style>)
├── public/favicon.svg      AXO/NEO avatar (light/dark aware)
├── public/logo/            Figma SVG exports (avatar, DOME wordmark)
├── public/og.png           1200×630 social preview (DOME wordmark)
├── public/cv.pdf           copy of cv/cv.pdf, served at axoneo.dev/cv.pdf
├── cv/cv.tex               LaTeX one-pager (org overview), same style as CV
├── cv/logo.pdf             avatar glyphs for the CV header (from public/logo)
├── cv/cv.pdf, cv/cv.png    compiled PDF + trimmed PNG preview
├── astro.config.mjs        site: https://axoneo.dev
└── wrangler.jsonc          name: "axoneo", assets ./dist
```

## Build pipeline
```bash
# CV (one-pager):
cd cv && pdflatex -interaction=nonstopmode cv.tex && cd ..
cp cv/cv.pdf public/cv.pdf
# preview PNG (trim white margins to content):
qlmanage -t -s 1800 -o /tmp cv/cv.pdf   # -> /tmp/cv.pdf.png
#   then PIL ImageChops bbox + 18px pad -> cv/cv.png
# site:
npm install && npm run build            # -> dist/
```

## Deploy (owner action required for Cloudflare)
1. GitHub repo: `Axoneo/Axoneo` (public), deploy branch `main`.
2. Connect it in the Cloudflare dashboard (Workers/Pages, GitHub integration),
   build command `npm run build`, output `dist`. Worker name: `axoneo`.
3. Custom domains `axoneo.dev` + `axoneo.net` are declared in `wrangler.jsonc`
   `routes` (custom_domain) and get bound on each deploy.
Claude has no Cloudflare credentials — do steps 2–3 in the dashboard.
Never commit secrets, API tokens, or the Cloudflare account ID.

## Git
- Work directly on `main` and push it (owner's call, 2026-12-06) — a push
  to `main` deploys to axoneo.dev + axoneo.net, so build clean first.

## Language
- Code, comments, commit messages, filenames: **English**.
- README and conversation with the owner: **Korean**.

## Status (as of 2026-12-06)
- DONE: site (`src/pages/index.astro`) + CV (`cv/cv.tex`) drafted, public-only,
  built clean. snowflake-id ×3 listed. Pushed to `Axoneo/Axoneo` (main).
- DONE: Cloudflare Workers Builds (account "Axoneo") deploys `main` on push to
  axoneo.dev + axoneo.net; other branches get preview builds. If pushes stop
  triggering builds, check the GitHub app's repo access + the dashboard's
  "disconnected from your Git account" banner.
- DONE: logo (Figma) on site + CV, accent switched to logo green.
- DONE: `Axoneo/.github` profile README replaced with the CV preview
  (image from this repo's `cv/cv.png`, links to axoneo.dev/cv.pdf).
- PENDING / ask the owner:
  - Team/members section — empty (not public on GitHub). Add names/roles if wanted.
