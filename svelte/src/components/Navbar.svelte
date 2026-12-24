<script>
  let { page = 'index' } = $props();
  let open = $state(false);
  const base = import.meta.env.BASE_URL;

  function toggle() {
    open = !open;
  }
</script>

<nav class="navbar navbar-default" itemscope itemtype="http://schema.org/SiteNavigationElement">
  <div class="container-fluid">
    <div class="navbar-header">
      <button type="button" class={['navbar-toggle', { collapsed: !open }]} data-target="#mvc-navbar-collapse" aria-expanded={open ? 'true' : 'false'} onclick={toggle}>
        <span class="sr-only">Toggle navigation</span>
        <span class="icon-bar"></span>
        <span class="icon-bar"></span>
        <span class="icon-bar"></span>
      </button>
      <a href={base} class="navbar-brand">MVC Family Tree</a>
    </div>
    <div class={['collapse navbar-collapse', { in: open }]} id="mvc-navbar-collapse">
      <ul class="nav navbar-nav">
        <li class={{ active: page === 'about' }}>
          <a href={`${base}about/`} class="navbar-brand">About</a>
        </li>
      </ul>
      <ul class="nav navbar-nav navbar-right">
        <li>
          <!-- svelte-ignore a11y_missing_attribute, a11y_consider_explicit_label -->
          <a>
            <iframe title="GitHub stars" src="https://ghbtns.com/github-btn.html?user=givanse&repo=mvc-tree&type=star&count=true&size=large" frameborder="0" scrolling="0" width="160px" height="30px"></iframe>
          </a>
        </li>
      </ul>
    </div>
  </div>
</nav>
