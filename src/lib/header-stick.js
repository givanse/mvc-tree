export function visiblePaneClip(input) {
  var clipTop = Math.max(input.paneTop, 0);
  var clipBottom = Math.min(input.paneBottom, input.viewportHeight);
  if (clipBottom <= clipTop) {
    return null;
  }
  return {
    clipTop: clipTop,
    clipBottom: clipBottom
  };
}

export function headerStickOffset(input) {
  var clip = visiblePaneClip(input);
  if (!clip || input.zoom <= 0) {
    return 0;
  }

  var offset = (clip.clipTop - input.svgTop) / input.zoom;
  if (offset <= 0) {
    return 0;
  }

  var svgBottom = Math.min(input.svgUserHeight, input.svgHeight / input.zoom);
  var maxOffset = Math.max(0, svgBottom - input.rowHeight);
  return Math.min(offset, maxOffset);
}
