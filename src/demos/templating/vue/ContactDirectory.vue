<script setup lang="ts">
import { computed, ref } from 'vue';
import { roles, seedContacts, type Role } from '../../../shared/contacts';

type Filter = Role | 'all';

const filters: Filter[] = ['all', ...roles];
const filter = ref<Filter>('all');
const visible = computed(() =>
  seedContacts.filter((c) => filter.value === 'all' || c.role === filter.value),
);
</script>

<template>
  <div class="row" role="group" aria-label="Filter by role">
    <button
      v-for="f in filters"
      :key="f"
      type="button"
      :aria-pressed="filter === f"
      @click="filter = f"
    >
      {{ f }}
    </button>
  </div>

  <ul class="plain">
    <li v-for="(c, i) in visible" :key="c.id">
      {{ i + 1 }}.
      <!-- no v-switch: chain v-if / v-else-if -->
      <template v-if="c.role === 'family'">🏠</template>
      <template v-else-if="c.role === 'work'">💼</template>
      <template v-else-if="c.role === 'friend'">🙂</template>
      <template v-else>👤</template>
      {{ c.name }}
      <strong v-if="c.favourite">★</strong>
      <small v-else>(not a favourite)</small>
    </li>
    <li v-if="visible.length === 0">No {{ filter }} contacts</li>
  </ul>
</template>
