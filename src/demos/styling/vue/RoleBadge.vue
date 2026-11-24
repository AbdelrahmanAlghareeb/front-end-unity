<script setup lang="ts">
import { computed } from 'vue';
import type { Role } from '../../../shared/contacts';

const props = defineProps<{ role: Role }>();
const colors: Record<Role, string> = {
  friend: '#2f9e44',
  family: '#e8590c',
  work: '#1971c2',
  other: '#868e96',
};
const color = computed(() => colors[props.role]);
</script>

<template>
  <span class="badge">{{ role }}</span>
</template>

<!-- scoped: `.badge` only matches this component's elements -->
<style scoped>
.badge {
  /* v-bind() in CSS: a reactive value becomes a CSS variable */
  --accent: v-bind(color);
  padding: 0.15rem 0.6rem;
  border: 1px solid var(--accent);
  border-radius: 999px;
  color: var(--accent);
  font-weight: 600;
  text-transform: uppercase;
  font-size: 0.75rem;
}
</style>
