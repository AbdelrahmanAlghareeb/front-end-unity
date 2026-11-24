<script lang="ts">
  import { seedContacts } from '../../../shared/contacts';
  import { Debounced } from './debounced.svelte';

  let query = $state('');
  // Pass a getter so the class can track `query`
  const search = new Debounced(() => query, 400);
  let results = $derived(
    seedContacts.filter((c) => c.name.toLowerCase().includes(search.current.toLowerCase())),
  );
</script>

<input bind:value={query} placeholder="Search contacts" aria-label="Search" />
<p class="hint">Typed: "{query}" · Searching for: "{search.current}"</p>
<ul class="plain">
  {#each results as c (c.id)}<li>{c.name}</li>{/each}
</ul>
