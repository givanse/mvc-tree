<script>
  import { onMount } from 'svelte';
  import { articleHtmlFor } from '../lib/articles.js';
  import { focusTreeNode } from '../lib/scroll.js';

  let { node, dpatterns, compareTo = '', returnToTree } = $props();

  let selectedCompareId = $state('');

  onMount(function() {
    if (compareTo) {
      selectedCompareId = compareTo;
    }
  });

  let compareOptions = $derived(dpatterns.filter(function(pattern) {
    return pattern.id !== node.id && pattern.definitions && pattern.definitions.length;
  }).sort(function(a, b) {
    if (a.name < b.name) {
      return -1;
    }
    if (a.name > b.name) {
      return 1;
    }
    return 0;
  }));

  let comparedPattern = $derived(compareOptions.find(function(pattern) {
    return pattern.id === selectedCompareId;
  }));

  function onBackToTree(event) {
    event.preventDefault();
    returnToTree(node.id);
    focusTreeNode(node.id);
  }

  function clearCompare() {
    selectedCompareId = '';
  }
</script>

{#snippet definitionItems(definitions)}
  {#each definitions || [] as definition}
    <li class="list-group-item"><b>{definition.term}</b>: {definition.text}</li>
  {/each}
{/snippet}

<div id={node.id} class="text_box_info" itemscope itemtype="http://schema.org/WebPageElement">
  <div class="panel {node.author ? 'panel-primary' : 'panel-info'}">
    <div class="panel-heading">
      <h2 class="panel-title" itemprop="headline" tabindex="-1">{node.year} {node.name}</h2>
      <a
        class="back-to-tree"
        href="#mvc_tree"
        aria-label={'Back to tree from ' + node.name}
        onclick={onBackToTree}
      >Back to tree</a>
    </div>
    <div class="panel-body">
      <div class="article-text" itemprop="text">{@html articleHtmlFor(node)}</div>
      {#if node.definitions && node.definitions.length}
        <div itemscope itemtype="http://schema.org/Table">
          <h3 class="bg-info text-info">Pattern Elements</h3>
          <div class="pattern-compare">
            <div class="pattern-compare-original">
              <h4>{node.name}</h4>
              <ul class="list-group">{@render definitionItems(node.definitions)}</ul>
            </div>
            <div class="pattern-compare-controls">
              <label for={'compare-' + node.id}>Compare {node.name} with…</label>
              <select
                id={'compare-' + node.id}
                class="form-control c-select"
                bind:value={selectedCompareId}
              >
                <option value="">No comparison</option>
                {#each compareOptions as pattern (pattern.id)}
                  <option value={pattern.id}>{pattern.name}</option>
                {/each}
              </select>
              <button type="button" class="compare-clear" onclick={clearCompare}>Clear</button>
            </div>
            <div class="pattern-compare-compared">
              {#if comparedPattern}
                <h4>{comparedPattern.name}</h4>
              {/if}
              <ul class="list-group compare_to">{@render definitionItems(comparedPattern && comparedPattern.definitions)}</ul>
            </div>
          </div>
        </div>
      {/if}
    </div>
  </div>
</div>
