<script lang="ts">
  import RenderChild from './RenderChild.svelte';

  let clicks = $state(0);
  let name = $state('Ada');
</script>

<div class="row">
  <button type="button" onclick={() => clicks++}>Parent clicks: {clicks}</button>
  <button type="button" onclick={() => (name = name === 'Ada' ? 'Grace' : 'Ada')}>
    Rename child
  </button>
</div>
<RenderChild {name} />
