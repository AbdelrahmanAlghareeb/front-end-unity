<script lang="ts">
  import { enhance } from '$app/forms';
  import { settings } from '#lib/settings.svelte';

  let { data } = $props();
</script>

{#if data.signinRequired}<p class="error">Sign in to add contacts.</p>{/if}

<!-- A GET form: the search lives in the URL (?q=) and load() re-runs -->
<form class="toolbar" data-sveltekit-keepfocus data-sveltekit-replacestate>
  <input
    name="q"
    value={data.q}
    placeholder="Search"
    aria-label="Search contacts"
    oninput={(e) => e.currentTarget.form?.requestSubmit()}
  />
</form>

<ul class={['list', settings.compact && 'compact']}>
  {#each data.contacts as c (c.id)}
    <li>
      <form method="POST" action="?/favourite" use:enhance>
        <input type="hidden" name="id" value={c.id} />
        <button
          class="star"
          name="favourite"
          value={String(!c.favourite)}
          aria-label={c.favourite ? 'Remove favourite' : 'Add favourite'}
        >
          {c.favourite ? '★' : '☆'}
        </button>
      </form>
      <a href="/contacts/{c.id}">{c.name}</a>
      <span class="muted">{c.role}</span>
    </li>
  {:else}
    <li>No contacts found.</li>
  {/each}
</ul>
