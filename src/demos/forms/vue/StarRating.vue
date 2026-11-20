<script setup lang="ts">
// defineModel() = a prop + an update event, as one ref you can write to
const value = defineModel<number>({ default: 0 });
const stars = [1, 2, 3, 4, 5];
</script>

<template>
  <div class="row" role="radiogroup" aria-label="Rating">
    <button
      v-for="n in stars"
      :key="n"
      type="button"
      role="radio"
      :aria-checked="value === n"
      :aria-label="`${n} stars`"
      @click="value = n"
    >
      {{ n <= value ? '★' : '☆' }}
    </button>
  </div>
</template>
