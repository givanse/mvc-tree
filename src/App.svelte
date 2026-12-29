<script>
  import { onMount } from 'svelte';
  import Navbar from './components/Navbar.svelte';
  import Footer from './components/Footer.svelte';
  import MvcTreeSvg from './components/MvcTreeSvg.svelte';
  import ArticlePanel from './components/ArticlePanel.svelte';
  import { loadTreeData } from './lib/data.js';
  import { parseDeepLink } from '../app/lib/deep-link.js';

  const data = loadTreeData();
  const deepLink = parseDeepLink(typeof window === 'undefined' ? {} : window.location);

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
<h1 class="sr-only">MVC Family Tree: a chronological visualization of the MVC pattern family</h1>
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
<Footer />
