<script setup lang="ts">
import { computed, ref } from 'vue';
import { seedContacts, type Contact } from '../../../shared/contacts';

// State: ref() makes the array *deeply* reactive
const contacts = ref<Contact[]>(structuredClone(seedContacts));

// Derived: cached until a value it read changes
const count = computed(() => contacts.value.filter((c) => c.favourite).length);
const names = computed(() =>
  contacts.value
    .filter((c) => c.favourite)
    .map((c) => c.name.split(' ')[0])
    .sort()
    .join(', '),
);

function add() {
  const n = contacts.value.length + 1;
  // Mutating is fine: Vue tracks push() and property writes
  contacts.value.push({
    id: n + 100,
    name: `New Person ${n}`,
    email: '',
    phone: '',
    role: 'other',
    favourite: true,
    tags: [],
  });
}
</script>

<template>
  <p>{{ count }} favourites: {{ names || 'none' }}</p>
  <ul class="plain">
    <li v-for="c in contacts" :key="c.id" class="row">
      <button type="button" @click="c.favourite = !c.favourite" :aria-pressed="c.favourite">
        {{ c.favourite ? '★' : '☆' }}
      </button>
      {{ c.name }}
    </li>
  </ul>
  <button type="button" @click="add">Add contact</button>
</template>
