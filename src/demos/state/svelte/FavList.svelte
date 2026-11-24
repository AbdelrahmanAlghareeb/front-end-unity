<script lang="ts">
  import { seedContacts as contacts } from '../../../shared/contacts';
  import { favourites } from './favourites.svelte';
</script>

<ul class="plain">
  {#each contacts as c (c.id)}
    <li class="row">
      <button
        type="button"
        onclick={() => favourites.toggle(c.id)}
        aria-pressed={favourites.isFavourite(c.id)}
      >
        {favourites.isFavourite(c.id) ? '★' : '☆'}
      </button>
      {c.name}
    </li>
  {/each}
</ul>
