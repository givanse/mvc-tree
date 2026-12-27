<script>
  import Navbar from './components/Navbar.svelte';
</script>

<Navbar page="about" />
<div class="container about-page">
  <h1>About</h1>

  <div class="panel panel-success">
    <div class="panel-heading">About</div>
    <div class="panel-body">
      <p>
        It is a common mistake to think that there is a single MVC design and that it is just about separation of concerns (data storage, user interface, business logic).
        Application designs also include tradeoffs between resources consumption, maintainability, testing, debugging etc.
      </p>
      <p>
        Also, is not well known that the pattern is used differently in different scenarios.
        A server application and a client application might be using an MVC pattern, but it won't work exactly in the same way.
        Context makes a difference in how the pattern is applied.
      </p>

      <p>
        Built by
        <a target="_blank" href="https://twitter.com/gaston_this_is">Gaston Silva</a>
        with the help and guidance of
        <a target="_blank" href="https://twitter.com/paul_hammant">Paul Hammant</a>.
      </p>
      <p>
        I had a need to better understand MVC, I did some research and wrote an article about it:
        <a href="http://givan.se/mvc-past-present-and-future/">MVC past, present and future</a>.
        That led to a bunch of emails between me and P. Hammant.
        I received more ideas to go beyond the original article and also some neat sources of information.
        Now, it is all here.
      </p>
      <p>
        Also, you can read Paul's description of MVC in:
        <a target="_blank" href="http://paulhammant.com/2015/04/29/mvc-misunderstood-for-37-years/">MVC: misunderstood for 37 years </a>.
        It goes into more detail about the technical aspects.
      </p>
    </div>
  </div>

</div>
