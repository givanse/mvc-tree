<script>
  import { onMount } from 'svelte';
  import Navbar from './components/Navbar.svelte';
  import Footer from './components/Footer.svelte';
  import MvcTreeSvg from './components/MvcTreeSvg.svelte';
  import ArticlePanel from './components/ArticlePanel.svelte';
  import { loadTreeData } from './lib/data.js';
  import { relationshipItems } from './lib/tree-relationships.js';
  import { parseDeepLink } from '../app/lib/deep-link.js';
  import { focusEntry } from './lib/scroll.js';

  const data = loadTreeData();
  const relationships = relationshipItems(data);
  const deepLink = parseDeepLink(typeof window === 'undefined' ? {} : window.location);

  let selectedId = $state('');
  let lastViewedId = $state('');

  function isTreeNode(id) {
    return Boolean(id && data.byId[id]);
  }

  function openNode(id) {
    selectedId = id;
    lastViewedId = '';
  }

  function returnToTree(id) {
    lastViewedId = id;
    selectedId = '';
  }

  function entryIdFromHash() {
    var parsed = parseDeepLink(window.location);
    return parsed.id;
  }

  function onHashChange() {
    var id = entryIdFromHash();
    if (!id || id === 'entries' || id === 'mvc_tree' || id === 'top') {
      return;
    }
    if (isTreeNode(id) && !(lastViewedId === id && selectedId === '')) {
      openNode(id);
    }
    focusEntry(id);
  }

  onMount(function() {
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
  <div class="visually-hidden tree-relationships">
    <h2>Pattern relationships</h2>
    <ul>
      {#each relationships as item (item.id)}
        <li>{item.text}</li>
      {/each}
    </ul>
  </div>
  <div class="container entries" id="entries">
    {#each data.gridNodes as node (node.id)}
      <ArticlePanel {node} dpatterns={data.dpatterns} compareTo={deepLink.id === node.id ? deepLink.compareTo : ''} {returnToTree} />
    {/each}
  </div>
</main>
<Footer />
