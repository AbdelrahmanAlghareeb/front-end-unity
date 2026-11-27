<script lang="ts">
  // SvelteKit splits every route into its own chunk automatically
  import { settings } from '#lib/settings.svelte';
</script>

<h1>Settings</h1>
<label class="check"><input type="checkbox" bind:checked={settings.compact} /> Compact list</label>
<p class="muted">This page's code was loaded on demand.</p>
