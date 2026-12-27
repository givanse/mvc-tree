# MVC Tree

General design of the application.

Encyclopedia content and SVG layout math live in `app/` and are imported by the Svelte app at the repo root.

## Layout

`app/lib/svg-layout` is framework-free. Path-factory and grid geometry must not be rewritten.

`app/jsons` holds JSON:API fixtures (patterns, technologies, headers, columns). The Svelte app hydrates them into plain objects and calls `computeNodeGeometry`.

## Svelte 5 app

* `src/lib/data.js` — fixture hydration
* `src/components/MvcTreeSvg.svelte` — SVG tree
* Article copy is rendered from Handlebars strings (`link-to-blank` → `<a target="_blank">`)
