<script lang="ts">
  import { setAccent } from './accent';
  import ContactPanel from './ContactPanel.svelte';

  const colors = ['#e8590c', '#2f9e44', '#1971c2', '#9c36b5'];
  // Context itself isn't reactive: share a $state object and mutate it
  const accent = $state({ color: colors[0]! });
  setAccent(accent);
</script>

<div class="row">
  {#each colors as c (c)}
    <button type="button" style:color={c} onclick={() => (accent.color = c)}>●</button>
  {/each}
</div>
<ContactPanel />
