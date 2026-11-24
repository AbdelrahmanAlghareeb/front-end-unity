<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { Contact } from '../../../shared/contacts';

  let {
    contacts,
    header, // a snippet the parent passes in
    item, // a snippet that takes a contact
    children, // the default content
  }: {
    contacts: Contact[];
    header?: Snippet;
    item?: Snippet<[Contact]>;
    children?: Snippet;
  } = $props();
</script>

<section class="panel-box">
  <header>
    {#if header}{@render header()}{:else}Contacts{/if}
  </header>
  <ul class="plain">
    {#each contacts as c (c.id)}
      <li>
        {#if item}{@render item(c)}{:else}{c.name}{/if}
      </li>
    {/each}
  </ul>
  <footer>{@render children?.()}</footer>
</section>

<style>
  .panel-box {
    display: grid;
    gap: 0.5rem;
    padding: 0.75rem;
    border: 1px solid var(--sl-color-gray-5);
    border-radius: 0.5rem;
  }
</style>
