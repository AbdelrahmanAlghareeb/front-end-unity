<script lang="ts">
  // Two components that don't know about each other, sharing one store
  import FavHeader from './FavHeader.svelte';
  import FavList from './FavList.svelte';
</script>

<FavHeader />
<FavList />
