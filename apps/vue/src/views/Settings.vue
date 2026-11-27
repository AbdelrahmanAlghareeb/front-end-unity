<script setup lang="ts">
// This component is loaded only when /settings is visited
import { useSession } from '../stores/session';

const session = useSession();
</script>

<template>
  <h1>Settings</h1>
  <label class="check"><input type="checkbox" v-model="session.compact" /> Compact list</label>
  <p class="muted">This page's code was loaded on demand.</p>
</template>
