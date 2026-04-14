<script>
  let { data } = $props();
</script>

<div class="container">
  <a href="/movies">Back</a>
  <h1>{data.movie.title}</h1>
  <div class="row">
    <div class="col-md-4">
      <img class="img-fluid" src={data.movie.poster} alt="" />
    </div>
    <div class="col-md-4">
      <p>Jahr: {data.movie.year}</p>
      <p>Dauer: {data.movie.length}</p>

      <p>Cast:</p>
      <ul>
        {#each data.movie.actors as actor}
          <li>{actor}</li>
        {/each}
      </ul>
    </div>
  </div>
</div>

<style>
  .img-fluid {
    max-width: 80%;
  }
</style>
