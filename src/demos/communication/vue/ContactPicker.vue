<script setup lang="ts">
import { computed, ref } from 'vue';
import { seedContacts as contacts } from '../../../shared/contacts';
import ContactRow from './ContactRow.vue';

const selectedId = ref<number | null>(null);
const selected = computed(() => contacts.find((c) => c.id === selectedId.value));
</script>

<template>
  <div class="row">
    <ContactRow
      v-for="c in contacts"
      :key="c.id"
      :contact="c"
      :selected="c.id === selectedId"
      @pick="selectedId = $event"
    />
  </div>
  <p v-if="selected" class="result">
    {{ selected.name }} · {{ selected.email }} · {{ selected.phone }}
  </p>
</template>
