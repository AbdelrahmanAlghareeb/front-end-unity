<script setup lang="ts">
import type { Contact } from '../../../shared/contacts';

defineProps<{ contact: Contact; selected?: boolean }>(); // data in
const emit = defineEmits<{ pick: [id: number] }>(); // event out
</script>

<template>
  <button type="button" :aria-pressed="selected" @click="emit('pick', contact.id)">
    {{ selected ? '▶' : '' }} {{ contact.name }}
  </button>
</template>
