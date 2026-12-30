import { describe, expect, it } from 'vitest';
import { headerStickOffset } from '../src/lib/header-stick.js';

function geometry(overrides) {
  return Object.assign({
    paneTop: 328,
    paneBottom: 3206,
    viewportHeight: 800,
    svgTop: 333,
    svgHeight: 2870,
    zoom: 1,
    svgUserHeight: 2870,
    rowHeight: 82
  }, overrides);
}

describe('header stick offset', function() {
  it('stays at 0 while the top of the tree is on screen', function() {
    expect(headerStickOffset(geometry())).toBe(0);
    expect(headerStickOffset(geometry({ paneTop: -5, paneBottom: 2873, svgTop: 0 }))).toBe(0);
  });

  it('follows window scroll when the desktop pane cannot scroll', function() {
    expect(headerStickOffset(geometry({ paneTop: -405, paneBottom: 2473, svgTop: -400 }))).toBe(400);
  });

  it('follows mobile pane scroll while the pane stays in the viewport', function() {
    expect(headerStickOffset(geometry({
      paneTop: 100,
      paneBottom: 733,
      viewportHeight: 844,
      svgTop: -100,
      svgHeight: 1435,
      zoom: 0.5
    }))).toBe(400);
  });

  it('converts screen pixels into SVG units at the current zoom', function() {
    expect(headerStickOffset(geometry({ paneTop: -610, paneBottom: 5146, svgTop: -600, svgHeight: 5740, zoom: 2 }))).toBe(300);
    expect(headerStickOffset(geometry({ paneTop: -102, paneBottom: 1049, svgTop: -100, svgHeight: 1148, zoom: 0.4 }))).toBe(250);
  });

  it('stops the header row at the bottom of the SVG', function() {
    expect(headerStickOffset(geometry({ paneTop: -2855, paneBottom: 23, svgTop: -2850 }))).toBe(2788);
    expect(headerStickOffset(geometry({ paneTop: -2855, paneBottom: 23, svgTop: -2850, svgHeight: 2860 }))).toBe(2778);
  });

  it('returns 0 when the pane is off screen or the zoom is not positive', function() {
    expect(headerStickOffset(geometry({ paneTop: -2900, paneBottom: -22, svgTop: -2895 }))).toBe(0);
    expect(headerStickOffset(geometry({ paneTop: 900, paneBottom: 3778, svgTop: 905 }))).toBe(0);
    expect(headerStickOffset(geometry({ paneTop: -405, paneBottom: 2473, svgTop: -400, zoom: 0 }))).toBe(0);
  });
});
