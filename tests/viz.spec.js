import { expect, test } from '@playwright/test';

var PATTERN_GROUP_IDS = [
  'tmve',
  'mvc79',
  'mvc-burbeck',
  'pac',
  'mvc-kp',
  'am',
  'document-view',
  'observer',
  'data_binding',
  'mvp',
  'model2',
  'hmvc',
  'mva',
  'mvc-2003',
  'pm',
  'mvvm',
  'mvw',
  'flux'
];

var TMVE_CHILD_PATH = 'M91 156 v8 h-4 l4 8 l4 -8 h-4';

test('svg tree, pattern groups, and year lines', async function({ page }) {
  await page.goto('/');

  var tree = page.locator('#mvc_tree');
  await expect(tree).toHaveCount(1);
  expect(await tree.evaluate(function(el) {
    return el.tagName.toLowerCase();
  })).toBe('svg');

  expect(PATTERN_GROUP_IDS.length).toBe(18);

  for (var i = 0; i < PATTERN_GROUP_IDS.length; i++) {
    var id = PATTERN_GROUP_IDS[i];
    await expect(page.locator('.g_' + id), 'pattern group .g_' + id).toHaveCount(1);
  }

  await expect(page.locator('.g_qt'), 'tech node .g_qt').toHaveCount(1);
  await expect(page.locator('.g_react'), 'tech node .g_react').toHaveCount(1);
  await expect(page.locator('.g_ember-2'), 'tech node .g_ember-2').toHaveCount(1);
  await expect(page.locator('.g_umg'), 'tech node .g_umg').toHaveCount(1);
  await expect(page.locator('.g_ui-toolkit'), 'tech node .g_ui-toolkit').toHaveCount(1);
  await expect(page.locator('.g_uikit'), 'tech node .g_uikit').toHaveCount(1);
  await expect(page.locator('.g_swiftui'), 'tech node .g_swiftui').toHaveCount(1);
  await expect(page.locator('#qt .panel-title')).toContainText('2005 Qt 4');
  await expect(page.locator('#react .panel-title')).toContainText('2013 React');
  await expect(page.locator('#ember-2 .panel-title')).toContainText('2015 Ember 2.0');
  await expect(page.locator('#umg .panel-title')).toContainText('2014 UMG');
  await expect(page.locator('#ui-toolkit .panel-title')).toContainText('2024 UI Toolkit');
  await expect(page.locator('#uikit .panel-title')).toContainText('2008 UIKit');
  await expect(page.locator('#swiftui .panel-title')).toContainText('2019 SwiftUI');

  await expect(page.locator('.year_line_txt').filter({ hasText: '1980' })).toHaveCount(1);
  await expect(page.locator('.year_line_txt').filter({ hasText: '1990' })).toHaveCount(1);
  await expect(page.locator('.year_line_txt').filter({ hasText: '2000' })).toHaveCount(1);
  await expect(page.locator('.year_line_txt').filter({ hasText: '2010' })).toHaveCount(1);
  await expect(page.locator('.year_line_txt').filter({ hasText: '2020' })).toHaveCount(1);
});

