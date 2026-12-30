import { describe, expect, it } from 'vitest';
import { visiblePaneClip } from '../src/lib/header-stick.js';
import { zoomStickPosition } from '../src/lib/zoom-stick.js';

function clipGeometry(overrides) {
  return Object.assign({
    paneTop: 328,
    paneBottom: 3206,
    viewportHeight: 800
  }, overrides);
}

function zoomGeometry(overrides) {
  return Object.assign({
    paneTop: 328,
    paneBottom: 3206,
    viewportHeight: 800,
    paneScrollTop: 0,
    paneScrollLeft: 0,
    paneClientWidth: 1100,
    controlHeight: 52,
    controlWidth: 200,
    gap: 8,
    contentHeight: 2878
  }, overrides);
}

describe('visible pane clip', function() {
  it('clips a desktop pane that grows past the window', function() {
    expect(visiblePaneClip(clipGeometry())).toEqual({
      clipTop: 328,
      clipBottom: 800
    });
  });

  it('follows window scroll when the desktop pane cannot scroll', function() {
    expect(visiblePaneClip(clipGeometry({
      paneTop: -405,
      paneBottom: 2473
    }))).toEqual({
      clipTop: 0,
      clipBottom: 800
    });
  });

  it('uses the pane box while a mobile pane stays in the viewport', function() {
    expect(visiblePaneClip(clipGeometry({
      paneTop: 100,
      paneBottom: 733,
      viewportHeight: 844
    }))).toEqual({
      clipTop: 100,
      clipBottom: 733
    });
  });

  it('returns null when the pane leaves the viewport', function() {
    expect(visiblePaneClip(clipGeometry({
      paneTop: -2900,
      paneBottom: -22
    }))).toBe(null);
    expect(visiblePaneClip(clipGeometry({
      paneTop: 900,
      paneBottom: 3778
    }))).toBe(null);
  });
});

describe('zoom stick position', function() {
  it('places the controls at the bottom of the visible desktop clip', function() {
    expect(zoomStickPosition(zoomGeometry())).toEqual({
      top: 412,
      left: 450
    });
  });

  it('follows window scroll when the desktop pane cannot scroll', function() {
    expect(zoomStickPosition(zoomGeometry({
      paneTop: -405,
      paneBottom: 2473
    }))).toEqual({
      top: 1145,
      left: 450
    });
  });

  it('follows mobile pane scroll while the pane stays in the viewport', function() {
    expect(zoomStickPosition(zoomGeometry({
      paneTop: 100,
      paneBottom: 733,
      viewportHeight: 844,
      paneScrollTop: 200,
      paneClientWidth: 390
    }))).toEqual({
      top: 773,
      left: 95
    });
  });

  it('stays in CSS pixels and does not convert through zoom', function() {
    var position = zoomStickPosition(zoomGeometry({
      paneTop: -102,
      paneBottom: 1049,
      controlHeight: 52,
      gap: 8
    }));
    expect(position).toEqual({
      top: 842,
      left: 450
    });
  });

  it('pins the controls to the pane bottom when the pane leaves the viewport', function() {
    expect(zoomStickPosition(zoomGeometry({
      paneTop: -2900,
      paneBottom: -22
    }))).toEqual({
      top: 2818,
      left: 450
    });
    expect(zoomStickPosition(zoomGeometry({
      paneTop: 900,
      paneBottom: 3778
    }))).toEqual({
      top: 2818,
      left: 450
    });
  });

  it('adds pane scrollLeft so horizontal scroll does not drag the controls', function() {
    expect(zoomStickPosition(zoomGeometry({
      paneScrollLeft: 60,
      paneClientWidth: 390,
      controlWidth: 200
    }))).toEqual({
      top: 412,
      left: 155
    });
  });

  it('keeps the controls inside a clip shorter than the control bar', function() {
    expect(zoomStickPosition(zoomGeometry({
      paneTop: 100,
      paneBottom: 140,
      viewportHeight: 844,
      paneScrollTop: 20
    }))).toEqual({
      top: 20,
      left: 450
    });
  });

  it('keeps the controls inside the pane content when a short clip sits near the end', function() {
    expect(zoomStickPosition(zoomGeometry({
      paneTop: 820,
      paneBottom: 1453,
      viewportHeight: 844,
      paneScrollTop: 1033,
      paneClientWidth: 390,
      contentHeight: 1057
    }))).toEqual({
      top: 1005,
      left: 95
    });
  });
});
