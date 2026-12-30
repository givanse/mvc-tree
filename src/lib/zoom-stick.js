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

  var contentMaxTop = Math.max(0, input.contentHeight - input.controlHeight);
  if (top < 0) {
    top = 0;
  }
  if (top > contentMaxTop) {
    top = contentMaxTop;
  }

  return {
    top: top,
    left: input.paneScrollLeft + (input.paneClientWidth - input.controlWidth) / 2
  };
}
