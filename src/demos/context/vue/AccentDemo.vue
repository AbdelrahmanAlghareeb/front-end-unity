<script setup lang="ts">
import { provide, ref } from 'vue';
import { AccentKey } from './accent';
import ContactPanel from './ContactPanel.vue';

const colors = ['#e8590c', '#2f9e44', '#1971c2', '#9c36b5'];
const color = ref(colors[0]!);
provide(AccentKey, color); // available to every descendant
</script>

<template>
  <div class="row">
    <button v-for="c in colors" :key="c" type="button" :style="{ color: c }" @click="color = c">
      ●
    </button>
  </div>
  <ContactPanel />
</template>
