export var TREE_NATURAL_WIDTH = 1100;
export var MAX_ZOOM = 2.5;
export var ZOOM_STEP = 0.2;

export function minZoom(paneWidth) {
  if (!paneWidth || paneWidth >= TREE_NATURAL_WIDTH) {
    return 1;
  }
  return paneWidth / TREE_NATURAL_WIDTH;
}

export function clampZoom(value, paneWidth) {
  var next = Number(value);
  if (!isFinite(next)) {
    return 1;
  }
  var min = minZoom(paneWidth);
  if (next < min) {
    return min;
  }
  if (next > MAX_ZOOM) {
    return MAX_ZOOM;
  }
  return next;
}

export function atMinZoom(zoom, paneWidth) {
  return zoom <= minZoom(paneWidth);
}

export function atMaxZoom(zoom) {
  return zoom >= MAX_ZOOM;
}

export function fitZoom(paneWidth) {
  return minZoom(paneWidth);
}

export function atFitZoom(zoom, paneWidth) {
  return zoom <= fitZoom(paneWidth);
}

export function zoomBy(current, delta, paneWidth) {
  return clampZoom(current + delta, paneWidth);
}

export function pinchDistance(first, second) {
  var dx = first.x - second.x;
  var dy = first.y - second.y;
  return Math.sqrt(dx * dx + dy * dy);
}

export function pointerPoint(event) {
  return {
    x: event.clientX,
    y: event.clientY
  };
}
