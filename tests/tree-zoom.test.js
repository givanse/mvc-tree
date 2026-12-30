import { describe, expect, it } from 'vitest';
import {
  MAX_ZOOM,
  TREE_NATURAL_WIDTH,
  atFitZoom,
  atMaxZoom,
  atMinZoom,
  clampZoom,
  fitZoom,
  minZoom,
  pinchDistance,
  zoomBy
} from '../src/lib/tree-zoom.js';

describe('tree zoom', function() {
  it('clamps zoom into the allowed range', function() {
    expect(clampZoom(0.1, 390)).toBeCloseTo(390 / TREE_NATURAL_WIDTH, 5);
    expect(clampZoom(0.1, TREE_NATURAL_WIDTH)).toBe(1);
    expect(clampZoom(9, 390)).toBe(MAX_ZOOM);
    expect(clampZoom(1.2, 390)).toBe(1.2);
  });

  it('fits the tree into a narrow pane and stays at 1 on a wide pane', function() {
    expect(fitZoom(TREE_NATURAL_WIDTH)).toBe(1);
    expect(fitZoom(TREE_NATURAL_WIDTH + 40)).toBe(1);
    expect(fitZoom(390)).toBeCloseTo(390 / TREE_NATURAL_WIDTH, 5);
    expect(fitZoom(100)).toBeCloseTo(100 / TREE_NATURAL_WIDTH, 5);
  });

  it('does not allow zooming out narrower than the pane width', function() {
    var widthFit = minZoom(390);
    expect(widthFit).toBeCloseTo(390 / TREE_NATURAL_WIDTH, 5);
    expect(zoomBy(widthFit, -0.2, 390)).toBeCloseTo(widthFit, 5);
    expect(zoomBy(1, -0.2, TREE_NATURAL_WIDTH)).toBe(1);
    expect(minZoom(390)).toBeGreaterThan(390 / 2878);
  });

  it('steps zoom in and out', function() {
    expect(zoomBy(1, 0.2, 390)).toBeCloseTo(1.2, 5);
    expect(zoomBy(1, -0.2, 390)).toBeCloseTo(0.8, 5);
  });

  it('measures pinch distance', function() {
    expect(pinchDistance({ x: 0, y: 0 }, { x: 3, y: 4 })).toBe(5);
  });

  it('reports when zoom is at the min or max cap', function() {
    var widthFit = minZoom(390);
    expect(atMinZoom(widthFit, 390)).toBe(true);
    expect(atMinZoom(widthFit + 0.2, 390)).toBe(false);
    expect(atMinZoom(1, TREE_NATURAL_WIDTH)).toBe(true);
    expect(atMinZoom(1.2, TREE_NATURAL_WIDTH)).toBe(false);
    expect(atMaxZoom(MAX_ZOOM)).toBe(true);
    expect(atMaxZoom(MAX_ZOOM - 0.2)).toBe(false);
  });

  it('reports when zoom is already at the default fit zoom', function() {
    var narrowFit = 390 / TREE_NATURAL_WIDTH;
    expect(atFitZoom(1, TREE_NATURAL_WIDTH)).toBe(true);
    expect(atFitZoom(1.2, TREE_NATURAL_WIDTH)).toBe(false);
    expect(atFitZoom(narrowFit, 390)).toBe(true);
    expect(atFitZoom(narrowFit + 0.2, 390)).toBe(false);
  });
});
