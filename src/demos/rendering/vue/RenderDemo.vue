<script setup lang="ts">
import { ref } from 'vue';
import RenderChild from './RenderChild.vue';

const clicks = ref(0);
const name = ref('Ada');
</script>

<template>
  <div class="row">
    <button type="button" @click="clicks++">Parent clicks: {{ clicks }}</button>
    <button type="button" @click="name = name === 'Ada' ? 'Grace' : 'Ada'">Rename child</button>
  </div>
  <RenderChild :name="name" />
</template>
