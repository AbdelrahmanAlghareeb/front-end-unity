<script setup lang="ts">
import { ref } from 'vue';
import LifecycleChild from './LifecycleChild.vue';

const count = ref(0);
const show = ref(true);
const entries = ref<string[]>([]);
</script>

<template>
  <div class="row">
    <button type="button" @click="count++">Change input</button>
    <button type="button" @click="show = !show">
      {{ show ? 'Unmount child' : 'Mount child' }}
    </button>
    <button type="button" @click="entries = []">Clear log</button>
  </div>
  <LifecycleChild v-if="show" :count="count" @log="entries.push($event)" />
  <ol class="log">
    <li v-for="(entry, i) in entries" :key="i">{{ entry }}</li>
  </ol>
</template>
