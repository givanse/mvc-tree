import { visiblePaneClip } from './header-stick.js';

export function zoomStickPosition(input) {
  var clip = visiblePaneClip(input);
  var visibleTop;
  var visibleBottom;
  if (clip) {
    visibleTop = input.paneScrollTop + (clip.clipTop - input.paneTop);
    visibleBottom = input.paneScrollTop + (clip.clipBottom - input.paneTop);
  } else {
    visibleTop = input.paneScrollTop;
    visibleBottom = input.paneScrollTop + (input.paneBottom - input.paneTop);
  }
  var top = visibleBottom - input.controlHeight - input.gap;
  var maxTop = visibleBottom - input.controlHeight;
  if (top > maxTop) {
    top = maxTop;
  }
  if (top < visibleTop) {
    top = visibleTop;
  }

  return {
    top: top,
    left: input.paneScrollLeft + (input.paneClientWidth - input.controlWidth) / 2
  };
}
