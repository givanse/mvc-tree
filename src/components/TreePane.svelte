<script>
  import { onMount, tick } from 'svelte';
  import MvcTreeSvg from './MvcTreeSvg.svelte';
  import { headerStickOffset } from '../lib/header-stick.js';
  import {
    TREE_NATURAL_WIDTH,
    ZOOM_STEP,
    atMaxZoom,
    atMinZoom,
    clampZoom,
    fitZoom,
    pinchDistance,
    pointerPoint,
    zoomBy
  } from '../lib/tree-zoom.js';

  let { data, selectedId = '', lastViewedId = '', openNode } = $props();

  let paneEl = $state(null);
  let wrapperEl = $state(null);
  let zoom = $state(1);
  let paneWidth = $state(0);
  let userAdjusted = $state(false);
  let naturalHeight = $state(2878);
  let stickY = $state(0);
  let pointers = new Map();
  let pinchStartDistance = 0;
  let pinchStartZoom = 1;
  let ignoreClick = false;

  let stageWidth = $derived(TREE_NATURAL_WIDTH * zoom);
  let stageHeight = $derived(naturalHeight * zoom);
  let zoomOutDisabled = $derived(atMinZoom(zoom, paneWidth));
  let zoomInDisabled = $derived(atMaxZoom(zoom));

  function measureNaturalHeight() {
    if (!wrapperEl) {
      return;
    }
    var height = wrapperEl.offsetHeight;
    if (height > 0) {
      naturalHeight = height;
    }
  }

  function syncPaneWidth() {
    paneWidth = paneEl ? paneEl.clientWidth : 0;
  }

  function applyFit() {
    if (userAdjusted || !paneEl) {
      return;
    }
    syncPaneWidth();
    zoom = fitZoom(paneWidth);
  }

  function clampToPane(nextZoom) {
    return clampZoom(nextZoom, paneWidth);
  }

  function onPaneResize() {
    measureNaturalHeight();
    syncPaneWidth();
    if (userAdjusted) {
      zoom = clampToPane(zoom);
      return;
    }
    applyFit();
  }

  async function setZoom(nextZoom, clientX, clientY) {
    if (!paneEl) {
      zoom = clampToPane(nextZoom);
      return;
    }

    var previous = zoom;
    var next = clampToPane(nextZoom);
    if (next === previous) {
      return;
    }

    var rect = paneEl.getBoundingClientRect();
    var focusX = clientX == null ? rect.left + paneEl.clientWidth / 2 : clientX;
    var focusY = clientY == null ? rect.top + paneEl.clientHeight / 2 : clientY;
    var offsetX = focusX - rect.left + paneEl.scrollLeft;
    var offsetY = focusY - rect.top + paneEl.scrollTop;
    var ratio = next / previous;

    zoom = next;
    await tick();
    paneEl.scrollLeft = offsetX * ratio - (focusX - rect.left);
    paneEl.scrollTop = offsetY * ratio - (focusY - rect.top);
  }

  function markAdjusted() {
    userAdjusted = true;
  }

  function zoomIn() {
    markAdjusted();
    setZoom(zoomBy(zoom, ZOOM_STEP, paneWidth));
  }

  function zoomOut() {
    markAdjusted();
    setZoom(zoomBy(zoom, -ZOOM_STEP, paneWidth));
  }

  function resetZoom() {
    userAdjusted = false;
    applyFit();
  }

  function onPointerDown(event) {
    pointers.set(event.pointerId, pointerPoint(event));
    if (pointers.size === 2) {
      ignoreClick = true;
      var points = Array.from(pointers.values());
      pinchStartDistance = pinchDistance(points[0], points[1]);
      pinchStartZoom = zoom;
      markAdjusted();
    }
  }

  function onPointerMove(event) {
    if (!pointers.has(event.pointerId)) {
      return;
    }
    pointers.set(event.pointerId, pointerPoint(event));
    if (pointers.size < 2 || pinchStartDistance <= 0) {
      return;
    }
    event.preventDefault();
    var points = Array.from(pointers.values());
    var distance = pinchDistance(points[0], points[1]);
    var midX = (points[0].x + points[1].x) / 2;
    var midY = (points[0].y + points[1].y) / 2;
    setZoom(pinchStartZoom * (distance / pinchStartDistance), midX, midY);
  }

  function onPointerUp(event) {
    pointers.delete(event.pointerId);
    if (pointers.size < 2) {
      pinchStartDistance = 0;
    }
  }

  function onWheel(event) {
    if (!event.ctrlKey && !event.metaKey) {
      return;
    }
    event.preventDefault();
    markAdjusted();
    var direction = event.deltaY < 0 ? ZOOM_STEP : -ZOOM_STEP;
    setZoom(zoomBy(zoom, direction, paneWidth), event.clientX, event.clientY);
  }

  function onTouchMove(event) {
    if (event.touches.length === 2) {
      event.preventDefault();
    }
  }

  function onClickCapture(event) {
    if (!ignoreClick) {
      return;
    }
    event.preventDefault();
    event.stopPropagation();
    ignoreClick = false;
  }

  function measureStick() {
    var pane = paneEl.getBoundingClientRect();
    var svg = wrapperEl.firstElementChild.getBoundingClientRect();
    stickY = headerStickOffset({
      paneTop: pane.top,
      paneBottom: pane.bottom,
      viewportHeight: window.innerHeight,
      svgTop: svg.top,
      svgHeight: svg.height,
      zoom: zoom,
      svgUserHeight: data.svgenv.viewBoxH,
      rowHeight: data.svgenv.rowH
    });
  }

  $effect(measureStick);

  onMount(function() {
    measureNaturalHeight();
    syncPaneWidth();
    applyFit();

    var resizeObserver = null;
    if (typeof ResizeObserver === 'function' && paneEl) {
      resizeObserver = new ResizeObserver(onPaneResize);
      resizeObserver.observe(paneEl);
      if (wrapperEl) {
        resizeObserver.observe(wrapperEl);
      }
    }

    window.addEventListener('resize', onPaneResize);

    if (paneEl) {
      paneEl.addEventListener('wheel', onWheel, { passive: false });
      paneEl.addEventListener('touchmove', onTouchMove, { passive: false });
    }

    return function() {
      window.removeEventListener('resize', onPaneResize);
      if (resizeObserver) {
        resizeObserver.disconnect();
      }
      if (paneEl) {
        paneEl.removeEventListener('wheel', onWheel);
        paneEl.removeEventListener('touchmove', onTouchMove);
      }
    };
  });
