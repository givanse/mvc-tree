import { module, test } from 'qunit';
import { visit, click, currentURL, select } from '@ember/test-helpers';
import { setupApplicationTest } from 'mvc-tree/tests/helpers';

const PATTERN_GROUP_IDS = [
  'tmve',
  'mvc79',
  'pac',
  'mvc-kp',
  'am',
  'document-view',
  'observer',
  'data_binding',
  'mvp',
  'model2',
  'mva',
  'pm',
  'mvvm',
  'mvw',
  'flux',
];

const TMVE_CHILD_PATH = 'M91 156 v8 h-4 l4 8 l4 -8 h-4';

module('Acceptance | index viz', function (hooks) {
  setupApplicationTest(hooks);

  test('svg tree, pattern groups, and year lines', async function (assert) {
    await visit('/');

    assert.dom('#mvc_tree').exists();
    assert.dom('#mvc_tree').hasTagName('svg');

    assert.strictEqual(PATTERN_GROUP_IDS.length, 15);

    PATTERN_GROUP_IDS.forEach((id) => {
      assert.dom(`.g_${id}`).exists(`pattern group .g_${id}`);
    });

    assert.dom('.g_qt').exists('tech node .g_qt');
    assert.dom('.g_react').exists('tech node .g_react');
    assert.dom('.g_ember-2').exists('tech node .g_ember-2');
    assert.dom('.g_unity-ui').exists('tech node .g_unity-ui');
    assert.dom('.g_umg').exists('tech node .g_umg');
    assert.dom('.g_ui-toolkit').exists('tech node .g_ui-toolkit');
    assert.dom('#qt .panel-title').includesText('2005 Qt 4');
    assert.dom('#react .panel-title').includesText('2013 React');
    assert.dom('#ember-2 .panel-title').includesText('2015 Ember 2.0');
    assert.dom('#unity-ui .panel-title').includesText('2014 Unity UI');
    assert.dom('#umg .panel-title').includesText('2014 UMG');
    assert.dom('#ui-toolkit .panel-title').includesText('2024 UI Toolkit');

    let years = Array.from(document.querySelectorAll('.year_line_txt')).map(
      (el) => el.textContent.trim(),
    );
    assert.deepEqual(years, ['1980', '1990', '2000', '2010', '2020']);
  });

  test('click React and Ember 2.0 opens their encyclopedia panels', async function (assert) {
    await visit('/');

    await click('svg .g_react');
    assert.strictEqual(window.location.hash, '#react');
    assert.dom('#react').exists();
    assert.dom('#react [itemprop="text"]').includesText('Facebook');

    await click('svg .g_ember-2');
    assert.strictEqual(window.location.hash, '#ember-2');
    assert.dom('#ember-2').exists();
    assert.dom('#ember-2 [itemprop="text"]').includesText('Road to Ember 2.0 RFC');

    await click('svg .g_unity-ui');
    assert.strictEqual(window.location.hash, '#unity-ui');
    assert.dom('#unity-ui').exists();
    assert.dom('#unity-ui [itemprop="text"]').includesText('Unity 4.6');

    await click('svg .g_umg');
    assert.strictEqual(window.location.hash, '#umg');
    assert.dom('#umg').exists();
    assert.dom('#umg [itemprop="text"]').includesText('Unreal Engine 4.5');

    await click('svg .g_ui-toolkit');
    assert.strictEqual(window.location.hash, '#ui-toolkit');
    assert.dom('#ui-toolkit').exists();
    assert.dom('#ui-toolkit [itemprop="text"]').includesText('Unity 6');
  });

  test('click .g_tmve sets #tmve and the panel exists', async function (assert) {
    await visit('/');
    assert.dom('#tmve').exists();

    await click('svg .g_tmve');
    assert.strictEqual(window.location.hash, '#tmve');
    assert.dom('#tmve').exists();
  });

  test('definitions compare-to populates the list', async function (assert) {
    await visit('/');
    assert.dom('#tmve .compare_to li').doesNotExist();

    await select('#tmve .hidden-sm .c-select', 'mvc79');

    assert.dom('#tmve .compare_to li').exists();
  });

  test('hash deep-link opens MVP and compare-to MVVM', async function (assert) {
    window.location.hash = 'mvp?c=mvvm';
    await visit('/');

    assert.dom('#mvp').exists();
    assert.dom('#mvp .panel-title').includesText('MVP');
    assert.dom('#mvp .hidden-sm .c-select').hasValue('mvvm');
    assert.dom('#mvp .compare_to li').exists();
    assert.dom('#mvp .compare_to').includesText('View Model');
  });

  test('Java overlay hides .tech_java', async function (assert) {
    await visit('/');

    let javaNodes = document.querySelectorAll('#mvc_tree .tech_java');
    assert.ok(javaNodes.length > 0, 'java nodes exist');
    assert.ok(
      Array.from(javaNodes).every((node) => node.classList.contains('hidden')),
      'java nodes start hidden',
    );

    await click('.overlay_checkbox[data-overlay="tech_java"]');
    assert.ok(
      Array.from(javaNodes).every(
        (node) => !node.classList.contains('hidden'),
      ),
      'java nodes visible after check',
    );

    await click('.overlay_checkbox[data-overlay="tech_java"]');
    assert.ok(
      Array.from(javaNodes).every((node) => node.classList.contains('hidden')),
      'java nodes hidden again',
    );
  });

  test('path d attrs include Stage 0/1 TMVE snapshot and a dashed binding path', async function (assert) {
    await visit('/');

    assert
      .dom(`#mvc_tree path.line[d="${TMVE_CHILD_PATH}"]`)
      .exists('TMVE→MVC79 child path');
    assert.dom('#mvc_tree path.line-dashed').exists();
  });

  test('dashed tech_js binding path stays dashed and follows the JS overlay', async function (assert) {
    await visit('/');

    assert
      .dom('#mvc_tree path.line-dashed.tech_js')
      .exists('dashed tech_js binding path exists');

    let dashedJs = document.querySelector('#mvc_tree path.line-dashed.tech_js');
    let computed = getComputedStyle(dashedJs);
    assert.ok(
      computed.fill === 'none' || computed.fill === 'rgba(0, 0, 0, 0)',
      `dashed tech_js fill is none (got ${computed.fill})`,
    );
    assert.ok(
      computed.strokeDasharray &&
        computed.strokeDasharray !== 'none' &&
        computed.strokeDasharray !== '0px',
      `dashed tech_js has a dash array (got ${computed.strokeDasharray})`,
    );
    assert
      .dom('#mvc_tree path.line-dashed.tech_js')
      .doesNotHaveClass('hidden', 'JS overlay on: binding path visible');

    await click('.overlay_checkbox[data-overlay="tech_js"]');
    assert
      .dom('#mvc_tree path.line-dashed.tech_js')
      .hasClass('hidden', 'JS overlay off: binding path hidden');

    await click('.overlay_checkbox[data-overlay="tech_js"]');
    assert
      .dom('#mvc_tree path.line-dashed.tech_js')
      .doesNotHaveClass('hidden', 'JS overlay on again: binding path visible');

    dashedJs = document.querySelector('#mvc_tree path.line-dashed.tech_js');
    computed = getComputedStyle(dashedJs);
    assert.ok(
      computed.fill === 'none' || computed.fill === 'rgba(0, 0, 0, 0)',
      'fill stays none after overlay toggle',
    );
    assert.ok(
      computed.strokeDasharray && computed.strokeDasharray !== 'none',
      'dash array stays after overlay toggle',
    );
  });

  test('pages have no Universal Analytics', async function (assert) {
    await visit('/');
    let indexHtml = document.documentElement.innerHTML;
    assert.false(indexHtml.includes('UA-47511141-2'));
    assert.false(indexHtml.includes('google-analytics.com'));
    assert.false(indexHtml.includes('gtag('));

    await visit('/about');
    assert.dom('h1').hasText('About');
    let aboutHtml = document.documentElement.innerHTML;
    assert.false(aboutHtml.includes('UA-47511141-2'));
    assert.strictEqual(currentURL(), '/about');
  });
});
