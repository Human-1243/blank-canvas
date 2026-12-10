<script>
  function populate() {
    const doc = document.documentElement;

    while (doc.scrollHeight < window.scrollY + window.innerHeight + 100) {
      document.body.insertAdjacentHTML("beforeend", "<p> </p>");
    }
  }

  window.addEventListener("scroll", populate);

  populate();
</script>
