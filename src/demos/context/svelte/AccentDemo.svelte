<script lang="ts">
  import { setAccent } from './accent';
  import ContactPanel from './ContactPanel.svelte';

  const colors = [
    { name: 'Orange', value: '#c2410c' },
    { name: 'Green', value: '#237032' },
    { name: 'Blue', value: '#1971c2' },
    { name: 'Purple', value: '#862e9c' },
  ];
  // Context itself isn't reactive: share a $state object and mutate it
  const accent = $state({ color: colors[0]!.value });
  setAccent(accent);
</script>

<div class="row">
  {#each colors as c (c.value)}
    <button
      type="button"
      class="swatch"
      style:background={c.value}
      aria-label={c.name}
      aria-pressed={accent.color === c.value}
      onclick={() => (accent.color = c.value)}
    ></button>
  {/each}
</div>
<ContactPanel />
