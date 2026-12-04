<script setup lang="ts">
import { provide, ref } from 'vue';
import { AccentKey } from './accent';
import ContactPanel from './ContactPanel.vue';

const colors = [
  { name: 'Orange', value: '#c2410c' },
  { name: 'Green', value: '#237032' },
  { name: 'Blue', value: '#1971c2' },
  { name: 'Purple', value: '#862e9c' },
];
const color = ref(colors[0]!.value);
provide(AccentKey, color); // available to every descendant
</script>

<template>
  <div class="row">
    <button
      v-for="c in colors"
      :key="c.value"
      type="button"
      class="swatch"
      :style="{ background: c.value }"
      :aria-label="c.name"
      :aria-pressed="color === c.value"
      @click="color = c.value"
    ></button>
  </div>
  <ContactPanel />
</template>