test('click React and Ember 2.0 opens their encyclopedia panels', async function({ page }) {
  await page.goto('/');

  await page.locator('svg .g_react').click();
  await expect(page).toHaveURL(/#react/);
  await expect(page.locator('#react')).toBeVisible();
  await expect(page.locator('#react [itemprop="text"]')).toContainText('Facebook');

  await page.locator('svg .g_ember-2').click();
  await expect(page).toHaveURL(/#ember-2/);
  await expect(page.locator('#ember-2')).toBeVisible();
  await expect(page.locator('#ember-2 [itemprop="text"]')).toContainText('Road to Ember 2.0 RFC');

  await page.locator('svg .g_umg').click();
  await expect(page).toHaveURL(/#umg/);
  await expect(page.locator('#umg')).toBeVisible();
  await expect(page.locator('#umg [itemprop="text"]')).toContainText('Unreal Engine 4.5');

  await page.locator('svg .g_ui-toolkit').click();
  await expect(page).toHaveURL(/#ui-toolkit/);
  await expect(page.locator('#ui-toolkit')).toBeVisible();
  await expect(page.locator('#ui-toolkit [itemprop="text"]')).toContainText('Unity 6');

  await page.locator('svg .g_uikit').click();
  await expect(page).toHaveURL(/#uikit/);
  await expect(page.locator('#uikit')).toBeVisible();
  await expect(page.locator('#uikit [itemprop="text"]')).toContainText('Massive View Controller');
  await expect(page.locator('#uikit [itemprop="text"]')).toContainText('SwiftUI');

  await page.locator('svg .g_swiftui').click();
  await expect(page).toHaveURL(/#swiftui/);
  await expect(page.locator('#swiftui')).toBeVisible();
  await expect(page.locator('#swiftui [itemprop="text"]')).toContainText('WWDC in June 2019');
  await expect(page.locator('#swiftui [itemprop="text"]')).toContainText('view controllers traditionally do');

  await page.locator('svg .g_mvc-burbeck').click();
  await expect(page).toHaveURL(/#mvc-burbeck/);
  await expect(page.locator('#mvc-burbeck')).toBeVisible();
  await expect(page.locator('#mvc-burbeck [itemprop="text"]')).toContainText('Steve Burbeck');

  await page.locator('svg .g_hmvc').click();
  await expect(page).toHaveURL(/#hmvc/);
  await expect(page.locator('#hmvc')).toBeVisible();
  await expect(page.locator('#hmvc [itemprop="text"]')).toContainText('JavaWorld');

  await page.locator('svg .g_mvc-2003').click();
  await expect(page).toHaveURL(/#mvc-2003/);
  await expect(page.locator('#mvc-2003')).toBeVisible();
  await expect(page.locator('#mvc-2003 [itemprop="text"]')).toContainText('Its Past and Present');
});

test('click .g_tmve sets #tmve and the panel exists', async function({ page }) {
  await page.goto('/');
  await expect(page.locator('#tmve')).toHaveCount(1);

  await page.locator('svg .g_tmve').click();
  await expect(page).toHaveURL(/#tmve/);
  await expect(page.locator('#tmve')).toBeVisible();
});

test('keyboard Enter on a tree node opens the entry', async function({ page }) {
  await page.goto('/');
  var node = page.locator('svg .g_mvc79').first();
  await node.focus();
  await expect(node).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/#mvc79/);
  await expect(page.locator('#mvc79')).toBeVisible();
  await expect(page.locator('#mvc79 h2')).toBeFocused();
});

test('keyboard focus on a tree node shows an outline', async function({ page }) {
  await page.goto('/');
  var node = page.locator('#mvc_tree g[data-node-id="mvc79"]');
  await node.focus();
  await page.keyboard.press('Shift+Tab');
  await page.keyboard.press('Tab');
  await expect(node).toBeFocused();
  var outline = await node.evaluate(function(el) {
    var computed = getComputedStyle(el);
    return {
      outlineStyle: computed.outlineStyle,
      outlineWidth: computed.outlineWidth,
      outlineColor: computed.outlineColor,
      focusVisible: el.matches(':focus-visible')
    };
  });
  expect(outline.focusVisible).toBe(true);
  expect(outline.outlineStyle).not.toBe('none');
  expect(parseFloat(outline.outlineWidth)).toBeGreaterThan(0);
  expect(outline.outlineColor).toBe('rgb(0, 0, 0)');
});

test('opening an article from the tree focuses the title without an outline', async function({ page }) {
  await page.goto('/');
  await page.locator('svg .g_mvc79').click();
  await expect(page).toHaveURL(/#mvc79/);
  var title = page.locator('#mvc79 h2');
  await expect(title).toBeFocused();
  var clickOutline = await title.evaluate(function(el) {
    var computed = getComputedStyle(el);
    return {
      outlineStyle: computed.outlineStyle,
      outlineWidth: computed.outlineWidth
    };
  });
  expect(clickOutline.outlineStyle === 'none' || clickOutline.outlineWidth === '0px').toBe(true);

  await page.goto('/');
  var node = page.locator('svg .g_mvc79').first();
  await node.focus();
  await expect(node).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/#mvc79/);
  await expect(title).toBeFocused();
  var enterOutline = await title.evaluate(function(el) {
    var computed = getComputedStyle(el);
    return {
      outlineStyle: computed.outlineStyle,
      outlineWidth: computed.outlineWidth
    };
  });
  expect(enterOutline.outlineStyle === 'none' || enterOutline.outlineWidth === '0px').toBe(true);
});

test('tree node link focuses without an outline', async function({ page }) {
  await page.goto('/');
  await page.locator('svg .g_mvc79').click();
  await expect(page).toHaveURL(/#mvc79/);
  await expect(page.locator('#mvc79 h2')).toBeFocused();
  await page.keyboard.press('Tab');
  var link = page.locator('#mvc79').getByRole('link', { name: 'Back to tree from MVC' });
  await expect(link).toBeFocused();
  var outline = await link.evaluate(function(el) {
    var computed = getComputedStyle(el);
    return {
      outlineStyle: computed.outlineStyle,
      outlineWidth: computed.outlineWidth
    };
  });
  expect(outline.outlineStyle === 'none' || outline.outlineWidth === '0px').toBe(true);
});

test('definitions compare-to populates the list', async function({ page }) {
  await page.goto('/');
  var compare = page.locator('#tmve .compare_to');
  await expect(compare.locator('li')).toHaveCount(0);

  await expect(page.locator('#tmve .c-select')).toHaveCount(1);
  await page.locator('#tmve .c-select').selectOption('mvc79');
  await expect(compare.locator('li')).not.toHaveCount(0);
});

test('hash deep-link opens MVP and compare-to MVVM', async function({ page }) {
  await page.goto('/#mvp?c=mvvm');

  var panel = page.locator('#mvp');
  await expect(panel).toBeVisible();
  await expect(panel.locator('.panel-title')).toContainText('MVP');
  await expect(panel.locator('.c-select')).toHaveCount(1);
  await expect(panel.locator('.c-select')).toHaveValue('mvvm');

  var compare = panel.locator('.compare_to');
  await expect(compare.locator('li')).not.toHaveCount(0);
  await expect(compare).toContainText('View Model');
});

test('category classes stay on nodes and the overlay drawer is gone', async function({ page }) {
  await page.goto('/');

  var javaNodes = page.locator('#mvc_tree .tech_java');
  await expect(javaNodes).not.toHaveCount(0);
  await expect(page.locator('#mvc_tree .tech_js')).not.toHaveCount(0);
  await expect(page.locator('#mvc_tree .tech_hist')).not.toHaveCount(0);
  await expect(page.locator('#mvc_tree .g_ui-toolkit.tech_unity')).toHaveCount(1);
  await expect(page.locator('#mvc_tree .g_qt.tech_qt')).toHaveCount(1);
  await expect(page.locator('#mvc_tree .g_swiftui.tech_swiftui')).toHaveCount(1);

  var hidden = await javaNodes.evaluateAll(function(nodes) {
    return nodes.some(function(node) {
      return node.classList.contains('hidden');
    });
  });
  expect(hidden).toBe(false);

  await expect(page.locator('.tabbed_drawer')).toHaveCount(0);
  await expect(page.locator('.overlay_checkbox')).toHaveCount(0);
});

test('path d attrs include Stage 0/1 TMVE snapshot and a dashed binding path', async function({ page }) {
  await page.goto('/');

  await expect(page.locator('#mvc_tree path.line[d="' + TMVE_CHILD_PATH + '"]')).toHaveCount(1);
  await expect(page.locator('#mvc_tree path.line-dashed')).not.toHaveCount(0);
});

test('dashed tech_js binding path stays dashed', async function({ page }) {
  await page.goto('/');

  var dashedJs = page.locator('#mvc_tree path.line-dashed.tech_js');
  await expect(dashedJs).not.toHaveCount(0);

  var style = await dashedJs.first().evaluate(function(el) {
    var computed = getComputedStyle(el);
    return {
      fill: computed.fill,
      strokeDasharray: computed.strokeDasharray
    };
  });
  expect(style.fill === 'none' || style.fill === 'rgba(0, 0, 0, 0)').toBe(true);
  expect(style.strokeDasharray).not.toBe('none');
  expect(style.strokeDasharray).not.toBe('');
  expect(style.strokeDasharray).not.toBe('0px');

  expect(await dashedJs.first().evaluate(function(el) {
    return el.classList.contains('hidden');
  })).toBe(false);
});

async function waitForSettledBox(locator) {
  var previous = null;
  for (var i = 0; i < 30; i++) {
    var box = await locator.boundingBox();
    if (previous && box && previous.x === box.x && previous.y === box.y) {
      return;
    }
    previous = box;
    await locator.page().waitForTimeout(100);
  }
}

test('article up arrow returns to the tree node', async function({ page }) {
  await page.goto('/#flux');

  var panel = page.locator('#flux');
  await expect(panel).toBeVisible();
  await expect(panel).toBeInViewport();

  var back = panel.getByRole('link', { name: 'Back to tree from Flux' });
  await expect(back).toHaveAttribute('href', '#mvc_tree');
  await back.click();

  var node = page.locator('#mvc_tree g[data-node-id="flux"]').first();
  await waitForSettledBox(node);
  await expect(node).toBeInViewport();
  await expect(page).not.toHaveURL(/#top/);
  await expect(page).toHaveURL(/#flux/);
});

test('article up arrow brings an overflowed tree node into view', async function({ page }) {
  await page.setViewportSize({ width: 375, height: 667 });
  await page.goto('/#react');

  var panel = page.locator('#react');
  await expect(panel).toBeVisible();
  await panel.scrollIntoViewIfNeeded();
  await expect(panel).toBeInViewport();

  await page.getByRole('button', { name: 'Zoom in' }).click();
  await page.getByRole('button', { name: 'Zoom in' }).click();
  await page.getByRole('button', { name: 'Zoom in' }).click();

  var wrapper = page.locator('.mvc_tree_wrapper_scroll');
  expect(await wrapper.evaluate(function(el) {
    return el.scrollWidth > el.clientWidth;
  })).toBe(true);
  await wrapper.evaluate(function(el) {
    el.scrollLeft = 0;
  });

  var node = page.locator('#mvc_tree g[data-node-id="react"]').first();
  await expect(node).not.toBeInViewport();

  await panel.getByRole('link', { name: 'Back to tree from React' }).click();

  await waitForSettledBox(node);
  await expect(node).toBeInViewport();
  await expect(page).not.toHaveURL(/#top/);
  await expect(page).toHaveURL(/#react/);
});

test('pages have no Universal Analytics', async function({ page }) {
  await page.goto('/');
  var indexHtml = await page.content();
  expect(indexHtml).not.toContain('UA-47511141-2');
  expect(indexHtml).not.toContain('google-analytics.com');
  expect(indexHtml).not.toContain('gtag(');

  await page.goto('/about/');
  await expect(page.getByRole('heading', { name: 'About' })).toBeVisible();
  var aboutHtml = await page.content();
  expect(aboutHtml).not.toContain('UA-47511141-2');
});

function boxesOverlap(a, b) {
  return !(a.x + a.width <= b.x || b.x + b.width <= a.x || a.y + a.height <= b.y || b.y + b.height <= a.y);
}

test('mobile comparison stacks lists and Clear empties the compared list', async function({ page }) {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/#mvc79');

  var panel = page.locator('#mvc79');
  await expect(panel).toBeVisible();
  await expect(panel.locator('.c-select')).toHaveCount(1);
  await expect(panel.getByLabel('Compare MVC with…')).toBeVisible();
  await expect(panel.getByRole('heading', { name: 'MVC', exact: true })).toBeVisible();

  await panel.locator('.c-select').selectOption('mvvm');
  await expect(panel.getByRole('heading', { name: 'MVVM', exact: true })).toBeVisible();

  var original = panel.locator('.pattern-compare-original');
  var compared = panel.locator('.pattern-compare-compared');
  await expect(compared.locator('li')).not.toHaveCount(0);

  var originalBox = await original.boundingBox();
  var comparedBox = await compared.boundingBox();
  expect(originalBox).toBeTruthy();
  expect(comparedBox).toBeTruthy();
  expect(boxesOverlap(originalBox, comparedBox)).toBe(false);
  expect(comparedBox.y).toBeGreaterThan(originalBox.y + originalBox.height - 1);

  var selectBox = await panel.locator('.c-select').boundingBox();
  expect(selectBox.height).toBeGreaterThanOrEqual(44);
  var selectFont = await panel.locator('.c-select').evaluate(function(el) {
    return getComputedStyle(el).fontSize;
  });
  expect(selectFont).toBe('16px');

  await panel.getByRole('button', { name: 'Clear' }).click();
  await expect(panel.locator('.c-select')).toHaveValue('');
  await expect(panel.locator('.compare_to li')).toHaveCount(0);
});

test('first screen shows intro and legend', async function({ page }) {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('How MVC and related UI patterns evolved since 1979. Tap a pattern to read about it.');
  var legend = page.locator('.tree-legend');
  await expect(legend.getByText('Rectangles are design patterns. Ellipses are technologies.')).toBeVisible();
  await expect(legend.getByText('Solid lines show how patterns evolved. Dashed lines link related technologies.')).toBeVisible();
  await expect(legend.getByText('Technology colors:')).toHaveCount(0);
  await expect(page.getByRole('link', { name: 'Browse all 45 entries' })).toHaveCount(0);
  await expect(page.locator('#entries')).toHaveCount(1);
  await expect(page.locator('.navbar-toggle')).toHaveCount(0);
  await expect(page.locator('.site-nav').getByRole('link', { name: 'MVC Family Tree' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'About' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'View source on GitHub' })).toHaveCount(0);
});

test('back to tree control is at least 44px', async function({ page }) {
  await page.goto('/#flux');
  var back = page.locator('#flux').getByRole('link', { name: 'Back to tree from Flux' });
  await expect(back).toHaveText('tree node ↑');
  var box = await back.boundingBox();
  expect(box.width).toBeGreaterThanOrEqual(44);
  expect(box.height).toBeGreaterThanOrEqual(44);
});

test('custom 404 page is in the build', async function({ page }) {
  var response = await page.goto('/404.html');
  expect(response.ok()).toBe(true);
  await expect(page.getByRole('link', { name: 'Go to MVC Family Tree' })).toHaveAttribute('href', '/');
});

test('tab from the top shows Skip to entries and moves to entries', async function({ page }) {
  await page.goto('/');
  await page.keyboard.press('Tab');
  var skip = page.getByRole('link', { name: 'Skip to entries' });
  await expect(skip).toBeFocused();
  await expect(skip).toBeVisible();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/#entries/);
  await expect(page.locator('#entries')).toBeInViewport();
});

test('page html contains MVC relationship text', async function({ page, request }) {
  var response = await request.get('/');
  var prerendered = await response.text();
  expect(prerendered).toContain('Skip to entries');
  expect(prerendered).toContain('MVC, 1979');
  expect(prerendered).toContain('Evolved into');
  expect(prerendered).toContain('MVC, 1979. Evolved into: MVC Burbeck, MVP. Related: none.');

  await page.goto('/');
  var html = await page.content();
  expect(html).toContain('MVC, 1979');
  expect(html).toContain('Evolved into');
  await expect(page.locator('.tree-relationships li')).toHaveCount(45);
});

test('hovering a node changes its stroke width', async function({ page }) {
  await page.goto('/');
  var shape = page.locator('#mvc_tree .g_mvc79 .node_design');
  var before = await shape.evaluate(function(el) {
    return parseFloat(getComputedStyle(el).strokeWidth);
  });
  await page.locator('#mvc_tree .g_mvc79').hover();
  var after = await shape.evaluate(function(el) {
    return parseFloat(getComputedStyle(el).strokeWidth);
  });
  expect(after).toBeGreaterThan(before);
});

test('opening MVC marks the node selected', async function({ page }) {
  await page.goto('/');
  await page.locator('svg .g_mvc79').click();
  await expect(page).toHaveURL(/#mvc79/);
  var node = page.locator('#mvc_tree g[data-node-id="mvc79"]');
  await expect(node).toHaveClass(/is-selected/);
  var outline = await node.evaluate(function(el) {
    var computed = getComputedStyle(el);
    return {
      outlineStyle: computed.outlineStyle,
      outlineWidth: computed.outlineWidth
    };
  });
  expect(outline.outlineStyle === 'none' || outline.outlineWidth === '0px').toBe(true);
  await expect(node.locator('.node_design')).toHaveCSS('stroke-width', '6.5px');
});

test('back to tree marks the node with a border and focuses it', async function({ page }) {
  await page.goto('/');
  await page.locator('svg .g_mvc79').click();
  await expect(page.locator('#mvc79')).toBeVisible();
  await page.locator('#mvc79').getByRole('link', { name: 'Back to tree from MVC' }).click();
  await expect(page).toHaveURL(/#mvc79/);
  var node = page.locator('#mvc_tree g[data-node-id="mvc79"]');
  await expect(node).toHaveClass(/is-last-viewed/);
  await expect(node).not.toHaveClass(/is-selected/);
  await expect(page.locator('#mvc_tree .last-viewed-label')).toHaveCount(0);
  await expect(node).toHaveAttribute('aria-label', 'MVC, 1979');
  await expect(node).toBeFocused();
  await expect(node).toBeInViewport();
  var shape = node.locator('.node_design');
  await expect(shape).toHaveCSS('animation-name', /last-viewed-arrive-stroke/);

  var samples = await page.evaluate(function() {
    return new Promise(function(resolve) {
      var nodeEl = document.querySelector('#mvc_tree g[data-node-id="mvc79"]');
      var shapeEl = nodeEl.querySelector('.node_design');
      var collected = [];
      var started = performance.now();
      function sample() {
        var groupStyle = getComputedStyle(nodeEl);
        var shapeStyle = getComputedStyle(shapeEl);
        collected.push({
          outlineStyle: groupStyle.outlineStyle,
          outlineWidth: parseFloat(groupStyle.outlineWidth),
          stroke: shapeStyle.stroke,
          strokeWidth: parseFloat(shapeStyle.strokeWidth)
        });
        if (performance.now() - started < 900) {
          requestAnimationFrame(sample);
        } else {
          resolve(collected);
        }
      }
      sample();
    });
  });

  var maxStrokeWidth = 0;
  var maxStrokeLightness = 0;
  for (var i = 0; i < samples.length; i++) {
    var sample = samples[i];
    expect(sample.outlineStyle === 'none' || sample.outlineWidth === 0).toBe(true);
    if (sample.strokeWidth > maxStrokeWidth) {
      maxStrokeWidth = sample.strokeWidth;
    }
    var strokeMatch = sample.stroke.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
    if (strokeMatch) {
      var lightness = (parseInt(strokeMatch[1], 10) + parseInt(strokeMatch[2], 10) + parseInt(strokeMatch[3], 10)) / 3;
      if (lightness > maxStrokeLightness) {
        maxStrokeLightness = lightness;
      }
    }
  }

  expect(maxStrokeWidth).toBeGreaterThan(7.5);
  expect(maxStrokeLightness).toBeGreaterThan(60);

  var outline = await node.evaluate(function(el) {
    var computed = getComputedStyle(el);
    return {
      outlineStyle: computed.outlineStyle,
      outlineWidth: computed.outlineWidth
    };
  });
  expect(outline.outlineStyle === 'none' || outline.outlineWidth === '0px').toBe(true);
  await expect(shape).toHaveCSS('stroke', 'rgb(0, 0, 0)');
  await expect(shape).toHaveCSS('stroke-width', '6.5px');
});

test('back to tree pulse starts after the node is on screen', async function({ page }) {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/#flux');
  var node = page.locator('#mvc_tree g[data-node-id="flux"]').first();
  await expect(page.locator('#flux')).toBeInViewport();
  await expect(node).not.toBeInViewport();

  await page.evaluate(function() {
    window.__pulseWhileHidden = false;
    window.__pulseWhileVisible = false;
    function nodeIsOnScreen(el) {
      var rect = el.getBoundingClientRect();
      var wrap = document.querySelector('.mvc_tree_wrapper_scroll');
      var wrapRect = wrap.getBoundingClientRect();
      var inWindow = rect.bottom > 0 && rect.top < window.innerHeight && rect.right > 0 && rect.left < window.innerWidth;
      var inPane = rect.bottom > wrapRect.top && rect.top < wrapRect.bottom && rect.right > wrapRect.left && rect.left < wrapRect.right;
      return inWindow && inPane && rect.width > 0 && rect.height > 0;
    }
    function sample() {
      var el = document.querySelector('#mvc_tree g[data-node-id="flux"]');
      if (!el) {
        return;
      }
      var shape = el.querySelector('.node_design, .node_tech');
      if (!shape || getComputedStyle(shape).animationName.indexOf('last-viewed-arrive-stroke') === -1) {
        return;
      }
      if (nodeIsOnScreen(el)) {
        window.__pulseWhileVisible = true;
      } else {
        window.__pulseWhileHidden = true;
      }
    }
    var started = performance.now();
    function loop() {
      sample();
      if (performance.now() - started < 3500) {
        requestAnimationFrame(loop);
      }
    }
    requestAnimationFrame(loop);
  });

  await page.locator('#flux').getByRole('link', { name: 'Back to tree from Flux' }).click();
  await waitForSettledBox(node);
  await expect(node).toBeInViewport();
  await page.waitForTimeout(700);
  var pulse = await page.evaluate(function() {
    return {
      hidden: window.__pulseWhileHidden,
      visible: window.__pulseWhileVisible
    };
  });
  expect(pulse.hidden).toBe(false);
  expect(pulse.visible).toBe(true);
});

test('back to tree pulse starts after scroll settles', async function({ page }) {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/#mvc79');
  var node = page.locator('#mvc_tree g[data-node-id="mvc79"]');
  await expect(page.locator('#mvc79')).toBeInViewport();
  await expect(node).not.toBeInViewport();

  await page.evaluate(function() {
    window.__pulseStart = null;
    function nodeIsOnScreen(el) {
      var rect = el.getBoundingClientRect();
      var wrap = document.querySelector('.mvc_tree_wrapper_scroll');
      var wrapRect = wrap.getBoundingClientRect();
      var inWindow = rect.bottom > 0 && rect.top < window.innerHeight && rect.right > 0 && rect.left < window.innerWidth;
      var inPane = rect.bottom > wrapRect.top && rect.top < wrapRect.bottom && rect.right > wrapRect.left && rect.left < wrapRect.right;
      return inWindow && inPane && rect.width > 0 && rect.height > 0;
    }
    function sample() {
      var el = document.querySelector('#mvc_tree g[data-node-id="mvc79"]');
      var shape = el ? el.querySelector('.node_design, .node_tech') : null;
      if (el && shape && !window.__pulseStart && getComputedStyle(shape).animationName.indexOf('last-viewed-arrive-stroke') !== -1) {
        var wrap = document.querySelector('.mvc_tree_wrapper_scroll');
        window.__pulseStart = {
          scrollY: window.scrollY,
          wrapTop: wrap.scrollTop,
          wrapLeft: wrap.scrollLeft,
          visible: nodeIsOnScreen(el)
        };
      }
      if (!window.__pulseSettledCheck) {
        requestAnimationFrame(sample);
      }
    }
    requestAnimationFrame(sample);
  });

  await page.locator('#mvc79').getByRole('link', { name: 'Back to tree from MVC' }).click();
  await page.waitForFunction(function() {
    return window.__pulseStart;
  });
  await page.waitForTimeout(300);
  var after = await page.evaluate(function() {
    window.__pulseSettledCheck = true;
    var wrap = document.querySelector('.mvc_tree_wrapper_scroll');
    return {
      start: window.__pulseStart,
      scrollY: window.scrollY,
      wrapTop: wrap.scrollTop,
      wrapLeft: wrap.scrollLeft
    };
  });
  expect(after.start.visible).toBe(true);
  expect(Math.abs(after.scrollY - after.start.scrollY)).toBeLessThan(2);
  expect(Math.abs(after.wrapTop - after.start.wrapTop)).toBeLessThan(2);
  expect(Math.abs(after.wrapLeft - after.start.wrapLeft)).toBeLessThan(2);
});

test('js-disabled html still has entries, skip link, and relationship text', async function({ browser }) {
  var context = await browser.newContext({ javaScriptEnabled: false });
  var page = await context.newPage();
  await page.goto('/');
  var html = await page.content();
  expect(html).toContain('Skip to entries');
  expect(html).toContain('MVC, 1979. Evolved into: MVC Burbeck, MVP. Related: none.');
  expect(html).toContain('Evolved into');
  await expect(page.locator('.text_box_info')).toHaveCount(45);
  await context.close();
});

test('mobile tree is visible at 390px', async function({ page }) {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await expect(page.locator('#mvc_tree')).toBeVisible();
  await expect(page.locator('#mvc_tree .g_mvc79')).toBeVisible();

  var textSize = await page.locator('#mvc_tree .node_txt').first().evaluate(function(el) {
    var svg = el.ownerSVGElement;
    var box = svg.getBoundingClientRect();
    var fontSize = parseFloat(getComputedStyle(el).fontSize);
    return fontSize * (box.width / 1092);
  });
  expect(textSize).toBeLessThan(14);
});

test('mobile page has no sticky bottom bar', async function({ page }) {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await expect(page.locator('.mobile-bottom-bar')).toHaveCount(0);
});

function readZoomStickLayout(page) {
  return page.evaluate(function() {
    var pane = document.querySelector('.mvc_tree_wrapper_scroll');
    var zoom = document.querySelector('.tree-zoom-controls');
    var paneRect = pane.getBoundingClientRect();
    var zoomRect = zoom.getBoundingClientRect();
    var headers = Array.from(document.querySelectorAll('#mvc_tree .node_header')).map(function(node) {
      var rect = node.getBoundingClientRect();
      return { x: rect.x, y: rect.y, width: rect.width, height: rect.height };
    });
    return {
      paneContainsZoom: pane.contains(zoom),
      paneTop: paneRect.top,
      paneBottom: paneRect.bottom,
      paneLeft: paneRect.left,
      paneClientWidth: pane.clientWidth,
      paneScrollTop: pane.scrollTop,
      paneScrollLeft: pane.scrollLeft,
      clipTop: Math.max(paneRect.top, 0),
      clipBottom: Math.min(paneRect.bottom, window.innerHeight),
      zoom: {
        x: zoomRect.x,
        y: zoomRect.y,
        width: zoomRect.width,
        height: zoomRect.height
      },
      headers: headers
    };
  });
}

async function expectZoomStuckAtClipBottom(page) {
  await expect.poll(async function() {
    var layout = await readZoomStickLayout(page);
    var zoomBottom = layout.zoom.y + layout.zoom.height;
    var zoomCenterX = layout.zoom.x + layout.zoom.width / 2;
    var paneCenterX = layout.paneLeft + layout.paneClientWidth / 2;
    return Math.max(
      Math.abs(zoomBottom - (layout.clipBottom - 8)),
      Math.abs(zoomCenterX - paneCenterX)
    );
  }).toBeLessThan(8);

  await expect.poll(async function() {
    var layout = await readZoomStickLayout(page);
    return Math.abs((layout.zoom.y + layout.zoom.height) - (layout.clipBottom - 8));
  }).toBeLessThan(2);

  var layout = await readZoomStickLayout(page);
  var zoomCenterX = layout.zoom.x + layout.zoom.width / 2;
  var paneCenterX = layout.paneLeft + layout.paneClientWidth / 2;
  expect(Math.abs(zoomCenterX - paneCenterX)).toBeLessThan(8);
  expect(layout.headers.length).toBeGreaterThan(0);
  for (var i = 0; i < layout.headers.length; i++) {
    expect(layout.zoom.y).toBeGreaterThanOrEqual(layout.headers[i].y + layout.headers[i].height - 1);
    expect(boxesOverlap(layout.zoom, layout.headers[i])).toBe(false);
  }
  return layout;
}

test('zoom controls stick to the bottom of the visible tree pane', async function({ page }) {
  var viewports = [
    { width: 390, height: 844 },
    { width: 1280, height: 800 }
  ];

  for (var v = 0; v < viewports.length; v++) {
    await page.setViewportSize(viewports[v]);
    await page.goto('/');
    await expect(page.locator('#mvc_tree')).toBeVisible();

    var zoomGroup = page.getByRole('group', { name: 'Tree zoom' });
    var canvasRegion = page.getByRole('region', { name: 'MVC family tree diagram' });
    await expect(zoomGroup).toBeVisible();
    await expect(canvasRegion).toBeVisible();
    await expect(zoomGroup.getByRole('button', { name: 'Zoom out' })).toBeVisible();
    await expect(zoomGroup.getByRole('button', { name: 'Reset zoom' })).toBeVisible();
    await expect(zoomGroup.getByRole('button', { name: 'Zoom in' })).toBeVisible();

    var rest = await expectZoomStuckAtClipBottom(page);
    expect(rest.paneContainsZoom).toBe(true);
    expect(rest.zoom.y).toBeGreaterThan(rest.clipTop);
  }

  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/');
  await expect(page.locator('#mvc_tree')).toBeVisible();
  var desktopStart = await expectZoomStuckAtClipBottom(page);
  await page.evaluate(function() {
    window.scrollTo(0, 600);
  });
  var desktopScrolled = await expectZoomStuckAtClipBottom(page);
  expect(desktopScrolled.paneTop).toBeLessThan(desktopStart.paneTop - 400);
  expect(Math.abs(desktopScrolled.zoom.y - desktopStart.zoom.y)).toBeLessThan(2);

  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await expect(page.locator('#mvc_tree')).toBeVisible();
  var pane = page.locator('.mvc_tree_wrapper_scroll');
  var mobileStart = await expectZoomStuckAtClipBottom(page);
  await pane.evaluate(function(el) {
    el.scrollTop = 200;
  });
  var mobileScrolled = await expectZoomStuckAtClipBottom(page);
  expect(mobileScrolled.paneScrollTop).toBe(200);
  expect(Math.abs(mobileScrolled.zoom.y - mobileStart.zoom.y)).toBeLessThan(2);

  await page.getByRole('button', { name: 'Zoom in' }).click();
  await pane.evaluate(function(el) {
    el.scrollLeft = 0;
  });
  var beforeHorizontal = await expectZoomStuckAtClipBottom(page);
  await pane.evaluate(function(el) {
    el.scrollLeft = 60;
  });
  await expect.poll(async function() {
    var layout = await readZoomStickLayout(page);
    return Math.abs(layout.zoom.x - beforeHorizontal.zoom.x);
  }).toBeLessThan(2);
  var afterHorizontal = await expectZoomStuckAtClipBottom(page);
  expect(afterHorizontal.paneScrollLeft).toBe(60);
  expect(Math.abs(afterHorizontal.zoom.x - beforeHorizontal.zoom.x)).toBeLessThan(2);

  var zoomBefore = parseFloat(await pane.getAttribute('data-zoom'));
  await page.getByRole('button', { name: 'Zoom in' }).click();
  var zoomAfter = parseFloat(await pane.getAttribute('data-zoom'));
  expect(zoomAfter).toBeGreaterThan(zoomBefore);
  await expectZoomStuckAtClipBottom(page);
});

function readHeaderLayout(page) {
  return page.evaluate(function() {
    var pane = document.querySelector('.mvc_tree_wrapper_scroll');
    var paneRect = pane.getBoundingClientRect();
    var treeRect = document.querySelector('#mvc_tree').getBoundingClientRect();
    var headers = Array.from(document.querySelectorAll('#mvc_tree .node_header')).map(function(node) {
      var rect = node.getBoundingClientRect();
      return { x: rect.x, y: rect.y, width: rect.width, height: rect.height };
    });
    var classic = Array.from(document.querySelectorAll('#mvc_tree .node_header_title')).find(function(title) {
      return title.textContent === 'Classic MVC';
    });
    var classicRect = classic.parentNode.querySelector('.node_header').getBoundingClientRect();
    var nodeRect = document.querySelector('#mvc_tree .g_mvc79 .node_design').getBoundingClientRect();
    var scale = treeRect.width / 1092;
    var gapX = headers[0].x + headers[0].width + 6 * scale;
    var gapY = headers[0].y + headers[0].height / 2;
    var gapHit = document.elementFromPoint(gapX, gapY);
    return {
      paneTop: paneRect.top,
      paneScrollTop: pane.scrollTop,
      paneScrollLeft: pane.scrollLeft,
      treeTop: treeRect.top,
      scale: scale,
      headers: headers,
      classicX: classicRect.x,
      columnNodeX: nodeRect.x,
      gapFill: gapHit ? getComputedStyle(gapHit).fill : ''
    };
  });
}

async function expectHeadersStuckAt(page, clipTop) {
  await expect.poll(async function() {
    var layout = await readHeaderLayout(page);
    var padding = 8 * layout.scale;
    return Math.max.apply(null, layout.headers.map(function(header) {
      return Math.abs(header.y - clipTop - padding);
    }));
  }).toBeLessThan(1.5);

  var titles = page.locator('#mvc_tree .node_header_title');
  await expect(titles).toHaveCount(6);
  for (var i = 0; i < 6; i++) {
    await expect(titles.nth(i)).toBeInViewport({ ratio: 0.99 });
  }

  var layout = await readHeaderLayout(page);
  expect(layout.gapFill).toBe('rgb(255, 255, 255)');
  return layout;
}

test('column headers stay at the top of the visible tree while scrolling', async function({ page }) {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/');
  await expect(page.locator('#mvc_tree')).toBeVisible();

  var desktopStart = await readHeaderLayout(page);
  expect(desktopStart.headers.length).toBe(6);
  for (var i = 0; i < desktopStart.headers.length; i++) {
    expect(desktopStart.headers[i].y - desktopStart.treeTop).toBeCloseTo(8, 0);
  }

  await page.evaluate(function(top) {
    window.scrollTo(0, top + 600);
  }, desktopStart.treeTop);
  var desktopStuck = await expectHeadersStuckAt(page, 0);
  expect(desktopStuck.treeTop).toBeLessThan(-500);
  expect(desktopStuck.paneTop).toBeLessThan(-500);
  expect(desktopStuck.classicX).toBeCloseTo(desktopStart.classicX, 0);

  await page.evaluate(function() {
    window.scrollTo(0, 0);
  });
  await expect.poll(async function() {
    var layout = await readHeaderLayout(page);
    return layout.headers[0].y - layout.treeTop;
  }).toBeCloseTo(8, 0);

  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  var pane = page.locator('.mvc_tree_wrapper_scroll');
  await expect.poll(async function() {
    return parseFloat(await pane.getAttribute('data-zoom'));
  }).toBeLessThan(1);

  var mobileStart = await readHeaderLayout(page);
  for (var j = 0; j < mobileStart.headers.length; j++) {
    expect(mobileStart.headers[j].y - mobileStart.treeTop).toBeCloseTo(8 * mobileStart.scale, 0);
  }

  await pane.evaluate(function(el) {
    el.scrollTop = 200;
  });
  var mobileStuck = await expectHeadersStuckAt(page, mobileStart.paneTop);
  expect(mobileStuck.paneScrollTop).toBe(200);
  expect(mobileStuck.treeTop).toBeLessThan(mobileStuck.paneTop - 150);

  await page.getByRole('button', { name: 'Zoom in' }).click();
  await page.getByRole('button', { name: 'Zoom in' }).click();
  await pane.evaluate(function(el) {
    el.scrollLeft = 0;
    el.scrollTop = 300;
  });
  await expect.poll(async function() {
    var layout = await readHeaderLayout(page);
    return Math.abs(layout.headers[0].y - layout.paneTop - 8 * layout.scale);
  }).toBeLessThan(1.5);
  var zoomed = await readHeaderLayout(page);
  expect(zoomed.scale).toBeGreaterThan(mobileStart.scale);
  expect(zoomed.headers[0].height).toBeCloseTo(66 * zoomed.scale, 0);

  await pane.evaluate(function(el) {
    el.scrollLeft = 60;
  });
  var shifted = await readHeaderLayout(page);
  expect(shifted.paneScrollLeft).toBe(60);
  expect(shifted.classicX).toBeCloseTo(zoomed.classicX - 60, 0);
  expect(shifted.classicX).toBeCloseTo(shifted.columnNodeX, 0);
  expect(shifted.headers[0].y).toBeCloseTo(zoomed.headers[0].y, 0);
});

async function scrollTreePaneToEnd(page) {
  await page.evaluate(function() {
    var pane = document.querySelector('.mvc_tree_wrapper_scroll');
    var paneRect = pane.getBoundingClientRect();
    window.scrollTo(0, window.scrollY + paneRect.bottom - window.innerHeight);
    pane.scrollTop = pane.scrollHeight;
  });
}

function readPaneEndLayout(page) {
  return page.evaluate(function() {
    var pane = document.querySelector('.mvc_tree_wrapper_scroll');
    var wrapper = document.querySelector('.mvc_tree_wrapper');
    var zoom = document.querySelector('.tree-zoom-controls');
    var pad = document.querySelector('.mvc_tree_end_pad');
    var zoomRect = zoom.getBoundingClientRect();
    var wrapperRect = wrapper.getBoundingClientRect();
    var nodes = Array.from(document.querySelectorAll('#mvc_tree g[data-node-id]')).map(function(node) {
      return node.getBoundingClientRect().bottom;
    });
    nodes.sort(function(a, b) {
      return b - a;
    });
    return {
      lastBottom: nodes[0],
      zoomTop: zoomRect.top,
      zoomBottom: zoomRect.bottom,
      zoomLeft: zoomRect.left,
      zoomRight: zoomRect.right,
      zoomHeight: zoom.offsetHeight,
      extraSpace: pad.getBoundingClientRect().height,
      padInsideWrapper: wrapper.contains(pad),
      paneBottom: pane.getBoundingClientRect().bottom,
      wrapperTop: wrapperRect.top,
      wrapperBottom: wrapperRect.bottom,
      wrapperLeft: wrapperRect.left,
      wrapperRight: wrapperRect.right
    };
  });
}

test('tree pane end pad keeps the last node above the zoom controls', async function({ page }) {
  var viewports = [
    { width: 390, height: 844 },
    { width: 1280, height: 800 }
  ];

  for (var v = 0; v < viewports.length; v++) {
    await page.setViewportSize(viewports[v]);
    await page.goto('/');
    await expect(page.locator('#mvc_tree')).toBeVisible();
    await expect(page.getByRole('group', { name: 'Tree zoom' })).toBeVisible();

    await expect.poll(async function() {
      var layout = await readPaneEndLayout(page);
      return Math.abs(layout.extraSpace - 1.5 * layout.zoomHeight);
    }).toBeLessThan(1);

    await scrollTreePaneToEnd(page);
    await expectZoomStuckAtClipBottom(page);

    var layout = await readPaneEndLayout(page);
    expect(layout.padInsideWrapper).toBe(true);
    expect(layout.lastBottom).toBeLessThanOrEqual(layout.zoomTop);
    expect(layout.extraSpace).toBeCloseTo(1.5 * layout.zoomHeight, 0);
    expect(layout.zoomTop).toBeGreaterThanOrEqual(layout.wrapperTop - 1);
    expect(layout.zoomBottom).toBeLessThanOrEqual(layout.wrapperBottom + 1);
    expect(layout.zoomLeft).toBeGreaterThanOrEqual(layout.wrapperLeft - 1);
    expect(layout.zoomRight).toBeLessThanOrEqual(layout.wrapperRight + 1);
    expect(Math.abs(layout.paneBottom - viewports[v].height)).toBeLessThan(2);
  }
});

test('mobile tree pane keeps its scroll height when a short visible clip is scrolled', async function({ page }) {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await expect(page.locator('#mvc_tree')).toBeVisible();
  await expect(page.getByRole('group', { name: 'Tree zoom' })).toBeVisible();

  var pane = page.locator('.mvc_tree_wrapper_scroll');
  await expect.poll(async function() {
    var layout = await readPaneEndLayout(page);
    return Math.abs(layout.extraSpace - 1.5 * layout.zoomHeight);
  }).toBeLessThan(1);

  var startHeight = await pane.evaluate(function(el) {
    return el.scrollHeight;
  });

  await page.evaluate(function() {
    var paneEl = document.querySelector('.mvc_tree_wrapper_scroll');
    paneEl.scrollTop = paneEl.scrollHeight;
    var rect = paneEl.getBoundingClientRect();
    window.scrollTo(0, window.scrollY + rect.bottom - 24);
  });

  var maxHeight = startHeight;
  for (var i = 0; i < 5; i++) {
    await pane.evaluate(function(el) {
      el.scrollTop = el.scrollHeight;
    });
    await page.waitForTimeout(50);
    var loopHeight = await pane.evaluate(function(el) {
      return el.scrollHeight;
    });
    if (loopHeight > maxHeight) {
      maxHeight = loopHeight;
    }
    await page.evaluate(function() {
      window.scrollBy(0, 12);
    });
    await page.waitForTimeout(50);
  }

  expect(maxHeight).toBe(startHeight);
});

test('enabled zoom buttons use a pointer cursor and disabled Zoom out uses not-allowed', async function({ page }) {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/');
  await expect(page.locator('#mvc_tree')).toBeVisible();

  var zoomOut = page.getByRole('button', { name: 'Zoom out' });
  var zoomIn = page.getByRole('button', { name: 'Zoom in' });
  var resetZoom = page.getByRole('button', { name: 'Reset zoom' });
  await expect(zoomOut).toBeDisabled();
  await expect(zoomIn).toBeEnabled();
  await expect(resetZoom).toBeDisabled();

  expect(await zoomIn.evaluate(function(el) {
    return getComputedStyle(el).cursor;
  })).toBe('pointer');
  expect(await zoomOut.evaluate(function(el) {
    return getComputedStyle(el).cursor;
  })).toBe('not-allowed');
  expect(await resetZoom.evaluate(function(el) {
    return getComputedStyle(el).cursor;
  })).toBe('not-allowed');
});

test('zoom buttons change the tree scale', async function({ page }) {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await expect(page.locator('#mvc_tree')).toBeVisible();

  var pane = page.locator('.mvc_tree_wrapper_scroll');
  var startZoom = parseFloat(await pane.getAttribute('data-zoom'));
  var startWidth = await page.locator('#mvc_tree').evaluate(function(el) {
    return el.getBoundingClientRect().width;
  });

  var zoomOut = page.getByRole('button', { name: 'Zoom out' });
  var zoomIn = page.getByRole('button', { name: 'Zoom in' });
  var resetZoom = page.getByRole('button', { name: 'Reset zoom' });
  await expect(zoomOut).toBeDisabled();
  await expect(zoomIn).toBeEnabled();
  await expect(resetZoom).toBeDisabled();

  await zoomIn.click();
  var zoomedIn = parseFloat(await pane.getAttribute('data-zoom'));
  var zoomedInWidth = await page.locator('#mvc_tree').evaluate(function(el) {
    return el.getBoundingClientRect().width;
  });
  expect(zoomedIn).toBeGreaterThan(startZoom);
  expect(zoomedInWidth).toBeGreaterThan(startWidth);
  await expect(zoomOut).toBeEnabled();
  await expect(resetZoom).toBeEnabled();

  await zoomOut.click();
  var zoomedOut = parseFloat(await pane.getAttribute('data-zoom'));
  expect(zoomedOut).toBeLessThan(zoomedIn);

  for (var i = 0; i < 12; i++) {
    if (await zoomOut.isDisabled()) {
      break;
    }
    await zoomOut.click();
  }
  var minZoom = parseFloat(await pane.getAttribute('data-zoom'));
  expect(minZoom).toBeCloseTo(startZoom, 3);
  await expect(zoomOut).toBeDisabled();
  await expect(zoomIn).toBeEnabled();
  await expect(resetZoom).toBeDisabled();
  var sizes = await pane.evaluate(function(el) {
    var stage = el.querySelector('.mvc_tree_zoom_stage');
    return {
      paneWidth: el.clientWidth,
      canvasWidth: stage.getBoundingClientRect().width
    };
  });
  expect(sizes.canvasWidth).toBeGreaterThanOrEqual(sizes.paneWidth - 2);
});

test('desktop tree keeps readable labels and can zoom', async function({ page }) {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/');
  await expect(page.locator('#mvc_tree')).toBeVisible();

  var textSize = await page.locator('#mvc_tree .node_txt').first().evaluate(function(el) {
    var svg = el.ownerSVGElement;
    var box = svg.getBoundingClientRect();
    return parseFloat(getComputedStyle(el).fontSize) * (box.width / 1092);
  });
  expect(textSize).toBeGreaterThanOrEqual(14);

  var pane = page.locator('.mvc_tree_wrapper_scroll');
  expect(parseFloat(await pane.getAttribute('data-zoom'))).toBe(1);
  await expect(page.getByRole('button', { name: 'Zoom out' })).toBeDisabled();
  await page.getByRole('button', { name: 'Zoom in' }).click();
  expect(parseFloat(await pane.getAttribute('data-zoom'))).toBeGreaterThan(1);
  await expect(page.getByRole('button', { name: 'Zoom out' })).toBeEnabled();
});

test('zoom buttons disable at the min and max caps', async function({ page }) {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await expect(page.locator('#mvc_tree')).toBeVisible();

  var pane = page.locator('.mvc_tree_wrapper_scroll');
  var zoomOut = page.getByRole('button', { name: 'Zoom out' });
  var zoomIn = page.getByRole('button', { name: 'Zoom in' });
  var resetZoom = page.getByRole('button', { name: 'Reset zoom' });
  var fitZoom = parseFloat(await pane.getAttribute('data-zoom'));

  await expect(zoomOut).toBeDisabled();
  await expect(zoomIn).toBeEnabled();
  await expect(resetZoom).toBeDisabled();

  await zoomIn.click();
  expect(parseFloat(await pane.getAttribute('data-zoom'))).toBeGreaterThan(fitZoom);
  await expect(zoomOut).toBeEnabled();
  await expect(zoomIn).toBeEnabled();
  await expect(resetZoom).toBeEnabled();

  for (var i = 0; i < 20; i++) {
    if (await zoomIn.isDisabled()) {
      break;
    }
    await zoomIn.click();
  }
  expect(parseFloat(await pane.getAttribute('data-zoom'))).toBeCloseTo(2.5, 3);
  await expect(zoomIn).toBeDisabled();
  await expect(zoomOut).toBeEnabled();
  await expect(resetZoom).toBeEnabled();

  await zoomOut.click();
  expect(parseFloat(await pane.getAttribute('data-zoom'))).toBeLessThan(2.5);
  await expect(zoomIn).toBeEnabled();
  await expect(zoomOut).toBeEnabled();

  for (var j = 0; j < 20; j++) {
    if (await zoomOut.isDisabled()) {
      break;
    }
    await zoomOut.click();
  }
  expect(parseFloat(await pane.getAttribute('data-zoom'))).toBeCloseTo(fitZoom, 3);
  await expect(zoomOut).toBeDisabled();
  await expect(zoomIn).toBeEnabled();
  await expect(resetZoom).toBeDisabled();

  await zoomIn.click();
  await expect(zoomOut).toBeEnabled();
  await expect(resetZoom).toBeEnabled();
  await resetZoom.click();
  expect(parseFloat(await pane.getAttribute('data-zoom'))).toBeCloseTo(fitZoom, 3);
  await expect(zoomOut).toBeDisabled();
  await expect(zoomIn).toBeEnabled();
  await expect(resetZoom).toBeDisabled();
});

test('legend comes before the tree canvas', async function({ page }) {
  await page.goto('/');
  await expect(page.locator('#mvc_tree')).toBeVisible();

  var order = await page.evaluate(function() {
    var legend = document.querySelector('.tree-legend');
    var tree = document.querySelector('#mvc_tree');
    return Boolean(legend.compareDocumentPosition(tree) & Node.DOCUMENT_POSITION_FOLLOWING);
  });
  expect(order).toBe(true);

  var viewports = [
    { width: 390, height: 844 },
    { width: 1280, height: 800 }
  ];
  for (var i = 0; i < viewports.length; i++) {
    await page.setViewportSize(viewports[i]);
    var legendBox = await page.locator('.tree-legend').boundingBox();
    var canvasBox = await page.getByRole('region', { name: 'MVC family tree diagram' }).boundingBox();
    expect(legendBox).toBeTruthy();
    expect(canvasBox).toBeTruthy();
    expect(legendBox.y + legendBox.height).toBeLessThanOrEqual(canvasBox.y + 1);
  }
});

test('mobile tree canvas is at least 75 percent of the screen tall', async function({ page }) {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  var canvas = page.getByRole('region', { name: 'MVC family tree diagram' });
  await expect(canvas).toBeVisible();
  var canvasBox = await canvas.boundingBox();
  expect(canvasBox).toBeTruthy();
  expect(canvasBox.height).toBeGreaterThanOrEqual(0.75 * 844);
});

test('tree canvas is horizontally centered on a wide viewport', async function({ page }) {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/');
  await expect(page.locator('#mvc_tree')).toBeVisible();

  var canvas = page.locator('.tree-canvas');
  var stage = page.locator('.mvc_tree_zoom_stage');
  await waitForSettledBox(canvas);
  var canvasBox = await canvas.boundingBox();
  var stageBox = await stage.boundingBox();
  var mainBox = await page.locator('main').boundingBox();
  expect(canvasBox).toBeTruthy();
  expect(stageBox).toBeTruthy();
  expect(mainBox).toBeTruthy();

  var canvasLeftGap = canvasBox.x - mainBox.x;
  var canvasRightGap = (mainBox.x + mainBox.width) - (canvasBox.x + canvasBox.width);
  expect(Math.abs(canvasLeftGap - canvasRightGap)).toBeLessThan(8);

  var stageLeftGap = stageBox.x - canvasBox.x;
  var stageRightGap = (canvasBox.x + canvasBox.width) - (stageBox.x + stageBox.width);
  expect(Math.abs(stageLeftGap - stageRightGap)).toBeLessThan(8);
});

test('wide viewport stacks the legend, tree, and entries vertically', async function({ page }) {
  await page.setViewportSize({ width: 1600, height: 900 });
  await page.goto('/');
  var legendBox = await page.locator('.tree-legend').boundingBox();
  var treeBox = await page.locator('#mvc_tree').boundingBox();
  var entriesBox = await page.locator('.entries').boundingBox();
  expect(legendBox).toBeTruthy();
  expect(treeBox).toBeTruthy();
  expect(entriesBox).toBeTruthy();
  expect(legendBox.y + legendBox.height).toBeLessThanOrEqual(treeBox.y + 1);
  expect(treeBox.y + treeBox.height).toBeLessThanOrEqual(entriesBox.y + 1);
});

test('js-disabled html still has 45 entries', async function({ browser }) {
  var context = await browser.newContext({ javaScriptEnabled: false });
  var page = await context.newPage();
  await page.goto('/');
  await expect(page.locator('.text_box_info')).toHaveCount(45);
  await context.close();
});

test('site footer marks the end of the page', async function({ page }) {
  var paths = ['/', '/about/'];
  for (var i = 0; i < paths.length; i++) {
    await page.goto(paths[i]);
    var footer = page.getByRole('contentinfo');
    var footerLink = footer.getByRole('link', { name: 'MVC Family Tree' });
    await expect(footerLink).toBeVisible();
    await expect(footerLink).toHaveAttribute('href', '#top');
  }
});
