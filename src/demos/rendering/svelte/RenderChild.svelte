<script lang="ts">
  let { name }: { name: string } = $props();
  let out: HTMLOutputElement;
  let updates = -1;

  // There is no "re-render" in Svelte: the compiler updates the one text node
  // that shows `name`. This effect counts those updates.
  $effect(() => {
    name; // depend on name only
    updates++;
    out.textContent = String(updates);
  });
</script>

<p>Child shows: <strong>{name}</strong> · updated <output bind:this={out}>0</output> times</p>
