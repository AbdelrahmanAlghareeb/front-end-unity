<script setup lang="ts">
import { ref } from 'vue';
import StarRating from './StarRating.vue';

const rating = ref(3);
</script>

<template>
  <StarRating v-model="rating" />
  <p>Parent sees: {{ rating }} <button type="button" @click="rating = 0">Reset</button></p>
</template>
