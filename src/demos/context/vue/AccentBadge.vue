<script setup lang="ts">
import { inject, ref } from 'vue';
import { AccentKey } from './accent';

// No prop: read what the nearest ancestor provided (with a fallback)
const color = inject(AccentKey, ref('gray'));
</script>

<template>
  <span class="badge" :style="{ background: color }">Ada Lovelace</span>
</template>

<style scoped>
.badge {
  padding: 0.2rem 0.6rem;
  border-radius: 999px;
  color: #fff;
}
</style>
