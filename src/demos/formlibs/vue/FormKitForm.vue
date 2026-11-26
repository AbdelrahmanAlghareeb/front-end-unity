<script setup lang="ts">
import { FormKit, reset } from '@formkit/vue';
import type { FormKitNode } from '@formkit/core';
import { ref } from 'vue';
import { ApiError, createContact } from '../../../shared/api';
import { emptyContact, roles, type Contact, type ContactInput } from '../../../shared/contacts';
import { PHONE_PATTERN, messages } from '../../../shared/validation';

const saved = ref<Contact | null>(null);

// FormKit shows a loading state while this promise is pending
async function save(values: ContactInput, node: FormKitNode) {
  saved.value = null;
  try {
    saved.value = await createContact(values);
    reset('contact-form', emptyContact());
  } catch (e) {
    if (e instanceof ApiError && e.status === 409)
      node.setErrors([], { email: messages.emailTaken });
    else throw e;
  }
}
</script>

<template>
  <!-- Every input is a <FormKit>: label, validation and messages built in -->
  <FormKit
    type="form"
    id="contact-form"
    :value="emptyContact()"
    submit-label="Save contact"
    @submit="save"
  >
    <FormKit
      type="text"
      name="name"
      label="Name"
      validation="required|length:2"
      :validation-messages="{ required: messages.nameRequired, length: messages.nameShort }"
    />
    <FormKit
      type="email"
      name="email"
      label="Email"
      validation="required|email"
      :validation-messages="{ required: messages.emailRequired, email: messages.emailInvalid }"
    />
    <FormKit
      type="tel"
      name="phone"
      label="Phone (optional)"
      :validation="[['matches', PHONE_PATTERN]]"
      :validation-messages="{ matches: messages.phoneInvalid }"
    />
    <FormKit type="select" name="role" label="Role" :options="[...roles]" />
    <FormKit type="checkbox" name="favourite" label="Favourite" />
  </FormKit>
  <p v-if="saved" class="result">Saved {{ saved.name }} (id {{ saved.id }})</p>
</template>
