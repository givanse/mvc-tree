<script>
  import { onMount } from 'svelte';
  import Navbar from './components/Navbar.svelte';
  import MvcTreeSvg from './components/MvcTreeSvg.svelte';
  import ArticlePanel from './components/ArticlePanel.svelte';
  import { loadTreeData } from './lib/data.js';
  import { parseDeepLink } from '../app/lib/deep-link.js';

  const data = loadTreeData();
  const deepLink = parseDeepLink(window.location);

  onMount(function() {
    if (!deepLink.id) {
      return;
    }
    var panel = document.getElementById(deepLink.id);
    if (panel && typeof panel.scrollIntoView === 'function') {
      panel.scrollIntoView();
    }
  });
</script>

<Navbar page="index" />
<div class="mvc_tree_wrapper_scroll">
  <div class="mvc_tree_wrapper">
    <MvcTreeSvg {data} />
  </div>
</div>
<br>
<div class="container">
  {#each data.gridNodes as node (node.id)}
    <ArticlePanel {node} dpatterns={data.dpatterns} compareTo={deepLink.id === node.id ? deepLink.compareTo : ''} />
  {/each}
</div>
