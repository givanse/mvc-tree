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

var arrivalObserver = null;

export function pulseTreeNodeOnArrival(id) {
  if (arrivalObserver) {
    arrivalObserver.disconnect();
    arrivalObserver = null;
  }

  var group = document.querySelector('#mvc_tree g[data-node-id="' + id + '"]');
  if (!group) {
    return;
  }

  group.removeAttribute('data-arriving');
  if (typeof IntersectionObserver === 'undefined') {
    group.setAttribute('data-arriving', '');
    return;
  }

  arrivalObserver = new IntersectionObserver(function(entries, observer) {
    var visible = entries.some(function(entry) {
      return entry.isIntersecting;
    });
    if (!visible) {
      return;
    }
    observer.disconnect();
    arrivalObserver = null;
    group.setAttribute('data-arriving', '');
  });
  arrivalObserver.observe(group);
}
