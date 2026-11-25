<script lang="ts">
  import { listContacts } from '../../../shared/api';

  let query = $state('');
  let fail = $state(false);
  let reloads = $state(0);

  // A derived *promise*: a new request whenever query, fail or reloads change.
  // {#await} only shows the latest one, so stale responses are ignored.
  let contacts = $derived.by(() => {
    reloads; // read it so the Reload button re-runs this
    return listContacts(query, { fail });
  });
</script>

<div class="row">
  <input bind:value={query} placeholder="Search contacts" aria-label="Search" />
  <label class="check"><input type="checkbox" bind:checked={fail} /> Simulate server error</label>
  <button type="button" onclick={() => reloads++}>Reload</button>
</div>

{#await contacts}
  <p class="hint">Loading…</p>
{:then list}
  <ul class="plain">
    {#each list as c (c.id)}
      <li>{c.name}</li>
    {:else}
      <li>No matches</li>
    {/each}
  </ul>
{:catch err}
  <p class="error">Failed: {err.message}</p>
{/await}
