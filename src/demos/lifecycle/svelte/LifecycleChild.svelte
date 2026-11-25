<script lang="ts">
  import { onDestroy, onMount } from 'svelte';

  let { count, log }: { count: number; log: (message: string) => void } = $props();

  // The <script> body runs once, like a constructor
  // svelte-ignore state_referenced_locally
  log('script runs (props are ready)');

  // Before the DOM is updated
  $effect.pre(() => {
    log(`$effect.pre: count is ${count}`);
  });

  onMount(() => {
    log('onMount: DOM is ready');
    return () => log('onMount cleanup');
  });

  // After the DOM is updated, whenever `count` changes
  $effect(() => {
    const seen = count;
    log(`$effect: count is ${seen}`);
    return () => log(`$effect teardown: count was ${seen}`);
  });

  onDestroy(() => log('onDestroy'));
</script>

<p>Child sees count = {count}</p>
