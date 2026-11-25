<script setup lang="ts">
import { ref, watch } from 'vue';
import { listContacts } from '../../../shared/api';
import type { Contact } from '../../../shared/contacts';

const query = ref('');
const fail = ref(false);

const contacts = ref<Contact[] | null>(null);
const loading = ref(false);
const error = ref<Error | null>(null);

async function load(q: string, failNow: boolean, signal: AbortSignal) {
  loading.value = true;
  error.value = null;
  try {
    contacts.value = await listContacts(q, { fail: failNow, signal });
  } catch (e) {
    if (!signal.aborted) error.value = e as Error; // ignore cancelled requests
  } finally {
    if (!signal.aborted) loading.value = false;
  }
}

let controller: AbortController | undefined;
function reload() {
  controller?.abort(); // cancel the previous request
  controller = new AbortController();
  load(query.value, fail.value, controller.signal);
}

// Run now and whenever the inputs change
watch([query, fail], reload, { immediate: true });
</script>

<template>
  <div class="row">
    <input v-model="query" placeholder="Search contacts" aria-label="Search" />
    <label class="check"><input type="checkbox" v-model="fail" /> Simulate server error</label>
    <button type="button" @click="reload">Reload</button>
  </div>

  <p v-if="loading" class="hint">Loading…</p>
  <p v-if="error" class="error">Failed: {{ error.message }}</p>
  <ul v-else-if="contacts" class="plain">
    <li v-for="c in contacts" :key="c.id">{{ c.name }}</li>
    <li v-if="contacts.length === 0">No matches</li>
  </ul>
</template>
