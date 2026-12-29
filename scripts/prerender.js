import { existsSync } from 'node:fs';
import { mkdir, readFile, rename, rm, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { build } from 'vite';

var root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
var distDir = resolve(root, 'dist');
var ssrDir = resolve(root, 'tmp', 'ssr');
var ssrEntry = resolve(root, 'scripts', 'ssr-entry.js');
var emptyApp = '<div id="app"></div>';

var pages = [
  { htmlFile: 'index.html', component: 'App', needles: ['mvc_tree', 'Reenskaug', 'How MVC and related UI patterns evolved since 1979', 'Browse all 45 entries', 'SwiftUI', 'End of MVC Family Tree', 'Skip to entries', 'Evolved into', 'Search entries', 'Show full tree', 'Timeline'] },
  { htmlFile: 'about/index.html', component: 'About', needles: ['Built by', 'opens in new tab', 'End of MVC Family Tree'] }
];

async function writeHtml(htmlFile, html) {
  var outPath = join(distDir, htmlFile);
  await mkdir(dirname(outPath), { recursive: true });
  var tmpPath = outPath + '.tmp';
  await writeFile(tmpPath, html, 'utf8');
  await rename(tmpPath, outPath);
}

function injectBody(shell, htmlFile, body) {
  if (shell.indexOf(emptyApp) === -1) {
    throw new Error('Prerender needs an empty ' + emptyApp + ' in dist/' + htmlFile);
  }
  return shell.replace(emptyApp, '<div id="app">' + body + '</div>');
}

function assertNeedles(htmlFile, html, needles) {
  for (var i = 0; i < needles.length; i++) {
    if (html.indexOf(needles[i]) === -1) {
      throw new Error('Prerendered ' + htmlFile + ' is missing ' + needles[i]);
    }
  }
}

async function buildSsrBundle() {
  await rm(ssrDir, { recursive: true, force: true });
  await mkdir(ssrDir, { recursive: true });
  await build({
    configFile: resolve(root, 'vite.config.js'),
    publicDir: false,
    build: {
      ssr: ssrEntry,
      outDir: ssrDir,
      emptyOutDir: true,
      copyPublicDir: false,
      rollupOptions: {
        input: ssrEntry,
        output: {
          entryFileNames: 'ssr-entry.js',
          format: 'es'
        }
      }
    },
    ssr: {
      noExternal: true
    }
  });
}

async function main() {
  if (!existsSync(join(distDir, 'index.html')) || !existsSync(join(distDir, 'about', 'index.html'))) {
    throw new Error('Prerender needs dist/index.html and dist/about/index.html from vite build');
  }

  if (!existsSync(join(distDir, '404.html'))) {
    throw new Error('Build needs dist/404.html from vite');
  }

  var notFoundHtml = await readFile(join(distDir, '404.html'), 'utf8');
  if (notFoundHtml.indexOf('Go to MVC Family Tree') === -1) {
    throw new Error('dist/404.html is missing the Go to MVC Family Tree link');
  }

  try {
    await buildSsrBundle();

    var bundlePath = join(ssrDir, 'ssr-entry.js');
    if (!existsSync(bundlePath)) {
      throw new Error('SSR bundle missing at ' + bundlePath);
    }

    var ssr = await import(pathToFileURL(bundlePath).href);
    if (typeof ssr.render !== 'function' || !ssr.App || !ssr.About) {
      throw new Error('SSR bundle must export App, About, and render');
    }

    for (var i = 0; i < pages.length; i++) {
      var page = pages[i];
      var component = ssr[page.component];
      if (!component) {
        throw new Error('SSR bundle is missing component ' + page.component);
      }

      var rendered = ssr.render(component);
      var htmlPath = join(distDir, page.htmlFile);
      var shell = await readFile(htmlPath, 'utf8');
      var html = injectBody(shell, page.htmlFile, rendered.body);
      assertNeedles(page.htmlFile, html, page.needles);
      await writeHtml(page.htmlFile, html);
    }
  } finally {
    await rm(ssrDir, { recursive: true, force: true });
  }
}

main().catch(function(err) {
  console.error(err);
  process.exit(1);
});
