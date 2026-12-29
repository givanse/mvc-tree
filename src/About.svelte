<script>
  import Navbar from './components/Navbar.svelte';
  import Footer from './components/Footer.svelte';
</script>

<a class="skip-link" href="#about-content">Skip to content</a>
<Navbar page="about" />
<main id="about-content" class="container about-page">
  <h1>About</h1>

  <p>
    Built by
    <a target="_blank" href="https://twitter.com/gaston_this_is">Gaston Silva<span class="visually-hidden"> (opens in new tab)</span></a>
    with the help and guidance of
    <a target="_blank" href="https://twitter.com/paul_hammant">Paul Hammant<span class="visually-hidden"> (opens in new tab)</span></a>.
  </p>
  <p>
    I had a need to better understand MVC, I did some research and wrote an article about it:
    <a href="https://givan.se/mvc-past-present-and-future">MVC past, present and future</a>.
    That led to a bunch of emails between me and P. Hammant.
    I received more ideas to go beyond the original article and also some neat sources of information.
    Now, it is all here.
  </p>
  <p>
    Also, you can read Paul's description of MVC in:
    <a target="_blank" href="https://paulhammant.com/2015/04/29/mvc-misunderstood-for-37-years/">MVC: misunderstood for 37 years<span class="visually-hidden"> (opens in new tab)</span></a>.
    It goes into more detail about the technical aspects.
  </p>
  <p>
    last update: 28/Dec/2026
  </p>
</main>
<Footer />
