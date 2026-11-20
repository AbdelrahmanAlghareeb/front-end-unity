<script lang="ts">
  import LifecycleChild from './LifecycleChild.svelte';

  let count = $state(0);
  let show = $state(true);
  let entries = $state<string[]>([]);

  // The child calls this from inside its effects. Writing parent state in the
  // middle of an update is unsafe, so record the message once it has finished.
  const log = (m: string) => queueMicrotask(() => entries.push(m));
</script>

<div class="row">
  <button type="button" onclick={() => count++}>Change input</button>
  <button type="button" onclick={() => (show = !show)}>
    {show ? 'Unmount child' : 'Mount child'}
  </button>
  <button type="button" onclick={() => (entries = [])}>Clear log</button>
</div>
{#if show}
  <LifecycleChild {count} {log} />
{/if}
<ol class="log">
  {#each entries as entry, i (i)}
    <li>{entry}</li>
  {/each}
</ol>
