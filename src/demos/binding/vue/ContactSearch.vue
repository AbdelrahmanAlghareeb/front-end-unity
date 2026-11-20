<script setup lang="ts">
import { computed, ref } from 'vue';
import { seedContacts as contacts } from '../../../shared/contacts';

const query = ref('');
const onlyFavourites = ref(false);

const results = computed(() =>
  contacts.filter(
    (c) =>
      c.name.toLowerCase().includes(query.value.toLowerCase()) &&
      (!onlyFavourites.value || c.favourite),
  ),
);
</script>

<template>
  <div class="row">
    <!-- two-way binding -->
    <input v-model="query" placeholder="Search contacts" aria-label="Search" />
    <!-- property + event binding -->
    <button type="button" :disabled="!query" @click="query = ''">Clear</button>
  </div>
  <label class="check"> <input type="checkbox" v-model="onlyFavourites" /> Favourites only </label>

  <!-- text binding -->
  <p>{{ results.length }} of {{ contacts.length }} contacts</p>

  <!-- attribute binding -->
  <ul class="plain" :aria-label="`${results.length} results`">
    <!-- class + style binding -->
    <li
      v-for="c in results"
      :key="c.id"
      :class="{ favourite: c.favourite }"
      :style="{ fontWeight: c.favourite ? 600 : 400 }"
    >
      {{ c.name }}
    </li>
    <li v-if="results.length === 0">No matches for "{{ query }}"</li>
  </ul>
</template>
