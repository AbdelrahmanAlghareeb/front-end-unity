<script setup lang="ts">
import { ref, watch } from 'vue';

const KEY = 'fu-note-vue';
const note = ref(localStorage.getItem(KEY) ?? '');
const status = ref('Saved');

// watch: runs when `note` changes (not on mount, unless { immediate: true }).
// onCleanup runs before the next run.
watch(note, (text, _old, onCleanup) => {
  status.value = 'Typing…';
  const timer = setTimeout(() => {
    localStorage.setItem(KEY, text);
    status.value = `Saved at ${new Date().toLocaleTimeString()}`;
  }, 600);
  onCleanup(() => clearTimeout(timer));
});
</script>

<template>
  <div class="field">
    <label for="vue-note">Note about this contact</label>
    <textarea id="vue-note" rows="3" v-model="note"></textarea>
    <p class="hint">{{ status }}</p>
  </div>
</template>
