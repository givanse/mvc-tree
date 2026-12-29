<script>
  import Navbar from './components/Navbar.svelte';
  import Footer from './components/Footer.svelte';
</script>

<a class="skip-link" href="#about-content">Skip to content</a>
<Navbar page="about" />
<main id="about-content" class="container about-page">
  <h1>About</h1>

  <p>
    This site maps how MVC and related UI patterns evolved from 1979.
    MVC is a family of designs, and context changes how the pattern is applied.
  </p>
  <p>
    Built by
    <a target="_blank" href="https://givan.se/">Gastón Silva<span class="visually-hidden"> (opens in new tab)</span></a>
    with the help of
    <a target="_blank" href="https://paulhammant.com/">Paul Hammant<span class="visually-hidden"> (opens in new tab)</span></a>.
    It started in 2015 from
    <a target="_blank" href="https://givan.se/mvc-past-present-and-future">MVC past, present and future<span class="visually-hidden"> (opens in new tab)</span></a>
    and Paul's
    <a target="_blank" href="https://paulhammant.com/2015/04/29/mvc-misunderstood-for-37-years/">MVC: misunderstood for 37 years<span class="visually-hidden"> (opens in new tab)</span></a>.
  </p>
  <p>
    The source is at
    <a target="_blank" href="https://github.com/givanse/mvc-tree">github.com/givanse/mvc-tree<span class="visually-hidden"> (opens in new tab)</span></a>.
  </p>
</main>
<Footer />
