<script setup lang="ts">
// Two components that don't know about each other, sharing one store
import FavHeader from './FavHeader.vue';
import FavList from './FavList.vue';
</script>

<template>
  <FavHeader />
  <FavList />
</template>
