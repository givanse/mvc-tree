<script>
  import { CHECKBOXES_LIST } from '../lib/overlays.js';

  let { overlayChecked, masterChecked, onToggle, onToggleMaster } = $props();
  let shown = $state(true);

  function toggleDrawer() {
    shown = !shown;
  }
</script>

<section class={['tabbed_drawer', { 'is-drawer-shown': shown }]} itemscope itemtype="http://schema.org/SiteNavigationElement">
  <!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
  <div class="td_tab" onclick={toggleDrawer}>
    <span class="glyphicon glyphicon-option-vertical" aria-hidden="true"></span>
  </div>
  <div class="td_drawer">
    <div class="container_view master_overlay_checkbox" id="overlays">
      <!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
      <div class={['overlay_checkbox', { checked: masterChecked }]} data-overlay-master="true" itemscope itemtype="http://schema.org/SiteNavigationElement" onclick={onToggleMaster}>All</div>
      {#each CHECKBOXES_LIST as item (item.overlayClassName)}
        <!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
        <div
          class={['overlay_checkbox', { checked: overlayChecked[item.overlayClassName] }]}
          data-overlay={item.overlayClassName}
          itemscope
          itemtype="http://schema.org/SiteNavigationElement"
          onclick={() => {
            onToggle(item.overlayClassName);
          }}
        >{item.name}</div>
      {/each}
    </div>
  </div>
</section>
