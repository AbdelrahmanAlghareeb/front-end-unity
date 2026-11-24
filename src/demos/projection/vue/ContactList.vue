<script setup lang="ts">
import type { Contact } from '../../../shared/contacts';

defineProps<{ contacts: Contact[] }>();
defineSlots<{
  header?: () => unknown;
  item?: (props: { contact: Contact }) => unknown;
  default?: () => unknown;
}>();
</script>

<template>
  <section class="panel-box">
    <header><slot name="header">Contacts</slot></header>
    <ul class="plain">
      <li v-for="c in contacts" :key="c.id">
        <!-- a scoped slot: the parent decides how to draw each contact -->
        <slot name="item" :contact="c">{{ c.name }}</slot>
      </li>
    </ul>
    <footer><slot /></footer>
  </section>
</template>

<style scoped>
.panel-box {
  display: grid;
  gap: 0.5rem;
  padding: 0.75rem;
  border: 1px solid var(--sl-color-gray-5);
  border-radius: 0.5rem;
}
</style>
