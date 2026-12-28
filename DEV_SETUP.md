# Local setup (2026)

The published site is the **Svelte 5 app** at the repo root. Use this file for versions and commands.

## Static app

| Tool | Version |
| --- | --- |
| Node | 20 or 22 |
| npm | 10+ (bundled with those Nodes) |
| App | Svelte 5 |

```bash
npm install          # or: npm ci
npm run dev          # http://localhost:5173
```

```bash
npm run build
npm run preview      # http://localhost:4173
```

```bash
npx playwright install chromium   # first time, for viz tests
npm test                          # vitest + Playwright
```

No Bower, no env vars. Overlay filters use `classList` on SVG groups (no jQuery). Clicking a tree node sets `location.hash` to the article’s DOM id (`#tmve`).

Article copy is still the Handlebars files under `app/templates/{dpatterns,technologies}`. The Svelte shell ports `{{link-to-blank}}` to `<a target="_blank">`. Layout math is imported from `app/lib/svg-layout` (path-factory, coordinates, grid-node, lines, environment).

Universal Analytics (`UA-47511141-2`) is not included in the static shell. Do not add GA4 unless asked.

## Deploy

The live host is **https://mvc.givan.se** (Netlify site **mvc**). A push to `master` builds and publishes. GitHub Actions does **not** deploy. Do **not** set `stop_builds`.

**Deploy Previews are already off** (`skip_prs=true`). Auto git publishing stays on.

### How to ship

Primary path: push to `master`. Netlify runs the `[build]` command in `netlify.toml` and publishes `dist`.

Manual alternative — local build, then CLI upload:

One-time (login persists; link once per clone):

```bash
netlify login
netlify link --name mvc    # or: netlify link --id <site-id>
netlify status             # confirm mvc / mvc.givan.se
```

```bash
npm run build
netlify deploy --prod --dir=dist
```

Build hook alternative. Create and trigger via CLI/API:

```bash
netlify api listSiteBuildHooks --data '{"site_id":"<SITE_ID>"}'
netlify api createSiteBuildHook --data '{"site_id":"<SITE_ID>","body":{"title":"intentional ship","branch":"master"}}'
curl -X POST -d '{}' 'https://api.netlify.com/build_hooks/<HOOK_ID>'
```

`<SITE_ID>` comes from `netlify status` after `netlify link`. Do not add a `workflow_dispatch` that needs a new secret. Optional later: store `NETLIFY_BUILD_HOOK` and POST that URL from Actions.

### Build settings (`netlify.toml`)

**`netlify.toml` is the source of truth** for remote (git/hook) builds:

1. Command `npm ci && npm run build` (or `npm run build` if install is separate)
2. Publish `dist`
3. `NODE_VERSION` 24

If Site UI Build settings are filled, they override this file. Match them via `netlify api getSite` / `updateSite` if a hook build still uses a previous app directory. The primary CLI upload path does not use those fields.

No extra Netlify secrets are required for a static build. Do not add a GitHub Pages CNAME or publish via `gh-pages`.

GitHub Actions (`.github/workflows/ci.yml`) still runs tests on push and pull request:

1. Node 22, `npm ci`
2. Playwright Chromium + `npm test` (this also builds `dist`)
3. Uploads the `site` artifact (`dist`)

CI does **not** deploy.
