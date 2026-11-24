<script setup lang="ts">
import { useFavourites } from './favourites';

const store = useFavourites();
</script>

<template>
  <p class="result">★ {{ store.count }} favourites</p>
</template>
