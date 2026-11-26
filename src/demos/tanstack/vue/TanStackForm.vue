<script setup lang="ts">
import { useForm } from '@tanstack/vue-form';
import { ref } from 'vue';
import { createContact, isEmailAvailable } from '../../../shared/api';
import { emptyContact, roles, type Contact, type Role } from '../../../shared/contacts';
import { contactSchema, fieldError } from '../../../shared/schema';
import { messages } from '../../../shared/validation';

const saved = ref<Contact | null>(null);

const form = useForm({
  defaultValues: emptyContact(),
  validators: {
    onChange: contactSchema, // a Standard Schema (Zod) validates the whole form
    onSubmitAsync: async ({ value }) =>
      (await isEmailAvailable(value.email))
        ? undefined
        : { fields: { email: messages.emailTaken } },
  },
  onSubmit: async ({ value, formApi }) => {
    saved.value = await createContact(value);
    formApi.reset();
  },
});

const isSubmitting = form.useStore((s) => s.isSubmitting);
const text = (e: Event) => (e.target as HTMLInputElement).value;
</script>

<template>
  <form novalidate @submit.prevent="form.handleSubmit()">
    <form.Field name="name">
      <template v-slot="{ field }">
        <div class="field">
          <label for="tv-name">Name</label>
          <input
            id="tv-name"
            :value="field.state.value"
            @blur="field.handleBlur"
            @input="field.handleChange(text($event))"
            :aria-invalid="!!fieldError(field.state.meta)"
          />
          <p v-if="fieldError(field.state.meta)" class="error">
            {{ fieldError(field.state.meta) }}
          </p>
        </div>
      </template>
    </form.Field>

    <form.Field name="email">
      <template v-slot="{ field }">
        <div class="field">
          <label for="tv-email">Email</label>
          <input
            id="tv-email"
            type="email"
            :value="field.state.value"
            @blur="field.handleBlur"
            @input="field.handleChange(text($event))"
            :aria-invalid="!!fieldError(field.state.meta)"
          />
          <p v-if="fieldError(field.state.meta)" class="error">
            {{ fieldError(field.state.meta) }}
          </p>
        </div>
      </template>
    </form.Field>

    <form.Field name="phone">
      <template v-slot="{ field }">
        <div class="field">
          <label for="tv-phone">Phone (optional)</label>
          <input
            id="tv-phone"
            :value="field.state.value"
            @blur="field.handleBlur"
            @input="field.handleChange(text($event))"
            :aria-invalid="!!fieldError(field.state.meta)"
          />
          <p v-if="fieldError(field.state.meta)" class="error">
            {{ fieldError(field.state.meta) }}
          </p>
        </div>
      </template>
    </form.Field>

    <form.Field name="role">
      <template v-slot="{ field }">
        <div class="field">
          <label for="tv-role">Role</label>
          <select
            id="tv-role"
            :value="field.state.value"
            @change="field.handleChange(text($event) as Role)"
          >
            <option v-for="r in roles" :key="r" :value="r">{{ r }}</option>
          </select>
        </div>
      </template>
    </form.Field>

    <form.Field name="favourite">
      <template v-slot="{ field }">
        <label class="check">
          <input
            type="checkbox"
            :checked="field.state.value"
            @change="field.handleChange(($event.target as HTMLInputElement).checked)"
          />
          Favourite
        </label>
      </template>
    </form.Field>

    <button type="submit" :disabled="isSubmitting">
      {{ isSubmitting ? 'Saving…' : 'Save contact' }}
    </button>
    <p v-if="saved" class="result">Saved {{ saved.name }} (id {{ saved.id }})</p>
  </form>
</template>
