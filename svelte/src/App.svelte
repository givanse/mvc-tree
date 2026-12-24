<script>
  import { onMount } from 'svelte';
  import Navbar from './components/Navbar.svelte';
  import OverlayDrawer from './components/OverlayDrawer.svelte';
  import MvcTreeSvg from './components/MvcTreeSvg.svelte';
  import ArticlePanel from './components/ArticlePanel.svelte';
  import { loadTreeData } from './lib/data.js';
  import { CHECKBOXES_LIST, initialOverlayChecked } from './lib/overlays.js';

  const data = loadTreeData();

  let overlayChecked = $state(initialOverlayChecked());
  let masterChecked = $state(false);

  function toggleOverlay(overlayClassName) {
    masterChecked = false;
    overlayChecked[overlayClassName] = !overlayChecked[overlayClassName];
  }

  function toggleMaster() {
    masterChecked = !masterChecked;
    CHECKBOXES_LIST.forEach(function(item) {
      overlayChecked[item.overlayClassName] = masterChecked;
    });
  }

  onMount(function() {
    if (!window.location.hash) {
      return;
    }
    var panel = document.getElementById(window.location.hash.slice(1));
    if (panel && typeof panel.scrollIntoView === 'function') {
      panel.scrollIntoView();
    }
  });
</script>

<Navbar page="index" />
<OverlayDrawer {overlayChecked} {masterChecked} onToggle={toggleOverlay} onToggleMaster={toggleMaster} />
<div class="mvc_tree_wrapper_scroll">
  <div class="mvc_tree_wrapper">
    <MvcTreeSvg {data} {overlayChecked} />
  </div>
</div>
<br>
<div class="container">
  {#each data.gridNodes as node (node.id)}
    <ArticlePanel {node} dpatterns={data.dpatterns} />
  {/each}
</div>
