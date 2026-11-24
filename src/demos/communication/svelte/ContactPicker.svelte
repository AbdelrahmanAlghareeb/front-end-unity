<script lang="ts">
  import { seedContacts as contacts } from '../../../shared/contacts';
  import ContactRow from './ContactRow.svelte';

  let selectedId = $state<number | null>(null);
  let selected = $derived(contacts.find((c) => c.id === selectedId));
</script>

<div class="row">
  {#each contacts as c (c.id)}
    <ContactRow contact={c} selected={c.id === selectedId} onpick={(id) => (selectedId = id)} />
  {/each}
</div>
{#if selected}
  <p class="result">{selected.name} · {selected.email} · {selected.phone}</p>
{/if}
