export function prefersReducedMotion() {
  return typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function scrollBehavior() {
  if (prefersReducedMotion()) {
    return 'auto';
  }
  return 'smooth';
}

export function scrollIntoViewRespectingMotion(el, options) {
  if (!el || typeof el.scrollIntoView !== 'function') {
    return;
  }

  var opts = options || {};
  el.scrollIntoView({
    behavior: scrollBehavior(),
    block: opts.block || 'start',
    inline: opts.inline || 'nearest'
  });
}

export function focusWithoutScroll(el) {
  if (el && typeof el.focus === 'function') {
    el.focus({ preventScroll: true });
  }
}

export function focusEntry(id) {
  var panel = document.getElementById(id);
  if (!panel) {
    return;
  }

  scrollIntoViewRespectingMotion(panel, { block: 'start' });
  focusWithoutScroll(panel.querySelector('h2'));
}

export function focusTreeNode(id) {
  var group = document.querySelector('#mvc_tree g[data-node-id="' + id + '"]');
  if (!group) {
    return;
  }

  scrollIntoViewRespectingMotion(group, { block: 'center', inline: 'center' });
  focusWithoutScroll(group);
}

var arrivalWaitId = 0;
var arrivalFrame = 0;
var arrivalScrollGraceMs = 200;

function stopArrivalWait() {
  arrivalWaitId += 1;
  if (arrivalFrame) {
    cancelAnimationFrame(arrivalFrame);
    arrivalFrame = 0;
  }
}

function treeNodeIsVisible(group) {
  var rect = group.getBoundingClientRect();
  if (rect.width <= 0 || rect.height <= 0) {
    return false;
  }

  var inWindow = rect.bottom > 0 && rect.top < window.innerHeight &&
    rect.right > 0 && rect.left < window.innerWidth;
  if (!inWindow) {
    return false;
  }

  var wrap = document.querySelector('.mvc_tree_wrapper_scroll');
  if (!wrap) {
    return true;
  }

  var wrapRect = wrap.getBoundingClientRect();
  return rect.bottom > wrapRect.top && rect.top < wrapRect.bottom &&
    rect.right > wrapRect.left && rect.left < wrapRect.right;
}

function readTreeScroll() {
  var wrap = document.querySelector('.mvc_tree_wrapper_scroll');
  return {
    y: window.scrollY,
    top: wrap ? wrap.scrollTop : 0,
    left: wrap ? wrap.scrollLeft : 0
  };
}

function treeScrollMoved(a, b) {
  return a.y !== b.y || a.top !== b.top || a.left !== b.left;
}

export function pulseTreeNodeOnArrival(id) {
  stopArrivalWait();

  var group = document.querySelector('#mvc_tree g[data-node-id="' + id + '"]');
  if (!group) {
    return;
  }

  group.removeAttribute('data-arriving');

  var waitId = arrivalWaitId;
  var startedAt = performance.now();
  var startScroll = readTreeScroll();
  var lastScroll = startScroll;
  var sawScroll = false;

  function tick(now) {
    if (waitId !== arrivalWaitId) {
      return;
    }

    var current = readTreeScroll();
    if (treeScrollMoved(current, startScroll) || treeScrollMoved(current, lastScroll)) {
      sawScroll = true;
    }

    var idle = !treeScrollMoved(current, lastScroll);
    lastScroll = current;
    var waitedForScroll = sawScroll || now - startedAt >= arrivalScrollGraceMs;
    if (treeNodeIsVisible(group) && idle && waitedForScroll) {
      arrivalFrame = 0;
      group.setAttribute('data-arriving', '');
      return;
    }

    arrivalFrame = requestAnimationFrame(tick);
  }

  arrivalFrame = requestAnimationFrame(tick);
}
