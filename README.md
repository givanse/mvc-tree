# MVC Tree

[![CI](https://github.com/givanse/mvc-tree/actions/workflows/ci.yml/badge.svg)](https://github.com/givanse/mvc-tree/actions/workflows/ci.yml)

[mvc.givan.se](http://mvc.givan.se/)

A chronological visualization of the family of MVC patterns.

The **site** is a Svelte 5 app at the repo root. Encyclopedia content and SVG layout math stay in `app/` and are imported as the source of truth:

* `app/jsons` — JSON:API fixtures (patterns, technologies, headers, columns)
* `app/templates/dpatterns` and `app/templates/technologies` — article copy
* `app/lib/svg-layout` — path-factory and grid geometry (do not rewrite the path algorithm)

## Prerequisites

* [Git](http://git-scm.com/)
* [Node.js](http://nodejs.org/) 20 or 22 (with npm).

## Development

```
git clone <repository-url>
cd mvc-tree
npm install
npm run dev
```

Visit [http://localhost:5173](http://localhost:5173).

Production-mode preview (what CI tests and Netlify serve):

```
npm run build
npm run preview
```

Visit [http://localhost:4173](http://localhost:4173).

### Tests

* `npm test` — Vitest path snapshots + Playwright viz CI
* `npm run test:unit` — path `d` snapshots and Handlebars port
* `npm run test:e2e` — Playwright (builds and serves `dist`)

## Deploy

The live site is [https://mvc.givan.se](https://mvc.givan.se) on **Netlify** (site **mvc**). A push to `master` builds and publishes. CI does not deploy.

Deploy Previews are already off (`skip_prs=true`). **Do not set `stop_builds`.**

Manual ship: after `npm run build`, `netlify deploy --prod --dir=dist` (`netlify login` once, `netlify link --name mvc`). Alternative: a **build hook**. Commands: [DEV_SETUP.md](DEV_SETUP.md#deploy).

**[`netlify.toml`](netlify.toml) is the source of truth** for remote builds: command `npm ci && npm run build` (or `npm run build` if install is separate), publish `dist`, `NODE_VERSION` 24.

GitHub Actions still runs tests and may upload a `site` artifact; it does not publish.

See [DEV_SETUP.md](DEV_SETUP.md) for the Node versions and CI details.
