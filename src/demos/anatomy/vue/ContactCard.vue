<script setup lang="ts">
import { computed, ref } from 'vue';
import type { Contact } from '../../../shared/contacts';

// Input from the parent
const props = defineProps<{ contact: Contact }>();

// Event to the parent
const emit = defineEmits<{ favouriteChange: [value: boolean] }>();

// Local state, starts from the prop
const favourite = ref(props.contact.favourite);

// Derived value
const subtitle = computed(() => `${props.contact.role} · ${props.contact.email}`);

function toggle() {
  favourite.value = !favourite.value;
  emit('favouriteChange', favourite.value);
}
</script>

<template>
  <article class="card" :class="{ favourite }">
    <div>
      <h3>{{ contact.name }}</h3>
      <p>{{ subtitle }}</p>
    </div>
    <button type="button" @click="toggle" :aria-pressed="favourite">
      {{ favourite ? '★ Favourite' : '☆ Add to favourites' }}
    </button>
  </article>
</template>

<style scoped>
h3 {
  text-transform: capitalize;
}
</style>
