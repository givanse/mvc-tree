export function headerStickOffset(input) {
  var clipTop = Math.max(input.paneTop, 0);
  var clipBottom = Math.min(input.paneBottom, input.viewportHeight);
  if (clipBottom <= clipTop || input.zoom <= 0) {
    return 0;
  }

  var offset = (clipTop - input.svgTop) / input.zoom;
  if (offset <= 0) {
    return 0;
  }

  var svgBottom = Math.min(input.svgUserHeight, input.svgHeight / input.zoom);
  var maxOffset = Math.max(0, svgBottom - input.rowHeight);
  return Math.min(offset, maxOffset);
}
