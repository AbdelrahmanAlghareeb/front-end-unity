<script setup lang="ts">
import { onUpdated, useTemplateRef } from 'vue';

defineProps<{ name: string }>();
const out = useTemplateRef<HTMLOutputElement>('out');
let renders = 0;

// Runs only after *this* component re-rendered — i.e. when a value its
// template uses changed. A parent update alone doesn't trigger it.
onUpdated(() => {
  renders++;
  out.value!.textContent = String(renders);
});
</script>

<template>
  <p>
    Child shows: <strong>{{ name }}</strong> · re-rendered <output ref="out">0</output> times
  </p>
</template>
