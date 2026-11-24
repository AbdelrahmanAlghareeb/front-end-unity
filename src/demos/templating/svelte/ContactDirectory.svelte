<script lang="ts">
  import { roles, seedContacts, type Role } from '../../../shared/contacts';

  type Filter = Role | 'all';

  const filters: Filter[] = ['all', ...roles];
  let filter = $state<Filter>('all');
  let visible = $derived(seedContacts.filter((c) => filter === 'all' || c.role === filter));
</script>

<div class="row" role="group" aria-label="Filter by role">
  {#each filters as f (f)}
    <button type="button" aria-pressed={filter === f} onclick={() => (filter = f)}>{f}</button>
  {/each}
</div>

<ul class="plain">
  {#each visible as c, i (c.id)}
    <li>
      {i + 1}.
      <!-- no switch block: chain {:else if} -->
      {#if c.role === 'family'}🏠{:else if c.role === 'work'}💼{:else if c.role === 'friend'}🙂{:else}👤{/if}
      {c.name}
      {#if c.favourite}<strong>★</strong>{:else}<small>(not a favourite)</small>{/if}
    </li>
  {:else}
    <li>No {filter} contacts</li>
  {/each}
</ul>
