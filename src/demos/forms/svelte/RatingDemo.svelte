<script lang="ts">
  import StarRating from './StarRating.svelte';

  let rating = $state(3);
</script>

<StarRating bind:value={rating} />
<p>Parent sees: {rating} <button type="button" onclick={() => (rating = 0)}>Reset</button></p>
