<script setup lang="ts">
import { computed, reactive, ref, watch } from 'vue';
import { ApiError, createContact } from '../../../shared/api';
import { emptyContact, roles, type Contact } from '../../../shared/contacts';
import {
  hasErrors,
  messages,
  validateContact,
  type ContactErrors,
} from '../../../shared/validation';

// v-model writes straight into this reactive object
const form = reactive(emptyContact());

const touched = reactive<Record<string, boolean>>({});
const submitted = ref(false);
const serverErrors = ref<ContactErrors>({});
const saving = ref(false);
const saved = ref<Contact | null>(null);

const errors = computed<ContactErrors>(() => ({ ...validateContact(form), ...serverErrors.value }));
const show = (field: keyof ContactErrors) =>
  (touched[field] || submitted.value) && errors.value[field];

// A new email clears the "already taken" error from the server
watch(
  () => form.email,
  () => (serverErrors.value = {}),
);

function touch(e: FocusEvent) {
  const name = (e.target as HTMLInputElement).name;
  if (name) touched[name] = true;
}

async function save() {
  submitted.value = true;
  if (hasErrors(errors.value)) return;
  saving.value = true;
  saved.value = null;
  try {
    saved.value = await createContact({ ...form });
    Object.assign(form, emptyContact());
    submitted.value = false;
    for (const k in touched) delete touched[k];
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
  <form @submit.prevent="save" @focusout="touch" novalidate>
    <div class="field">
      <label for="vm-name">Name</label>
      <input id="vm-name" name="name" v-model.trim="form.name" :aria-invalid="!!show('name')" />
      <p v-if="show('name')" class="error">{{ errors.name }}</p>
    </div>

    <div class="field">
      <label for="vm-email">Email</label>
      <input
        id="vm-email"
        name="email"
        type="email"
        v-model.trim="form.email"
        :aria-invalid="!!show('email')"
      />
      <p v-if="show('email')" class="error">{{ errors.email }}</p>
    </div>

    <div class="field">
      <label for="vm-phone">Phone (optional)</label>
      <input id="vm-phone" name="phone" v-model="form.phone" :aria-invalid="!!show('phone')" />
      <p v-if="show('phone')" class="error">{{ errors.phone }}</p>
    </div>

    <div class="field">
      <label for="vm-role">Role</label>
      <select id="vm-role" name="role" v-model="form.role">
        <option v-for="r in roles" :key="r" :value="r">{{ r }}</option>
      </select>
    </div>

    <label class="check"><input type="checkbox" v-model="form.favourite" /> Favourite</label>

    <button type="submit" :disabled="saving">{{ saving ? 'Saving…' : 'Save contact' }}</button>
    <p v-if="saved" class="result">Saved {{ saved.name }} (id {{ saved.id }})</p>
  </form>
</template>
