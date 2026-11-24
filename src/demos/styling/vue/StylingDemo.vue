<script setup lang="ts">
import { roles } from '../../../shared/contacts';
import RoleBadge from './RoleBadge.vue';
</script>

<template>
  <div class="row">
    <RoleBadge v-for="r in roles" :key="r" :role="r" />
  </div>
  <p><span class="badge">Not styled: the badge styles stayed inside RoleBadge</span></p>
</template>
