<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { api } from '../../../shared/api';
import type { Contact } from '../../../shared/contacts';
import { useFavourites } from '../stores/favourites';
import { useSession } from '../stores/session';

const route = useRoute();
const router = useRouter();
const session = useSession();
const favourites = useFavourites();

// The search lives in the URL (?q=), so it survives reloads
const q = computed({
  get: () => String(route.query.q ?? ''),
  set: (value) => router.replace({ query: value ? { q: value } : {} }),
});

const contacts = ref<Contact[]>([]);
const loading = ref(true);

watch(
  q,
  async (value, _old, onCleanup) => {
    const controller = new AbortController();
    onCleanup(() => controller.abort());
    loading.value = true;
    try {
      contacts.value = await api.list(value, controller.signal);
      loading.value = false;
    } catch (e) {
      if (!controller.signal.aborted) throw e;
    }
  },
  { immediate: true },
);

async function toggle(contact: Contact) {
  contact.favourite = !contact.favourite; // optimistic
  await api.update(contact.id, { favourite: contact.favourite });
  favourites.refresh();
}
</script>

<template>
  <p v-if="route.query.signin" class="error">Sign in to add contacts.</p>
  <div class="toolbar">
    <input v-model="q" placeholder="Search" aria-label="Search contacts" />
  </div>
  <p v-if="loading" class="muted">Loading…</p>
  <ul :class="['list', { compact: session.compact }]">
    <li v-for="c in contacts" :key="c.id">
      <button
        class="star"
        :aria-label="c.favourite ? 'Remove favourite' : 'Add favourite'"
        @click="toggle(c)"
      >
        {{ c.favourite ? '★' : '☆' }}
      </button>
      <RouterLink :to="`/contacts/${c.id}`">{{ c.name }}</RouterLink>
      <span class="muted">{{ c.role }}</span>
    </li>
    <li v-if="!loading && contacts.length === 0">No contacts found.</li>
  </ul>
</template>