</script>

<svelte:window onscroll={measureStick} onresize={measureStick} />

<div class="tree-canvas">
  <div class="tree-zoom-controls" role="group" aria-label="Tree zoom">
    <button type="button" class="tree-zoom-button" onclick={zoomOut} disabled={zoomOutDisabled} aria-label="Zoom out">−</button>
    <button type="button" class="tree-zoom-button" onclick={resetZoom} aria-label="Reset zoom">Reset</button>
    <button type="button" class="tree-zoom-button" onclick={zoomIn} disabled={zoomInDisabled} aria-label="Zoom in">+</button>
  </div>
  <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
  <div
    class="mvc_tree_wrapper_scroll"
    bind:this={paneEl}
    tabindex="0"
    role="region"
    aria-label="MVC family tree diagram"
    data-zoom={zoom.toFixed(3)}
    onscroll={measureStick}
    onpointerdown={onPointerDown}
    onpointermove={onPointerMove}
    onpointerup={onPointerUp}
    onpointercancel={onPointerUp}
    onclickcapture={onClickCapture}
  >
    <div class="mvc_tree_zoom_stage" style={'width:' + stageWidth + 'px;height:' + stageHeight + 'px;'}>
      <div
        class="mvc_tree_wrapper"
        bind:this={wrapperEl}
        style={'transform:scale(' + zoom + ');transform-origin:0 0;'}
      >
        <MvcTreeSvg {data} {selectedId} {lastViewedId} {openNode} {stickY} />
      </div>
    </div>
  </div>
</div>
