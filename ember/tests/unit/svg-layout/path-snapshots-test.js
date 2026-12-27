import { module, test } from 'qunit';
import { DEFAULT_SVG_ENV } from '@svg-layout/environment';
import { computeNodeGeometry } from '@svg-layout/grid-node';
import {
  generatePathToChild,
  generateBindingPath,
} from '@svg-layout/path-factory';
import { loadTreeData } from 'mvc-tree/utils/tree-data';

module('Unit | svg-layout path snapshots', function () {
  test('generatePathToChild TMVE → MVC79', function (assert) {
    let svgenv = {
      paddingT: 8,
      paddingR: 12,
      paddingB: 8,
      paddingL: 12,
      colW: 170 + 12,
      rowH: 64 + 18,
    };
    let a = { col: 0, row: 1, x: 0, y: 82 };
    let b = { col: 0, row: 2 };

    assert.strictEqual(
      generatePathToChild(svgenv, a, b),
      'M91 156 v8 h-4 l4 8 l4 -8 h-4',
    );
  });

  test('generateBindingPath MVVM – Data Binding (Stage 0 env)', function (assert) {
    let svgenv = {
      colW: 180,
      rowH: 80,
      paddingT: 2,
      paddingR: 4,
      paddingB: 8,
      paddingL: 16,
    };
    let a = { col: 3, row: 14, x: 540, y: 1120 };
    let b = { col: 6, row: 7, x: 1080, y: 560 };

    assert.strictEqual(
      generateBindingPath(svgenv, a, b),
      'M716 1160 h4 v-40 h360 v-480 v-40 h16',
    );
  });

  test('generateBindingPath Ember.js – Ember 2.0 ends on the right border of Ember 2.0', function (assert) {
    let data = loadTreeData({ showGrid: false });
    let ember = data.byId.ember;

    assert.strictEqual(
      generateBindingPath(data.svgenv, ember, data.byId['ember-2']),
      'M' + (ember.x_padded + ember.width) + ' 2255 h12 v41 v328 v41 h-12',
    );
  });

  test('generateBindingPath in the same column returns by paddingR', function (assert) {
    let svgenv = {
      colW: 180,
      rowH: 80,
      paddingT: 2,
      paddingR: 4,
      paddingB: 8,
      paddingL: 16,
    };
    let a = { col: 1, row: 0, x: 180, y: 0 };
    let b = { col: 1, row: 2, x: 180, y: 160 };
    let expected = 'M356 40 h4 v40 v80 v40 h-4';

    assert.strictEqual(generateBindingPath(svgenv, a, b), expected);
    assert.strictEqual(generateBindingPath(svgenv, b, a), expected);
  });

  test('fixture geometry for TMVE matches the snapshot inputs', function (assert) {
    let data = loadTreeData({ showGrid: false });
    let tmve = data.byId.tmve;
    let mvc79 = data.byId.mvc79;
    let geometry = computeNodeGeometry(DEFAULT_SVG_ENV, 0, 1);

    assert.strictEqual(tmve.col, 0);
    assert.strictEqual(tmve.row, 1);
    assert.strictEqual(tmve.x, geometry.x);
    assert.strictEqual(tmve.y, geometry.y);
    assert.strictEqual(
      generatePathToChild(data.svgenv, tmve, mvc79),
      'M91 156 v8 h-4 l4 8 l4 -8 h-4',
    );
  });

  test('keeps 18 pattern groups and places React 2013 and Ember 2.0 2015', function (assert) {
    let data = loadTreeData({ showGrid: false });
    let react = data.byId.react;
    let ember2 = data.byId['ember-2'];
    let ember = data.byId.ember;

    assert.strictEqual(data.dpatterns.length, 18);
    assert.strictEqual(data.technologies.length, 30);
    assert.strictEqual(data.svgenv.maxRows, 34);

    assert.strictEqual(react.name, 'React');
    assert.strictEqual(react.year, '2013');
    assert.strictEqual(react.row, 29);
    assert.strictEqual(react.col, 5);
    assert.strictEqual(react.kind, 'technology');
    assert.true(react.classNames.includes('tech_js'));

    assert.strictEqual(ember2.name, 'Ember 2.0');
    assert.strictEqual(ember2.year, '2015');
    assert.strictEqual(ember2.row, 32);
    assert.strictEqual(ember2.col, 3);
    assert.strictEqual(ember2.kind, 'technology');
    assert.true(ember2.classNames.includes('tech_js'));

    assert.true(ember.relatedIds.includes('ember-2'));
    assert.true(react.relatedIds.includes('mvw'));

    let unityUi = data.byId['unity-ui'];
    assert.strictEqual(unityUi.name, 'Unity UI');
    assert.strictEqual(unityUi.year, '2014');
    assert.strictEqual(unityUi.row, 30);
    assert.strictEqual(unityUi.col, data.byId.mvp.col);
    assert.true(unityUi.relatedIds.includes('ui-toolkit'));

    let uiToolkit = data.byId['ui-toolkit'];
    assert.strictEqual(uiToolkit.name, 'UI Toolkit');
    assert.strictEqual(uiToolkit.year, '2024');
    assert.strictEqual(uiToolkit.row, 33);
    assert.strictEqual(uiToolkit.col, data.byId.mvvm.col);
    assert.true(uiToolkit.relatedIds.includes('mvvm'));

    let umg = data.byId.umg;
    assert.strictEqual(umg.name, 'UMG');
    assert.strictEqual(umg.year, '2014');
    assert.strictEqual(umg.row, 31);
    assert.strictEqual(umg.col, data.byId.qt.col);
    assert.true(umg.relatedIds.includes('document-view'));

    let burbeck = data.byId['mvc-burbeck'];
    assert.strictEqual(burbeck.name, 'MVC Burbeck');
    assert.strictEqual(burbeck.year, '1987');
    assert.strictEqual(burbeck.row, 5);
    assert.strictEqual(burbeck.col, data.byId.mvc79.col);

    let hmvc = data.byId.hmvc;
    assert.strictEqual(hmvc.name, 'HMVC');
    assert.strictEqual(hmvc.year, '2000');
    assert.strictEqual(hmvc.row, 15);
    assert.true(hmvc.relatedIds.includes('pac'));

    let mvc2003 = data.byId['mvc-2003'];
    assert.strictEqual(mvc2003.name, 'MVC 2003');
    assert.strictEqual(mvc2003.year, '2003');
    assert.strictEqual(mvc2003.row, 17);
    assert.true(mvc2003.relatedIds.includes('mvc79'));
  });
});
