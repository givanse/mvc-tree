<script>
  import { onMount, tick } from 'svelte';
  import Navbar from './components/Navbar.svelte';
  import Footer from './components/Footer.svelte';
  import MvcTreeSvg from './components/MvcTreeSvg.svelte';
  import ArticlePanel from './components/ArticlePanel.svelte';
  import { loadTreeData } from './lib/data.js';
  import { relationshipItems } from './lib/tree-relationships.js';
  import { parseDeepLink } from '../app/lib/deep-link.js';
  import { focusEntry, focusTreeNode } from './lib/scroll.js';
  import {
    DECADE_STARTS,
    defaultTreeView,
    nodeKindLabel,
    timelineGroups
  } from './lib/timeline.js';

  const data = loadTreeData();
  const relationships = relationshipItems(data);
  const deepLink = parseDeepLink(typeof window === 'undefined' ? {} : window.location);

  let selectedId = $state('');
  let lastViewedId = $state('');
  let query = $state('');
  let decade = $state('');
  let treeView = $state('full');
  let viewReady = $state(false);

  let visibleTimeline = $derived(timelineGroups(data.gridNodes, query, decade));
  let selectedNode = $derived(selectedId ? data.byId[selectedId] : null);
  let currentEntryId = $derived(selectedId || lastViewedId);

  function isTreeNode(id) {
    return Boolean(id && data.byId[id]);
  }

  function openNode(id) {
    selectedId = id;
    lastViewedId = '';
  }

  async function returnToTree(id) {
    lastViewedId = id;
    selectedId = '';
    treeView = 'full';
    await tick();
    focusTreeNode(id);
  }

  function entryIdFromHash() {
    var parsed = parseDeepLink(window.location);
    return parsed.id;
  }

  function onHashChange() {
    var id = entryIdFromHash();
    if (!id || id === 'entries' || id === 'mvc_tree' || id === 'top' || id === 'timeline' || id === 'entry-search') {
      return;
    }
    if (isTreeNode(id) && !(lastViewedId === id && selectedId === '')) {
      openNode(id);
    }
    focusEntry(id);
  }

  function showFullTree() {
    treeView = 'full';
  }

  function showTimeline() {
    treeView = 'timeline';
  }

  function setDecade(nextDecade) {
    decade = nextDecade;
  }

  function focusSearch() {
    var input = document.getElementById('entry-search');
    if (!input) {
      return;
    }
    input.focus();
    input.scrollIntoView({ block: 'center' });
  }

  function goToTree() {
    var target = document.getElementById(treeView === 'full' ? 'mvc_tree' : 'timeline');
    if (target) {
      target.scrollIntoView({ block: 'start' });
    }
  }

  onMount(function() {
    treeView = defaultTreeView();
    viewReady = true;
    window.addEventListener('hashchange', onHashChange);
    if (deepLink.id) {
      if (isTreeNode(deepLink.id)) {
        openNode(deepLink.id);
      }
      focusEntry(deepLink.id);
    }
    return function() {
      window.removeEventListener('hashchange', onHashChange);
    };
  });
</script>

