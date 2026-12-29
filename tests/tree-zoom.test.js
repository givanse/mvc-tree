import { describe, expect, it } from 'vitest';
import {
  MAX_ZOOM,
  MIN_ZOOM,
  TREE_NATURAL_WIDTH,
  clampZoom,
  fitZoom,
  pinchDistance,
  zoomBy
} from '../src/lib/tree-zoom.js';

describe('tree zoom', function() {
  it('clamps zoom into the allowed range', function() {
    expect(clampZoom(0.1)).toBe(MIN_ZOOM);
    expect(clampZoom(9)).toBe(MAX_ZOOM);
    expect(clampZoom(1.2)).toBe(1.2);
  });

  it('fits the tree into a narrow pane and stays at 1 on a wide pane', function() {
    expect(fitZoom(TREE_NATURAL_WIDTH)).toBe(1);
    expect(fitZoom(TREE_NATURAL_WIDTH + 40)).toBe(1);
    expect(fitZoom(390)).toBeCloseTo(390 / TREE_NATURAL_WIDTH, 5);
    expect(fitZoom(100)).toBe(MIN_ZOOM);
  });

  it('steps zoom in and out', function() {
    expect(zoomBy(1, 0.2)).toBeCloseTo(1.2, 5);
    expect(zoomBy(MIN_ZOOM, -0.2)).toBe(MIN_ZOOM);
  });

  it('measures pinch distance', function() {
    expect(pinchDistance({ x: 0, y: 0 }, { x: 3, y: 4 })).toBe(5);
  });
});
