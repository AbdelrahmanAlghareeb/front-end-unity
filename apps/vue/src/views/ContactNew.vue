<script setup lang="ts">
import { computed, reactive, ref, watch } from 'vue';
import { useRouter } from 'vue-router';
import { ApiError, api } from '../../../shared/api';
import { emptyContact, roles } from '../../../shared/contacts';
import {
  hasErrors,
  messages,
  validateContact,
  type ContactErrors,
} from '../../../shared/validation';
import { useFavourites } from '../stores/favourites';

const router = useRouter();
const favourites = useFavourites();

const form = reactive(emptyContact());
const submitted = ref(false);
const saving = ref(false);
const serverErrors = ref<ContactErrors>({});

const errors = computed<ContactErrors>(() => ({ ...validateContact(form), ...serverErrors.value }));
const show = (field: keyof ContactErrors) => submitted.value && errors.value[field];
watch(
  () => form.email,
  () => (serverErrors.value = {}),
);

async function save() {
  submitted.value = true;
  if (hasErrors(errors.value)) return;
  saving.value = true;
  try {
    const contact = await api.create({ ...form });
    await favourites.refresh();
    router.push(`/contacts/${contact.id}`);
  } catch (e) {
    if (e instanceof ApiError && e.status === 409)
      serverErrors.value = { email: messages.emailTaken };
    else throw e;
  } finally {
    saving.value = false;
  }
}
</script>

<template>
  <h1>Add contact</h1>
  <form novalidate @submit.prevent="save">
    <div class="field">
      <label for="name">Name</label>
      <input id="name" v-model.trim="form.name" :aria-invalid="!!show('name')" />
      <p v-if="show('name')" class="error">{{ errors.name }}</p>
    </div>
    <div class="field">
      <label for="email">Email</label>
      <input id="email" type="email" v-model.trim="form.email" :aria-invalid="!!show('email')" />
      <p v-if="show('email')" class="error">{{ errors.email }}</p>
    </div>
    <div class="field">
      <label for="phone">Phone (optional)</label>
      <input id="phone" v-model="form.phone" :aria-invalid="!!show('phone')" />
      <p v-if="show('phone')" class="error">{{ errors.phone }}</p>
    </div>
    <div class="field">
      <label for="role">Role</label>
      <select id="role" v-model="form.role">
        <option v-for="r in roles" :key="r">{{ r }}</option>
      </select>
    </div>
    <label class="check"><input type="checkbox" v-model="form.favourite" /> Favourite</label>
    <button type="submit" :disabled="saving">{{ saving ? 'Saving…' : 'Save contact' }}</button>
  </form>
</template>
