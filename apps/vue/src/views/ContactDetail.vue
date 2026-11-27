<script setup lang="ts">
import { ref, watch } from 'vue';
import { useRouter } from 'vue-router';
import { ApiError, api } from '../../../shared/api';
import type { Contact } from '../../../shared/contacts';
import { useFavourites } from '../stores/favourites';

const props = defineProps<{ id: string }>();
const router = useRouter();
const favourites = useFavourites();

const contact = ref<Contact | null>(null);
const notFound = ref(false);

// The component is reused when only :id changes, so watch the prop
watch(
  () => props.id,
  async (id) => {
    contact.value = null;
    notFound.value = false;
    try {
      contact.value = await api.get(Number(id));
    } catch (e) {
      if (e instanceof ApiError && e.status === 404) notFound.value = true;
      else throw e;
    }
  },
  { immediate: true },
);

async function remove() {
  if (!contact.value || !confirm(`Delete ${contact.value.name}?`)) return;
  await api.remove(contact.value.id);
  await favourites.refresh();
  router.push('/');
}
</script>

<template>
  <p v-if="notFound">Contact not found. <RouterLink to="/">Back</RouterLink></p>
  <p v-else-if="!contact" class="muted">Loading…</p>
  <template v-else>
    <h1>{{ contact.favourite ? '★ ' : '' }}{{ contact.name }}</h1>
    <dl>
      <dt>Email</dt>
      <dd>{{ contact.email }}</dd>
      <dt>Phone</dt>
      <dd>{{ contact.phone || '—' }}</dd>
      <dt>Role</dt>
      <dd>{{ contact.role }}</dd>
    </dl>
    <div class="toolbar">
      <RouterLink to="/">Back</RouterLink>
      <button type="button" @click="remove">Delete</button>
    </div>
  </template>
</template>
