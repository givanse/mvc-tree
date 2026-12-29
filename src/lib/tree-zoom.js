export var TREE_NATURAL_WIDTH = 1100;
export var MIN_ZOOM = 0.28;
export var MAX_ZOOM = 2.5;
export var ZOOM_STEP = 0.2;

export function clampZoom(value) {
  var next = Number(value);
  if (!isFinite(next)) {
    return 1;
  }
  if (next < MIN_ZOOM) {
    return MIN_ZOOM;
  }
  if (next > MAX_ZOOM) {
    return MAX_ZOOM;
  }
  return next;
}

export function fitZoom(paneWidth) {
  if (!paneWidth || paneWidth >= TREE_NATURAL_WIDTH) {
    return 1;
  }
  return clampZoom(paneWidth / TREE_NATURAL_WIDTH);
}

export function zoomBy(current, delta) {
  return clampZoom(current + delta);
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
