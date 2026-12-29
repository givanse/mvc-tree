<script>
  let { page = 'index' } = $props();
  const base = import.meta.env.BASE_URL;
</script>

<nav class="site-nav" itemscope itemtype="http://schema.org/SiteNavigationElement">
  <a href={base} class="site-name">MVC Family Tree</a>
  <a href={`${base}about/`} aria-current={page === 'about' ? 'page' : undefined}>About</a>
  <a href="https://github.com/givanse/mvc-tree">View source on GitHub</a>
</nav>
