import { describe, expect, it } from 'vitest';
import { DEFAULT_SVG_ENV } from '@svg-layout/environment';
import { computeNodeGeometry } from '@svg-layout/grid-node';
import { generatePathToChild, generateBindingPath } from '@svg-layout/path-factory';
import { loadTreeData } from '../src/lib/data.js';

describe('Stage 0/1 path snapshots', function() {
  it('generatePathToChild TMVE → MVC79', function() {
    var svgenv = {
      paddingT: 8,
      paddingR: 12,
      paddingB: 8,
      paddingL: 12,
      colW: 170 + 12,
      rowH: 64 + 18
    };
    var a = { col: 0, row: 1, x: 0, y: 82 };
    var b = { col: 0, row: 2 };

    expect(generatePathToChild(svgenv, a, b)).toBe(
      'M91 156 v8 h-4 l4 8 l4 -8 h-4'
    );
  });

  it('generateBindingPath MVVM – Data Binding (Stage 0 env)', function() {
    var svgenv = {
      colW: 180,
      rowH: 80,
      paddingT: 2,
      paddingR: 4,
      paddingB: 8,
      paddingL: 16
    };
    var a = { col: 3, row: 14, x: 540, y: 1120 };
    var b = { col: 6, row: 7, x: 1080, y: 560 };

    expect(generateBindingPath(svgenv, a, b)).toBe(
      'M716 1160 h4 v-40 h360 v-480 v-40 h16'
    );
  });

  it('generateBindingPath Ember.js – Ember 2.0 ends on the right border of Ember 2.0', function() {
    var data = loadTreeData({ showGrid: false });
    var ember = data.byId.ember;

    expect(generateBindingPath(data.svgenv, ember, data.byId['ember-2'])).toBe(
      'M' + (ember.x_padded + ember.width) + ' 2255 h12 v41 v328 v41 h-12'
    );
  });

  it('generateBindingPath in the same column returns by paddingR', function() {
    var svgenv = {
      colW: 180,
      rowH: 80,
      paddingT: 2,
      paddingR: 4,
      paddingB: 8,
      paddingL: 16
    };
    var a = { col: 1, row: 0, x: 180, y: 0 };
    var b = { col: 1, row: 2, x: 180, y: 160 };
    var expected = 'M356 40 h4 v40 v80 v40 h-4';

    expect(generateBindingPath(svgenv, a, b)).toBe(expected);
    expect(generateBindingPath(svgenv, b, a)).toBe(expected);
  });

  it('fixture geometry for TMVE matches the snapshot inputs', function() {
    var data = loadTreeData({ showGrid: false });
    var tmve = data.byId.tmve;
    var mvc79 = data.byId.mvc79;
    var geometry = computeNodeGeometry(DEFAULT_SVG_ENV, 0, 1);

    expect(tmve.col).toBe(0);
    expect(tmve.row).toBe(1);
    expect(tmve.x).toBe(geometry.x);
    expect(tmve.y).toBe(geometry.y);
    expect(generatePathToChild(data.svgenv, tmve, mvc79)).toBe(
      'M91 156 v8 h-4 l4 8 l4 -8 h-4'
    );
  });

  it('keeps 18 pattern groups and places React 2013 and Ember 2.0 2015', function() {
    var data = loadTreeData({ showGrid: false });
    var react = data.byId.react;
    var ember2 = data.byId['ember-2'];
    var ember = data.byId.ember;

    expect(data.dpatterns).toHaveLength(18);
    expect(data.technologies).toHaveLength(27);
    expect(data.svgenv.maxRows).toBe(35);

    expect(react.name).toBe('React');
    expect(react.year).toBe('2013');
    expect(react.row).toBe(29);
    expect(react.col).toBe(5);
    expect(react.kind).toBe('technology');
    expect(react.classNames).toContain('tech_js');

    expect(ember2.name).toBe('Ember 2.0');
    expect(ember2.year).toBe('2015');
    expect(ember2.row).toBe(32);
    expect(ember2.col).toBe(3);
    expect(ember2.kind).toBe('technology');
    expect(ember2.classNames).toContain('tech_js');

    expect(ember.relatedIds).toContain('ember-2');
    expect(react.relatedIds).toContain('mvw');
    expect(data.byId.mvw.relatedIds).toContain('angular');

    var flux = data.byId.flux;
    expect(flux.name).toBe('Flux');
    expect(flux.year).toBe('2014');
    expect(flux.row).toBe(30);
    expect(flux.col).toBe(data.byId.qt.col);
    expect(flux.relatedIds).toContain('react');

    var uiToolkit = data.byId['ui-toolkit'];
    expect(uiToolkit.name).toBe('UI Toolkit');
    expect(uiToolkit.year).toBe('2024');
    expect(uiToolkit.row).toBe(34);
    expect(uiToolkit.col).toBe(data.byId.mvvm.col);
    expect(uiToolkit.kind).toBe('technology');
    expect(uiToolkit.classNames).toContain('tech_sig');
    expect(uiToolkit.classNames).toContain('tech_unity');
    expect(uiToolkit.relatedIds).toContain('mvvm');
    expect(uiToolkit.relatedIds).toContain('data_binding');

    var umg = data.byId.umg;
    expect(umg.name).toBe('UMG');
    expect(umg.year).toBe('2014');
    expect(umg.row).toBe(31);
    expect(umg.col).toBe(data.byId.qt.col);
    expect(umg.kind).toBe('technology');
    expect(umg.classNames).toContain('tech_sig');
    expect(umg.relatedIds).toContain('document-view');

    var burbeck = data.byId['mvc-burbeck'];
    expect(burbeck.name).toBe('MVC Burbeck');
    expect(burbeck.year).toBe('1987');
    expect(burbeck.row).toBe(5);
    expect(burbeck.col).toBe(data.byId.mvc79.col);
    expect(data.byId.mvc79.children).toContain('mvc-burbeck');
    expect(burbeck.children).toContain('mvc-kp');

    var hmvc = data.byId.hmvc;
    expect(hmvc.name).toBe('HMVC');
    expect(hmvc.year).toBe('2000');
    expect(hmvc.row).toBe(15);
    expect(hmvc.col).toBe(data.byId.pac.col);
    expect(hmvc.relatedIds).toContain('pac');

    var mvc2003 = data.byId['mvc-2003'];
    expect(mvc2003.name).toBe('MVC 2003');
    expect(mvc2003.year).toBe('2003');
    expect(mvc2003.row).toBe(17);
    expect(mvc2003.col).toBe(data.byId.mvc79.col);
    expect(mvc2003.relatedIds).toContain('mvc79');
  });

  it('merges Application Model and MVVM and places WPF and Backbone', function() {
    var data = loadTreeData({ showGrid: false });
    var merged = data.headers.filter(function(header) {
      return header.title === 'Presentation Model / MVVM';
    })[0];

    expect(data.headers).toHaveLength(6);
    expect(data.svgenv.maxCols).toBe(6);
    expect(merged.titleLines.map(function(line) {
      return line.text;
    })).toEqual(['Presentation Model', '/ MVVM']);

    ['am', 'pm', 'mvvm', 'wpf', 'angular', 'knockout', 'ember', 'ember-2', 'ui-toolkit'].forEach(function(id) {
      expect(data.byId[id].col, id).toBe(merged.col);
    });
    expect(data.byId.wpf.year).toBe('2006');
  });

  it('places Qt 2005 and Flux in the Model-View column', function() {
    var data = loadTreeData({ showGrid: false });
    var header = data.headers.filter(function(item) {
      return item.title === 'Model-View';
    })[0];
    var qt = data.byId.qt;

    expect(header.col).toBe(2);
    expect(qt.name).toBe('Qt 4');
    expect(qt.year).toBe('2005');
    expect(qt.row).toBe(21);
    expect(qt.col).toBe(header.col);
    expect(qt.kind).toBe('technology');
    expect(qt.classNames).toContain('tech_sig');
    expect(qt.classNames).toContain('tech_qt');
    expect(data.byId['document-view'].col).toBe(header.col);
    expect(data.byId.swing.col).toBe(header.col);
    expect(data.byId.backbone.col).toBe(header.col);
    expect(data.byId.flux.col).toBe(header.col);
    expect(data.byId.umg.col).toBe(header.col);
  });

  it('places UIKit 2008 in the MVP column and links MVA', function() {
    var data = loadTreeData({ showGrid: false });
    var uikit = data.byId.uikit;

    expect(uikit.name).toBe('UIKit');
    expect(uikit.year).toBe('2008');
    expect(uikit.row).toBe(24);
    expect(uikit.col).toBe(data.byId.mva.col);
    expect(uikit.kind).toBe('technology');
    expect(uikit.classNames).toContain('tech_sig');
    expect(uikit.relatedIds).toContain('mva');
    expect(uikit.relatedIds).toContain('swiftui');
  });

  it('places SwiftUI 2019 in Related Advances', function() {
    var data = loadTreeData({ showGrid: false });
    var swiftui = data.byId.swiftui;
    var header = data.headers.filter(function(item) {
      return item.title === 'Related Advances';
    })[0];

    expect(swiftui.name).toBe('SwiftUI');
    expect(swiftui.year).toBe('2019');
    expect(swiftui.row).toBe(33);
    expect(swiftui.col).toBe(header.col);
    expect(swiftui.kind).toBe('technology');
    expect(swiftui.classNames).toContain('tech_sig');
    expect(swiftui.classNames).toContain('tech_swiftui');
    expect(data.byId['ui-toolkit'].row).toBe(34);
    expect(data.rowDividers.filter(function(divider) {
      return divider.year === 2020;
    })[0].row).toBe(34);
  });

  it('places JavaBeans 1996 in Related Advances and links its related nodes', function() {
    var data = loadTreeData({ showGrid: false });
    var javabeans = data.byId.javabeans;

    expect(javabeans.name).toBe('JavaBeans');
    expect(javabeans.year).toBe('1996');
    expect(javabeans.row).toBe(13);
    expect(javabeans.col).toBe(data.byId.observer.col);

    ['observer', 'data_binding', 'swing', 'model2'].forEach(function(id) {
      expect(data.byId[id].relatedIds, id).toContain('javabeans');
    });
  });
});
