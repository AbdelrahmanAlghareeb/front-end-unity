<script setup lang="ts">
import {
  onBeforeMount,
  onBeforeUnmount,
  onBeforeUpdate,
  onMounted,
  onUnmounted,
  onUpdated,
  watch,
} from 'vue';

const props = defineProps<{ count: number }>();
const emit = defineEmits<{ log: [message: string] }>();
const log = (m: string) => emit('log', m);

// The <script setup> body runs once, like a constructor
log('setup (props are ready)');

watch(
  () => props.count,
  (now, before) => log(`watch: count ${before} → ${now}`),
);

onBeforeMount(() => log('onBeforeMount'));
onMounted(() => log('onMounted: DOM is ready'));
onBeforeUpdate(() => log('onBeforeUpdate'));
onUpdated(() => log('onUpdated: DOM was patched'));
onBeforeUnmount(() => log('onBeforeUnmount'));
onUnmounted(() => log('onUnmounted'));
</script>

<template>
  <p>Child sees count = {{ count }}</p>
</template>
