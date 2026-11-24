<script setup lang="ts">
import { seedContacts as contacts } from '../../../shared/contacts';
import { useFavourites } from './favourites';

const store = useFavourites();
</script>

<template>
  <ul class="plain">
    <li v-for="c in contacts" :key="c.id" class="row">
      <button type="button" @click="store.toggle(c.id)" :aria-pressed="store.isFavourite(c.id)">
        {{ store.isFavourite(c.id) ? '★' : '☆' }}
      </button>
      {{ c.name }}
    </li>
  </ul>
</template>
