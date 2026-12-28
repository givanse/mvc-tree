<script>
  import { onMount } from 'svelte';
  import { articleHtmlFor } from '../lib/articles.js';

  let { node, dpatterns, compareTo = '' } = $props();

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
    var group = document.querySelector('#mvc_tree g[data-node-id="' + node.id + '"]');
    if (group && typeof group.scrollIntoView === 'function') {
      group.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'center' });
    }
  }
</script>

{#snippet definitionItems(definitions)}
  {#each definitions || [] as definition}
    <li class="list-group-item"><b>{definition.term}</b>: {definition.text}</li>
  {/each}
{/snippet}

{#snippet compareSelect()}
  <select class="form-control c-select" aria-label="Compare pattern elements to" bind:value={selectedCompareId}>
    <option value="" selected hidden>compare to:</option>
    {#each compareOptions as pattern (pattern.id)}
      <option value={pattern.id}>{pattern.name}</option>
    {/each}
  </select>
{/snippet}

<div id={node.id} class="row text_box_info" itemscope itemtype="http://schema.org/WebPageElement">
  <div class="panel {node.author ? 'panel-primary' : 'panel-info'}">
    <div class="panel-heading">
      <h3 class="panel-title" itemprop="headline">{node.year} {node.name}</h3>
      <div class="pull-right button_top">
        <a href="#mvc_tree" aria-label={'Back to ' + node.name + ' on the tree'} onclick={onBackToTree}>
          <span class="glyphicon glyphicon-triangle-top" aria-hidden="true"></span>
        </a>
      </div>
    </div>
    <div class="panel-body">
      <div itemprop="text">{@html articleHtmlFor(node)}</div>
      {#if node.definitions && node.definitions.length}
        <div itemscope itemtype="http://schema.org/Table">
          <h4 class="bg-info text-info">Pattern Elements</h4>
          <div>
            <div class="col-xs-12 col-md-6"></div>
            <div class="hidden-sm col-md-6">{@render compareSelect()}</div>
          </div>
          <div class="col-xs-12 col-md-6">
            <ul class="list-group">{@render definitionItems(node.definitions)}</ul>
          </div>
          <div class="col-md-6">
            <div class="visible-sm-block">{@render compareSelect()}</div>
            <ul class="list-group compare_to">{@render definitionItems(comparedPattern && comparedPattern.definitions)}</ul>
          </div>
        </div>
      {/if}
    </div>
  </div>
</div>
