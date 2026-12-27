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

The live host is **https://mvc.givan.se** (Netlify site **mvc**). GitHub Actions does **not** deploy. Do **not** set `stop_builds`.

**Merging to `master` does not publish.** Squash-merge with `[skip netlify]` in the merge commit message unless that merge is itself the intentional ship (it is not). Ignore is a belt; `[skip netlify]` is the merge-commit policy.

**Deploy Previews are already off** (`skip_prs=true`). `[context.deploy-preview] ignore = "exit 0"` (and the same for branch deploys) is belt-and-suspenders if that toggle is later flipped. Auto git publishing stays on; ignore skips those production builds.

### How to ship (CLI only)

Intentional ship is **`netlify deploy --prod`** or a **build hook**. Not the dashboard.

One-time (login persists; link once per clone):

```bash
netlify login
netlify link --name mvc    # or: netlify link --id <site-id>
netlify status             # confirm mvc / mvc.givan.se
```

Primary path — local build, upload `dist` (ignore does not run):

```bash
npm run build
netlify deploy --prod --dir=dist
```

Alternative — build hook (official: ignore does **not** cancel a hook-triggered build). Create and trigger via CLI/API, not the dashboard:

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

### Ignore script (`ignore-build.sh`)

Ignore commands that reference a file must start with `./`. Ignore runs **from the repo root**. `./ignore-build.sh` is set on `[build]`.

- Deploy Preview / branch-deploy: skip.
- Hook (`INCOMING_HOOK_URL`): proceed (hooks also bypass ignore).
- Production git auto: always skip.
- Any other leftover auto context: `git diff` the app plus the sources it imports (`app/jsons`, `app/lib/svg-layout`, `app/templates`) and `netlify.toml`. Quiet → skip.

GitHub Actions (`.github/workflows/ci.yml`) still runs tests on push and pull request:

1. Node 22, `npm ci`
2. Playwright Chromium + `npm test` (this also builds `dist`)
3. Uploads the `site` artifact (`dist`)

CI does **not** deploy.
