<script lang="ts">
  import { seedContacts as contacts } from '../../../shared/contacts';

  let query = $state('');
  let onlyFavourites = $state(false);

  let results = $derived(
    contacts.filter(
      (c) => c.name.toLowerCase().includes(query.toLowerCase()) && (!onlyFavourites || c.favourite),
    ),
  );
</script>

<div class="row">
  <!-- two-way binding -->
  <input bind:value={query} placeholder="Search contacts" aria-label="Search" />
  <!-- property + event binding -->
  <button type="button" disabled={!query} onclick={() => (query = '')}>Clear</button>
</div>
<label class="check">
  <input type="checkbox" bind:checked={onlyFavourites} /> Favourites only
</label>

<!-- text binding -->
<p>{results.length} of {contacts.length} contacts</p>

<!-- attribute binding -->
<ul class="plain" aria-label="{results.length} results">
  {#each results as c (c.id)}
    <!-- class + style binding -->
    <li class:favourite={c.favourite} style:font-weight={c.favourite ? 600 : 400}>
      {c.name}
    </li>
  {:else}
    <li>No matches for "{query}"</li>
  {/each}
</ul>
