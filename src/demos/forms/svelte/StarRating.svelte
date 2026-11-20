<script lang="ts">
  // $bindable() lets the parent use bind:value on this prop
  let { value = $bindable(0) }: { value?: number } = $props();
</script>

<div class="row" role="radiogroup" aria-label="Rating">
  {#each [1, 2, 3, 4, 5] as n (n)}
    <button
      type="button"
      role="radio"
      aria-checked={value === n}
      aria-label="{n} stars"
      onclick={() => (value = n)}
    >
      {n <= value ? '★' : '☆'}
    </button>
  {/each}
</div>