<a class="skip-link" href="#entries">Skip to entries</a>
<Navbar page="index" />
<main>
  <h1>How MVC and related UI patterns evolved since 1979. Tap a pattern to read about it.</h1>

  <div class="entry-filters" id="entry-search-panel">
    <label class="search-label" for="entry-search">Search entries</label>
    <input
      id="entry-search"
      class="form-control entry-search"
      type="search"
      bind:value={query}
      autocomplete="off"
    >
    <div class="decade-filters" role="group" aria-label="Filter by decade">
      <button
        type="button"
        class="decade-filter"
        aria-pressed={decade === ''}
        onclick={function() { setDecade(''); }}
      >All decades</button>
      {#each DECADE_STARTS as start (start)}
        <button
          type="button"
          class="decade-filter"
          aria-pressed={decade === start}
          onclick={function() { setDecade(start); }}
        >{start}s</button>
      {/each}
    </div>
  </div>

  <div class="view-controls">
    <button type="button" class="view-toggle show-full-tree" onclick={showFullTree}>Show full tree</button>
    <button type="button" class="view-toggle show-timeline" onclick={showTimeline}>Show timeline</button>
  </div>

  <div class="reading-layout">
  <div
    class="diagram-shell"
    data-tree-view={viewReady ? treeView : undefined}
  >
    <section class="timeline-view" id="timeline" aria-labelledby="timeline-heading">
      <h2 id="timeline-heading">Timeline</h2>
      {#if visibleTimeline.length === 0}
        <p>No entries match this search.</p>
      {/if}
      {#each visibleTimeline as group (group.decade)}
        <section class="timeline-decade" aria-labelledby={'decade-' + group.decade}>
          <h3 id={'decade-' + group.decade}>{group.decade}s</h3>
          <ol class="timeline-list">
            {#each group.nodes as node (node.id)}
              <li>
                <a class="timeline-item" href={'#' + node.id}>
                  <span class="timeline-name">{node.name}</span>
                  <span class="timeline-year">{node.year}</span>
                  <span class="timeline-kind">{nodeKindLabel(node)}</span>
                </a>
              </li>
            {/each}
          </ol>
        </section>
      {/each}
    </section>

    <div class="full-tree-view">
      <p class="tree-swipe-hint">Swipe sideways to see the rest of the tree.</p>
      <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
      <div
        class="mvc_tree_wrapper_scroll"
        tabindex="0"
        role="region"
        aria-label="MVC family tree diagram"
      >
        <div class="mvc_tree_wrapper">
          <MvcTreeSvg {data} {selectedId} {lastViewedId} {openNode} />
        </div>
      </div>
    </div>
  </div>

  <div class="tree-legend">
    <p>Rectangles are design patterns. Ellipses are technologies.</p>
    <p>Solid lines show how patterns evolved. Dashed lines link related technologies.</p>
    <p>Technology colors:</p>
    <ul>
      <li><span class="legend-swatch tech_hist" aria-hidden="true"></span> Historical</li>
      <li><span class="legend-swatch tech_sig" aria-hidden="true"></span> Significant</li>
      <li><span class="legend-swatch tech_java" aria-hidden="true"></span> Java</li>
      <li><span class="legend-swatch tech_js" aria-hidden="true"></span> JavaScript</li>
      <li><span class="legend-swatch tech_ms" aria-hidden="true"></span> Microsoft</li>
      <li><span class="legend-swatch tech_php" aria-hidden="true"></span> PHP</li>
      <li><span class="legend-swatch tech_python" aria-hidden="true"></span> Python</li>
      <li><span class="legend-swatch tech_ruby" aria-hidden="true"></span> Ruby</li>
      <li><span class="legend-swatch tech_smalltalk" aria-hidden="true"></span> Smalltalk</li>
    </ul>
  </div>
  <p><a class="browse-entries" href="#entries">Browse all 45 entries</a></p>

  <aside class="selected-entry-panel" aria-live="polite">
    {#if selectedNode}
      <p>Selected entry: {selectedNode.year} {selectedNode.name}</p>
    {:else}
      <p>Select a pattern to read it beside the tree.</p>
    {/if}
  </aside>
  <div class="container entries" id="entries">
    {#each data.gridNodes as node (node.id)}
      <ArticlePanel {node} dpatterns={data.dpatterns} compareTo={deepLink.id === node.id ? deepLink.compareTo : ''} {returnToTree} />
    {/each}
  </div>
  </div>

  <div class="visually-hidden tree-relationships">
    <h2>Pattern relationships</h2>
    <ul>
      {#each relationships as item (item.id)}
        <li>{item.text}</li>
      {/each}
    </ul>
  </div>
</main>
<nav class="mobile-bottom-bar" aria-label="Page">
  <button type="button" class="bottom-bar-control" onclick={goToTree}>Tree</button>
  <button type="button" class="bottom-bar-control" onclick={focusSearch}>Search</button>
  {#if currentEntryId && data.byId[currentEntryId]}
    <a class="bottom-bar-control" href={'#' + currentEntryId}>{data.byId[currentEntryId].name}</a>
  {:else}
    <a class="bottom-bar-control" href="#entries">Entries</a>
  {/if}
</nav>
<Footer />
