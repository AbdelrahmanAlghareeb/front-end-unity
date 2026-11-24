<script setup lang="ts">
import { computed, ref } from 'vue';
import { seedContacts } from '../../../shared/contacts';
import { useDebounced } from './useDebounced';

const query = ref('');
const search = useDebounced(query, 400);
const results = computed(() =>
  seedContacts.filter((c) => c.name.toLowerCase().includes(search.value.toLowerCase())),
);
</script>

<template>
  <input v-model="query" placeholder="Search contacts" aria-label="Search" />
  <p class="hint">Typed: "{{ query }}" · Searching for: "{{ search }}"</p>
  <ul class="plain">
    <li v-for="c in results" :key="c.id">{{ c.name }}</li>
  </ul>
</template>
